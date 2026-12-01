
import "../styles/About.css";

function About() {
    return (
        <main className="about-container">

            <section className="about-hero">
                <h1>About ShopSphere</h1>
                <p>
                    Your trusted destination for discovering
                    quality products at great prices.
                </p>
            </section>

            <section className="about-content">

                <div className="about-card">
                    <h2>Who We Are</h2>
                    <p>
                        ShopSphere is an online shopping platform
                        designed to make product discovery simple
                        and convenient. We bring different products
                        together in one place.
                    </p>
                </div>

                <div className="about-card">
                    <h2>Our Mission</h2>
                    <p>
                        Our mission is to provide customers with
                        a simple, user-friendly and enjoyable
                        online shopping experience.
                    </p>
                </div>

                <div className="about-card">
                    <h2>What We Offer</h2>
                    <p>
                        Explore products from different categories,
                        search for your favorite items, manage your
                        wishlist and add products to your shopping cart.
                    </p>
                </div>

                <div className="about-card">
                    <h2>Why Choose ShopSphere?</h2>
                    <p>
                        Easy navigation, product search, category
                        filtering, product details, wishlist and
                        shopping cart features make shopping simple.
                    </p>
                </div>

            </section>

        </main>
    );
}

export default About;
