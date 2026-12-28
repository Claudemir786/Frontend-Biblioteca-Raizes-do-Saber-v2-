import { Link } from "react-router-dom"
import HeaderUser from "../../Components/HeaderUser"
import { useContext, useEffect, useState } from "react"
import { userLoans } from "../../controller/loanController";
import type { Loan } from "../../Services/loanService";
import { UserContext } from "../../Context/UserContext";
import ListTableLoan from "../../Components/ListTableLoan";



function UserLoans() {

  const [findedLoans,setFindedLoans] = useState<boolean>(false)//controla a lista de empréstimos que podem ser renderizadas
  const [listLoan,setListLoan] = useState<Loan[]>([]);//lista de empréstimos que sera renderizado
  const [nameUser,setName] = useState<string>("")
  const context = useContext(UserContext);

  if(!context)throw new Error("User context não encontrado");

  useEffect(()=>{
    const{id,name} = context;
    if(id && name){
      setName(name);
      handleLoans(id);
    }
   
  },[])

  async function handleLoans(userId:number):Promise<void>{
    
    const loans = await userLoans(userId);

    if(!loans){
      console.warn("não foram encontrados empréstimos");     
    }else{
      setListLoan(loans);
      setFindedLoans(true);
    }
  }





  return (
    
    <div>

        {/*Cabeçalho */}
        <HeaderUser
          name={nameUser}
          namePage="Meus Empréstimos"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>}
        />

        {/*Titulo */}
        <div>
          <p>Sua estante</p>
          <h2>Meus empréstimos</h2>
          <p>Acompanhe prazos,retiradas e todos os livros que estão com você</p>
        </div>

        {/*se tiverem empréstimos validos na conta do usuário */}
        {findedLoans ?(
          <ListTableLoan loans={listLoan}/>
        ):(
          <div>
            <h3>Não há empréstimos registrados</h3>
          </div>
        )}
       

      

        {/*Local de retirada */}
        <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
            </div>

            <div>
                <p>Local de retirada</p>
                <p>Biblioteca Central - Balcão de empréstimos</p>
                <p>Rua das Palmeiras,55 - Centro</p>
            </div>
        </div>

        {/*botão que leva para a pagina de histórico de empréstimos */}
        <Link to={"/historic"}>Ver empréstimos antigos</Link>
    </div>
  )
}

export default UserLoans