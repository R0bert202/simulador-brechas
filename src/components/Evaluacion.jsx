import { useState } from 'react'
import { COMPETENCIAS, META } from '../data/competencias'

export default function Evaluacion({ persona, onGuardar }) {
  const [id, setId] = useState(COMPETENCIAS[0].id)
  const [respuesta, setRespuesta] = useState('')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const comp = COMPETENCIAS.find((c) => c.id === id)
  const ultimo = persona.intentos.filter((i) => i.competenciaId === id).at(-1)

  async function evaluar() {
    setCargando(true)
    setError('')
    try {
      const r = await fetch('/api/evaluar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ competenciaId: id, respuesta }),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error)
      onGuardar({ ...data, competenciaId: id, respuesta, fecha: new Date().toISOString() })
      setRespuesta('')
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <section className="space-y-3">
      <h2 className="font-semibold">Evaluación de {persona.nombre}</h2>
      <select className="w-full rounded border border-slate-300 p-2" value={id}
        onChange={(e) => setId(e.target.value)} disabled={cargando}>
        {COMPETENCIAS.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
      </select>
      <p>{comp.caso}</p>
      <textarea className="w-full rounded border border-slate-300 p-2" rows="5" maxLength="3000"
        aria-label="Tu respuesta" value={respuesta} onChange={(e) => setRespuesta(e.target.value)} />
      <button className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
        onClick={evaluar} disabled={cargando || !respuesta.trim()}>
        {cargando ? 'Evaluando…' : 'Evaluar respuesta'}
      </button>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {ultimo && (
        <div className="space-y-2">
          <p className="font-bold">
            Último puntaje: {ultimo.puntaje}/100. Brecha {ultimo.puntaje >= META ? 'cerrada' : 'abierta'}
          </p>
          <ul className="space-y-1">
            {ultimo.criterios.map((c) => (
              <li key={c.criterio}>{c.criterio}: {c.puntos}/{c.maximo}. {c.falta}</li>
            ))}
          </ul>
          <p>{ultimo.recomendacion}</p>
        </div>
      )}
    </section>
  )
}
