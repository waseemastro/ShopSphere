
import { useDispatch } from "react-redux";
import { Link } from "react-router";

import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";

import "../styles/ProductCard.css";

function ProductCard({ id, title, price, image, rating }) {

    const dispatch = useDispatch();

    const product = {
        id,
        title,
        price,
        image
    };

    return (
        <div className="cards">
            <div className="boxes">

                <img src={image} alt={title} />

                <div className="product-info">
                    <h3>{title}</h3>

                    <p className="product-price">
                        ${price}
                    </p>

                    <p className="product-rating">
                        ⭐ {rating}
                    </p>

                    <Link
                        className="details-btn"
                        to={`/product/${id}`}
                    >
                        View Details
                    </Link>

                    <button
                        className="cart-btn"
                        onClick={() => dispatch(addToCart(product))}
                    >
                        Add to Cart
                    </button>

                    <button
                        className="wishlist-btn"
                        onClick={() => dispatch(addToWishlist(product))}
                    >
                        Add to Wishlist
                    </button>

                </div>
            </div>
        </div>
    );
}

export default ProductCard;
