import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      name: "Laptop",
      price: 60000,
      description: "High performance , low cost laptop.",
      inStock: true,
    },
    {
      name: "Headphones",
      price: 1500,
      description: "Noise-cancelling headphones.",
      inStock: false,
    },
    {
      name: "Smartphone",
      price: 8000,
      description: "Latest Android Smartphone",
      inStock: true,
    },
  ];
  return (
    <div className="flex flex-wrap justify-center mt-10">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          name={product.name}
          price={product.price}
          description={product.description}
          inStock={product.inStock}
        />
      ))}
    </div>
  );
}

export default App;
