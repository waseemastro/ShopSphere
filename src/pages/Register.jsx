import { useState } from "react"
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { Link } from "react-router";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { register } = useAuth();
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!name.trim || !email.trim || !password) {
            setError("All fields are requried");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }

        const result = register(name, email, password);

        if (!result.success) {
            setError(result.message);
            return;
        }

        navigate("/");
    }

    return(
        <div>
            <h1>Create Account</h1>

            <form onSubmit={handleSubmit}>

                <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />

                <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} />

                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />

                {error && <p>{error}</p>}

                <button type="submit">Register</button>
            </form>

            <p>Already have an Account? <Link to="/login">Login</Link> </p>
        </div>
    );
}

export default Register;