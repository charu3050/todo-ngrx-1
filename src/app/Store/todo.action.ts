import { createAction } from '@ngrx/store';
import { props } from '@ngrx/store';

export const addTodo = createAction(
  '[Todo] AddTodo',
  props<{ title: string }>()
);

export const deleteTodo = createAction(
  '[todo] DeleteTodo',
  props<{ id: number }>()
);

export const toggleTodo = createAction(
  '[Todo] ToggleTodo',
  props<{ id: number }>()
);

export const updateTodo = createAction(
  '[Todo] UpdateTodo',
  props<{ id: number; title: string }>()
);
