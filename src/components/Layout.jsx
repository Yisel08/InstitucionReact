import {Outlet} from 'react-router-dom';//importa outlet , que es lugar donde react mostrara la pagina que este activa
import Nav from './Nav';

function Layout () {
  return (
    <div>
      <header>
        <h1>INSTITUCION EDUCATIVA</h1>
      </header>
      <Nav />//muestra el menu en todas las paginas 
      <main>
        <Outlet />//espacio reservado, hace que teact router muestre la pagina correspondiente 
      </main>
    </div>
  )
}

export default Layout;
