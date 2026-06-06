import { useSelector } from "react-redux";
import { FiShoppingCart, FiUser, FiHome } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
    const user = useSelector((state) => state.auth.user);
    const cartItems = useSelector((state) => state.cart.items);
    const navigate = useNavigate();

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <header className="fixed top-0 left-0 w-full bg-green-700 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <FiHome size={24} onClick={() => navigate("/landingPage")} />
                    <h1 className="text-xl font-bold">Pk's Vegetable Cart</h1>
                </div>
                {/* 🥕 Pk's Vegetable Cart */}
                <div className="flex items-center gap-6">
                    {/* User Section */}
                    <div className="flex items-center gap-2">
                        <FiUser size={20} />
                        <span>{user?.email}</span>
                    </div>
                    <div className="relative cursor-pointer">
                        <FiShoppingCart size={24} />
                        {totalQuantity > 0 &&
                            <span className="absolute -top-2 -right-2 bg-red-600 text-xs px-2 py-0.5 rounded-full"
                                onClick={() => navigate("/cartList")}
                            >
                                {totalQuantity}
                            </span>}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;

