<?php
/**
 * Plugin Name: VORA Admin Bridge
 * Description: Server-side WordPress bridge for the VORA Supabase Admin API.
 * Version: 0.1.0
 * Requires PHP: 8.0
 * License: GPL-2.0-or-later
 */

if (!defined('ABSPATH')) { exit; }

final class VORA_Admin_Bridge {
    private const VERSION = '0.1.0';
    private const REST_NS = 'vora-admin/v1';

    public static function boot(): void {
        add_action('init', [self::class, 'register_roles']);
        add_action('admin_menu', [self::class, 'register_menu']);
        add_action('rest_api_init', [self::class, 'register_routes']);
        register_activation_hook(__FILE__, [self::class, 'activate']);
    }

    public static function activate(): void {
        self::register_roles();
        $admin = get_role('administrator');
        if ($admin) {
            foreach (self::admin_capabilities() as $cap) { $admin->add_cap($cap); }
        }
    }

    private static function admin_capabilities(): array {
        return [
            'vora_view_dashboard', 'vora_view_tours', 'vora_manage_tours',
            'vora_view_bookings', 'vora_update_bookings',
            'vora_view_customers', 'vora_update_customers',
            'vora_view_payments', 'vora_view_support', 'vora_manage_support',
            'vora_view_reports', 'vora_view_audit_log',
        ];
    }

    public static function register_roles(): void {
        add_role('vora_staff', 'VORA Staff', [
            'read' => true,
            'vora_view_dashboard' => true,
            'vora_view_tours' => true,
            'vora_view_bookings' => true,
            'vora_update_bookings' => true,
            'vora_view_customers' => true,
            'vora_view_payments' => true,
            'vora_view_support' => true,
            'vora_manage_support' => true,
            'vora_view_reports' => true,
        ]);
    }

    public static function register_menu(): void {
        add_menu_page(
            'VORA Admin', 'VORA Admin', 'vora_view_dashboard',
            'vora-admin', [self::class, 'render_dashboard'],
            'dashicons-admin-site-alt3', 3
        );
    }

    public static function register_routes(): void {
        register_rest_route(self::REST_NS, '/overview', [
            'methods' => WP_REST_Server::READABLE,
            'callback' => [self::class, 'overview'],
            'permission_callback' => static function () {
                return current_user_can('vora_view_dashboard')
                    && wp_verify_nonce(
                        (string) ($_SERVER['HTTP_X_WP_NONCE'] ?? ''),
                        'wp_rest'
                    );
            },
        ]);
    }

    private static function config_ready(): bool {
        return defined('VORA_ADMIN_EDGE_FUNCTION_URL')
            && defined('VORA_ADMIN_SIGNING_SECRET')
            && VORA_ADMIN_EDGE_FUNCTION_URL
            && strlen((string) VORA_ADMIN_SIGNING_SECRET) >= 32;
    }

    private static function b64url(string $value): string {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }

    private static function make_token(string $action): string {
        $user = wp_get_current_user();
        $roles = (array) $user->roles;
        $role = in_array('administrator', $roles, true) ? 'admin'
            : (in_array('vora_staff', $roles, true) ? 'staff' : 'none');

        $now = time();
        $header = self::b64url(wp_json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
        $payload = self::b64url(wp_json_encode([
            'iss' => 'vora-wordpress-admin',
            'aud' => 'vora-supabase-admin',
            'sub' => (string) $user->ID,
            'wp_role' => $role,
            'action' => $action,
            'iat' => $now,
            'exp' => $now + 60,
        ]));
        $unsigned = $header . '.' . $payload;
        $signature = hash_hmac('sha256', $unsigned, (string) VORA_ADMIN_SIGNING_SECRET, true);
        return $unsigned . '.' . self::b64url($signature);
    }

    public static function overview(WP_REST_Request $request): WP_REST_Response {
        if (!self::config_ready()) {
            return new WP_REST_Response(['message' => 'VORA Admin server configuration is incomplete.'], 503);
        }

        $response = wp_remote_post((string) VORA_ADMIN_EDGE_FUNCTION_URL, [
            'timeout' => 15,
            'headers' => [
                'Content-Type' => 'application/json',
                'Authorization' => 'Bearer ' . self::make_token('overview'),
            ],
            'body' => wp_json_encode(['action' => 'overview']),
        ]);

        if (is_wp_error($response)) {
            error_log('[VORA Admin] Edge Function request failed: ' . $response->get_error_message());
            return new WP_REST_Response(['message' => 'Could not reach the VORA data service.'], 502);
        }

        $status = (int) wp_remote_retrieve_response_code($response);
        $body = json_decode(wp_remote_retrieve_body($response), true);
        if ($status < 200 || $status >= 300 || !is_array($body)) {
            error_log('[VORA Admin] Edge Function returned HTTP ' . $status);
            return new WP_REST_Response(['message' => 'VORA data service returned an error.'], 502);
        }

        return new WP_REST_Response($body, 200);
    }

    public static function render_dashboard(): void {
        if (!current_user_can('vora_view_dashboard')) { return; }
        $endpoint = esc_url_raw(rest_url(self::REST_NS . '/overview'));
        $nonce = wp_create_nonce('wp_rest');
        ?>
        <div class="wrap">
            <h1>VORA Admin</h1>
            <p>Read-only connection check for the VORA operations database.</p>
            <div id="vora-admin-status" class="notice notice-info inline"><p>Loading overview…</p></div>
            <div id="vora-admin-overview"></div>
        </div>
        <script>
        (function () {
            const status = document.getElementById('vora-admin-status');
            const output = document.getElementById('vora-admin-overview');
            fetch(<?php echo wp_json_encode($endpoint); ?>, {
                credentials: 'same-origin',
                headers: { 'X-WP-Nonce': <?php echo wp_json_encode($nonce); ?> }
            })
            .then(async response => {
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || 'Request failed');
                return data;
            })
            .then(data => {
                status.className = 'notice notice-success inline';
                status.innerHTML = '<p>Connected to VORA Supabase.</p>';
                const labels = {
                    tours: 'Tours', bookings: 'Bookings', profiles: 'Customers',
                    payments: 'Payments', support_requests: 'Support requests',
                    travel_support_requests: 'Travel support', guide_service_requests: 'Guide requests'
                };
                const table = document.createElement('table');
                table.className = 'widefat striped';
                table.innerHTML = '<thead><tr><th>Data group</th><th>Records</th></tr></thead>';
                const body = document.createElement('tbody');
                Object.entries(labels).forEach(([key, label]) => {
                    const row = document.createElement('tr');
                    const name = document.createElement('td');
                    const count = document.createElement('td');
                    name.textContent = label;
                    count.textContent = String(data.counts?.[key] ?? '—');
                    row.append(name, count);
                    body.append(row);
                });
                table.append(body);
                output.replaceChildren(table);
            })
            .catch(error => {
                status.className = 'notice notice-error inline';
                status.textContent = error.message || 'Unable to load VORA overview.';
            });
        })();
        </script>
        <?php
    }
}

VORA_Admin_Bridge::boot();
