import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus, GripVertical, Edit, Trash2, Clock } from 'lucide-react';
import type { Spot } from '../../types/itinerary';
import { CategoryBadge } from '../common/CategoryBadge';
import { AddSpotModal } from './AddSpotModal';
import { Button } from '../common/Button';

interface SpotListProps {
  spots: Spot[];
  onAddSpot: (spot: Spot) => void;
  onUpdateSpot: (spot: Spot) => void;
  onDeleteSpot: (spotId: string) => void;
  onReorderSpots: (spots: Spot[]) => void;
}

// ソート可能なSpotCardラッパー
function SortableSpotCard({
  spot,
  onEdit,
  onDelete,
}: {
  spot: Spot;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    setActivatorNodeRef,
  } = useSortable({ id: spot.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <div
        className={`bg-white rounded-lg border border-gray-200 p-4 transition-all ${
          isDragging ? 'opacity-50 shadow-lg' : 'hover:shadow-md'
        }`}
      >
        <div className="flex items-start gap-3">
          <button
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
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
                    if (window.confirm(`「${spot.name}」を削除してもよろしいですか？`)) {
                      onDelete();
                    }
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
    </div>
  );
}

export function SpotList({
  spots,
  onAddSpot,
  onUpdateSpot,
  onDeleteSpot,
  onReorderSpots,
}: SpotListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSpot, setEditingSpot] = useState<Spot | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px移動するまでドラッグを開始しない
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = spots.findIndex((spot) => spot.id === active.id);
      const newIndex = spots.findIndex((spot) => spot.id === over.id);

      const reorderedSpots = arrayMove(spots, oldIndex, newIndex).map(
        (spot, index) => ({
          ...spot,
          order: index,
        })
      );

      onReorderSpots(reorderedSpots);
    }
  };

  const handleSaveSpot = (spot: Spot) => {
    if (editingSpot) {
      onUpdateSpot(spot);
    } else {
      onAddSpot({ ...spot, order: spots.length });
    }
    setEditingSpot(null);
  };

  const handleEditSpot = (spot: Spot) => {
    setEditingSpot(spot);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSpot(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          スポット一覧 ({spots.length})
        </h3>
        <Button onClick={() => setIsModalOpen(true)} variant="primary" size="sm">
          <Plus className="w-4 h-4 mr-1" />
          スポット追加
        </Button>
      </div>

      {spots.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">まだスポットがありません</p>
          <Button onClick={() => setIsModalOpen(true)} variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            最初のスポットを追加
          </Button>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={spots.map((spot) => spot.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {spots.map((spot) => (
                <SortableSpotCard
                  key={spot.id}
                  spot={spot}
                  onEdit={() => handleEditSpot(spot)}
                  onDelete={() => onDeleteSpot(spot.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      <AddSpotModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveSpot}
        editingSpot={editingSpot}
      />
    </div>
  );
}

// Made with Bob
