import { products } from "../products.json";
import CardListing from "./CardListing";

const CardListings = ({ isHome = false, firstName }) => {
  const cardListings = isHome ? products.slice(0, 8) : products;
  
  return (
    <section className="bg-gray-700 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h1 className="text-3xl font-bold text-indigo-500 mb-6 mt-6 text-center">
          Product Section
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {cardListings.map((product) => (
          <CardListing 
            key={product.id} 
            product={product} 
            firstName={firstName} 
          />
        ))}
      </div>
      
      <div className="text-center mt-8">
        <h2 className="text-2xl font-semibold text-white">
          {firstName ? `Hello, ${firstName}! we are open during weekdays as from 9 am to 7pm` : "Hello, there!"}
        </h2>
      </div>
    </section>
  );
};

export default CardListings;