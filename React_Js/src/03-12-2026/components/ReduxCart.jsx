import { useSelector, useDispatch } from "react-redux";

import {
    addToCart,
    removeFromCart,
    clearCart
} from "../redux/cartSlice";

function ReduxCart() {

    const products = [
        { id: 1, name: "Laptop", price: 60000 },
        { id: 2, name: "Phone", price: 30000 }
    ];

    // Access Redux State
    const cart = useSelector(
        (state) => state.cart.cart
    );

    // Dispatch Actions
    const dispatch = useDispatch();

    return (
        <div>

            <h2>Redux Toolkit Cart</h2>

            <h3>Products</h3>

            {products.map((product) => (

                <div key={product.id}>

                    <p>{product.name} - ₹{product.price}</p>

                    <button
                        onClick={() => dispatch(addToCart(product))}
                    >
                        Add to Cart
                    </button>

                </div>

            ))}

            <hr />

            <h3>Cart Items</h3>

            {cart.map((item) => (

                <div key={item.id}>

                    <p>{item.name} - Quantity: {item.quantity}</p>

                    <button
                        onClick={() => dispatch(removeFromCart(item.id))}
                    >
                        Remove
                    </button>

                </div>

            ))}

            <button onClick={() => dispatch(clearCart())}>
                Clear Cart
            </button>

        </div>
    );
}

export default ReduxCart;