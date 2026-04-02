import React from 'react';
import { Tab } from '@headlessui/react';
import type { Day } from '../../types/itinerary';
import { formatShortDate, getDayOfWeek } from '../../utils/dateUtils';

interface DayTabProps {
  days: Day[];
}

export function DayTab({ days }: DayTabProps) {
  return (
    <Tab.List className="flex gap-2 overflow-x-auto pb-2 border-b border-gray-200">
      {days.map((day) => (
        <Tab
          key={day.id}
          className={({ selected }) =>
            `px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              selected
                ? 'bg-primary text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`
          }
        >
          <div className="flex flex-col items-center">
            <span className="font-bold">{day.dayNumber}日目</span>
            <span className="text-xs opacity-90">
              {formatShortDate(day.date)} ({getDayOfWeek(day.date)})
            </span>
            {day.spots.length > 0 && (
              <span className="text-xs mt-1 opacity-75">
                {day.spots.length}件
              </span>
            )}
          </div>
        </Tab>
      ))}
    </Tab.List>
  );
}

// Made with Bob
