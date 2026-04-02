import type { SpotCategory, CategoryConfig } from '../types/itinerary';

// カテゴリごとの設定（アイコン、色）
export const categoryConfig: Record<SpotCategory, CategoryConfig> = {
  sightseeing: {
    label: '観光',
    color: 'text-sightseeing',
    bgColor: 'bg-sightseeing',
    icon: '🗺️',
  },
  food: {
    label: '食事',
    color: 'text-food',
    bgColor: 'bg-food',
    icon: '🍴',
  },
  stay: {
    label: '宿泊',
    color: 'text-stay',
    bgColor: 'bg-stay',
    icon: '🏨',
  },
  transport: {
    label: '移動',
    color: 'text-transport',
    bgColor: 'bg-transport',
    icon: '🚗',
  },
  other: {
    label: 'その他',
    color: 'text-other',
    bgColor: 'bg-other',
    icon: '📝',
  },
};

// カテゴリの選択肢を取得
export const getCategoryOptions = (): { value: SpotCategory; label: string }[] => {
  return Object.entries(categoryConfig).map(([value, config]) => ({
    value: value as SpotCategory,
    label: `${config.icon} ${config.label}`,
  }));
};

// Made with Bob
