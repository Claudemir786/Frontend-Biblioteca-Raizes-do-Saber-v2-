import { useContext, useEffect, useState } from "react"
import HeaderUser from "../../Components/HeaderUser"
import type { Loan } from "../../Services/loanService"
import ListTableLoan from "../../Components/ListTableLoan";
import { UserContext } from "../../Context/UserContext";
import { historicLoanByUser } from "../../controller/loanController";


function HistoricUser() {

  const [findedLoans,setFindedLoans] = useState<boolean>(false)//controla a lista de empréstimos que podem ser renderizadas
  const [listLoans,setListLoans] = useState<Loan[]>([]);
  const [userName,setName] = useState<string>("");
  
  const context = useContext(UserContext);

  if(!context)throw new Error("Context não encontrado");

  useEffect(()=>{

    const{id,name} = context

    if(id && name){
      setName(name);
      handleHistoric(id);
    }

  },[])

  async function handleHistoric(userId:number):Promise<void>{

    const listLoan= await historicLoanByUser(userId);
    
    if(listLoan && listLoan?.length > 0){
        setListLoans(listLoan);
        setFindedLoans(true);
        return;
    }else{
      console.warn("Dados não chegaram na pagína para ser exibidos");
      return;
    }

  }

  return (
    <div>

        {/*Cabeçalho*/}
        <HeaderUser
          name={userName}
          namePage="Histórico"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M12 7v5l4 2"/><path d="M16 8h5V3"/><path d="m21 8-2.3-2.3A9.7 9.7 0 0 0 12 3a9 9 0 1 0 9 9"/></svg>}
        />

         {/*Titulo */}
        <div>
          <p>BOAS LEMBRANÇAS</p>
          <h2>Histórico de empréstimos</h2>
          <p>Os livros que já passaram pelas suas mãos e agora fazem parte da sua história.</p>
        </div>

        {findedLoans ?(
          <ListTableLoan loans={listLoans}/>
        ):(
          <div>
            <h3>não foram encontrados os empréstimos</h3>
          </div>
        )}

    </div>
  )
}

export default HistoricUser