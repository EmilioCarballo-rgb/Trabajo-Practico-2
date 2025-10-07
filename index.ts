import { Tarea, agregarTarea, menuAgregarTarea, menuVerTareas, menuBuscarTarea, menuEliminarTarea, salir  } from "./models/tareas";
import promptSync = require('prompt-sync');
const prompt = promptSync();

/*
const nombre = prompt('Por favor, ingresa tu nombre: ');
const edad = prompt('Ingresa tu edad: ');
ts-node index.ts
npx tsx index.ts
*/


(async () => {
  let continuar = true;

  while (continuar) {
      console.log("\nMENU DE TAREAS");
      console.log("1. Agregar tarea");
      console.log("2. Ver tareas");
      console.log("3. Buscar tarea");
      console.log("4. Eliminar tarea");
      console.log("5. Salir");
      
      const opcion: string = prompt("Ingrese una opcion: ").toLocaleLowerCase();
      
      switch (opcion) {
        case "1":
          await menuAgregarTarea();
          break;
        case "2":
          await menuVerTareas();
          break;
        case "3":
          await menuBuscarTarea();
          break;
        case "4":
          await menuEliminarTarea();
          break;
        case "5":
          salir();
          continuar = false;
          break;
        default:
          console.log("Opción inválida.");
      }
    }
})();


