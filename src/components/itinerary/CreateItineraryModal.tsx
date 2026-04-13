import React, { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { useItineraries } from '../../context/ItineraryContext';
import { generateDays, getTodayString } from '../../utils/dateUtils';
import type { Itinerary } from '../../types/itinerary';

interface CreateItineraryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateItineraryModal({ isOpen, onClose }: CreateItineraryModalProps) {
  const { addItinerary } = useItineraries();
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState(getTodayString());
  const [endDate, setEndDate] = useState(getTodayString());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !destination || !startDate || !endDate) {
      alert('すべての項目を入力してください');
      return;
    }

    if (startDate > endDate) {
      alert('終了日は開始日以降の日付を選択してください');
      return;
    }

    const newItinerary: Itinerary = {
      id: `itinerary-${Date.now()}`,
      title,
      destination,
      startDate,
      endDate,
      createdAt: new Date().toISOString(),
      days: generateDays(startDate, endDate),
      memo: '',
      todos: [],
    };

    addItinerary(newItinerary);
    handleClose();
  };

  const handleClose = () => {
    setTitle('');
    setDestination('');
    setStartDate(getTodayString());
    setEndDate(getTodayString());
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full bg-white rounded-xl shadow-xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <Dialog.Title className="text-xl font-bold text-gray-900">
              新しいしおりを作成
            </Dialog.Title>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <Input
              label="タイトル"
              value={title}
              onChange={setTitle}
              placeholder="例: 京都旅行"
              required
            />

            <Input
              label="目的地"
              value={destination}
              onChange={setDestination}
              placeholder="例: 京都"
              required
            />

            <Input
              label="出発日"
              type="date"
              value={startDate}
              onChange={setStartDate}
              required
            />

            <Input
              label="帰着日"
              type="date"
              value={endDate}
              onChange={setEndDate}
              required
            />

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="ghost" onClick={handleClose} className="flex-1">
                キャンセル
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                作成
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}

// Made with Bob
