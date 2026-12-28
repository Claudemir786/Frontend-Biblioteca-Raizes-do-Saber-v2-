import { useContext, useEffect, useState, type MouseEvent } from "react"
import HeaderUser from "../../Components/HeaderUser"
import { UserContext } from "../../Context/UserContext"
import Input from "../../Components/Input";
import ButtonDefault from "../../Components/ButonDefault";
import { infoUser } from "../../controller/userController";


function UserAccount() {

  const [personalData,setPersonalData] = useState<boolean>(false);
  const [emailAddress,setEmailAddres] = useState<boolean>(false);
  const [passwordSecurity,setPasswordSecurity] = useState<boolean>(false);
  const [nameUser,setName] = useState<string>("");
  const [email,setEmail] = useState<string>("");
  const [lastName,setLastName] = useState<string>("");
  const [newName,setNewName] = useState<string>("");
  const [newEmail,setNewEmail] = useState<string>("");
  const [password,setPassword] = useState<string>("");
  const [newPassword,setNewPassword] = useState<string>("");


  const context = useContext(UserContext);

  if(!context)throw new Error("Context não encontrado");

  useEffect(()=>{
    const{id,name} = context;

   if(id && name){
    console.log("nome na pagina: ", name);
    handleInfoUser(id,name);
   }
    

  },[]);

  async function handleInfoUser(id:number,name:string){

    const user = await infoUser(name);
    if(user){
     
      user.users.map((u)=>{
        if(u.id == id){
            setEmail(u.email);
            setLastName(u.lastName);
            setName(u.userName);
        }
      })
    }else{
      console.warn("dados não retornaram corretamente");
      return;
    }

  }

  return (
    <div>

        {/*Cabeçalho */}
        <HeaderUser
            name="Teste"
            namePage="Minha conta"
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
        />

         {/*Titulo */}
        <div>
          <p>SEU ESPAÇO</p>
          <h2>Minha conta</h2>
          <p>Mantenha seus dados atualizados e gerenciae como você acessa a biblioteca</p>
        </div>

        <div>

          <div>
            <div><p>M</p></div>
            <p>Nome do usuário</p>
            <p>user@email.com</p>
          </div>

          <div>
            <p>Meus dados</p>


            {/*Seção 1 */}
            <div>
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <div>
                <p>Dados pessoais</p><br />
                <p>nome Usuário -  telefone</p>
              </div>
              <div>
                <button
                  onClick={(e:MouseEvent<HTMLButtonElement>)=>{
                    e.preventDefault();
                    setPersonalData(true);
                  }}
                >
                  alterar
                </button>
              </div>
                {personalData &&(
                  <div>
                  
                      <div>
                        <span>Nome</span>
                        <Input placeholder="Nome" typeField="text" onChange={()=>{}}/>
                      </div>
                      <div>
                        <span>Sobrenome</span>
                        <Input placeholder="Sobrenome" typeField="text" onChange={()=>{}}/>
                      </div>
                      <div>
                        <ButtonDefault title="Salvar alterações" onClick={()=>{}}/>
                        <ButtonDefault title="Cancelar" onClick={(e:MouseEvent<HTMLButtonElement>)=>{setPersonalData(false)}}/>
                      </div>                    
                    
                  </div>
                )}
            </div>


            {/*Seção 2*/}
            <div>
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
              </div>
              <div>
                <p>Endereço de e-mail</p><br />
                <p>usuario@exemple.com</p>
              </div>
              <div>
                <button
                   onClick={(e:MouseEvent<HTMLButtonElement>)=>{
                    e.preventDefault();
                    setEmailAddres(true);
                  }}
                >
                  alterar
                </button>
              </div>
              {emailAddress &&(
                <div>
                  <span>Novo e-mail</span>
                  <Input placeholder=" " typeField="text" onChange={()=>{}}/>

                  <ButtonDefault title="Salvar alterações" onClick={()=>{}}/>
                  <ButtonDefault title="Cancelar" onClick={()=>{setEmailAddres(false)}}/>
                </div>
              )}
            </div>


            <div>
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
              </div>
              <div>
                <p>Senha e segurança</p><br />
                <p>Alterar senha de acesso</p>
              </div>
              <div>
                <button
                    onClick={(e:MouseEvent<HTMLButtonElement>)=>{
                    e.preventDefault();
                    setPasswordSecurity(true);
                  }}
                >
                  alterar
                </button>
              </div>
              {passwordSecurity &&(
                <div>
                  <div>
                    <span>Senha atual</span>
                    <Input placeholder="*******" typeField="password" onChange={()=>{}}/>
                    <span>Nova senha</span>
                    <Input placeholder="*******" typeField="password" onChange={()=>{}}/>
                  </div>
                  <ButtonDefault title="Salvar alterações" onClick={()=>{}}/>
                  <ButtonDefault title="Cancelar" onClick={()=>{}}/>
                </div>
              )}
            </div>
          </div>

        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/></svg>
          <p>Sair da conta</p>
        </div>

    </div>
  )
}

export default UserAccount