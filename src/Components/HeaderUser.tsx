import type { MouseEvent, ReactNode } from "react";
import { useNavigate } from "react-router-dom";


type Props = {
    name:string;
    icon:ReactNode;
    navigate:string;
}

const HeaderUser = ({name,icon,navigate}:Props)=>{

    const navigation = useNavigate();

  return (
    <div>

        <div>
            {icon}
        </div>
        
        <div>
            <div>
                <p>{name[0]}{name[1]}</p>
            </div>
            
            <div>
                <button
                onClick={(e:MouseEvent<HTMLButtonElement>)=>{
                    e.preventDefault();
                    console.log("Clicou no botão")
                    navigation(`${navigate}`)
                }}
            >
                {name}
            </button>
            </div>
        </div>
    </div>

  )
}

export default HeaderUser