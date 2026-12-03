import { useCart } from "../context/CartContext";

function Navbar() {

    const { state } = useCart();

    const totalItems = state.cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <div>
            <h2>Shopping Application</h2>

            <h3>Cart Items: {totalItems}</h3>
        </div>
    );
}

export default Navbar;