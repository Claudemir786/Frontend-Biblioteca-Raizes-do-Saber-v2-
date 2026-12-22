import { useContext, useState, type ChangeEvent } from "react"
import Input from "../Components/Input"
import Logo from "../Components/Logo"
import ButtonDefault from "../Components/ButonDefault"
import { loginUser } from "../controller/userController"
import { UserContext } from "../Context/UserContext";
import { Link, useNavigate } from "react-router-dom"

const Login = () => {

    const [email,setEmail] = useState<string>("");
    const [password,setPassword] = useState<string>("");
    const [error,setError] = useState<string>("");

    const navigate = useNavigate();
    //guarda no context
    const context = useContext(UserContext);
    
    if(!context){
    throw new Error("UserContext não encontrado");
    }
 
    const handleLogin = async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log("Clicou no botão");
        
        const resultLogin  = await loginUser(email,password);

        if(typeof resultLogin == "string"){
            setError(resultLogin);
            return;
        }
        if(resultLogin == false){
            console.error("falha ao realizar o login");
            setError("Falha ao realizar o login usuário não encontrado")
            return;
        }

        //utiliza os dados do context api;
        const {setName,setId} = context;

        if(typeof resultLogin === "object"){
            setName(resultLogin.user.name);
            setId(resultLogin.user.id);
        }
       
        alert("Login executado com sucesso!")
        navigate("/home");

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

            <form onSubmit={handleLogin}>

                <div>
                    <Input 
                        placeholder="E-mail"
                        typeField="email"
                        required={true}
                        onChange={(e:ChangeEvent<HTMLInputElement>)=>{
                            e.preventDefault();
                            setEmail(e.target.value);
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
                            setPassword(e.target.value);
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
                    <ButtonDefault type="submit" title="Entrar" onClick={()=>{}}/>
                </div>
                


            </form>

            <div>
                <p>não tem uma conta?</p>
                <Link to={"/create"}>Cadastre-se</Link>
            </div>
           
        </div>

       </div>

    </div>
  )
}

export default Login