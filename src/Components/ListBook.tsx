import type { MouseEvent } from "react";
import type { Book } from "../Services/bookService";
import ButtonDefault from "./ButonDefault";
import createLoan from "../controller/loanController";
import { useNavigate } from "react-router-dom";


{/*componente de renderização de livro */}
    const ListBook = ({url_img,title,author,genre,id,quantity,idUser}:Book)=>{

        const navigation = useNavigate();
        const handleLoan = async(e: MouseEvent<HTMLButtonElement>):Promise<void>=>{
            e.preventDefault();
            console.log("clicou no botão e o id é esse: ", id, idUser);
            if(typeof idUser === 'number'){
                const loan = await createLoan(id,idUser);

                if(loan){
                    console.log("Empréstimo efetuado com sucesso");
                    alert("Empréstimo efetuado");
                    navigation("/user/loans")
                }
            }
           

        }

      return(
         <div>
                {/*div da img */}
                <div>
                  <img src={url_img} alt="capa do livro" />
                </div>
                {/*informaçãoes do livro*/}
                <div>
                  <p>{title}</p>
                  <p>{author}</p>
                  <p>{genre}</p>
                </div>
                {typeof quantity == "number" && quantity > 0 &&(
                     <div>
                  <ButtonDefault 
                    title="Emprestar"
                    onClick={handleLoan}
                  />
                </div>
                )}
               

           </div>
      )
    }

    export default ListBook