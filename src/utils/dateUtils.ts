import { format, differenceInDays, addDays, parseISO } from 'date-fns';
import { ja } from 'date-fns/locale';
import type { Day } from '../types/itinerary';

// 日付をフォーマット（例: 2024年3月15日）
export const formatDate = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'yyyy年M月d日', { locale: ja });
  } catch {
    return dateString;
  }
};

// 日付をフォーマット（例: 3/15）
export const formatShortDate = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'M/d');
  } catch {
    return dateString;
  }
};

// 曜日を取得（例: 月）
export const getDayOfWeek = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'E', { locale: ja });
  } catch {
    return '';
  }
};

// 期間の日数を計算
export const calculateDays = (startDate: string, endDate: string): number => {
  try {
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    return differenceInDays(end, start) + 1;
  } catch {
    return 0;
  }
};

// 日程配列を生成
export const generateDays = (startDate: string, endDate: string): Day[] => {
  const days: Day[] = [];
  const totalDays = calculateDays(startDate, endDate);

  for (let i = 0; i < totalDays; i++) {
    const date = addDays(parseISO(startDate), i);
    days.push({
      id: `day-${i + 1}`,
      date: format(date, 'yyyy-MM-dd'),
      dayNumber: i + 1,
      spots: [],
    });
  }

  return days;
};

// 今日の日付を取得（YYYY-MM-DD形式）
export const getTodayString = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};

// Made with Bob
