import type { MouseEvent } from "react";

type Props ={
  title:string;
  colorTitle:string;
  backgroundColor:string;
  onClick:(e:MouseEvent<HTMLButtonElement>)=>void;
}

const ButonDefault = ({title,colorTitle,backgroundColor,onClick}:Props) => {
  
  return (
    <div>
        <button
         style={{color:colorTitle,backgroundColor:backgroundColor}}
         onClick={onClick}
        >{title}</button>
        
    </div>
  )
}

export default ButonDefault