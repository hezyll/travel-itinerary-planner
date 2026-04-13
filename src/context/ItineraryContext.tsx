import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Itinerary, ItineraryAction, Spot, TodoItem } from '../types/itinerary';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface ItineraryContextType {
  itineraries: Itinerary[];
  addItinerary: (itinerary: Itinerary) => void;
  updateItinerary: (itinerary: Itinerary) => void;
  deleteItinerary: (id: string) => void;
  getItinerary: (id: string) => Itinerary | undefined;
  addSpot: (itineraryId: string, dayId: string, spot: Spot) => void;
  updateSpot: (itineraryId: string, dayId: string, spot: Spot) => void;
  deleteSpot: (itineraryId: string, dayId: string, spotId: string) => void;
  reorderSpots: (itineraryId: string, dayId: string, spots: Spot[]) => void;
  updateMemo: (itineraryId: string, memo: string) => void;
  addTodo: (itineraryId: string, todo: TodoItem) => void;
  updateTodo: (itineraryId: string, todo: TodoItem) => void;
  deleteTodo: (itineraryId: string, todoId: string) => void;
  toggleTodo: (itineraryId: string, todoId: string) => void;
  reorderTodos: (itineraryId: string, todos: TodoItem[]) => void;
}

const ItineraryContext = createContext<ItineraryContextType | undefined>(undefined);

// Reducer関数
function itineraryReducer(state: Itinerary[], action: ItineraryAction): Itinerary[] {
  switch (action.type) {
    case 'SET_ITINERARIES':
      return action.payload;

    case 'ADD_ITINERARY':
      return [...state, action.payload];

    case 'UPDATE_ITINERARY':
      return state.map((itinerary) =>
        itinerary.id === action.payload.id ? action.payload : itinerary
      );

    case 'DELETE_ITINERARY':
      return state.filter((itinerary) => itinerary.id !== action.payload);

    case 'ADD_SPOT':
      return state.map((itinerary) => {
        if (itinerary.id !== action.payload.itineraryId) return itinerary;
        return {
          ...itinerary,
          days: itinerary.days.map((day) => {
            if (day.id !== action.payload.dayId) return day;
            return {
              ...day,
              spots: [...day.spots, action.payload.spot],
            };
          }),
        };
      });

    case 'UPDATE_SPOT':
      return state.map((itinerary) => {
        if (itinerary.id !== action.payload.itineraryId) return itinerary;
        return {
          ...itinerary,
          days: itinerary.days.map((day) => {
            if (day.id !== action.payload.dayId) return day;
            return {
              ...day,
              spots: day.spots.map((spot) =>
                spot.id === action.payload.spot.id ? action.payload.spot : spot
              ),
            };
          }),
        };
      });

    case 'DELETE_SPOT':
      return state.map((itinerary) => {
        if (itinerary.id !== action.payload.itineraryId) return itinerary;
        return {
          ...itinerary,
          days: itinerary.days.map((day) => {
            if (day.id !== action.payload.dayId) return day;
            return {
              ...day,
              spots: day.spots.filter((spot) => spot.id !== action.payload.spotId),
            };
          }),
        };
      });

    case 'REORDER_SPOTS':
      return state.map((itinerary) => {
        if (itinerary.id !== action.payload.itineraryId) return itinerary;
        return {
          ...itinerary,
          days: itinerary.days.map((day) => {
            if (day.id !== action.payload.dayId) return day;
            return {
              ...day,
              spots: action.payload.spots,
            };
          }),
        };
      });

    case 'UPDATE_MEMO':
      return state.map((itinerary) =>
        itinerary.id === action.payload.itineraryId
          ? { ...itinerary, memo: action.payload.memo }
          : itinerary
      );

    case 'ADD_TODO':
      return state.map((itinerary) =>
        itinerary.id === action.payload.itineraryId
          ? { ...itinerary, todos: [...itinerary.todos, action.payload.todo] }
          : itinerary
      );

    case 'UPDATE_TODO':
      return state.map((itinerary) =>
        itinerary.id === action.payload.itineraryId
          ? {
              ...itinerary,
              todos: itinerary.todos.map((todo) =>
                todo.id === action.payload.todo.id ? action.payload.todo : todo
              ),
            }
          : itinerary
      );

    case 'DELETE_TODO':
      return state.map((itinerary) =>
        itinerary.id === action.payload.itineraryId
          ? {
              ...itinerary,
              todos: itinerary.todos.filter((todo) => todo.id !== action.payload.todoId),
            }
          : itinerary
      );

    case 'TOGGLE_TODO':
      return state.map((itinerary) =>
        itinerary.id === action.payload.itineraryId
          ? {
              ...itinerary,
              todos: itinerary.todos.map((todo) =>
                todo.id === action.payload.todoId
                  ? { ...todo, completed: !todo.completed }
                  : todo
              ),
            }
          : itinerary
      );

    case 'REORDER_TODOS':
      return state.map((itinerary) =>
        itinerary.id === action.payload.itineraryId
          ? { ...itinerary, todos: action.payload.todos }
          : itinerary
      );

    default:
      return state;
  }
}

