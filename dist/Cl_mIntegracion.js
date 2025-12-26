export default class Cl_mIntegracion {
    constructor({ fExpr, a, b, n }) {
        this._funcion = "";
        this._a = 0;
        this._b = 0;
        this._n = 0;
        this._funcion = fExpr;
        this._a = a;
        this._b = b;
        this._n = n;
    }
    crearFuncion() {
        let expr = this._funcion.replace(/\s+/g, "").replace(/(\d)(x)/gi, "$1*$2").replace(/(x)(\d)/gi, "$1*$2").replace(/\^/g, "**").replace(/\b(sin|cos|tan|exp|log|sqrt|abs)\b/gi, "Math.$1");
        return new Function("x", "return " + expr + ";");
    }
    set funcion(value) {
        this._funcion = value;
    }
    get funcion() {
        return this._funcion;
    }
    set a(value) {
        this._a = value;
    }
    get a() {
        return this._a;
    }
    set b(value) {
        this._b = value;
    }
    get b() {
        return this._b;
    }
    set n(value) {
        this._n = value;
    }
    get n() {
        return this._n;
    }
    trapecioSimple() {
        const f = this.crearFuncion();
        return ((this._b - this._a) / 2) * (f(this._a) + f(this._b));
    }
    simpsonSimple() {
        const f = this.crearFuncion();
        const m = (this._a + this._b) / 2;
        return ((this._b - this._a) / 6) * (f(this._a) + 4 * f(m) + f(this._b));
    }
    trapecioCompuesta() {
        if (this._n <= 1)
            throw new Error("n > 1");
        const f = this.crearFuncion();
        const h = (this._b - this._a) / this._n;
        let suma = f(this._a) + f(this._b);
        for (let i = 1; i < this._n; i++)
            suma += 2 * f(this._a + i * h);
        return (h / 2) * suma;
    }
    simpsonCompuesta() {
        if (this._n <= 1 || this._n % 2 !== 0)
            throw new Error("n par > 1");
        const f = this.crearFuncion();
        const h = (this._b - this._a) / this._n;
        let suma = f(this._a) + f(this._b);
        for (let i = 1; i < this._n; i++)
            suma += (i % 2 === 0 ? 2 : 4) * f(this._a + i * h);
        return (h / 3) * suma;
    }
    getPuntosFuncion() {
        const f = this.crearFuncion();
        const puntos = [];
        const muestras = 200;
        const h = (this._b - this._a) / muestras;
        for (let i = 0; i <= muestras; i++) {
            const x = this._a + i * h;
            puntos.push({ x, y: f(x) });
        }
        return puntos;
    }
    getPuntosIntegracion() {
        const f = this.crearFuncion();
        const puntos = [];
        const n = this._n > 0 ? this._n : 2;
        const h = (this._b - this._a) / n;
        for (let i = 0; i <= n; i++) {
            const x = this._a + i * h;
            puntos.push({ x, y: f(x) });
        }
        return puntos;
    }
}
