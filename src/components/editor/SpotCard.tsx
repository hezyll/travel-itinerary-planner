import React from 'react';
import { GripVertical, Edit, Trash2, Clock } from 'lucide-react';
import type { Spot } from '../../types/itinerary';
import { CategoryBadge } from '../common/CategoryBadge';

interface SpotCardProps {
  spot: Spot;
  onEdit: () => void;
  onDelete: () => void;
  isDragging?: boolean;
}

export function SpotCard({ spot, onEdit, onDelete, isDragging = false }: SpotCardProps) {
  const handleDelete = () => {
    if (window.confirm(`「${spot.name}」を削除してもよろしいですか？`)) {
      onDelete();
    }
  };

  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 p-4 transition-all ${
        isDragging ? 'opacity-50 shadow-lg' : 'hover:shadow-md'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 mt-1"
          aria-label="ドラッグして並び替え"
        >
          <GripVertical className="w-5 h-5" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className="font-semibold text-gray-900 text-lg">{spot.name}</h4>
            <div className="flex items-center gap-1">
              <button
                onClick={onEdit}
                className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded transition-colors touch-manipulation"
                aria-label="編集"
              >
                <Edit className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleDelete();
                }}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors touch-manipulation"
                aria-label="削除"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <CategoryBadge category={spot.category} size="sm" />
            {(spot.startTime || spot.endTime) && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>
                  {spot.startTime && spot.endTime
                    ? `${spot.startTime} 〜 ${spot.endTime}`
                    : spot.startTime
                    ? `${spot.startTime} 〜`
                    : `〜 ${spot.endTime}`}
                </span>
              </div>
            )}
          </div>

          {spot.memo && (
            <p className="text-sm text-gray-600 whitespace-pre-wrap mt-2">
              {spot.memo}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// Made with Bob
