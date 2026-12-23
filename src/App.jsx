import { useEffect, useState } from 'react'
import Registro from './components/Registro'
import Evaluacion from './components/Evaluacion'
import Tablero from './components/Tablero'
import { leerPersonas, guardarPersonas } from './lib/storage'

export default function App() {
  const [personas, setPersonas] = useState(leerPersonas)
  const [activaId, setActivaId] = useState(null)
  const activa = personas.find((p) => p.id === activaId)

  function guardarIntento(intento) {
    setPersonas((lista) =>
      lista.map((p) => (p.id === activaId ? { ...p, intentos: [...p.intentos, intento] } : p)),
    )
  }

  useEffect(() => guardarPersonas(personas), [personas])

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Cierre de brechas de entrenamiento</h1>
      <Registro onRegistrar={(p) => setPersonas([...personas, p])} />
      <section>
        <h2 className="font-semibold">Personas en formación</h2>
        {personas.length === 0 && <p>Aún no hay personas. Registra la primera.</p>}
        <ul className="divide-y divide-slate-200">
          {personas.map((p) => (
            <li key={p.id} className="py-2">
              <button className="underline" onClick={() => setActivaId(p.id)}>
                Evaluar a {p.nombre}, {p.cargo}
              </button>
            </li>
          ))}
        </ul>
      </section>
      {activa && <Evaluacion key={activa.id} persona={activa} onGuardar={guardarIntento} />}
      {activa && <Tablero persona={activa} />}
    </main>
  )
}
