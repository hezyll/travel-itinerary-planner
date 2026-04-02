import React, { useState } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import { useItineraries } from '../../context/ItineraryContext';
import { ItineraryCard } from './ItineraryCard';
import { CreateItineraryModal } from './CreateItineraryModal';
import { Button } from '../common/Button';

interface ItineraryListProps {
  onSelectItinerary: (id: string) => void;
}

export function ItineraryList({ onSelectItinerary }: ItineraryListProps) {
  const { itineraries, deleteItinerary } = useItineraries();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">旅のしおり一覧</h2>
        <Button onClick={() => setIsModalOpen(true)} variant="primary">
          <Plus className="w-5 h-5 mr-2" />
          新規作成
        </Button>
      </div>

      {itineraries.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-600 mb-2">
            まだしおりがありません
          </h3>
          <p className="text-gray-500 mb-6">
            新しいしおりを作成して、旅の計画を始めましょう！
          </p>
          <Button onClick={() => setIsModalOpen(true)} variant="primary">
            <Plus className="w-5 h-5 mr-2" />
            最初のしおりを作成
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {itineraries.map((itinerary) => (
            <ItineraryCard
              key={itinerary.id}
              itinerary={itinerary}
              onEdit={() => onSelectItinerary(itinerary.id)}
              onDelete={() => deleteItinerary(itinerary.id)}
            />
          ))}
        </div>
      )}

      <CreateItineraryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

// Made with Bob
