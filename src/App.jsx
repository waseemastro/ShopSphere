
import { Routes, Route } from "react-router";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";

// Lazy loading
const Home = lazy(() => import("./pages/Home"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Cart = lazy(() => import("./pages/Cart"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Brand = lazy(() => import("./pages/Brand"));
const About = lazy(() => import("./pages/About"));

function App() {

    return (
        <>
            <Navbar />

            <ErrorBoundary>
                <Suspense fallback={
                    <div style={{
                        textAlign: "center",
                        padding: "60px",
                        fontSize: "20px"
                    }}>
                        Loading Page...
                    </div>
                }>

                    <Routes>

                        <Route path="/" element={<Home />} />

                        <Route
                            path="/product/:id"
                            element={<ProductDetails />}
                        />

                        <Route
                            path="/cart"
                            element={
                                <ProtectedRoute>
                                    <Cart />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/wishlist"
                            element={
                                <ProtectedRoute>
                                    <Wishlist />
                                </ProtectedRoute>
                            }
                        />

                        <Route path="/brand" element={<Brand />} />

                        <Route path="/about" element={<About />} />

                        <Route path="/login" element={<Login />} />

                        <Route path="/register" element={<Register />} />

                    </Routes>

                </Suspense>
            </ErrorBoundary>

            <Footer />
        </>
    );
}

export default App;
