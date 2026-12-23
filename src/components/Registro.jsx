import { useState } from 'react'
import { COMPETENCIAS } from '../data/competencias'

const campo = 'w-full rounded border border-slate-300 p-2'

export default function Registro({ onRegistrar }) {
  const [nombre, setNombre] = useState('')
  const [cargo, setCargo] = useState('')

  function enviar(e) {
    e.preventDefault()
    if (!nombre.trim() || !cargo.trim()) return
    onRegistrar({
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      cargo: cargo.trim(),
      competencias: COMPETENCIAS.map((c) => c.id),
      intentos: [],
    })
    setNombre('')
    setCargo('')
  }

  return (
    <form onSubmit={enviar} className="space-y-3">
      <label className="block">
        Nombre
        <input className={campo} value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      </label>
      <label className="block">
        Cargo
        <input className={campo} value={cargo} onChange={(e) => setCargo(e.target.value)} required />
      </label>
      <button className="rounded bg-red-700 px-4 py-2 text-white">Registrar persona</button>
    </form>
  )
}
