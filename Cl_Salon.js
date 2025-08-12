export default class Cl_Salon {
    constructor() {
        this._contEst = 0;
        this._acumEdad = 0;
        this._contMME = 0;
        this._contMujeres = 0;
        this._auxNombre = " ";
        this._mayor = 0;
    }
    procesarEstudiante(estudiante) {
        // contador de estudiantes
        this._contEst++;
        //acumulador de edades
        this._acumEdad += estudiante.edad;
        //mayor edad
        if (estudiante.edad > this._mayor)
            this._mayor = estudiante.edad;
        this._auxNombre = estudiante.nombre;
        // contador de estudiantes mujeres y mayores de edad 
        if (estudiante.sexo == "F" && estudiante.edad >= 18)
            this._contMME++;
        //else 
        if (estudiante.sexo == "F")
            this._contMujeres++;
    }
    //Edad promedio
    promedio() {
        return this._acumEdad / this._contEst;
    }
    //Estudiante con mayor edad 
    nomEstMyEd() {
        return this._auxNombre;
    }
    porcMujMyEd() {
        if (this._contMujeres > 0)
            return (this._contMME / this._contMujeres) * 100;
        else
            return 0;
    }
}
