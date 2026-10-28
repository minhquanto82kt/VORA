const chinaImage = 'https://images.unsplash.com/photo-1523281855495-b46cf55b1e7e?auto=format&fit=crop&w=1600&q=85';
import koreaImage from '../assets/images/tour_korea_allinone_1791808434075.jpg';
import japanImage from '../assets/images/tour_japan_allinone_1791808444301.jpg';

/** Photo slides per tour id for detail page carousel */
export const TOUR_GALLERIES: Record<string, string[]> = {
  'tour-china-01': [
    chinaImage,
    'https://images.unsplash.com/photo-1545893835-abaa50cbe628?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1538426450433-707c124b35d8?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1535354358978-ec5fbb2a7e39?auto=format&fit=crop&w=1200&q=80',
  ],
  'tour-korea-02': [
    koreaImage,
    'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1548115184-b4b3b5f0b6b1?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80',
  ],
  'tour-japan-03': [
    japanImage,
    'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=80',
  ],
};
