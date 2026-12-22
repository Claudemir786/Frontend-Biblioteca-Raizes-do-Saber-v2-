import { useEffect, useState, type ChangeEvent, type MouseEvent } from "react"
import HeaderUser from "../../Components/HeaderUser"
import Input from "../../Components/Input"
import ButtonDefault from "../../Components/ButonDefault";
import searchBook, { getListBooks } from "../../controller/bookController";
import type { Book } from "../../Services/bookService";
import ListBook from "../../Components/ListBook";
import { useContext } from "react";
import { UserContext } from "../../Context/UserContext";




function Home() {
  
    const [titleBook,setTitle] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [findedBook, setFindedBook] = useState<boolean>(false);
    const [booksFinded, setBooksFinded] = useState<Book[]>();
    const [userId,setUserId] = useState<number>();
    const [name,setName] = useState<string>("");
    const [listBook,setListBook] = useState<Book[]>();

     const context = useContext(UserContext);
    
      if(!context){
        throw new Error("User context não encontrado");    
      }

    useEffect(()=>{
     
      const {id,name} = context;
      if(typeof id === "number" && typeof name === 'string'){
        
        setUserId(id);
        setName(name);
        console.log("id: ",userId);
      }
      handleListBooks();

    },[]);
   

    async function handleListBooks(){

      const books = await getListBooks();

      if(!books){
        setError("Não foi possível carregar livros");
        return
      }
      setListBook(books);
    }
     
    async function handleSearch(e:MouseEvent<HTMLButtonElement>){
      e.preventDefault();
      console.log("Clicou no botão de busca");

      const books = await searchBook(titleBook);

      if(typeof books == 'string'){
        setError(books);
        return;

      }else{
        setError("");
        console.log("livro encontrado");
        setFindedBook(true);
        setBooksFinded(books);
        console.log("livro retornado: ", books);
        
      }

    }

  
    return (
    <div>

        {/*cabeçário*/}
        <HeaderUser 
        name={name} 
        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
}       
        namePage="Início"
        navigate="/user"
        />
        {/*parte 1 da página */}
        <div>

            {/*titulo subtitulo e frase */}
            <div>
                <div>
                  <h1>Olá {name}</h1>
                  <h4>Que bom ter você por aqui!!</h4>
                </div>
                <div>
                  <p>Entre páginas, descubra novas histórias</p>
                </div>
            </div>

            {/*Campo de busca */}
            <div>
                
                  <Input
                    placeholder="Digite o nome do livro"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>}
                    typeField="text"
                    onChange={(e:ChangeEvent<HTMLInputElement>)=>{
                      e.preventDefault();
                      setTitle(e.target.value);
                    }}
                    required={true}
                    
                  />
                  <ButtonDefault
                    title="Buscar"
                    type="submit"
                    onClick={handleSearch}

                  />  
            </div>
        </div>
        
        {/*se não forem encontrados dados na busca*/}
        {error !=="" &&(
          <div>
               <p>{error}</p>
               
          </div>
         
          
        )}

        {findedBook &&(

          <div>
            <p>Livro encontrado</p>
            <div>
              <button
                onClick={(e:MouseEvent<HTMLButtonElement>)=>{
                    e.preventDefault();
                    setFindedBook(false);
                }}
              >
                voltar
              </button>
              {booksFinded?.map((book)=>(
                <ListBook 
                  url_img={book.url_img} 
                  title={book.title}
                  author={book.author}
                  genre={book.genre}
                  id={book.id}
                  idUser={userId}
                  quantity={book.quantity}
                  
                />
              ))}
            </div>
               
          </div>
          
        )}
        {!findedBook &&(
            /*Parte 2 da pagina*/
        <div>
           <h3>Livros em destaque</h3>

           {/*lista de livros*/}
           {listBook ?listBook.map((book)=>(
              <ListBook 
                url_img={book.url_img}
                title={book.title}
                author={book.author}
                genre={book.genre}
                id={book.id}
                quantity={book.quantity}
                idUser={userId}
              />
           )) :(
            <p>{error}</p>
           )}
        </div>
        )}
      

    </div>
  )
}

export default Home