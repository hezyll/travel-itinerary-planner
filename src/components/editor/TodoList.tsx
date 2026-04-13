import React, { useState } from 'react';
import { Plus, Trash2, Check, GripVertical } from 'lucide-react';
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
import type { TodoItem } from '../../types/itinerary';
import { Button } from '../common/Button';

interface TodoListProps {
  todos: TodoItem[];
  onAddTodo: (todo: TodoItem) => void;
  onUpdateTodo: (todo: TodoItem) => void;
  onDeleteTodo: (todoId: string) => void;
  onToggleTodo: (todoId: string) => void;
  onReorderTodos: (todos: TodoItem[]) => void;
}

const categoryLabels = {
  reservation: '予約',
  packing: '持ち物',
  other: 'その他',
};

const categoryColors = {
  reservation: 'bg-red-100 text-red-700',
  packing: 'bg-blue-100 text-blue-700',
  other: 'bg-gray-100 text-gray-700',
};

function SortableTodoItem({
  todo,
  onToggle,
  onDelete,
}: {
  todo: TodoItem;
  onToggle: () => void;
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
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <div
        className={`bg-white rounded-lg border border-gray-200 p-3 transition-all ${
          isDragging ? 'opacity-50 shadow-lg' : 'hover:shadow-sm'
        } ${todo.completed ? 'opacity-60' : ''}`}
      >
        <div className="flex items-center gap-3">
          <button
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
            aria-label="ドラッグして並び替え"
          >
            <GripVertical className="w-4 h-4" />
          </button>

          <button
            onClick={onToggle}
            className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors touch-manipulation ${
              todo.completed
                ? 'bg-primary border-primary'
                : 'border-gray-300 hover:border-primary'
            }`}
            aria-label={todo.completed ? 'チェックを外す' : 'チェックする'}
          >
            {todo.completed && <Check className="w-3 h-3 text-white" />}
          </button>

          <div className="flex-1 min-w-0">
            <p
              className={`text-sm ${
                todo.completed
                  ? 'line-through text-gray-500'
                  : 'text-gray-900'
              }`}
            >
              {todo.text}
            </p>
          </div>

          <span
            className={`px-2 py-0.5 rounded text-xs font-medium ${
              categoryColors[todo.category]
            }`}
          >
            {categoryLabels[todo.category]}
          </span>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (window.confirm('このTodoを削除してもよろしいですか？')) {
                onDelete();
              }
            }}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors touch-manipulation"
            aria-label="削除"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function TodoList({
  todos,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onReorderTodos,
}: TodoListProps) {
  const [newTodoText, setNewTodoText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TodoItem['category']>('other');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = todos.findIndex((todo) => todo.id === active.id);
      const newIndex = todos.findIndex((todo) => todo.id === over.id);

      const reorderedTodos = arrayMove(todos, oldIndex, newIndex).map(
        (todo, index) => ({
          ...todo,
          order: index,
        })
      );

      onReorderTodos(reorderedTodos);
    }
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;

    const newTodo: TodoItem = {
      id: `todo-${Date.now()}`,
      text: newTodoText.trim(),
      completed: false,
      category: selectedCategory,
      order: todos.length,
      createdAt: new Date().toISOString(),
    };

    onAddTodo(newTodo);
    setNewTodoText('');
    setSelectedCategory('other');
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Todoリスト ({completedCount}/{todos.length})
        </h3>
      </div>

      {/* Todo追加フォーム */}
      <form onSubmit={handleAddTodo} className="bg-gray-50 rounded-lg p-4">
        <div className="space-y-3">
          <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="新しいTodoを入力..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <div className="flex items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as TodoItem['category'])}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="reservation">予約</option>
              <option value="packing">持ち物</option>
              <option value="other">その他</option>
            </select>
            <Button type="submit" variant="primary" size="sm" className="ml-auto">
              <Plus className="w-4 h-4 mr-1" />
              追加
            </Button>
          </div>
        </div>
      </form>

      {/* Todoリスト */}
      {todos.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-500">まだTodoがありません</p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={todos.map((todo) => todo.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2">
              {todos.map((todo) => (
                <SortableTodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={() => onToggleTodo(todo.id)}
                  onDelete={() => onDeleteTodo(todo.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}

// Made with Bob
