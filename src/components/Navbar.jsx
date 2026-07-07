import { NavLink } from "react-router-dom"
function Navbar () {
    return (
        <nav>
            <span>
                MisHabitos
            </span>
            <NavLink to='/'>Inicio</NavLink>
            <NavLink to='/agregar'>Agregar</NavLink>
            <NavLink to='/progreso'>Progreso</NavLink>
        </nav>

    )
}

export default Navbar