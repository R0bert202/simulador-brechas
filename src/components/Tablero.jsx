import { Bar, BarChart, CartesianGrid, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { COMPETENCIAS, META } from '../data/competencias'

export default function Tablero({ persona }) {
  // Antes = primer intento. Después = último intento (si hay al menos dos)
  const filas = COMPETENCIAS.map((c) => {
    const intentos = persona.intentos.filter((i) => i.competenciaId === c.id)
    const antes = intentos[0]?.puntaje
    const despues = intentos.length > 1 ? intentos.at(-1).puntaje : undefined
    const actual = intentos.at(-1)?.puntaje
    const estado =
      actual === undefined ? 'Sin evaluar'
      : actual >= META ? 'Cerrada'
      : `Faltan ${META - actual} puntos`
    return { nombre: c.nombre, antes, despues, estado, intentos }
  })
  const cerradas = filas.filter((f) => f.estado === 'Cerrada').length

  return (
    <section className="space-y-4 rounded-lg bg-white p-4 shadow">
      <h2 className="font-semibold">
        Avance de {persona.nombre}: {cerradas} de {filas.length} brechas cerradas
      </h2>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={filas}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="nombre" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <ReferenceLine y={META} stroke="#0f172a" strokeDasharray="4 4" label={`Meta ${META}`} />
            <Bar dataKey="antes" name="Antes" fill="#94a3b8" minPointSize={3} />
            <Bar dataKey="despues" name="Después" fill="#b91c1c" minPointSize={3} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ul className="divide-y divide-slate-200">
        {filas.map((f) => (
          <li key={f.nombre} className="py-2">
            <div className="flex justify-between gap-4">
              <span>{f.nombre}</span>
              <span className={f.estado === 'Cerrada' ? 'font-semibold text-green-700' : 'text-slate-600'}>
                {f.estado}
              </span>
            </div>
            {f.intentos.length > 0 && (
              <p className="text-sm text-slate-500">
                Historial: {f.intentos
                  .map((i) => `${new Date(i.fecha).toLocaleDateString('es-CO')}: ${i.puntaje}`)
                  .join(', ')}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}