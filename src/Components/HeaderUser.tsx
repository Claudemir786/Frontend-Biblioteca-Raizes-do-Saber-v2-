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

        {icon}
        <div>
            <button
                onClick={(e:MouseEvent<HTMLButtonElement>)=>{
                    e.preventDefault();
                    navigation(`/${navigate}`)
                }}
            >
                {name}
            </button>
        </div>
    </div>

  )
}

export default HeaderUser