import { createReducer } from '@ngrx/store';
import { Todo } from '../models/todoModel';
import { on } from '@ngrx/store';
import { addTodo, deleteTodo, toggleTodo, updateTodo } from './todo.action';

export interface TodoState {
  todos: Todo[];
}

export const initalState: TodoState = {
  todos: [],
};

export const todoReducer = createReducer(
  initalState,
  on(addTodo, (state, { title }) => ({
    ...state,
    todos: [...state.todos, { id: Date.now(), title, completed: false }],
  })),
  on(deleteTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.filter((todo) => todo.id !== id),
  })),
  on(toggleTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  
  })),
  on(updateTodo,(state,{id,title})=>({
    ...state,
  todos:state.todos.map(todo => todo.id === id?{...todo,title}:todo)
  }))
);
