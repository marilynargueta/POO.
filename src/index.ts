class POO {
    codigo:string;
    nombre:string;
    edad:number;
    laboratorio:number;
    parcial:number;

    constructor(codigo:string, nombre:string, edad:number, laboratorio:number, parcial:number) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.edad = edad;
        this.laboratorio = laboratorio;
        this.parcial = parcial;
    }

public mostrarDatos():void {
    console.log("El estudiante: " + this.nombre);
    console.log("codigo: " + this.codigo);
    console.log("Tiene las siguientes notas - Laboratorio: " + this.laboratorio + " Parcial: " + this.parcial);

}

public mostrarNotas():void {
    console.log("Laboratorio: " + this.laboratorio + " Parcial: " + this.parcial);


}

}

class Redes {
  L1: number = 10;
  L2: number = 9;
  L3: number = 10;

  P1: number = 9;
  P2: number = 10;
  P3: number = 10;

public mostrarNotaFinal (): void {

    const promedioLab = (this.L1 + this.L2 + this.L3) / 3;
    const promedioParcial = (this.P1 + this.P2 + this.P3) / 3;


    const notaLab = promedioLab * 0.60;
    const notaParcial = promedioParcial * 0.40;

    const notaFinal = notaLab + notaParcial;

    console.log("Promedio Laboratorios:", promedioLab);
    console.log("Promedio Parciales:", promedioParcial);
    console.log("Nota Final:", notaFinal);
 

  

  }
}



// objeto instanciado a POO
let codigo = "U20251105";
let estudiante = new POO("U20251105", "Marilyn", 32, 9, 10);
estudiante.mostrarDatos();
estudiante.mostrarNotas();



// objeto instanciado a Redes
let estudiante2 = new Redes();
estudiante2.mostrarNotaFinal();