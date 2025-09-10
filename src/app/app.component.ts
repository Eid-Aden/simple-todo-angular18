import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { FormsModule as formsModule } from "@angular/forms";
import { NgFor, NgClass } from "@angular/common";

export interface TodoItem {
  id: number;
  description: string;
  completed: boolean;
}

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, formsModule, NgFor, NgClass],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  todoList: TodoItem[] = [];
  newDescription: string = "";

  addTodo(): void {
    if (this.newDescription.trim() !== "") {
      const newTodoItem: TodoItem = {
        id: Date.now(),
        description: this.newDescription,
        completed: false,
      };
      this.todoList.push(newTodoItem);
      this.newDescription = "";
      console.log(this.todoList);
    }
  }

  togleCompletion(index: number): void {
    this.todoList[index].completed = !this.todoList[index].completed;
    console.log(this.todoList);
  }

  /*  delateTodo(index: number): void {
    this.todoList.splice(index, 1);
    console.log(this.todoList);
  } */

  /* deleteDescription(id: number): void {

  this.todoList= this.todoList.filter(item => item.id !=="" id) ;
}
 */

  deleteDescription(id: number): void {
    this.todoList = this.todoList.filter((item) => item.id !== id);
    console.log(this.todoList);
  }
}
