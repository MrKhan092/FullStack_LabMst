import React from "react";

const ProductCard = ({ name, price, description, inStock }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md w-64 m-4 bg-white">
      <h2 className="text-xl font-bold mb-2">{name}</h2>
      <p className="text-gray-700 mb-2">{description}</p>
      <p className="text-lg font-semibold mb-4">Rs.{price}</p>
      {inStock ? (
        <button className="bg-blue-500 text-white px-4 py-2 rounded ">
          BUY NOW
        </button>
      ) : (
        <p className="text-red-500 font-bold">Out of Stock</p>
      )}
    </div>
  );
};

export default ProductCard;
