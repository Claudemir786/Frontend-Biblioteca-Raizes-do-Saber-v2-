import type { ChangeEvent, MouseEvent } from "react";
import Input from "./Components/Input"
import ButonDefault from "./Components/ButonDefault";

export const App = () => {

  function teste(e:ChangeEvent<HTMLInputElement>){
    e.preventDefault();
    console.log("valor recebido: ", e.target.value)
  }

  function testeBotão(e:MouseEvent<HTMLButtonElement>){
      e.preventDefault();
      console.log("Botão foi clicado")
  }


  return (
    <div>
      <h1>tela inicial</h1>

      {/*Teste de icone*/}
      <Input 
       typeField="text" 
       placeholder="nome" 
       icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="m9 13 2 2 4-4"/></svg>}
       onChange={teste}
       required={true}
      />
      
      {/*Teste de botão*/}
    <ButonDefault title="Teste" colorTitle="blue" backgroundColor="black" onClick={testeBotão}/>
      
    </div>


  )
}
