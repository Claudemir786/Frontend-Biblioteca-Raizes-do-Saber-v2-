
import type { ChangeEvent, ReactNode, HTMLInputTypeAttribute } from "react";

type Props = {
  placeholder: string;
  typeField: HTMLInputTypeAttribute;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  icon?: ReactNode;
  required?: boolean;
  className?:string;
};

const Input = ({
  placeholder,
  icon,
  typeField,
  onChange,
  required,
  className=""
}: Props) => {

  return (
    <div className={`
      flex items-center gap-3
      w-full min-w-0 h-12
      px-4
      rounded-xl
      border border-[#D8CFBD]
      bg-[#FCFAF3]
      transition-all duration-200
      focus-within:border-[#315B49]
      focus-within:ring-2
      focus-within:ring-[#315B49]/10
      ${className}
    `}>

      {/* Ícone */}
      <div className="flex shrink-0 items-center justify-center text-[#315B49]">
        {icon}
      </div>

      {/* Campo de entrada */}
      <input
        type={typeField}
        placeholder={placeholder}
        onChange={onChange}
        required={required}
        className="
          w-full min-w-0
          bg-transparent
          outline-none
          border-none
          text-sm text-[#263B32]
          placeholder:text-[#858579]
        "
      />

    </div>
  );
};

export default Input;
