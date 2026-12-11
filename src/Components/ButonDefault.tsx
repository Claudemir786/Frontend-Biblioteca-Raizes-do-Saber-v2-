
import type { MouseEvent } from "react";

type Props = {
  title: string;
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  colorTitle?: string;
  backgroundColor?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
};

const ButtonDefault = ({
  title,
  onClick,
  colorTitle = "#FFFFFF",
  backgroundColor = "#153F32",
  className = "",
  type = "button",
}: Props) => {

  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        color: colorTitle,
        backgroundColor: backgroundColor,
      }}
      className={`
        w-full h-12
        px-5
        rounded-xl
        font-semibold text-sm
        transition-all duration-200
        hover:brightness-110
        active:scale-[0.98]
        cursor-pointer
        text-xl
        ${className}
      `}
    >
      {title}
    </button>
  );
};

export default ButtonDefault;
