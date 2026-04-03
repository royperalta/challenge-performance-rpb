# 🚀 Performance - dummyjson API

![k6](https://img.shields.io/badge/k6-7D64FF?style=for-the-badge&logo=k6&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Performance Testing](https://img.shields.io/badge/Testing-Performance-blue?style=for-the-badge)

Este repositorio contiene una solución de pruebas de carga y rendimiento utilizando **k6** para validar la capacidad de respuesta y estabilidad de los endpoints de `dummyjson.com`.

## 📋 Descripción
El objetivo de este proyecto es simular una carga controlada de transacciones por segundo (TPS) en el flujo de creación de productos, asegurando que el sistema pueda manejar picos de tráfico y autenticación bajo demanda.

## 🛠️ Tecnologías
- **[k6](https://k6.io/)**: Herramienta de pruebas de carga de código abierto.
- **TypeScript**: Mejorado con autocompletado y tipado estático (`@types/k6`).
- **DummyJSON REST API**: API de destino para las simulaciones.

## 🧪 Escenarios de Prueba
La prueba de carga está diseñada para ejecutarse en dos fases secuenciales:

1. **Fase 1 (50 TPS)**:
   - Duración: 1 minuto.
   - Objetivo: Establecer una línea base de rendimiento.
2. **Fase 2 (100 TPS)**:
   - Duración: 1 minuto.
   - Inicio: Al finalizar la Fase 1 (1m).
   - Objetivo: Evaluar el comportamiento bajo el doble de carga inicial.

## ✨ Características del Script
- **Soporte Nativo TypeScript**: k6 v0.57+ ejecuta archivos `.ts` directamente.
- **Autenticación Dinámica**: Obtención de token JWT por cada VU/iteración.
- **Generación de Datos**: Creación de títulos de producto únicos utilizando variables internas de k6 (`__VU`, `__ITER`).
- **Validaciones**: Verificación de códigos de estado HTTP (200/201).
- **Ejecución Controlada**: Uso del ejecutor `constant-arrival-rate` para garantizar un throughput exacto.

## 📂 Estructura del Proyecto
```text
challenge-performance-rpb/
├── k6/
│   └── script.ts      # Script principal (TypeScript)
├── package.json       # Dependencias de desarrollo (Tipos)
└── README.md          # Documentación del proyecto
```

## 🚀 Cómo Empezar

### Prerrequisitos
- Tener instalado **k6**

### Instalación
Clona el repositorio:
```bash
git clone https://github.com/royperalta/challenge-performance-rpb.git
cd challenge-performance-rpb
npm install
```

### Ejecución
Para iniciar las pruebas de rendimiento, ejecuta el siguiente comando:
```bash
k6 run k6/script.ts
```


## 📊 Métricas Analizadas
El script pone especial énfasis en:
- ✅ **Checks**: Porcentaje de solicitudes exitosas.
- ⏱️ **http_req_duration**: Tiempo de respuesta de las peticiones.
- 📉 **http_req_failed**: Tasa de error en las transacciones.
- 🚀 **TPS (Throughput)**: Cantidad de transacciones por segundo procesadas.

### 🔍 Glosario de Tiempos de Respuesta (k6)
Para interpretar correctamente los resultados de `http_req_duration` o cualquier métrica de tiempo, utilizamos los siguientes indicadores:

| Indicador | Significado | Descripción |
| :--- | :--- | :--- |
| **avg** | Average | Promedio aritmético de todos los tiempos de respuesta. |
| **min** | Minimum | El tiempo de respuesta más bajo (el más rápido). |
| **med** | Median | El valor central (mediana). El 50% de las solicitudes fueron más rápidas que esto. |
| **max** | Maximum | El tiempo de respuesta más alto (la solicitud más lenta). |
| **p90** | 90th Percentile | El 90% de las solicitudes se completaron en este tiempo o menos. |
| **p95** | 95th Percentile | El 95% de las solicitudes se completaron en este tiempo o menos. Es un estándar crucial para medir la experiencia de los usuarios con mayor latencia. |
