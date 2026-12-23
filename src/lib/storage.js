import { EJEMPLO } from '../data/ejemplo'

const CLAVE = 'umc-personas'

export function leerPersonas() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(CLAVE))
    return guardadas?.length ? guardadas : EJEMPLO
  } catch {
    return EJEMPLO
  }
}

export function guardarPersonas(personas) {
  localStorage.setItem(CLAVE, JSON.stringify(personas))
}
