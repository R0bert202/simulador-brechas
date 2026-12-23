import { useEffect, useState } from 'react'
import Registro from './components/Registro'
import Evaluacion from './components/Evaluacion'
import Tablero from './components/Tablero'
import { leerPersonas, guardarPersonas } from './lib/storage'

const tarjeta = 'rounded-lg bg-white p-4 shadow'

export default function App() {
  const [personas, setPersonas] = useState(leerPersonas)
  const [activaId, setActivaId] = useState(() => personas[0]?.id)
  const activa = personas.find((p) => p.id === activaId)

  useEffect(() => guardarPersonas(personas), [personas])

  function registrar(persona) {
    setPersonas([...personas, persona])
    setActivaId(persona.id)
  }

  function guardarIntento(intento) {
    setPersonas((lista) =>
      lista.map((p) => (p.id === activaId ? { ...p, intentos: [...p.intentos, intento] } : p)),
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-red-700 px-6 py-4 text-white">
        <h1 className="text-2xl font-bold">Cierre de brechas de entrenamiento</h1>
        <p>Evalúa casos con IA y sigue el avance de cada persona.</p>
      </header>
      <main className="mx-auto grid max-w-6xl gap-6 p-4 md:grid-cols-[18rem_1fr]">
        <aside className="space-y-6">
          <section className={tarjeta}>
            <h2 className="mb-2 font-semibold">Personas en formación</h2>
            <ul className="space-y-1">
              {personas.map((p) => (
                <li key={p.id}>
                  <button
                    className={`w-full rounded p-2 text-left ${p.id === activaId ? 'bg-red-50 font-semibold text-red-800' : 'hover:bg-slate-100'}`}
                    onClick={() => setActivaId(p.id)}
                  >
                    {p.nombre}
                    <span className="block text-sm font-normal text-slate-500">{p.cargo}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section className={tarjeta}>
            <h2 className="mb-2 font-semibold">Registrar persona</h2>
            <Registro onRegistrar={registrar} />
          </section>
        </aside>
        {activa && (
          <div className="min-w-0 space-y-6">
            <Tablero persona={activa} />
            <div className={tarjeta}>
              <Evaluacion key={activa.id} persona={activa} onGuardar={guardarIntento} />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}