// Provider Component
export function ItineraryProvider({ children }: { children: ReactNode }) {
  const [storedItineraries, setStoredItineraries] = useLocalStorage<Itinerary[]>(
    'travel-itineraries',
    []
  );
  const [itineraries, dispatch] = useReducer(itineraryReducer, storedItineraries);

  // localStorageに自動保存
  useEffect(() => {
    setStoredItineraries(itineraries);
  }, [itineraries, setStoredItineraries]);

  const addItinerary = (itinerary: Itinerary) => {
    dispatch({ type: 'ADD_ITINERARY', payload: itinerary });
  };

  const updateItinerary = (itinerary: Itinerary) => {
    dispatch({ type: 'UPDATE_ITINERARY', payload: itinerary });
  };

  const deleteItinerary = (id: string) => {
    dispatch({ type: 'DELETE_ITINERARY', payload: id });
  };

  const getItinerary = (id: string) => {
    return itineraries.find((itinerary) => itinerary.id === id);
  };

  const addSpot = (itineraryId: string, dayId: string, spot: Spot) => {
    dispatch({ type: 'ADD_SPOT', payload: { itineraryId, dayId, spot } });
  };

  const updateSpot = (itineraryId: string, dayId: string, spot: Spot) => {
    dispatch({ type: 'UPDATE_SPOT', payload: { itineraryId, dayId, spot } });
  };

  const deleteSpot = (itineraryId: string, dayId: string, spotId: string) => {
    dispatch({ type: 'DELETE_SPOT', payload: { itineraryId, dayId, spotId } });
  };

  const reorderSpots = (itineraryId: string, dayId: string, spots: Spot[]) => {
    dispatch({ type: 'REORDER_SPOTS', payload: { itineraryId, dayId, spots } });
  };

  const updateMemo = (itineraryId: string, memo: string) => {
    dispatch({ type: 'UPDATE_MEMO', payload: { itineraryId, memo } });
  };

  const addTodo = (itineraryId: string, todo: TodoItem) => {
    dispatch({ type: 'ADD_TODO', payload: { itineraryId, todo } });
  };

  const updateTodo = (itineraryId: string, todo: TodoItem) => {
    dispatch({ type: 'UPDATE_TODO', payload: { itineraryId, todo } });
  };

  const deleteTodo = (itineraryId: string, todoId: string) => {
    dispatch({ type: 'DELETE_TODO', payload: { itineraryId, todoId } });
  };

  const toggleTodo = (itineraryId: string, todoId: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: { itineraryId, todoId } });
  };

  const reorderTodos = (itineraryId: string, todos: TodoItem[]) => {
    dispatch({ type: 'REORDER_TODOS', payload: { itineraryId, todos } });
  };

  const value: ItineraryContextType = {
    itineraries,
    addItinerary,
    updateItinerary,
    deleteItinerary,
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
  };

  return <ItineraryContext.Provider value={value}>{children}</ItineraryContext.Provider>;
}

// カスタムフック
export function useItineraries() {
  const context = useContext(ItineraryContext);
  if (context === undefined) {
    throw new Error('useItineraries must be used within an ItineraryProvider');
  }
  return context;
}

// Made with Bob
