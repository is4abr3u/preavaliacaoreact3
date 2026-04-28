import { Link } from 'react-router-dom'
import './style.css'

function Home(){
    return(
        <>
        <h2>Bem vindo ao meu sistema</h2>
        <Link to="/about">
        <button>Go to exercicio 1 page</button>
        </Link>
        </>
    )
}

export default Home