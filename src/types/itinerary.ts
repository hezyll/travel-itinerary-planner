// カテゴリの型定義
export type SpotCategory = 'sightseeing' | 'food' | 'stay' | 'transport' | 'other';

// スポット（立ち寄り先）の型定義
export interface Spot {
  id: string;
  name: string;
  startTime?: string; // HH:MM形式（任意）
  endTime?: string; // HH:MM形式（任意）
  memo?: string;
  category: SpotCategory;
  order: number;
}

// 日程の型定義
export interface Day {
  id: string;
  date: string; // YYYY-MM-DD形式
  dayNumber: number; // 1日目、2日目...
  spots: Spot[];
}

// Todoアイテムの型定義
export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  category: 'reservation' | 'packing' | 'other'; // 予約、持ち物、その他
  order: number;
  createdAt: string;
}

// しおりの型定義
export interface Itinerary {
  id: string;
  title: string;
  destination: string;
  startDate: string; // YYYY-MM-DD形式
  endDate: string; // YYYY-MM-DD形式
  createdAt: string; // ISO 8601形式
  days: Day[];
  memo?: string; // 旅行全体のメモ
  todos: TodoItem[]; // Todoリスト
}

// カテゴリ設定の型定義
export interface CategoryConfig {
  label: string;
  color: string;
  bgColor: string;
  icon: string;
}

// Context用のアクション型定義
export type ItineraryAction =
  | { type: 'SET_ITINERARIES'; payload: Itinerary[] }
  | { type: 'ADD_ITINERARY'; payload: Itinerary }
  | { type: 'UPDATE_ITINERARY'; payload: Itinerary }
  | { type: 'DELETE_ITINERARY'; payload: string }
  | { type: 'ADD_SPOT'; payload: { itineraryId: string; dayId: string; spot: Spot } }
  | { type: 'UPDATE_SPOT'; payload: { itineraryId: string; dayId: string; spot: Spot } }
  | { type: 'DELETE_SPOT'; payload: { itineraryId: string; dayId: string; spotId: string } }
  | { type: 'REORDER_SPOTS'; payload: { itineraryId: string; dayId: string; spots: Spot[] } }
  | { type: 'UPDATE_MEMO'; payload: { itineraryId: string; memo: string } }
  | { type: 'ADD_TODO'; payload: { itineraryId: string; todo: TodoItem } }
  | { type: 'UPDATE_TODO'; payload: { itineraryId: string; todo: TodoItem } }
  | { type: 'DELETE_TODO'; payload: { itineraryId: string; todoId: string } }
  | { type: 'TOGGLE_TODO'; payload: { itineraryId: string; todoId: string } }
  | { type: 'REORDER_TODOS'; payload: { itineraryId: string; todos: TodoItem[] } };

// Made with Bob
