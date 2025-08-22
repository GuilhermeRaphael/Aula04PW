import logo from './logo.svg';
import './App.css';
import NovoConteudo from './NovoConteudo';
import NovoConteudo2 from './NovoConteudo2';
import NovoConteudo3 from './NovoConteudo3';
import { useState } from 'react';


function App() {
  
  const [str,setStr] = useState("OI MY FRIEND");

  function handleClick(){
    setStr("OLA MY FRIEND QUE FOI CARREGADO")
  }

  function irYT()
  {
     window.open ("https://github.com/?locale=pt-br")
  }

  function Pag2() {
  window.location.href = "/Pag2";
  }


  return(
    <div className='App'>
      <h1>{str}</h1>
      <NovoConteudo valor = "PARARATIMBUM"></NovoConteudo>
      <NovoConteudo2 valor = "RONQUI"></NovoConteudo2>
      <NovoConteudo3></NovoConteudo3>
      <button onClick={() => handleClick()}>
      CLIQUE NO BOTÃO PARA MUDAR O TExTO
      </button>

      <button onClick={() => irYT()}>IR PRA YT</button>

      <button onClick={() => Pag2()}>Ir para proxima pagina</button>
    </div>
  )
}

export default App;
