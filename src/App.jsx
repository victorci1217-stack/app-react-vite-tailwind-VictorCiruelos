import { Children } from "react"
import MiBoton from "./ui/MiBoton"
import Alerta from "./ui/Alerta"
import { useState } from "react"

function App () {

  const[mostrarAlerta, setMostrarAlerta] = useState(false);

  const lanzarAlerta = () => {
    setMostrarAlerta(true);
    setTimeout(() => setMostrarAlerta(false), 3000);
  };

  return (
    <div className="App">
      <h1 className="font-bold text-xl m-20">MI APLICACION</h1>
      <div className="flex flex-col gap-4 m-4">
      <MiBoton onClick={() => alert("Boton success")} variant="success" size="xl">Success</MiBoton>
      <MiBoton onClick={() => alert("Boton warning")} variant="warning" size="m">Warning</MiBoton>
      <MiBoton onClick={() => alert("Boton error")} variant="error" size="xs">Error</MiBoton>

      <MiBoton onClick={lanzarAlerta} variant='success' size='xl'>Descargar PDF</MiBoton>

      {mostrarAlerta && <Alerta variant='success' titulo='success' icon='success'></Alerta>}
      </div>
    </div>
  )
}

export default App
