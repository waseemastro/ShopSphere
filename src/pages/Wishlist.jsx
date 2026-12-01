
import { useDispatch, useSelector } from "react-redux";

import {
    removeFromWishlist
} from "../features/wishlist/wishlistSlice";

import "../styles/StorePages.css";

function Wishlist() {

    const dispatch = useDispatch();

    const wishlistItems = useSelector(
        state => state.wishlist.wishlistItems
    );

    if (wishlistItems.length === 0) {
        return (
            <div className="empty-page">
                <h2>Your Wishlist is Empty!</h2>
                <p>Add your favourite products to your wishlist.</p>
            </div>
        );
    }

    return (
        <main className="store-page">

            <h1>My Wishlist</h1>

            <div className="store-items">

                {wishlistItems.map(item => (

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

                            <button
                                className="remove-btn"
                                onClick={() =>
                                    dispatch(removeFromWishlist(item.id))
                                }
                            >
                                Remove from Wishlist
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </main>
    );
}

export default Wishlist;

