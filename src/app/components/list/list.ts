import { Component, EventEmitter, Input, Output } from '@angular/core';
import IEmployee from '../../interfaces/employee';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  @Input() employeesList: IEmployee[] = [];
  @Output() onDeleteEmployee = new EventEmitter<number>();

  delete(id: number): void {
    this.onDeleteEmployee.emit(id);
  }
}
