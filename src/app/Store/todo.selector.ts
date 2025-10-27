import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodoState } from './todo.reducer';

export const selectTodosState = createFeatureSelector<TodoState>('todos');

export const selectTodos = createSelector(
  selectTodosState,
  (state) => state.todos
);
