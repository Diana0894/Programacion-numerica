import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vIntegracion {
  public controlador: Cl_controlador | null = null;

  private btnCalcular: HTMLButtonElement | null = null;
  private divResultado: HTMLElement | null = null;
  private canvasGrafico: HTMLCanvasElement | null = null;
  private inputN: HTMLInputElement | null = null;
  private selectMetodo: HTMLSelectElement | null = null;
  private grafico: any = null;

  constructor() {
    this.btnCalcular = document.getElementById("btnCalcular") as HTMLButtonElement;
    this.divResultado = document.getElementById("resultado") as HTMLElement;
    this.canvasGrafico = document.getElementById("grafico") as HTMLCanvasElement;
    this.inputN = document.getElementById("subintervalosN") as HTMLInputElement;
    this.selectMetodo = document.getElementById("metodo") as HTMLSelectElement;
  }

  public attachEventListeners(): void {
    if (this.btnCalcular) {
      this.btnCalcular.onclick = () => this.manejarClick();
    }
    if (this.selectMetodo && this.inputN) {
      this.selectMetodo.onchange = () => this.actualizarEstadoN();
      this.actualizarEstadoN();
    }
  }

  private actualizarEstadoN(): void {
    if (!this.selectMetodo || !this.inputN) return;
    const metodo = this.selectMetodo.value;
    if (metodo === "trapecioS" || metodo === "simpsonS") {
      this.inputN.disabled = true;
      this.inputN.value = "";
    } else {
      this.inputN.disabled = false;
    }
  }

  public leerDatosDeEntrada(): { fExpr: string; a: number; b: number; n: number; metodo: string } {
    const fExpr = (document.getElementById("funcion") as HTMLInputElement).value;
    const a = parseFloat((document.getElementById("limiteA") as HTMLInputElement).value);
    const b = parseFloat((document.getElementById("limiteB") as HTMLInputElement).value);
    const metodo = (document.getElementById("metodo") as HTMLSelectElement).value;
    let n = NaN;
    if (this.inputN && !this.inputN.disabled && this.inputN.value !== "") {
      n = parseInt(this.inputN.value);
    }
    return { fExpr, a, b, n, metodo };
  }

  public mostrarResultado(mensaje: string, esError: boolean = false): void {
    if (this.divResultado) {
      this.divResultado.textContent = mensaje;
      this.divResultado.className = esError ? "text-danger" : "text-success";
    }
  }

  public generarGrafica(dataPuntos: { x: number; y: number }[], puntosIntegracion: { x: number; y: number }[], a: number, b: number): void {
    if (!this.canvasGrafico) return;
    const ctx = this.canvasGrafico.getContext("2d");
    if (!ctx) return;

   
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvasGrafico.getBoundingClientRect();
    this.canvasGrafico.width = rect.width * dpr;
    this.canvasGrafico.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    this.canvasGrafico.style.width = rect.width + 'px';
    this.canvasGrafico.style.height = rect.height + 'px';

    if (this.grafico) this.grafico.destroy();

    this.grafico = new (window as any).Chart(ctx, {
      type: "line",
      data: {
        datasets: [
          {
            label: `f(x) en [${a}, ${b}]`,
            data: dataPuntos,
            borderColor: "#5F769A",
            tension: 0.2,
            fill: { target: "origin", above: "rgba(95, 118, 154, 0.3)" }
          },
          {
            label: "Puntos",
            data: puntosIntegracion,
            borderColor: "#3E526D",
            backgroundColor: "#3E526D",
            pointRadius: 6,
            showLine: false,
            type: "scatter"
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          x: { type: "linear", position: "bottom" },
          y: { beginAtZero: false }
        },
        plugins: {
          title: { display: true, text: "Integración" },
          legend: { display: true }
        }
      }
    });
  }

  public limpiarGrafica(): void {
    if (this.grafico) {
      this.grafico.destroy();
      this.grafico = null;
    }
  }

  private manejarClick(): void {
    if (!this.controlador) return;
    const datos = this.leerDatosDeEntrada();
    this.controlador.procesarCalculo(datos);
  }
}
