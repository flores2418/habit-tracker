import { useNavigate } from 'react-router-dom'

function NotFoundPage() {

  const navigate = useNavigate()

  const handleVolver = () => {
    navigate('/')
  }

  return (
    <div className="pagina">
      <h1>404 - Página no encontrada</h1>
      <p>La página que buscas no existe.</p>
      <button onClick={handleVolver}>Volver al inicio</button>
    </div>
  )
}

export default NotFoundPage