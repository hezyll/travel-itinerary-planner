import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../common/Button';

interface MemoEditorProps {
  memo: string;
  onSave: (memo: string) => void;
}

export function MemoEditor({ memo, onSave }: MemoEditorProps) {
  const [editingMemo, setEditingMemo] = useState(memo);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setEditingMemo(memo);
    setHasChanges(false);
  }, [memo]);

  const handleChange = (value: string) => {
    setEditingMemo(value);
    setHasChanges(value !== memo);
  };

  const handleSave = () => {
    onSave(editingMemo);
    setHasChanges(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">旅行メモ</h3>
        {hasChanges && (
          <Button onClick={handleSave} variant="primary" size="sm">
            <Save className="w-4 h-4 mr-1" />
            保存
          </Button>
        )}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <textarea
          value={editingMemo}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="旅行に関するメモを自由に記入できます...&#10;&#10;例：&#10;・集合場所や時間&#10;・緊急連絡先&#10;・注意事項&#10;・その他覚えておきたいこと"
          className="w-full min-h-[300px] p-4 resize-y focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {hasChanges && (
        <div className="flex items-center justify-between text-sm text-gray-600 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <span>変更が保存されていません</span>
          <Button onClick={handleSave} variant="primary" size="sm">
            保存する
          </Button>
        </div>
      )}

      <div className="text-xs text-gray-500">
        💡 ヒント: メモは自動的にブラウザに保存されます
      </div>
    </div>
  );
}

// Made with Bob
