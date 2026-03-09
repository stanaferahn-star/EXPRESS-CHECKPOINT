import { useState } from "react";
import { FaMapMarker } from "react-icons/fa";
import { Link } from "react-router-dom";

const CardListing = ({ product, firstName }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);
  let description = product.description;

  if (!showFullDescription) {
    description = description.substring(0, 90) + `...`;
  }

  return (
    <div className="bg-amber-200 rounded-xl shadow-md relative">
      <div className="p-4">
        <div className="mb-6">
          <div className="text-gray-800 my-2">Electronics</div>

          {/* ternary operator to  Show profile image only if firstName exists */}
          {firstName && product.profileImage ? (
            <div className="mb-3 flex justify-center">
              <img
                src={product.profileImage}
                alt="Profile"
                className="w-80 h-80 border-2 border-indigo-500"
              />
            </div>
          ) : null}

          <div className="text-xl font-bold">{product.product}</div>
          <div className="mb-5 text-sm sm:text-base">{description}</div>
          <button
            onClick={() => setShowFullDescription((prevState) => !prevState)}
            className="text-indigo-500 mb-5 hover:text-indigo-600"
          >
            {showFullDescription ? "less" : "more"}
          </button>
          <div className="text-indigo-700 mb-2">{product.price}</div>
          <div className="border border-gray-200 mb-5"></div>
          <div className="flex flex-col lg:flex-row justify-between mb-4">
            <div className="text-orange-800 mb-3 text-sm sm:text-base">
              <FaMapMarker className="inline text-lg mb-1 mr-1" />
              {product.location}
            </div>
            <Link
              to={`/products/${product.id}`}
              className="h-[36px] bg-indigo-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-center text-sm"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardListing;
