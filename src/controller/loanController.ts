
import postCreateLoan from "../Services/loanService";


export default async function createLoan(idBook:number,idUser:number):Promise<boolean>{

    try {
        //pegando a data atual
        const date = new Date();
        const todayDate = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");

      
        const result = await postCreateLoan(idBook,idUser,todayDate);
        if(result){

        return true;
        }
        return false;   
       
        
    } catch (error) {
        console.error("Falaha ao tentar criar o empréstimo: ", error);
        return false;
    }

}