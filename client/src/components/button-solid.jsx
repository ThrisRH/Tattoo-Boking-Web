import React from "react";
import { useNavigate } from "react-router-dom";

const ButtonSolid = ({ id, name }) => {
  const navigation = useNavigate();

  const goToNewPage = (idPage) => {
    navigation(`/${idPage}`);
  };
  return (
    <button
      className="min-w-[102px] sm:min-w-[150px] max-w-[160px] sm:max-w-[160px] 
    h-8 md:h-12 bg-[#FEAE3F] rounded-md font-bold md:text-base text-[12px]"
      onClick={() => goToNewPage(id)}
    >
      {name}
    </button>
  );
};

const ButtonSolidConfirm = ({ onConfirm, name, disabled = false }) => {
  return (
    <button
      onClick={onConfirm}
      type="submit"
      disabled={disabled}
      className={`min-w-[102px] sm:min-w-[150px] max-w-[160px] sm:max-w-[394px] 
    h-8 md:h-12 rounded-md font-bold md:text-base text-[12px] transition-all duration-300 ${disabled
          ? "bg-[#b58a2f] text-gray-300 cursor-not-allowed opacity-70"
          : "bg-[#FEAE3F] text-black hover:bg-[#ffb84d] active:scale-95"
        }`}
    >
      {name}
    </button>
  );
};

export default ButtonSolid;
export { ButtonSolidConfirm };
