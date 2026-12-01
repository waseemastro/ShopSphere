
import { useDispatch, useSelector } from "react-redux";

import {
    decreaseQuantity,
    increaseQuantity,
    removeFromCart
} from "../features/cart/cartSlice";

import "../styles/StorePages.css";

function Cart() {

    const dispatch = useDispatch();

    const cartItems = useSelector(
        state => state.cart.cartItems
    );

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (cartItems.length === 0) {
        return (
            <div className="empty-page">
                <h2>Your Cart is Empty!</h2>
                <p>Add some products to your shopping cart.</p>
            </div>
        );
    }

    return (
        <main className="store-page">

            <h1>Shopping Cart</h1>

            <div className="store-items">

                {cartItems.map(item => (

                    <div className="store-card" key={item.id}>

                        <img
                            src={item.image}
                            alt={item.title}
                        />

                        <div className="store-card-info">

                            <h3>{item.title}</h3>

                            <p className="store-price">
                                ${item.price}
                            </p>

                            <div className="quantity-controls">

                                <button
                                    onClick={() =>
                                        dispatch(decreaseQuantity(item.id))
                                    }
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() =>
                                        dispatch(increaseQuantity(item.id))
                                    }
                                >
                                    +
                                </button>

                            </div>

                            <p>
                                Subtotal: $
                                {(item.price * item.quantity).toFixed(2)}
                            </p>

                            <button
                                className="remove-btn"
                                onClick={() =>
                                    dispatch(removeFromCart(item.id))
                                }
                            >
                                Remove
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            <div className="cart-total">
                <h2>Total: ${totalPrice.toFixed(2)}</h2>
            </div>

        </main>
    );
}

export default Cart;
