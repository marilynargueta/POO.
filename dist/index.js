"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class POO {
    constructor(codigo, nombre, edad, laboratorio, parcial) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.edad = edad;
        this.laboratorio = laboratorio;
        this.parcial = parcial;
    }
    mostrarDatos() {
        console.log("El estudiante: " + this.nombre);
        console.log("codigo: " + this.codigo);
        console.log("Tiene las siguientes notas - Laboratorio: " + this.laboratorio + " Parcial: " + this.parcial);
    }
    mostrarNotas() {
        console.log("Laboratorio: " + this.laboratorio + " Parcial: " + this.parcial);
    }
}
class Redes {
    constructor() {
        this.L1 = 10;
        this.L2 = 9;
        this.L3 = 10;
        this.P1 = 9;
        this.P2 = 10;
        this.P3 = 10;
    }
    mostrarNotaFinal() {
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
//# sourceMappingURL=index.js.map