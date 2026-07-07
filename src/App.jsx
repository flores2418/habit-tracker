import { useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'
import InicioPage from './pages/InicioPage'
import AgregarPage from './pages/AgregarPage'
import NotFoundPage from './pages/NotFoundPage'
import ProgresoPage from './pages/ProgresoPage'
import Navbar from './components/Navbar'
import useLocalStorage from './hooks/useLocalStorage'
import { HabitosContext } from './context/HabitosContext'
import './App.css'

function App() {

  const [habitos, setHabitos] = useLocalStorage('habitos', [])

  const agregarHabito = useCallback((nombre) => {
    const nuevoHabito = {
      id: Date.now(),
      nombre: nombre,
      completado: false
    }
    setHabitos((prev) => [...prev, nuevoHabito])
  }, [setHabitos])

  const eliminarHabito = useCallback((id) => {
    setHabitos((prev) => prev.filter((habito) => habito.id !== id))
  }, [setHabitos])

  const completarHabito = useCallback((id) => {
    setHabitos((prev) => prev.map((habito) =>
      habito.id === id ? { ...habito, completado: !habito.completado } : habito
    ))
  }, [setHabitos])

  return (
    <HabitosContext.Provider value={{ habitos, agregarHabito, eliminarHabito, completarHabito }}>
      <>
        <Navbar />
        <Routes>
          <Route path='/' element={<InicioPage habitos={habitos} onCompletar={completarHabito} onEliminar={eliminarHabito} />} />
          <Route path='/agregar' element={<AgregarPage onAgregar={agregarHabito} />} />
          <Route path='/progreso' element={<ProgresoPage habitos={habitos} />} />
          <Route path='*' element={<NotFoundPage />} />
        </Routes>
      </>
    </HabitosContext.Provider>
  )
}

export default App