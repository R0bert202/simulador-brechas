export const META = 80

export const COMPETENCIAS = [
  {
    id: 'objeciones',
    nombre: 'Manejo de objeciones',
    caso: 'Un cliente PYME te dice: "Me interesa, pero está muy caro". ¿Qué le respondes?',
    rubrica: [
      { criterio: 'Reconoce la preocupación con empatía', puntos: 25 },
      { criterio: 'Pregunta para entender la objeción', puntos: 25 },
      { criterio: 'Conecta el precio con el valor', puntos: 30 },
      { criterio: 'Propone un siguiente paso', puntos: 20 },
    ],
  },
  {
    id: 'producto',
    nombre: 'Conocimiento de producto',
    caso: 'Una empresa con 3 sedes pregunta qué plan de conectividad le conviene. ¿Cómo lo abordas?',
    rubrica: [
      { criterio: 'Indaga necesidades antes de ofrecer', puntos: 35 },
      { criterio: 'Relaciona características con necesidades', puntos: 35 },
      { criterio: 'No promete lo que no ha confirmado', puntos: 30 },
    ],
  },
  {
    id: 'digital',
    nombre: 'Herramientas digitales',
    caso: 'Debes hacer seguimiento a 40 clientes esta semana. ¿Cómo usarías herramientas digitales?',
    rubrica: [
      { criterio: 'Prioriza los clientes con un criterio claro', puntos: 35 },
      { criterio: 'Registra cada contacto en una herramienta', puntos: 35 },
      { criterio: 'Define recordatorios y medición', puntos: 30 },
    ],
  },
]
