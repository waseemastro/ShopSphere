
import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");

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

    const categories = [
        ...new Set(products.map((product) => product.category))
    ];

    const filteredProducts = useMemo(() => {
        let result = products.filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase())
        );

        if (category !== "all") {
            result = result.filter(
                (product) => product.category === category
            );
        }

        if (sort === "low") {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === "high") {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === "rating") {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [products, search, category, sort]);

    if (loading) return <h2 className="loading">Loading products...</h2>;

    if (error) return <h2 className="error">Error: {error}</h2>;

    return (
        <main className="home-container">

            <section className="hero">
                <h1>Welcome to ShopSphere</h1>
                <p>Discover amazing products at great prices.</p>
            </section>

            <section className="shop-section">

                <h2>Our Products</h2>

                <div className="product-filters">

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="all">All Categories</option>

                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="default">Default Sorting</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                    </select>

                </div>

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
                        <p className="no-products">
                            No products found.
                        </p>
                    )}
                </div>

            </section>
        </main>
    );
}

export default Home;
