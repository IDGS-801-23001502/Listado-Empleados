export default interface IEmployee{
  id:number;
  nombre:string;
  correo:string;
  tel:string;
  fecha_nacimiento:string;
  sexo:'Masculino' | 'Femenino';
}
