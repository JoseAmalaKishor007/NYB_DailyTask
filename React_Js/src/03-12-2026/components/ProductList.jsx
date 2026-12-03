import { useCart } from "../context/CartContext";

function ProductList() {

    const { dispatch } = useCart();

    const products = [
        { id: 1, name: "Laptop", price: 60000 },
        { id: 2, name: "Phone", price: 30000 },
        { id: 3, name: "Headphones", price: 2000 },
        { id: 4, name: "Keyboard", price: 1500 }
    ];

    function addToCart(product) {

        dispatch({
            type: "ADD_TO_CART",
            payload: product
        });

    }

    return (
        <div>
            <h2>Available Products</h2>

            {products.map((product) => (

                <div key={product.id}>

                    <h3>{product.name}</h3>

                    <p>Price: ₹{product.price}</p>

                    <button onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>

                    <hr />

                </div>

            ))}

        </div>
    );
}

export default ProductList;  