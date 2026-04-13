import React, { useState } from 'react';
import { Tab } from '@headlessui/react';
import { ArrowLeft, MapPin, Calendar, Edit, FileText, CheckSquare } from 'lucide-react';
import { useItineraries } from '../../context/ItineraryContext';
import { DayTab } from './DayTab';
import { SpotList } from './SpotList';
import { MemoEditor } from './MemoEditor';
import { TodoList } from './TodoList';
import { EditItineraryModal } from '../itinerary/EditItineraryModal';
import { Button } from '../common/Button';
import { formatDate, calculateDays } from '../../utils/dateUtils';
import type { Spot, TodoItem } from '../../types/itinerary';

interface ItineraryEditorProps {
  itineraryId: string;
  onBack: () => void;
}

export function ItineraryEditor({ itineraryId, onBack }: ItineraryEditorProps) {
  const {
    getItinerary,
    addSpot,
    updateSpot,
    deleteSpot,
    reorderSpots,
    updateMemo,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    reorderTodos,
  } = useItineraries();
  const itinerary = getItinerary(itineraryId);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

  if (!itinerary) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 mb-4">しおりが見つかりません</p>
        <Button onClick={onBack} variant="primary">
          一覧に戻る
        </Button>
      </div>
    );
  }

  const days = calculateDays(itinerary.startDate, itinerary.endDate);

  const handleAddSpot = (dayId: string, spot: Spot) => {
    addSpot(itineraryId, dayId, spot);
  };

  const handleUpdateSpot = (dayId: string, spot: Spot) => {
    updateSpot(itineraryId, dayId, spot);
  };

  const handleDeleteSpot = (dayId: string, spotId: string) => {
    deleteSpot(itineraryId, dayId, spotId);
  };

  const handleReorderSpots = (dayId: string, spots: Spot[]) => {
    reorderSpots(itineraryId, dayId, spots);
  };

  const handleSaveMemo = (memo: string) => {
    updateMemo(itineraryId, memo);
  };

  const handleAddTodo = (todo: TodoItem) => {
    addTodo(itineraryId, todo);
  };

  const handleUpdateTodo = (todo: TodoItem) => {
    updateTodo(itineraryId, todo);
  };

  const handleDeleteTodo = (todoId: string) => {
    deleteTodo(itineraryId, todoId);
  };

  const handleToggleTodo = (todoId: string) => {
    toggleTodo(itineraryId, todoId);
  };

  const handleReorderTodos = (todos: TodoItem[]) => {
    reorderTodos(itineraryId, todos);
  };

  const totalDays = itinerary.days.length;
  const incompleteTodos = (itinerary.todos || []).filter((t) => !t.completed).length;

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>一覧に戻る</span>
        </button>

        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-900">{itinerary.title}</h1>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Edit className="w-4 h-4" />
              編集
            </button>
          </div>
          
          <div className="flex flex-wrap gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{itinerary.destination}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>
                {formatDate(itinerary.startDate)} 〜 {formatDate(itinerary.endDate)}
              </span>
            </div>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium text-sm">
              {days}日間
            </span>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
          <div className="border-b border-gray-200 mb-6 -mx-6 px-6 overflow-x-auto">
            <Tab.List className="flex gap-2 min-w-max">
              {itinerary.days.map((day, index) => (
                <Tab
                  key={day.id}
                  className={({ selected }) =>
                    `px-3 py-2 text-sm font-medium rounded-t-lg transition-colors focus:outline-none whitespace-nowrap ${
                      selected
                        ? 'bg-primary text-white'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`
                  }
                >
                  {index + 1}日目
                </Tab>
              ))}
              <Tab
                className={({ selected }) =>
                  `px-3 py-2 text-sm font-medium rounded-t-lg transition-colors focus:outline-none flex items-center gap-1 whitespace-nowrap ${
                    selected
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`
                }
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">メモ</span>
              </Tab>
              <Tab
                className={({ selected }) =>
                  `px-3 py-2 text-sm font-medium rounded-t-lg transition-colors focus:outline-none flex items-center gap-1 whitespace-nowrap ${
                    selected
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`
                }
              >
                <CheckSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Todo</span>
                {incompleteTodos > 0 && (
                  <span className="px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">
                    {incompleteTodos}
                  </span>
                )}
              </Tab>
            </Tab.List>
          </div>
          
          <Tab.Panels>
            {itinerary.days.map((day) => (
              <Tab.Panel key={day.id} className="focus:outline-none">
                <SpotList
                  spots={day.spots}
                  onAddSpot={(spot) => handleAddSpot(day.id, spot)}
                  onUpdateSpot={(spot) => handleUpdateSpot(day.id, spot)}
                  onDeleteSpot={(spotId) => handleDeleteSpot(day.id, spotId)}
                  onReorderSpots={(spots) => handleReorderSpots(day.id, spots)}
                />
              </Tab.Panel>
            ))}
            <Tab.Panel className="focus:outline-none">
              <MemoEditor memo={itinerary.memo || ''} onSave={handleSaveMemo} />
            </Tab.Panel>
            <Tab.Panel className="focus:outline-none">
              <TodoList
                todos={itinerary.todos || []}
                onAddTodo={handleAddTodo}
                onUpdateTodo={handleUpdateTodo}
                onDeleteTodo={handleDeleteTodo}
                onToggleTodo={handleToggleTodo}
                onReorderTodos={handleReorderTodos}
              />
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>

      <EditItineraryModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        itinerary={itinerary}
      />
    </div>
  );
}

// Made with Bob
