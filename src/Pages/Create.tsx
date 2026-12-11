import { useState, type ChangeEvent } from "react"
import Input from "../Components/Input"
import Logo from "../Components/Logo"
import { Link, useNavigate } from "react-router-dom"
import ButtonDefault from "../Components/ButonDefault"
import { createUser } from "../controller/userController"


function Create() {

    const [name,setName] = useState<string>("");
    const [lastName,setLastName] = useState<string>("");
    const [email,setEmail] = useState<string>("");
    const [password,setPassword] = useState<string>("");
    const [consfirmPassword,setConfirmPassword] = useState<string>("");
    const [error,setError] = useState<string>("");

    const navigate = useNavigate();

    const handleCreate = async(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log("botão funcionou!");

        const resultCreate =  await createUser(name,lastName,email,password,consfirmPassword);

        if(typeof resultCreate === "string"){
            setError(resultCreate);
            console.log("resultado: ",resultCreate);
            return;

        }else if(resultCreate === false){
            console.log("não foi possível criar usuário");
            setError("não foi possível criar usuário");
            return;
        }

        console.log("Usuário criado com sucesso"); 
        alert("usuário criado com sucesso");
        navigate("/");

    }    


  return (
    <div>
         {/*card Principal */}
       <div>

        {/*Lado esquerdo */}
        <div>

            <div>
                <Logo/>
                <h3>Raízes do Saber</h3>
                <p>Leia.Aprenda.Compartilhe</p>
            </div>

            {/*Imagem*/}
            <div>
                
            </div>
            
        </div>

        {/*Lado direito */}
        <div>
            <h3>Bem-vindo de volta</h3>
            <p>Acesse para continuar sua jornada de leitura</p>

            <form onSubmit={handleCreate}>

                <div>
                    <Input 
                        placeholder="Nome"
                        typeField="text"
                        required={true}
                        onChange={(e:ChangeEvent<HTMLInputElement>)=>{
                        e.preventDefault();
                        setName(e.target.value)
                        
                        }}
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
                />
                </div>

                 <div>
                    <Input 
                        placeholder="Sobrenome"
                        typeField="text"
                        required={true}
                        onChange={(e:ChangeEvent<HTMLInputElement>)=>{
                        e.preventDefault();
                        setLastName(e.target.value)
                        }}
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
                />
                </div>
                
                 <div>
                    <Input 
                        placeholder="E-mail"
                        typeField="email"
                        required={true}
                        onChange={(e:ChangeEvent<HTMLInputElement>)=>{
                        e.preventDefault();
                        setEmail(e.target.value)
                        }}
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>}
                />
                </div>
                <div>
                    <Input 
                        placeholder="Senha"
                        typeField="password"
                        required={true}
                        onChange={(e:ChangeEvent<HTMLInputElement>)=>{
                        e.preventDefault();
                        setPassword(e.target.value)
                        
                        }}
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}

                />
                </div>

                <div>
                    <Input 
                        placeholder="Confirmar senha"
                        typeField="password"
                        required={true}
                        onChange={(e:ChangeEvent<HTMLInputElement>)=>{
                        e.preventDefault();
                        setConfirmPassword(e.target.value)
                        }}
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}

                />
                </div>
                {error &&(
                    <div>
                        <p>{error}</p>
                    </div>
                )}
                
                <div>
                    <ButtonDefault type="submit" title="Criar conta" onClick={()=>{}}/>
                </div>
                
            </form>
            <div>
                <p>Já possui uma conta?</p>
                <Link to={"/"}>Entrar</Link>
            </div>

        
           
        </div>

       </div>
    </div>
  )
}

export default Create