
import getSearchBook from "../Services/bookService";



export default async function searchBook(title:string):Promise<string | object>{

   
    if(title.length === 0 || title.length === 1){

        return""
    }

    const books = await getSearchBook(title);
    if(!books)return"livro não encontrado na base de dados";
    return books;
}