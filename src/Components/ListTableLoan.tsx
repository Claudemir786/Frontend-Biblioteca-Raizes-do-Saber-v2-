import type { Loan } from "../Services/loanService"

type Props = {
    loans:Loan[];
}

const ListTableLoan = ({loans}:Props) => {
    
  return (
    <div>
         <table>
            <thead>
              <tr>
                  <th>Livro</th>
                  <th>Data do empréstimo</th>
                  <th>Status</th>
              </tr>
            </thead>

            <tbody>

                {loans.map((loan)=>(
                    <tr key={loan.id}>
                        <td>{loan.title}</td>
                        <td>{new Date(loan.loan_date).toLocaleDateString("pt-BR",{timeZone:"UTC"})}</td>
                        <td>{loan.status === "pending" ? "pendente":"confirmado"}</td>
                    </tr>
                ))}
              
            </tbody>
          </table>
    </div>
  )
}

export default ListTableLoan