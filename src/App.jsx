import './App.css'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'

function App() {

  return (
    <> 
    <Routes>
      <Route path='/' element= {<Home/>}/>
      <Route path='/exercicio1' element= {<exercicio1/>}/>
    </Routes>
    </>
  )
}
export default App
