import ReactDOM from 'react-dom/client'  //permite mostrar la aplicacion en el navegador
import { BrowserRouter } from "react-router-dom"; // importa el enrutador, sin esto no funcionaran las rutas ni navegador
import './index.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById("root")).render(//busca el elemento <div id="root"></div que esta en index,html
  <BrowserRouter>
  <App />//controla la navegacion
  </BrowserRouter>
);
