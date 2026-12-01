
import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import "../styles/Brand.css";

function Brand() {
    const [products, setProducts] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const result = await getProducts();
                setProducts(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    const brands = [
        ...new Set(
            products
                .map((product) => product.brand)
                .filter(Boolean)
        )
    ];

    const filteredProducts =
        selectedBrand === "all"
            ? products
            : products.filter(
                (product) => product.brand === selectedBrand
            );

    if (loading) {
        return <h2 className="brand-message">Loading brands...</h2>;
    }

    if (error) {
        return <h2 className="brand-message">Error: {error}</h2>;
    }

    return (
        <main className="brand-container">

            <section className="brand-hero">
                <h1>Explore Our Brands</h1>
                <p>Discover products from your favorite brands.</p>
            </section>

            <section className="brand-section">

                <h2>Available Brands</h2>

                <div className="brand-list">

                    <button
                        className={
                            selectedBrand === "all" ? "active" : ""
                        }
                        onClick={() => setSelectedBrand("all")}
                    >
                        All Brands
                    </button>

                    {brands.map((brand) => (
                        <button
                            key={brand}
                            className={
                                selectedBrand === brand ? "active" : ""
                            }
                            onClick={() => setSelectedBrand(brand)}
                        >
                            {brand}
                        </button>
                    ))}

                </div>

                <h2 className="brand-products-heading">
                    {selectedBrand === "all"
                        ? "All Products"
                        : `${selectedBrand} Products`}
                </h2>

                <div className="products-grid">

                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                title={product.title}
                                price={product.price}
                                image={product.thumbnail}
                                rating={product.rating}
                            />
                        ))
                    ) : (
                        <p>No products available for this brand.</p>
                    )}

                </div>

            </section>

        </main>
    );
}

export default Brand;
