import { useParams } from "react-router-dom";
import { useState } from "react";
import { products } from "./data";
import { cartActions } from "../../slice/cartSlice";

function prod() {
  const { categoryName } = useParams();

  const [cart, setCart] = useState({});
  const dispatch = useDispatch();
  const filteredProducts = products.filter(
    product => product.category === categoryName
  );

  const addToCart = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: 1
    }));
  };

  const increaseQty = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };

  const decreaseQty = (id) => {
    setCart(prev => {
      if (prev[id] === 1) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return {
        ...prev,
        [id]: prev[id] - 1
      };
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 capitalize">
        {categoryName}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map(product => {
          const quantity = cart[product.id] || 0;

          return (
            <div
              key={product.id}
              className="border rounded-xl p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={product.imgUrl}
                alt={product.name}
                className="h-32 w-full object-cover rounded"
              />

              <h4 className="mt-3 font-semibold">
                {product.name}
              </h4>

              <p className="text-gray-600 mb-3">
                ₹{product.price}
              </p>
              // dispatch(cartActions.addToCart(id))

              {/* Conditional Button */}
              {quantity === 0 ? (
                <button
                  onClick={() => dispatch(cartActions.addToCart(product.id))}
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="flex items-center justify-between bg-green-100 rounded-lg px-3 py-2">
                  <button
                    onClick={() => decreaseQty(product.id)}
                    className="text-lg font-bold text-green-700"
                  >
                    −
                  </button>

                  <span className="font-semibold">
                    {quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(product.id)}
                    className="text-lg font-bold text-green-700"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default prod;
