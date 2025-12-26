import Cl_mIntegracion from "./Cl_mIntegracion.js";
import Cl_vIntegracion from "./Cl_vIntegracion.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.vista.controlador = this;
        this.vista.attachEventListeners();
    }
    procesarCalculo(datos) {
        if (datos.fExpr.trim() === "" || isNaN(datos.a) || isNaN(datos.b)) {
            this.vista.mostrarResultado("Error: Ingrese función y límites válidos.", true);
            return;
        }
        try {
            this.modelo.funcion = datos.fExpr;
            this.modelo.a = datos.a;
            this.modelo.b = datos.b;
            let resultado;
            let nombreMetodo;
            switch (datos.metodo) {
                case "trapecioS":
                    this.modelo.n = 1;
                    resultado = this.modelo.trapecioSimple();
                    nombreMetodo = "Trapecio Simple";
                    break;
                case "simpsonS":
                    this.modelo.n = 2;
                    resultado = this.modelo.simpsonSimple();
                    nombreMetodo = "Simpson Simple";
                    break;
                case "trapecioC":
                    if (datos.n <= 1)
                        throw new Error("n > 1");
                    this.modelo.n = datos.n;
                    resultado = this.modelo.trapecioCompuesta();
                    nombreMetodo = `Trapecio compuesta (n=${datos.n})`;
                    break;
                case "simpsonC":
                    if (datos.n <= 1 || datos.n % 2 !== 0)
                        throw new Error("n par > 1");
                    this.modelo.n = datos.n;
                    resultado = this.modelo.simpsonCompuesta();
                    nombreMetodo = `Simpson compuesta (n=${datos.n})`;
                    break;
                default:
                    this.vista.mostrarResultado("Método inválido.", true);
                    return;
            }
            this.vista.mostrarResultado(`${nombreMetodo} | Área ≈ ${resultado.toPrecision(12)}`);
            const puntosFuncion = this.modelo.getPuntosFuncion();
            const puntosEvaluacion = this.modelo.getPuntosIntegracion();
            this.vista.generarGrafica(puntosFuncion, puntosEvaluacion, datos.a, datos.b);
        }
        catch (e) {
            this.vista.mostrarResultado("Error: " + (e instanceof Error ? e.message : String(e)), true);
            this.vista.limpiarGrafica();
        }
    }
}
// Inicialización
const vista = new Cl_vIntegracion();
const modelo = new Cl_mIntegracion({ fExpr: "x*x", a: 0, b: 1, n: 10 });
new Cl_controlador(modelo, vista);
