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
var tareas_1 = require("./models/tareas");
var promptSync = require("prompt-sync");
var prompt = promptSync();
/*
const nombre = prompt('Por favor, ingresa tu nombre: ');
const edad = prompt('Ingresa tu edad: ');
ts-node index.ts
npx tsx index.ts
*/
(function () { return __awaiter(void 0, void 0, void 0, function () {
    var continuar, opcion, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                continuar = true;
                _b.label = 1;
            case 1:
                if (!continuar) return [3 /*break*/, 13];
                console.log("\nMENU DE TAREAS");
                console.log("1. Agregar tarea");
                console.log("2. Ver tareas");
                console.log("3. Buscar tarea");
                console.log("4. Eliminar tarea");
                console.log("5. Salir");
                opcion = prompt("Ingrese una opcion: ").toLocaleLowerCase();
                _a = opcion;
                switch (_a) {
                    case "1": return [3 /*break*/, 2];
                    case "2": return [3 /*break*/, 4];
                    case "3": return [3 /*break*/, 6];
                    case "4": return [3 /*break*/, 8];
                    case "5": return [3 /*break*/, 10];
                }
                return [3 /*break*/, 11];
            case 2: return [4 /*yield*/, (0, tareas_1.menuAgregarTarea)()];
            case 3:
                _b.sent();
                return [3 /*break*/, 12];
            case 4: return [4 /*yield*/, (0, tareas_1.menuVerTareas)()];
            case 5:
                _b.sent();
                return [3 /*break*/, 12];
            case 6: return [4 /*yield*/, (0, tareas_1.menuBuscarTarea)()];
            case 7:
                _b.sent();
                return [3 /*break*/, 12];
            case 8: return [4 /*yield*/, (0, tareas_1.menuEliminarTarea)()];
            case 9:
                _b.sent();
                return [3 /*break*/, 12];
            case 10:
                (0, tareas_1.salir)();
                continuar = false;
                return [3 /*break*/, 12];
            case 11:
                console.log("Opción inválida.");
                _b.label = 12;
            case 12: return [3 /*break*/, 1];
            case 13: return [2 /*return*/];
        }
    });
}); })();
