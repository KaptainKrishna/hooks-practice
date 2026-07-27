import React from "react";

const Card = ({ img, name, dis }) => {
  return (
    <div className="w-100 bg-red-100 m-2 flex flex-col p-2 gap-2">
      <img src={img} alt="" />
      <h1 className="text-xl font-semibold">{name}</h1>
      <p className="font-medium">{dis}</p>
    </div>
  );
};

export default Card;
