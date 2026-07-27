import { NavLink} from "react-router-dom";//crea enlaces para navegar entre la pagina

function Nav(){
    return(
        <nav>
            <NavLink to="/"className={({ isActive }) => (isActive ? "active" : "")}>Inicio</NavLink>
            <NavLink to="/cursos"className={({ isActive }) => (isActive ? "active" : "")}>Cursos</NavLink>
            <NavLink to="/contacto"className={({ isActive }) => (isActive ? "active" : "")}>Contacto</NavLink>
            <NavLink to="/acercade"className={({ isActive }) => (isActive ? "active" : "")}>Acerca de</NavLink>
        </nav>
    );
}

export default Nav;
