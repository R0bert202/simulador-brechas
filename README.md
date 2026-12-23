# Simulador de Cierre de Brechas de Entrenamiento

Prototipo web para evaluar respuestas abiertas con IA y seguir cómo cada persona cierra sus brechas de competencias.

**Aplicación publicada:** https://simulador-brechas.vercel.app

## Qué hace
- Registra personas en formación y les asigna tres competencias.
- Presenta un caso abierto por competencia.
- Evalúa la respuesta con Gemini según una rúbrica y sugiere qué mejorar.
- Muestra un tablero con el antes (primer intento), el después (último intento) y el historial.

La meta es 80 de 100. La persona de ejemplo (Laura Gómez) usa datos simulados.

## Tecnologías
React, Vite, Tailwind CSS, Recharts, función serverless en Vercel, API de Gemini y localStorage.

## Cómo ejecutarlo
Requisitos: Node.js y una clave de Google AI Studio.

```bash
npm install
```

Crea el archivo `.env.local` en la raíz (no se sube al repositorio):

```
GEMINI_KEY=tu_clave
```

```bash
npx vercel dev
```

Para desplegar, agrega `GEMINI_KEY` en las variables de entorno de Vercel. `npm run dev` muestra la interfaz, pero no ejecuta la evaluación.

## Estructura
- `api/evaluar.js`: prompt, llamada a Gemini y cálculo del puntaje.
- `src/data/`: competencias, rúbricas y datos de ejemplo.
- `src/components/`: registro, evaluación y tablero.
- `src/lib/storage.js`: persistencia.

## Decisiones técnicas
- La clave se usa solo en el servidor.
- El total lo calcula el código a partir de los puntos por criterio.
- Se usa `gemini-3.5-flash-lite` por rapidez, con `gemini-3.1-flash-lite` de respaldo ante errores 429 o 503.

## Limitaciones
- Los datos quedan solo en el navegador donde se registran.
- No hay inicio de sesión ni revisión de la nota por un líder.
- La IA puede variar la calificación o equivocarse.
- El endpoint de evaluación no limita el número de solicitudes.

## Uso de asistentes de IA
Usé Claude para planear el proyecto, generar partes del código y depurar errores de configuración y despliegue.
