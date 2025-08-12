import Cl_Estudiante from "./Cl_Estudiante.js"

export default class Cl_Salon {
    private _contEst: number =0;
    private _acumEdad : number =0;
    private _contMME: number =0;
    private _contMujeres: number = 0;
    private _auxNombre: string = " ";
    private _mayor: number = 0;
    constructor(){}

    procesarEstudiante(estudiante: Cl_Estudiante):void{

            // contador de estudiantes
              this._contEst++

            //acumulador de edades
            this._acumEdad+= estudiante.edad

            //mayor edad
            if (estudiante.edad > this._mayor)
                this._mayor = estudiante.edad
               this._auxNombre = estudiante.nombre

            // contador de estudiantes mujeres y mayores de edad 
                      if (estudiante.sexo== "F" && estudiante.edad >=18)
                        this._contMME++ 
                        //else 
                          if (estudiante.sexo =="F")
                            this._contMujeres++                 
    }

               //Edad promedio
               promedio(){
                return this._acumEdad/this._contEst;
               }

               //Estudiante con mayor edad 
                       nomEstMyEd(){
                       return this._auxNombre;
                   }
               
                   porcMujMyEd(){
                    if (this._contMujeres > 0)   
                    return (this._contMME/this._contMujeres)*100;
                  else return 0;
                   }
                              
}
