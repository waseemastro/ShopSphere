
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import "../styles/StorePages.css";
import { API_URL } from "../services/api";

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchProduct() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(`${API_URL}/${id}`, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setProduct(data);
                }

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchProduct();

        return () => controller.abort();

    }, [id]);

    if (loading) return <h2 className="page-message">Loading product...</h2>;
    if (error) return <h2 className="page-message">{error}</h2>;
    if (!product) return <h2 className="page-message">Product not found</h2>;

    const handleAddToCart = () => {
        dispatch(addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.thumbnail
        }));
    };

    return (
        <main className="details-container">

            <div className="details-image">
                <img
                    src={product.images?.[0] || product.thumbnail}
                    alt={product.title}
                />
            </div>

            <div className="details-info">

                <h1>{product.title}</h1>

                <p className="details-category">
                    Category: {product.category}
                </p>

                <h2 className="details-price">
                    ${product.price}
                </h2>

                <p className="details-rating">
                    ⭐ {product.rating} / 5
                </p>

                <p className="details-description">
                    {product.description}
                </p>

                <p>Brand: {product.brand || "N/A"}</p>

                <p>
                    Availability: {product.availabilityStatus || "Available"}
                </p>

                <button
                    className="cart-btn details-cart-btn"
                    onClick={handleAddToCart}
                >
                    Add to Cart
                </button>

            </div>

        </main>
    );
}

export default ProductDetails;
