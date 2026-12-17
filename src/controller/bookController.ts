
import type { Book } from "../Services/bookService";
import getSearchBook from "../Services/bookService";



export default async function searchBook(title:string):Promise<string | Book[]>{

   
    if(title.length === 0 || title.length === 1){

        return""
    }

    const books = await getSearchBook(title);
    if(!books){
        console.error("livro não encontrado na base de dados")
        return"Sem resultados encontrados";
    }
    
    return books;
}