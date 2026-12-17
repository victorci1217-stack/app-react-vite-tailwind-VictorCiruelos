import { Children } from "react"
import MiBoton from "./ui/MiBoton"

function App () {
  return (
    <div className="App">
      <h1 className='font-bold text-xl m-2'>MI APLICACION</h1>
      <MiBoton variant='error' size='xl'></MiBoton>
      <MiBoton variant='warning' size='s'></MiBoton>
    </div>
  )
}

export default App
