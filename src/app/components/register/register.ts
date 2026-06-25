import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import IEmployee from '../../interfaces/employee';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  @Output()
  onNewEmployee = new EventEmitter<Omit<IEmployee, 'id'>>();

  employeeData = {
    nombre: '',
    correo: '',
    tel: '',
    fecha_nacimiento: '',
    sexo: 'Masculino' as 'Masculino' | 'Femenino'
  };

  submitForm(): void {
    if (!this.employeeData.nombre || !this.employeeData.correo || !this.employeeData.tel || !this.employeeData.fecha_nacimiento) {
      alert('Por favor, rellena todos los campos.');
      return;
    }
    this.onNewEmployee.emit({ ...this.employeeData });

    this.employeeData = {
      nombre: '',
      correo: '',
      tel: '',
      fecha_nacimiento: '',
      sexo: 'Masculino'
    };
  }
}
