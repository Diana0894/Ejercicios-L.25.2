export default class Cl_Estudiante{
    private _nombre:string = "";
    private _edad:number = 0;
    private _sexo:string = "";
    constructor(nombre:string, edad:number, sexo:string){
        this.nombre = nombre;
        this.edad = edad;
        this.sexo = sexo;
    }

    set nombre(nombre:string){
        this._nombre = nombre;
    }

    get nombre():string{
        return this._nombre;
    }

    set edad(edad:number){
        this._edad = +edad;
    }

    get edad():number{
      return this._edad;
    }

    set sexo(sexo:string){
        this._sexo = sexo;
    }

    get sexo():string{
        return this._sexo;
    }
}