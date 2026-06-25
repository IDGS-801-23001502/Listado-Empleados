import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Title } from './components/title/title';
import { List } from './components/list/list';
import { Register } from './components/register/register';
import IEmployee from './interfaces/employee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Title,List,Register],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('list-employees');

  employees: IEmployee[] = [
    { id: 1, nombre: 'Eduardo Contreras', correo: 'eduardo@gmail.com', tel: '477837465', fecha_nacimiento: '2000-03-12', sexo: 'Masculino' },
    { id: 2, nombre: 'Ana Torres', correo: 'ana@gmail.com', tel: '477093615', fecha_nacimiento: '2003-02-10', sexo: 'Femenino' },
    { id: 3, nombre: 'Diana Medina', correo: 'diana@gmail.com', tel: '478937482', fecha_nacimiento: '2002-06-03', sexo: 'Femenino' },
    { id: 4, nombre: 'Fernando Platas', correo: 'fernando@gmail.com', tel: '477029384', fecha_nacimiento: '2006-04-07', sexo: 'Masculino' }
  ];

  private nextId = 5;

  addEmployee(newEmp: Omit<IEmployee, 'id'>): void {
    const employeeWithId: IEmployee = {
      id: this.nextId++,
      ...newEmp
    };
    this.employees = [...this.employees, employeeWithId];
  }

  deleteEmployee(id: number): void {
    this.employees = this.employees.filter(emp => emp.id !== id);
  }
}
