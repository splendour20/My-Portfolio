import React from 'react'

const CardProps2 = ({h2,CardImag, p,}) => {
  return (
    <div className="bg-white gap-8 flex  py-10 px-6 justify-content-around">
      <img
        className="rounded-full w-15 h-15 mb-6 border-4 shadow-lg "
        src={CardImag}
        alt=""
      />
      <div
        className=" bg-whitesmoke    text-black p-6 max-w-md  shadow-2xl  border-white rounded-lg flex flex-col   "
        style={{ boxShadow: "0 -0px 16px 0 rgba(0,0,0,0.15)" }}
      >
        <h2 className=" mb-4">{h2}</h2>
        <p className="text-gray-700 ">{p}</p>
      </div>
    </div>
  );
}

export default CardProps2;