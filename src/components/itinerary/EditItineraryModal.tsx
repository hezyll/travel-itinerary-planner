import React, { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { useItineraries } from '../../context/ItineraryContext';
import { generateDays } from '../../utils/dateUtils';
import type { Itinerary } from '../../types/itinerary';

interface EditItineraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  itinerary: Itinerary;
}

export function EditItineraryModal({ isOpen, onClose, itinerary }: EditItineraryModalProps) {
  const { updateItinerary } = useItineraries();
  const [title, setTitle] = useState(itinerary.title);
  const [destination, setDestination] = useState(itinerary.destination);
  const [startDate, setStartDate] = useState(itinerary.startDate);
  const [endDate, setEndDate] = useState(itinerary.endDate);

  useEffect(() => {
    if (isOpen) {
      setTitle(itinerary.title);
      setDestination(itinerary.destination);
      setStartDate(itinerary.startDate);
      setEndDate(itinerary.endDate);
    }
  }, [isOpen, itinerary]);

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

    // 日程が変更された場合、日程を再生成
    const daysChanged = startDate !== itinerary.startDate || endDate !== itinerary.endDate;
    let updatedDays = itinerary.days;

    if (daysChanged) {
      const newDays = generateDays(startDate, endDate);
      // 既存のスポットを可能な限り保持
      updatedDays = newDays.map((newDay, index) => {
        const existingDay = itinerary.days[index];
        return existingDay
          ? { ...newDay, spots: existingDay.spots }
          : newDay;
      });
    }

    const updatedItinerary: Itinerary = {
      ...itinerary,
      title,
      destination,
      startDate,
      endDate,
      days: updatedDays,
      memo: itinerary.memo || '',
      todos: itinerary.todos || [],
    };

    updateItinerary(updatedItinerary);
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full bg-white rounded-xl shadow-xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <Dialog.Title className="text-xl font-bold text-gray-900">
              しおりを編集
            </Dialog.Title>
            <button
              onClick={onClose}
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

            {(startDate !== itinerary.startDate || endDate !== itinerary.endDate) && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-800">
                  ⚠️ 日程を変更すると、日数が変わる場合があります。既存のスポットは可能な限り保持されます。
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="ghost" onClick={onClose} className="flex-1">
                キャンセル
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                更新
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}

// Made with Bob
