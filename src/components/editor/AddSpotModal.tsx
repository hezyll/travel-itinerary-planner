import React, { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { getCategoryOptions } from '../../utils/categoryConfig';
import type { Spot, SpotCategory } from '../../types/itinerary';

interface AddSpotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (spot: Spot) => void;
  editingSpot?: Spot | null;
}

export function AddSpotModal({ isOpen, onClose, onSave, editingSpot }: AddSpotModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SpotCategory>('sightseeing');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [memo, setMemo] = useState('');

  const categoryOptions = getCategoryOptions();

  useEffect(() => {
    if (editingSpot) {
      setName(editingSpot.name);
      setCategory(editingSpot.category);
      setStartTime(editingSpot.startTime || '');
      setEndTime(editingSpot.endTime || '');
      setMemo(editingSpot.memo || '');
    } else {
      setName('');
      setCategory('sightseeing');
      setStartTime('');
      setEndTime('');
      setMemo('');
    }
  }, [editingSpot, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('スポット名を入力してください');
      return;
    }

    const spot: Spot = {
      id: editingSpot?.id || `spot-${Date.now()}`,
      name: name.trim(),
      category,
      startTime: startTime || undefined,
      endTime: endTime || undefined,
      memo: memo || undefined,
      order: editingSpot?.order || 0,
    };

    onSave(spot);
    handleClose();
  };

  const handleClose = () => {
    setName('');
    setCategory('sightseeing');
    setStartTime('');
    setEndTime('');
    setMemo('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full bg-white rounded-xl shadow-xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <Dialog.Title className="text-xl font-bold text-gray-900">
              {editingSpot ? 'スポットを編集' : 'スポットを追加'}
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
              label="スポット名"
              value={name}
              onChange={setName}
              placeholder="例: 清水寺"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                カテゴリ <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SpotCategory)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="開始時刻（任意）"
                type="time"
                value={startTime}
                onChange={setStartTime}
              />
              <Input
                label="終了時刻（任意）"
                type="time"
                value={endTime}
                onChange={setEndTime}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                メモ（任意）
              </label>
              <textarea
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="例: 拝観料500円、所要時間1時間"
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="ghost" onClick={handleClose} className="flex-1">
                キャンセル
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                {editingSpot ? '更新' : '追加'}
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}

// Made with Bob
