import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { addTodo } from '../Store/todo.action';

@Component({
  selector: 'app-add-todo',
  templateUrl: './addTodo.component.html',
})
export class AddTodoComponent {
  addTodoTitle: string = '';

  constructor(private store: Store) {}

  onAddTodo() {
    console.log(this.addTodoTitle);
    const trimmed = this.addTodoTitle.trim();
    this.store.dispatch(addTodo({ title: trimmed }));
    this.addTodoTitle = ' ';
  }
}
