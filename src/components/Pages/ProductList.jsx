import { useParams } from "react-router-dom";
import { products } from "../../referenceData/newProductList";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { cartActions } from "../../slice/cartSlice";
import Container from "../layout/Container";
import SelectInput from "../formElements/SelectInput";


function ProductList() {
    const { categoryName } = useParams();
    const dispatch = useDispatch();

    const cartItems = useSelector((state) => state.cart.items);

    // store selected unit per product
    const [selectedUnit, setSelectedUnit] = useState({});

    const filteredProducts = products.filter(
        (product) => product.category === categoryName
    );

    if (filteredProducts.length === 0) {
        return <h2>No Products Found</h2>;
    }

    const handleAddToCart = (product) => {
        const unit = selectedUnit[product.id];

        dispatch(
            cartActions.addToCart({
                ...product,
                selectedUnit: unit || {
                    label: product.units?.[0]?.label,
                    price: product.units?.[0]?.price || product.price,
                },
            })
        );
    };

    return (
        <Container>
            <div className="grid grid-cols-3 gap-12">
                {filteredProducts.map((product) => {
                    const cartItem = cartItems.find(
                        (item) => item.id === product.id
                    );

                    const unitOptions = product.units?.map((u) => ({
                        label: `${u.label}`,
                        value: u.price,
                    })) || [];

                    const selected = selectedUnit[product.id];
                    const unitPrice =
                        Number(selected?.price) ||
                        Number(product.units?.[0]?.price) ||
                        0;

                    const quantity = Number(cartItem?.quantity || 1);

                    const totalPrice = unitPrice * quantity;

                    return (
                        <div
                            key={product.id}
                            className="border p-4 rounded-md"
                        >
                            <img
                                src={product.imgUrl}
                                alt={product.name}
                                className="w-32 h-32 object-cover rounded-md"
                            />

                            <h4 className="font-semibold mt-2">
                                {product.name}
                            </h4>



                            {/* Dropdown */}
                            <SelectInput
                                options={unitOptions}
                                value={selected?.price || ""}
                                onChange={(value) => {
                                    const unit = product.units.find(
                                        (u) => u.price === Number(value)
                                    );

                                    setSelectedUnit((prev) => ({
                                        ...prev,
                                        [product.id]: unit,
                                    }));
                                }}
                            />

                            {/* Dynamic price */}
                            <p className="mt-1 font-medium">
                                ₹{cartItem ? totalPrice : unitPrice}
                            </p>


                            {/* Cart actions */}
                            {!cartItem || cartItem.quantity <= 0 ? (
                                <button
                                    className="btn btn-primary mt-2"
                                    onClick={() => handleAddToCart(product)}
                                >
                                    Add to Cart
                                </button>
                            ) : (
                                <div className="flex items-center gap-2 mt-2">
                                    <button
                                        onClick={() =>
                                            dispatch(
                                                cartActions.decreaseQty(
                                                    product.id
                                                )
                                            )
                                        }
                                    >
                                        -
                                    </button>

                                    <span>{cartItem.quantity}</span>

                                    <button
                                        onClick={() =>
                                            dispatch(
                                                cartActions.increaseQty(
                                                    product.id
                                                )
                                            )
                                        }
                                    >
                                        +
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </Container>
    );
}

export default ProductList;