import useFetch from '../hooks/useFetch'
import HabitoCard from '../components/HabitoCard'

function InicioPage({ habitos, onCompletar, onEliminar }) {

  const { datos, cargando, error } = useFetch('https://api.adviceslip.com/advice')

  const frase = datos ? datos.slip.advice : ''

  return (
    <div className="pagina">
      <h1>Mis Hábitos</h1>

      {cargando && <p>Cargando frase...</p>}
      {error && <p>Error al cargar la frase</p>}
      {frase && <p className="frase">{frase}</p>}

      {habitos.map((habito) => {
        return (
          <HabitoCard
            key={habito.id}
            habito={habito}
            onCompletar={onCompletar}
            onEliminar={onEliminar}
          />
        )
      })}
    </div>
  )
}

export default InicioPage