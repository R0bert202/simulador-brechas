import { COMPETENCIAS } from './competencias'

// Datos simulados para la demo: cada competencia con un antes y un después
function intento(id, puntaje, fecha, recomendacion) {
  const { rubrica } = COMPETENCIAS.find((c) => c.id === id)
  let resto = puntaje
  const criterios = rubrica.map(({ criterio, puntos }) => {
    const obtenidos = Math.min(puntos, resto)
    resto -= obtenidos
    const falta = obtenidos < puntos ? 'Desarrollar este criterio.' : 'Cumplido.'
    return { criterio, maximo: puntos, puntos: obtenidos, evidencia: '', falta }
  })
  return { competenciaId: id, puntaje, fecha, recomendacion, criterios, respuesta: 'Dato simulado' }
}

export const EJEMPLO = [
  {
    id: 'ejemplo',
    nombre: 'Laura Gómez (ejemplo)',
    cargo: 'Consultora PYME',
    competencias: COMPETENCIAS.map((c) => c.id),
    intentos: [
      intento('objeciones', 25, '2026-12-01T15:00:00Z', 'Pregunta antes de responder.'),
      intento('producto', 35, '2026-12-01T15:10:00Z', 'Relaciona el plan con la necesidad.'),
      intento('digital', 45, '2026-12-01T15:20:00Z', 'Define recordatorios.'),
      intento('objeciones', 85, '2026-12-15T15:00:00Z', 'Cierra con una fecha concreta.'),
      intento('producto', 90, '2026-12-15T15:10:00Z', 'Confirma cobertura por sede.'),
      intento('digital', 70, '2026-12-15T15:20:00Z', 'Mide el resultado semanal.'),
    ],
  },
]
