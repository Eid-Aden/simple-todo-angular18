import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { FormsModule as formsModule } from "@angular/forms";
import { NgFor, NgClass } from "@angular/common";

/**
 * Represents a single task in the todo list.
 */
export interface TodoItem {
  /** Unique ID for the todo item */
  id: number;
  /** Text description of the task */
  description: string;
  /** Whether the task is completed or not */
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
  /** List of all todo items */
  todoList: TodoItem[] = [];

  /** The text input for creating a new todo item */
  newDescription: string = "";

  /**
   * Adds a new todo item to the list.
   * - Checks if the input is not empty.
   * - Creates a new TodoItem with a unique ID and description.
   * - Pushes the new item into the todoList.
   * - Clears the input field afterwards.
   */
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

  /**
   * Toggles the completion state of a todo item.
   * @param index - The index of the todo item in the todoList array
   *
   * If the item is not completed, it becomes completed.
   * If it is already completed, it becomes not completed again.
   */
  togleCompletion(index: number): void {
    this.todoList[index].completed = !this.todoList[index].completed;
    console.log(this.todoList);
  }

  /**
   * Deletes a todo item from the list by its ID.
   * @param id - The unique ID of the todo item to be deleted
   *
   * Uses Array.filter() to create a new list without the matching item.
   * Updates todoList with this new list.
   */
  deleteDescription(id: number): void {
    this.todoList = this.todoList.filter((item) => item.id !== id);
    console.log(this.todoList);
  }
}
