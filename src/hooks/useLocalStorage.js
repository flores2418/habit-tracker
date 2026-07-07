import { useState } from 'react'

function useLocalStorage(clave, valorInicial) {

  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave)
      return guardado !== null ? JSON.parse(guardado) : valorInicial
    } catch {
      return valorInicial
    }
  })

  const guardar = (nuevoValor) => {
    try {
      const valorAGuardar = typeof nuevoValor === 'function' ? nuevoValor(valor) : nuevoValor
      localStorage.setItem(clave, JSON.stringify(valorAGuardar))
      setValor(valorAGuardar)
    } catch {
      console.log('Error al guardar')
    }
  }

  return [valor, guardar]
}

export default useLocalStorage