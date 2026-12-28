import options, { optionsGET, URLAPI } from "./api";

export type UserLogin={
    success:boolean;
    user:{id:number,name:string, token:string}
}

export type UserReturn = {
    users:[{
        id:number,
        userName:string,
        lastName:string,
        email:string
    }]
   
}


export async function postCreateUser(name:string,lastName:string,email:string,password:string):Promise<boolean>{

    try {

        const result = await fetch(`${URLAPI}users/create`, {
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
        const result = await fetch(`${URLAPI}users/login`, options("POST",{email, password}))

        if(!result)throw new Error("Falha ao realizar login de usuário");
        console.log("Resultado vindo do backend");
        
        const res:UserLogin = await result.json();
        
        return res;
        
    } catch (error) {
        console.error("Falha ao fazer o login de usuário");
        return false;    
    }
}

export async function getInfoUser(name:string):Promise<UserReturn | null>{
    try {
        console.log("nome enviado: ",name);
        const res = await fetch(`${URLAPI}users/searchUser?name=${name}`, optionsGET());

        if(!res.ok)throw new Error("Falha ao retornar dados do usuário");

        const user:UserReturn = await res.json()
        return user;

    } catch (error) {
        console.error("Falha ao retornar os dados do usuário");
        return null;
    }
}