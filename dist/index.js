import Cl_mIntegracion from "./Cl_mIntegracion.js";
import Cl_vIntegracion from "./Cl_vIntegracion.js";
import Cl_controlador from "./Cl_controlador.js";
const vista = new Cl_vIntegracion();
const modelo = new Cl_mIntegracion({ fExpr: "x*x", a: 0, b: 1, n: 10 });
new Cl_controlador(modelo, vista);
