

export const URLAPI = "http://localhost:3000/";

export default function options(method:string, body:object){
    console.log(body);
    if(body){
        return{
        method:method,
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify(body) 
        }
    }

    return{
        method:method,
        headers:{"Content-Type": "application/json"},
    }

}

export function optionsGET(){
    return{
        method:"GET",
        headers:{"Content-Type": "application/json"},
    }
}