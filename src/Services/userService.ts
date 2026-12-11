import options, { URL } from "./api";

export type UserLogin={
    success:boolean;
    user:{id:number,name:string, token:string}
}

export async function postCreateUser(name:string,lastName:string,email:string,password:string):Promise<boolean>{

    try {

        const result = await fetch(`${URL}users/create`, {
            method:"POST",
            headers:{"Content-Type": "application/json"},
            body:JSON.stringify({name,lastName,email,password}) 
        })
        
        if(!result.ok)throw new Error("Não foi possível criar usuário na base de dados");

        console.log('Usuário criado com sucesso');
        return true;
        
    } catch (error) {
        console.error("Falha ao criar usuário");
        return false;
    }

}

export async function postLogin(email:string,password:string):Promise<boolean | UserLogin>{
    
    try {
        console.log("Dados que chegaram antes da requisição: ", email, password);
        const result = await fetch(`${URL}users/login`, options("POST",{email, password}))

        if(!result)throw new Error("Falha ao realizar login de usuário");
        console.log("Resultado vindo do backend");
        
        const res:UserLogin = await result.json();

        console.log(`nome:${res.user.name}, id:${res.user.id}, token:${res.user.token}`);
        
        return res;
        
        
    } catch (error) {
        console.error("Falha ao fazer o login de usuário");
        return false;    
    }
}