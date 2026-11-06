import { createClient } from "npm:@supabase/supabase-js@2";

const encoder = new TextEncoder();

function base64UrlToBytes(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

function decodeJsonPart(value: string): Record<string, unknown> {
  return JSON.parse(new TextDecoder().decode(base64UrlToBytes(value)));
}

async function verifyToken(token: string, secret: string) {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Invalid token format");

  const header = decodeJsonPart(parts[0]);
  const claims = decodeJsonPart(parts[1]);
  if (header.alg !== "HS256" || header.typ !== "JWT") throw new Error("Invalid token header");

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    base64UrlToBytes(parts[2]),
    encoder.encode(parts[0] + "." + parts[1]),
  );
  if (!valid) throw new Error("Invalid token signature");

  const now = Math.floor(Date.now() / 1000);
  if (
    claims.iss !== "vora-wordpress-admin" ||
    claims.aud !== "vora-supabase-admin" ||
    typeof claims.exp !== "number" ||
    typeof claims.iat !== "number" ||
    claims.exp < now ||
    claims.iat > now + 10 ||
    claims.exp - claims.iat > 60 ||
    !["admin", "staff"].includes(String(claims.wp_role))
  ) {
    throw new Error("Token claims rejected");
  }
  return claims;
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (request: Request) => {
  if (request.method !== "POST") return json({ message: "Method not allowed" }, 405);

  try {
    const secret = Deno.env.get("VORA_ADMIN_SIGNING_SECRET");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    if (!secret || !serviceKey || !supabaseUrl) {
      console.error("VORA Admin Function is missing required secrets");
      return json({ message: "Service configuration error" }, 503);
    }

    const authorization = request.headers.get("Authorization") ?? "";
    const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    const claims = await verifyToken(token, secret);
    const body = await request.json();
    if (body?.action !== "overview" || claims.action !== "overview") {
      return json({ message: "Action is not allowed" }, 403);
    }

    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const tables = [
      "tours",
      "bookings",
      "profiles",
      "payments",
      "support_requests",
      "travel_support_requests",
      "guide_service_requests",
    ] as const;

    const entries = await Promise.all(tables.map(async (table) => {
      const { count, error } = await supabase.from(table).select("*", { count: "exact", head: true });
      if (error) throw new Error("Could not read overview data for " + table);
      return [table, count ?? 0] as const;
    }));

    return json({
      counts: Object.fromEntries(entries),
      actor: { id: String(claims.sub ?? ""), role: String(claims.wp_role) },
      generated_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error("VORA Admin request rejected or failed:", error);
    return json({ message: "Unauthorized or unable to load overview" }, 401);
  }
});
