import { useEffect, useState, type ChangeEvent } from "react"


type Props ={

    placeholder:string,
    typeField:string,
    onChange:(e:ChangeEvent<HTMLInputElement>)=>void;
    icon:React.ReactNode;
    required:boolean

}

const Input = ({placeholder,icon,typeField,onChange, required}:Props) => {

    const [isRequired,setIsRequired] = useState<boolean>(false);

     useEffect(()=>{
        if(required == true){
        setIsRequired(required);
    }
   
    },[])
    
    
  return (
    
    <div>
        {/*icone */}
        <div>
           {icon}           
        </div>

        {isRequired ?(
             <input 
            type={typeField}
            placeholder={placeholder} 
            onChange={onChange}
            required
        />
        ):(
          <input 
            type={typeField}
            placeholder={placeholder} 
            onChange={onChange}
        />  
        )}


       
        
    </div>
  )
}

export default Input