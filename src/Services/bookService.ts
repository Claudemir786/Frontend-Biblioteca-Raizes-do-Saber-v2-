import { optionsGET, URLAPI } from "./api";


export type GetbookApi={
    success:boolean;
    books:[{
        id:number,
        title:string,
        author:string,
        page:number,
        genre:string,
        publisher:string,
        quantity:number,
        publication_date:string,
        url_img:string,
        isbn:string
    }
    ]
    
}

export type Book={
  id:number;
  url_img:string;
  title:string;
  author:string;
  genre:string;
  page?:number;
  publisher?:string;
  quantity?:number;
  publication_date?:string;
  isbn?:string;
  idUser?:number
}

export default async function getSearchBook(title:string):Promise<Book[] | null>{

    console.log("valor de teste que chegou: ", title)
    try {
        const result = await fetch(`${URLAPI}book/search/title?title=${title}`, optionsGET());
        
        if(!result.ok)throw new Error("Falha ao retornar dados de livros");

        const res:GetbookApi= await result.json();
        const list= res.books;
        let listResultBook:Book[] = [];
        
        //guarda todos os valores dentro do novo array;
        list.map((book)=>{
           const indexBook:Book = book
           listResultBook.push(indexBook);
        });

        return listResultBook;
        
        
    } catch (error) {
        console.error("Não foi possível retornar lista de livros: ", error);
        return null;
    }
}


export async function getBooks():Promise<Book[] | null>{

    try {

        const result = await fetch(`${URLAPI}book/books`, optionsGET());

        if(!result.ok)throw new Error("Erro ao fazer a requisição e obter lista de livros");

        const res:GetbookApi = await result.json();
        const listBook = res.books;
        
          let listResultBook:Book[] = [];
        
        //guarda todos os valores dentro do novo array;
        listBook.map((book)=>{
           const indexBook:Book = book
           listResultBook.push(indexBook);
        });

        return listResultBook;       

        
    } catch (error) {
        console.error("Falha ao buscar livros na api: ", error);
        return null;
    }

}