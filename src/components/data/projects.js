import imagen_algoritmo_genetico from "./imagenes_proyectos/algoritmo_genetico.png";
import imagen_dog_api from "./imagenes_proyectos/dog_api.png";
import imagen_fino from "./imagenes_proyectos/fino.png";
import imagen_simplex from "./imagenes_proyectos/simplex.png";
import imagen_regresion from "./imagenes_proyectos/regresion_lineal.png";

export const ProjectData = [
  {
    id: 1,
    title: "Algoritmo Genético",
    about: "Implementación de un algoritmo genético básico para optimización de trayectorias en una malla. Incluye selección por torneo, cruce de un punto y mutación. Proyecto académico para comprender fundamentos de computación evolutiva.",
    tags: ["Python", "Algoritmos Genéticos"],
    demo: "",
    github: "https://github.com/diegocxd/uct-proyectos/tree/main/algoritmo_genetico",
    image: imagen_algoritmo_genetico,
  },
  {
    id: 2,
    title: "Dog API - Consumo de API Externa",
    about: "Aplicación web con Next.js que consume The Dog API para mostrar razas e imágenes. Implementa SSR, manejo de estados de carga/error y componentes reutilizables. Enfoque en buenas prácticas de consumo de APIs REST.",
    tags: ["Next.js", "React", "API REST", "SSR"],
    demo: "",
    github: "https://github.com/diegocxd/uct-proyectos/tree/main/dog-api",
    image: imagen_dog_api,
  },
  {
    id: 3,
    title: "Fino - Gestor de Finanzas Personales",
    about: "Aplicación full-stack (Next.js + MySQL) para control de finanzas: registro de ingresos/gastos, categorías, gráficos de gastos por período y reportes mensuales. Incluye autenticación, validación y diseño responsive.",
    tags: ["Next.js", "React", "MySQL", "Prisma", "Chart.js"],
    demo: "",
    github: "https://github.com/diegocxd/uct-proyectos/tree/main/fino",
    image: imagen_fino,
  },
  {
    id: 4,
    title: "Solver Método Simplex",
    about: "Solucionador de programación lineal (maximización/minimización) mediante método Simplex. Incluye parser matemático para funciones objetivo y restricciones, tabla de iteraciones paso a paso y detección de casos ilimitados/infactibles.",
    tags: ["Python", "Programación Lineal", "Algoritmos"],
    demo: "",
    github: "https://github.com/diegocxd/uct-proyectos/tree/main/metodo_simplex",
    image: imagen_simplex,
  },
  {
    id: 5,
    title: "Regresión Lineal y Múltiple - Análisis Predictivo",
    about: "Pipeline de análisis de datos en R: limpieza y preprocesamiento (valores nulos, outliers por IQR), EDA, selección de variables (correlación, VIF), regresión lineal simple/múltiple, validación cruzada y métricas (R², RMSE, MAE).",
    tags: ["R", "Data Science", "Regresión", "Estadística"],
    demo: "",
    github: "https://github.com/diegocxd/uct-proyectos/tree/main/regresion%20lineal%20y%20multiple",
    image: imagen_regresion,
  },
];