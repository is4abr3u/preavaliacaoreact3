import './style.css';
import { useState } from 'react';

function exercicio1() {
    const [num1, setNum1] = useState()
    const [num2, setNum2] = useState()
    const [resultado, setResultado] = useState()

    function handlesubmit(event) {
        event.preventDefault();
        console.log(num1, num2)
        setResultado(num1 + num2);
    }
    return (
        <>
        <h2>Some dois números decimais</h2>
        <form onSubmit={handlesubmit}>
            <label>Digite um número decimal</label>
            <input
                type="text"
                value={num1}
                onChange={ (event)=> setNum1(event.target.value) }
            />
            
        </form>

          <p>{resultado}</p>


        </>
    )
}
export default exercicio1


