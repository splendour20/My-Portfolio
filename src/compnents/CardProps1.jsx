import React from 'react'
import { HiMiniComputerDesktop } from "react-icons/hi2";
const CardProps1 = ({cardIcon, h1, h2, p}) => {
  return (
    <div className="p-15 max-w-sm mx-auto border  rounded shadow-md flex flex-col  items-center space-y-4 text-sm">
        <img className="object-contain h-18 w-20" src={cardIcon} alt="" />
      <h1 className="text-2xl font-semibold text-gray-700"> <HiMiniComputerDesktop />{h1}</h1>
      <h2 className="text-2xl font-semibold text-gray-700"> {h2}</h2>
      <p className="text-center text-sm text-gray-700">{p}</p>
    </div>
  );
};

export default CardProps1;
