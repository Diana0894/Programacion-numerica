export default class Cl_vIntegracion {
    constructor() {
        this.controlador = null;
        this.btnCalcular = null;
        this.divResultado = null;
        this.canvasGrafico = null;
        this.inputN = null;
        this.selectMetodo = null;
        this.grafico = null;
        this.btnCalcular = document.getElementById("btnCalcular");
        this.divResultado = document.getElementById("resultado");
        this.canvasGrafico = document.getElementById("grafico");
        this.inputN = document.getElementById("subintervalosN");
        this.selectMetodo = document.getElementById("metodo");
    }
    attachEventListeners() {
        if (this.btnCalcular) {
            this.btnCalcular.onclick = () => this.manejarClick();
        }
        if (this.selectMetodo && this.inputN) {
            this.selectMetodo.onchange = () => this.actualizarEstadoN();
            this.actualizarEstadoN();
        }
    }
    actualizarEstadoN() {
        if (!this.selectMetodo || !this.inputN)
            return;
        const metodo = this.selectMetodo.value;
        if (metodo === "trapecioS" || metodo === "simpsonS") {
            this.inputN.disabled = true;
            this.inputN.value = "";
        }
        else {
            this.inputN.disabled = false;
        }
    }
    leerDatosDeEntrada() {
        const fExpr = document.getElementById("funcion").value;
        const a = parseFloat(document.getElementById("limiteA").value);
        const b = parseFloat(document.getElementById("limiteB").value);
        const metodo = document.getElementById("metodo").value;
        let n = NaN;
        if (this.inputN && !this.inputN.disabled && this.inputN.value !== "") {
            n = parseInt(this.inputN.value);
        }
        return { fExpr, a, b, n, metodo };
    }
    mostrarResultado(mensaje, esError = false) {
        if (this.divResultado) {
            this.divResultado.textContent = mensaje;
            this.divResultado.className = esError ? "text-danger" : "text-success";
        }
    }
    generarGrafica(dataPuntos, puntosIntegracion, a, b) {
        if (!this.canvasGrafico)
            return;
        const ctx = this.canvasGrafico.getContext("2d");
        if (!ctx)
            return;
        // Mejorar nitidez
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvasGrafico.getBoundingClientRect();
        this.canvasGrafico.width = rect.width * dpr;
        this.canvasGrafico.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        this.canvasGrafico.style.width = rect.width + 'px';
        this.canvasGrafico.style.height = rect.height + 'px';
        if (this.grafico)
            this.grafico.destroy();
        this.grafico = new window.Chart(ctx, {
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
    limpiarGrafica() {
        if (this.grafico) {
            this.grafico.destroy();
            this.grafico = null;
        }
    }
    manejarClick() {
        if (!this.controlador)
            return;
        const datos = this.leerDatosDeEntrada();
        this.controlador.procesarCalculo(datos);
    }
}
