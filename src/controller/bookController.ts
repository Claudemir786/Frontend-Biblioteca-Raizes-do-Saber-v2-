
import type { Book } from "../Services/bookService";
import getSearchBook, { getBooks } from "../Services/bookService";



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

export async function getListBooks():Promise<Book[] | null>{

    const listBooks = await getBooks();

    if(!listBooks){
        console.log("Livros não foram encontrados");
        return null

    }else{
        console.log("Livros recebidos com sucesso");
        return listBooks;
    }
}