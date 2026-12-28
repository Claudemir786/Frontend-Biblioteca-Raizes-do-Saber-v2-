import options, { URLAPI } from "./api";

export type ResponseLoan={
    success:boolean;
    loans:[{
        id:number;
        title:string;
        user_name:string;
        last_name:string;
        status:string;
        loan_date:string;
    }
    ]
}

export type Loan = {
    id:number;
    title:string;
    user_name?:string;
    last_name?:string;
    status:string;
    loan_date:string;
}

export default async function postCreateLoan(idBook:number,idUser:number,loanDate:string):Promise<boolean>{
    try {

        const result = await fetch(`${URLAPI}loan/create`, options("POST",{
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

export async function LoansUser(userId:number):Promise<null | Loan[]>{

    try {

        const result = await fetch(`${URLAPI}loan/user`, options("POST",{userId}));

        if(!result.ok)throw new Error("Requisição não retornou lista de empréstimos");

        const res:ResponseLoan = await result.json();
        let listLoan:Loan[] = [];

        res.loans.map((loan)=>{
            listLoan.push(loan);
        })

        return listLoan;
        
    } catch (error) {
        console.error("Falha ao retornar emprésstimos ativos do usuário: ", error);
        return null;
    }
}

export async function historicLoanUser(userId:number):Promise<null | Loan[]>{

    try {

        const result = await fetch(`${URLAPI}loan/historic/user/confirmed`, options("POST", {idUser:userId}));

        if(!result.ok)throw new Error("Histórico de empréstimos não retornaram");

        const res:ResponseLoan = await result.json();

        let listLoan:Loan[] = [];

        res.loans.map((loan)=>{
            listLoan.push(loan);
        });

        return listLoan;
        
    } catch (error) {
        console.error("Falha ao buscar histórico de empréstimos do usuário");
        return null;
    }
}