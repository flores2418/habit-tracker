import { useState } from 'react'

function AgregarPage({ onAgregar }) {

  const [nombre, setNombre] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (nombre.trim() !== '') {
      onAgregar(nombre)
      setNombre('')
    }
  }

  return (
    <div className="pagina">
      <h1>Agregar Hábito</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre del hábito"
        />
        <button type="submit">Guardar</button>
      </form>
    </div>
  )
}

export default AgregarPage