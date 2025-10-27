import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Todo } from '../models/todoModel';
import { selectTodos } from '../Store/todo.selector';
import { deleteTodo, toggleTodo, updateTodo } from '../Store/todo.action';

@Component({
  selector: 'app-display-todo',
  templateUrl: './displaytodo.component.html',
})
export class DisplayTodoComponent {
  editId!: number | null;
  editTitle!: string;
  todo$!: Observable<Todo[]>;
  constructor(private store: Store) {
    this.todo$ = this.store.select(selectTodos);
  }

  onDeleteTodo(id: number) {
    this.store.dispatch(deleteTodo({ id: id }));
  }

  onChangeStatus(id: number) {
    this.store.dispatch(toggleTodo({ id: id }));
  }

  onEdit(id: number, title: string) {
    this.editId = id;
    this.editTitle = title;
  }

  onCancel() {
    this.editId = null;
    this.editTitle = ' ';
  }
  onSave(id: number) {
    const editedValue = this.editTitle.trim();
    this.store.dispatch(updateTodo({ id, title: editedValue }));
    this.onCancel();
  }
}
