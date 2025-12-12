import React from "react";
import { useNavigate } from "react-router-dom";
import Next from "../svg/next";

/*
  variant:
  - line
  - line-confirm
  - solid
  - solid-confirm
*/

const Button = ({
  id,
  name,
  icon = false,
  color = "#D9D9D9",
  variant = "line",
  onConfirm,
  disabled = false,
}) => {
  const navigate = useNavigate();

  const goToPage = () => {
    if (id) navigate(`/${id}`);
  };

  // Base styles
  const base = `
    flex flex-row justify-center items-center gap-[6px]
    px-3 font-bold transition-all duration-300
    body3
    h-8 md:h-12
  `;

  // Styles theo variant
  const variants = {
    line: `
      min-w-[102px] sm:min-w-[150px] max-w-[160px]
      border border-[1px]
      text-[#D9D9D9]
    `,
    "line-confirm": `
      min-w-[394px] sm:min-w-[150px] max-w-[160px]
      border border-[1px]
      text-[#D9D9D9]
    `,
    solid: `
      min-w-[102px] sm:min-w-[150px] max-w-[160px]
      bg-[#FEAE3F] text-black
      hover:bg-[#ffb84d] active:scale-95
      text-[#fff]
    `,
    "solid-confirm": `
      min-w-[102px] sm:min-w-[150px] sm:max-w-[394px]
      ${
        disabled
          ? "bg-[#b58a2f] text-gray-300 cursor-not-allowed opacity-70"
          : "bg-[#FEAE3F] text-black hover:bg-[#ffb84d] active:scale-95"
      }
    `,
  };

  const className = `${base} ${variants[variant]}`;

  return (
    <button
      style={{ borderColor: color }}
      disabled={disabled}
      className={className}
      onClick={variant.includes("solid-confirm") ? onConfirm : goToPage}
      type={variant === "solid-confirm" ? "submit" : "button"}
    >
      {name} {icon && <Next />}
    </button>
  );
};

export default Button;
