import { useMemo } from 'react'

function ProgresoPage({ habitos }) {

  const total = useMemo(() => habitos.length, [habitos])

  const completados = useMemo(() => habitos.filter((habito) => habito.completado).length, [habitos])

  const pendientes = useMemo(() => habitos.filter((habito) => !habito.completado).length, [habitos])

  return (
    <div className="pagina">
      <h1>Mi Progreso</h1>
      <div className="progreso-card">
        <p>Total de hábitos: {total}</p>
      </div>
      <div className="progreso-card">
        <p>Completados: {completados}</p>
      </div>
      <div className="progreso-card">
        <p>Pendientes: {pendientes}</p>
      </div>
    </div>
  )
}

export default ProgresoPage