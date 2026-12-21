import options, { URL } from "./api";

export default async function postCreateLoan(idBook:number,idUser:number,loanDate:string):Promise<boolean>{
    try {

        const result = await fetch(`${URL}loan/create`, options("POST",{
            id:0,
            idUser,
            idBook,
            loanDate,
            status:"",
            returned:false

        }));

        if(!result.ok)throw new Error("Falha na operação com a api na ciração de um novo empréstimo");
        console.log("Empréstimo concluido com sucesso");

        return true;
        
    } catch (error) {
        console.error("Erro ao se comunicar com api e efetuar o empréstimo: ", error);
        return false;
    }
}