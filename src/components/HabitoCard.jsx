import { memo } from 'react'

const HabitoCard = memo(({ habito, onCompletar, onEliminar }) => {

  const nombre = habito.nombre
  const completado = habito.completado
  const id = habito.id

  return (
    <div className="habito-card">
      <p>{nombre}</p>
      <button className="btn-completar" onClick={() => onCompletar(id)}>
        {completado ? 'Completado' : 'Pendiente'}
      </button>
      <button className="btn-eliminar" onClick={() => onEliminar(id)}>
        Eliminar
      </button>
    </div>
  )
})

export default HabitoCard