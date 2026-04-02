import React from 'react';
import { Calendar, MapPin, Trash2, Edit } from 'lucide-react';
import type { Itinerary } from '../../types/itinerary';
import { formatDate, calculateDays } from '../../utils/dateUtils';
import { Button } from '../common/Button';

interface ItineraryCardProps {
  itinerary: Itinerary;
  onEdit: () => void;
  onDelete: () => void;
}

export function ItineraryCard({ itinerary, onEdit, onDelete }: ItineraryCardProps) {
  const days = calculateDays(itinerary.startDate, itinerary.endDate);
  const totalSpots = itinerary.days.reduce((sum, day) => sum + day.spots.length, 0);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`「${itinerary.title}」を削除してもよろしいですか？`)) {
      onDelete();
    }
  };

  return (
    <div
      onClick={onEdit}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer overflow-hidden border border-gray-100"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{itinerary.title}</h3>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{itinerary.destination}</span>
            </div>
          </div>
          <button
            onClick={handleDelete}
            className="text-gray-400 hover:text-red-500 transition-colors p-2"
            aria-label="削除"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>
              {formatDate(itinerary.startDate)} 〜 {formatDate(itinerary.endDate)}
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
              {days}日間
            </span>
            <span className="text-gray-600">
              {totalSpots > 0 ? `${totalSpots}件のスポット` : 'スポットなし'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t border-gray-100">
        <span className="text-xs text-gray-500">
          作成日: {new Date(itinerary.createdAt).toLocaleDateString('ja-JP')}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          className="text-sm px-3 py-1 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1"
        >
          <Edit className="w-4 h-4" />
          編集
        </button>
      </div>
    </div>
  );
}

// Made with Bob
