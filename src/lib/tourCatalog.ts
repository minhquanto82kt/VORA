import { MOCK_TOURS } from '../data/mockTours';
import type { TourPackage } from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

type TourRow = {
  id: string;
  slug: string;
  title: string;
  destination: string;
  duration: string;
  description: string | null;
  image_url: string | null;
  price_per_person: number | string;
  rating: number | string | null;
  review_count: number | null;
  highlights: string[] | null;
  itinerary: unknown[] | null;
  flight_info: Record<string, unknown> | null;
  hotel_info: Record<string, unknown> | null;
  transfer_info: Record<string, unknown> | null;
  guide_info: Record<string, unknown> | null;
  immigration_guide: Record<string, unknown> | null;
};

const SUPPORTED_DESTINATIONS = new Set(['Trung Quốc', 'Nhật Bản', 'Hàn Quốc']);

export type TourCatalogResult = {
  tours: TourPackage[];
  source: 'supabase' | 'fallback';
  message?: string;
};

function mapTourRow(row: TourRow): TourPackage {
  const template = MOCK_TOURS.find((tour) => tour.slug === row.slug);
  // Keep the current detailed itinerary and booking UI compatible while moving
  // catalogue-controlled fields (publication, title, price, rating) to Supabase.
  if (template) {
    return {
      ...template,
      id: row.id,
      slug: row.slug,
      title: row.title,
      destination: row.destination,
      duration: row.duration,
      image: row.image_url || template.image,
      pricePerPerson: Number(row.price_per_person),
      rating: Number(row.rating ?? template.rating),
      reviewCount: row.review_count ?? template.reviewCount,
      tagline: row.description || template.tagline,
      highlights: row.highlights?.length ? row.highlights : template.highlights,
    };
  }

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    destination: row.destination,
    duration: row.duration,
    image: row.image_url || '',
    pricePerPerson: Number(row.price_per_person),
    rating: Number(row.rating ?? 0),
    reviewCount: row.review_count ?? 0,
    tagline: row.description || '',
    highlights: row.highlights || [],
    departureDates: [],
    flight: (row.flight_info || {}) as unknown as TourPackage['flight'],
    hotel: (row.hotel_info || {}) as unknown as TourPackage['hotel'],
    transfer: (row.transfer_info || {}) as unknown as TourPackage['transfer'],
    guide: (row.guide_info || {}) as unknown as TourPackage['guide'],
    itinerary: (row.itinerary || []) as TourPackage['itinerary'],
    immigrationGuide: (row.immigration_guide || {}) as unknown as TourPackage['immigrationGuide'],
  };
}

export async function getTourCatalog(): Promise<TourCatalogResult> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      tours: MOCK_TOURS.filter((tour) => SUPPORTED_DESTINATIONS.has(tour.destination)),
      source: 'fallback',
      message: 'Chưa cấu hình Supabase. Đang hiển thị dữ liệu mẫu.',
    };
  }

  const { data, error } = await supabase
    .from('tours')
    .select('id,slug,title,destination,duration,description,image_url,price_per_person,rating,review_count,highlights,itinerary,flight_info,hotel_info,transfer_info,guide_info,immigration_guide')
    .eq('status', 'published')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Không tải được danh sách tour từ Supabase:', error.message);
    return {
      tours: MOCK_TOURS.filter((tour) => SUPPORTED_DESTINATIONS.has(tour.destination)),
      source: 'fallback',
      message: 'Không kết nối được dữ liệu tour trực tuyến; đang hiển thị dữ liệu mẫu.',
    };
  }

  return {
    tours: ((data || []) as TourRow[])
      .filter((row) => SUPPORTED_DESTINATIONS.has(row.destination))
      .map(mapTourRow),
    source: 'supabase',
    message: data?.length ? undefined : 'Supabase chưa có tour được xuất bản.',
  };
}
