import { useCart } from "../context/CartContext";

function Cart() {

    const { state, dispatch } = useCart();

    const totalPrice = state.cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div>

            <h2>Shopping Cart</h2>

            {state.cart.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (

                state.cart.map((item) => (

                    <div key={item.id}>

                        <h3>{item.name}</h3>

                        <p>Price: ₹{item.price}</p>

                        <p>Quantity: {item.quantity}</p>

                        <button
                            onClick={() =>
                                dispatch({
                                    type: "INCREASE_QUANTITY",
                                    payload: item.id
                                })
                            }
                        >
                            +
                        </button>

                        <button
                            onClick={() =>
                                dispatch({
                                    type: "DECREASE_QUANTITY",
                                    payload: item.id
                                })
                            }
                        >
                            -
                        </button>

                        <button
                            onClick={() =>
                                dispatch({
                                    type: "REMOVE_FROM_CART",
                                    payload: item.id
                                })
                            }
                        >
                            Remove
                        </button>

                        <hr />

                    </div>

                ))

            )}

            <h3>Total Price: ₹{totalPrice}</h3>

        </div>
    );
}

export default Cart;