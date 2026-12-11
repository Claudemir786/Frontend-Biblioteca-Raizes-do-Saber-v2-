


export function VerifyEmail(email:string):boolean{

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(validEmail.test(email)){
        console.log("Email válido")
        return true
    }
  
    return false;
}

export function VerifyPassword(password:string):boolean{

    const validPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

    if(validPassword.test(password)){
        
        console.log("senha válida");
        return true;   
    }
    return false;
}