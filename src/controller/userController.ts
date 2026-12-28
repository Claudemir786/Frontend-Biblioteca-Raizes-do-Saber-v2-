import { getInfoUser, postCreateUser, postLogin, type UserLogin, type UserReturn } from "../Services/userService";
import { VerifyEmail, VerifyPassword } from "../Util/ConfirmDataUser"


export async function createUser(name:string,lastName:string,email:string,password:string,confirmPassword:string):Promise<string | boolean>{

     //verifica a senha e email
        const vPassword = VerifyPassword(password);
        const vEmail = VerifyEmail(email);

        if(password != confirmPassword){
            console.error("Senhá não são compatíveis");
            return "Senhas não são iguais";
        }

        if(!vEmail){
            console.error("email inválido")
            
            return "Formato de E-mail inválido"
        }

        if(!vPassword){
            console.error("senha inválida")
            return "Senha inválida\n A Senha deve conter pelo menos um número\nUm caractere especial\n maiuscula e minuscula\nE no minímo 8 caracteres "
        }

        const create = await postCreateUser(name,lastName,email,password);

        if(!create){
            return false;
        }


    return true;
 
}


export async function loginUser(email:string,password:string):Promise<boolean | string | UserLogin>{
    
    const vPassword = VerifyPassword(password);
    const vEmail = VerifyEmail(email);

    if(!vEmail){
        console.error("email inválido")
        
        return "Formato de E-mail inválido"
    }

    if(!vPassword){
        console.error("senha inválida")
        return "Senha inválida\n A Senha deve conter pelo menos um número\nUm caractere especial\n maiuscula e minuscula\nE no minímo 8 caracteres "
    }

    const login:UserLogin | boolean= await postLogin(email,password)

    if(login == false){
        return false;
    }   
    
    if (typeof login === "object" && login !== null && "id" in login.user) {
        
        return login;
    }

    return true;    
}

export async function infoUser(name:string):Promise<UserReturn | null>{

    const searchUser = await getInfoUser(name);

    //verifica qual usuário retrnado corresponde ao mesmo id salvo
    if(searchUser){
      return searchUser;
    }else{
        return null;
    }

}

