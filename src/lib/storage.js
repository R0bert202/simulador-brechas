const CLAVE = 'umc-personas'

export function leerPersonas() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? []
  } catch {
    return []
  }
}

export function guardarPersonas(personas) {
  localStorage.setItem(CLAVE, JSON.stringify(personas))
}
