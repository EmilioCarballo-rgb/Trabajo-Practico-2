import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

export interface Tarea{
    nombre: string
    descripcion?: string
    estado: "pendiente" | "listo" | "en curso"
    fechaVencimiento?: Date
    fechaCreacion: Date 
    dificultad: "baja" | "media" | "alta"
}

let tareas:Tarea[] = []

function preguntar(mensaje: string): Promise<string> {
  return new Promise<string>((resolve) => {
    rl.question(mensaje, (respuesta) => {
      resolve(respuesta);
    });
  });
}

export function agregarTarea(
    titulo: string,
    opciones?: {
        descripcion?: string,
        fechaVencimiento?: Date,
        dificultad?: "baja" | "media" | "alta";
    }
): Tarea {
    const nuevaTarea: Tarea = {
        nombre: titulo,
        descripcion: opciones?.descripcion || "",
        estado: "pendiente",
        fechaCreacion: new Date(),
        dificultad: opciones?.dificultad || "baja"
    }
    tareas.push(nuevaTarea);
    return nuevaTarea;
}

export async function menuAgregarTarea(): Promise<void> {
  const nombre = await preguntar("Ingresá el título: ");
  const descripcion = await preguntar("Ingresá la descripción: ");
  
  console.log("\nDificultad:");
  console.log("1. Baja");
  console.log("2. Media");
  console.log("3. Alta");
  const opcionDificultad = await preguntar("Elegí dificultad: ");
  
  let dificultad: "baja" | "media" | "alta" = "baja";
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
  
  const opciones: {
    descripcion?: string;
    dificultad: "baja" | "media" | "alta";
  } = {
    dificultad: dificultad
  };
  if (descripcion) {
    opciones.descripcion = descripcion;
  }
  const tarea = agregarTarea(nombre, opciones);
  
  console.log("Tarea agregada correctamente");
}

export async function menuVerTareas(): Promise<void> {
  console.log("\nVER TAREAS");
  console.log("1. Todas");
  console.log("2. Pendientes");
  console.log("3. En curso");
  console.log("4. Terminadas");
  console.log("0. Volver");

  const opcion: string = await preguntar("Elegí una opción: ");

  let tareasFiltradas: Tarea[] = [];

  switch (opcion) {
    case "1":
      tareasFiltradas = tareas;
      break;
    case "2":
      tareasFiltradas = tareas.filter((t) => t.estado === "pendiente");
      break;
    case "3":
      tareasFiltradas = tareas.filter((t) => t.estado === "en curso");
      break;
    case "4":
      tareasFiltradas = tareas.filter((t) => t.estado === "listo");
      break;
    case "0":
      return;
    default:
      console.log("Opción inválida.");
      return;
  }

  if (tareasFiltradas.length === 0) {
    console.log("\nNo hay tareas para mostrar.");
  } else {
    console.log("\nTAREAS");
    tareasFiltradas.forEach((tarea, index) => {
      console.log(`${index + 1}. ${tarea.nombre} - Estado: ${tarea.estado} - Dificultad: ${tarea.dificultad}`);
      if (tarea.descripcion) {
        console.log(`   Descripción: ${tarea.descripcion}`);
      }
    });
  }
}

export function buscarTarea(criterio: string): Tarea[] {
  const criterioLower = criterio.toLowerCase();
  return tareas.filter(
    (t) =>
      t.nombre.toLowerCase().includes(criterioLower) ||
      (t.descripcion && t.descripcion.toLowerCase().includes(criterioLower))
  );
}

export async function menuBuscarTarea(): Promise<void> {
  const criterio = await preguntar("Ingresá el texto a buscar: ");
  const resultados = buscarTarea(criterio);
  
  if (resultados.length === 0) {
    console.log("\nNo se encontraron tareas con ese criterio.");
  } else {
    console.log("\nTAREAS ENCONTRADAS:");
    resultados.forEach((tarea, index) => {
      console.log(`${index + 1}. ${tarea.nombre} - Estado: ${tarea.estado} - Dificultad: ${tarea.dificultad}`);
      if (tarea.descripcion) {
        console.log(`   Descripción: ${tarea.descripcion}`);
      }
    });
  }
}

export function eliminarTarea(indice: number): boolean {
  if (indice >= 0 && indice < tareas.length) {
    tareas.splice(indice, 1);
    return true;
  }
  return false;
}

export async function menuEliminarTarea(): Promise<void> {
  if (tareas.length === 0) {
    console.log("\nNo hay tareas para eliminar.");
    return;
  }
  
  console.log("\nTAREAS:");
  tareas.forEach((tarea, index) => {
    console.log(`${index + 1}. ${tarea.nombre} - Estado: ${tarea.estado}`);
  });
  
  const respuesta = await preguntar("\nIngresá el número de tarea a eliminar (0 para cancelar): ");
  const numero = parseInt(respuesta);
  
  if (numero === 0) {
    console.log("Operación cancelada.");
    return;
  }
  
  if (eliminarTarea(numero - 1)) {
    console.log("Tarea eliminada correctamente.");
  } else {
    console.log("Número de tarea inválido.");
  }
}

export function salir(): void {
  console.log("\n¡Chaaaauuuu!");
  rl.close();
  process.exit(0);
}



