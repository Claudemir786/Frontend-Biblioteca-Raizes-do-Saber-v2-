import { optionsGET, URL } from "./api";

export type GetbookByTitle={
    success:boolean;
    books:{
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
}

export default async function getSearchBook(title:string):Promise<object | null>{

    console.log("valor de teste que chegou: ", title)
    try {
        const result = await fetch(`${URL}book/search/title?title=${title}`, optionsGET("GET"));
        
        if(!result.ok)throw new Error("Falha ao retornar dados de livros");

        const res:GetbookByTitle = await result.json();
        
        return res.books;
        
    } catch (error) {
        console.error("Não foi possível retornar lista de livros: ", error);
        return null;
    }
}