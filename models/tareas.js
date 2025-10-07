"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.agregarTarea = agregarTarea;
exports.menuAgregarTarea = menuAgregarTarea;
exports.menuVerTareas = menuVerTareas;
exports.buscarTarea = buscarTarea;
exports.menuBuscarTarea = menuBuscarTarea;
exports.eliminarTarea = eliminarTarea;
exports.menuEliminarTarea = menuEliminarTarea;
exports.salir = salir;
var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var tareas = [];
function preguntar(mensaje) {
    return new Promise(function (resolve) {
        rl.question(mensaje, function (respuesta) {
            resolve(respuesta);
        });
    });
}
function agregarTarea(titulo, opciones) {
    var nuevaTarea = {
        nombre: titulo,
        descripcion: (opciones === null || opciones === void 0 ? void 0 : opciones.descripcion) || "",
        estado: "pendiente",
        fechaCreacion: new Date(),
        dificultad: (opciones === null || opciones === void 0 ? void 0 : opciones.dificultad) || "baja"
    };
    tareas.push(nuevaTarea);
    return nuevaTarea;
}
function menuAgregarTarea() {
    return __awaiter(this, void 0, void 0, function () {
        var nombre, descripcion, opcionDificultad, dificultad, opciones, tarea;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, preguntar("Ingresá el título: ")];
                case 1:
                    nombre = _a.sent();
                    return [4 /*yield*/, preguntar("Ingresá la descripción: ")];
                case 2:
                    descripcion = _a.sent();
                    console.log("\nDificultad:");
                    console.log("1. Baja");
                    console.log("2. Media");
                    console.log("3. Alta");
                    return [4 /*yield*/, preguntar("Elegí dificultad: ")];
                case 3:
                    opcionDificultad = _a.sent();
                    dificultad = "baja";
                    switch (opcionDificultad) {
                        case "1":
                            dificultad = "baja";
                            break;
                        case "2":
                            dificultad = "media";
                            break;
                        case "3":
                            dificultad = "alta";
                            break;
                    }
                    opciones = {
                        dificultad: dificultad
                    };
                    if (descripcion) {
                        opciones.descripcion = descripcion;
                    }
                    tarea = agregarTarea(nombre, opciones);
                    console.log("Tarea agregada correctamente");
                    return [2 /*return*/];
            }
        });
    });
}
function menuVerTareas() {
    return __awaiter(this, void 0, void 0, function () {
        var opcion, tareasFiltradas;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("\nVER TAREAS");
                    console.log("1. Todas");
                    console.log("2. Pendientes");
                    console.log("3. En curso");
                    console.log("4. Terminadas");
                    console.log("0. Volver");
                    return [4 /*yield*/, preguntar("Elegí una opción: ")];
                case 1:
                    opcion = _a.sent();
                    tareasFiltradas = [];
                    switch (opcion) {
                        case "1":
                            tareasFiltradas = tareas;
                            break;
                        case "2":
                            tareasFiltradas = tareas.filter(function (t) { return t.estado === "pendiente"; });
                            break;
                        case "3":
                            tareasFiltradas = tareas.filter(function (t) { return t.estado === "en curso"; });
                            break;
                        case "4":
                            tareasFiltradas = tareas.filter(function (t) { return t.estado === "listo"; });
                            break;
                        case "0":
                            return [2 /*return*/];
                        default:
                            console.log("Opción inválida.");
                            return [2 /*return*/];
                    }
                    if (tareasFiltradas.length === 0) {
                        console.log("\nNo hay tareas para mostrar.");
                    }
                    else {
                        console.log("\nTAREAS");
                        tareasFiltradas.forEach(function (tarea, index) {
                            console.log("".concat(index + 1, ". ").concat(tarea.nombre, " - Estado: ").concat(tarea.estado, " - Dificultad: ").concat(tarea.dificultad));
                            if (tarea.descripcion) {
                                console.log("   Descripci\u00F3n: ".concat(tarea.descripcion));
                            }
                        });
                    }
                    return [2 /*return*/];
            }
        });
    });
}
function buscarTarea(criterio) {
    var criterioLower = criterio.toLowerCase();
    return tareas.filter(function (t) {
        return t.nombre.toLowerCase().includes(criterioLower) ||
            (t.descripcion && t.descripcion.toLowerCase().includes(criterioLower));
    });
}
function menuBuscarTarea() {
    return __awaiter(this, void 0, void 0, function () {
        var criterio, resultados;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, preguntar("Ingresá el texto a buscar: ")];
                case 1:
                    criterio = _a.sent();
                    resultados = buscarTarea(criterio);
                    if (resultados.length === 0) {
                        console.log("\nNo se encontraron tareas con ese criterio.");
                    }
                    else {
                        console.log("\nTAREAS ENCONTRADAS:");
                        resultados.forEach(function (tarea, index) {
                            console.log("".concat(index + 1, ". ").concat(tarea.nombre, " - Estado: ").concat(tarea.estado, " - Dificultad: ").concat(tarea.dificultad));
                            if (tarea.descripcion) {
                                console.log("   Descripci\u00F3n: ".concat(tarea.descripcion));
                            }
                        });
                    }
                    return [2 /*return*/];
            }
        });
    });
}
function eliminarTarea(indice) {
    if (indice >= 0 && indice < tareas.length) {
        tareas.splice(indice, 1);
        return true;
    }
    return false;
}
function menuEliminarTarea() {
    return __awaiter(this, void 0, void 0, function () {
        var respuesta, numero;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (tareas.length === 0) {
                        console.log("\nNo hay tareas para eliminar.");
                        return [2 /*return*/];
                    }
                    console.log("\nTAREAS:");
                    tareas.forEach(function (tarea, index) {
                        console.log("".concat(index + 1, ". ").concat(tarea.nombre, " - Estado: ").concat(tarea.estado));
                    });
                    return [4 /*yield*/, preguntar("\nIngresá el número de tarea a eliminar (0 para cancelar): ")];
                case 1:
                    respuesta = _a.sent();
                    numero = parseInt(respuesta);
                    if (numero === 0) {
                        console.log("Operación cancelada.");
                        return [2 /*return*/];
                    }
                    if (eliminarTarea(numero - 1)) {
                        console.log("Tarea eliminada correctamente.");
                    }
                    else {
                        console.log("Número de tarea inválido.");
                    }
                    return [2 /*return*/];
            }
        });
    });
}
function salir() {
    console.log("\n¡Hasta luego!");
    rl.close();
    process.exit(0);
}
