import Cl_Estudiante from "./Cl_Estudiante.js";
import Cl_Salon from "./Cl_Salon.js";

const estudiante1: Cl_Estudiante = new Cl_Estudiante("Luis", (16), "M");
const estudiante2: Cl_Estudiante = new Cl_Estudiante("Ana", (19), "F" );
const estudiante3: Cl_Estudiante = new Cl_Estudiante ("maria", (20), "F");
const estudiante4: Cl_Estudiante = new Cl_Estudiante("Carmen", (18), "F");

const salon: Cl_Salon = new Cl_Salon();
salon.procesarEstudiante(estudiante1);
salon.procesarEstudiante(estudiante2);
salon.procesarEstudiante(estudiante3);
salon.procesarEstudiante(estudiante4);

let salida: HTMLElement | null = document.getElementById("salida");
if(salida !==null){
    salida.innerHTML = `Datos de Estudiantes:
     <br> Edad promedio: ${salon.promedio()}
     <br> Nombre del estudiante con mayor edad: ${salon.nomEstMyEd()}
     <br> Porcentaje de mujeres mayores de edad: ${salon.porcMujMyEd()}   
     ` 
}
else {
    console.error("error")
}