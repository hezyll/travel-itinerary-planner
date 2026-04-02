import React from 'react';
import type { SpotCategory } from '../../types/itinerary';
import { categoryConfig } from '../../utils/categoryConfig';

interface CategoryBadgeProps {
  category: SpotCategory;
  size?: 'sm' | 'md';
}

export function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  
  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${sizeStyles[size]}`}
      style={{
        backgroundColor: `${config.bgColor}20`,
        color: config.bgColor.replace('bg-', '#'),
      }}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </span>
  );
}

// Made with Bob
