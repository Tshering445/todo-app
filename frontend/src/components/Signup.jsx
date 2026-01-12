import { useState } from "react";
import axios from "axios";

export default function Signup({ setUserId }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/signup", {
                username,
                password,
            });

            setMessage(res.data.message); // show "User created"
            setUserId(res.data.userId || null); // optional: auto-login after signup
        } catch (err) {
            setMessage(err.response.data.error);
        }
    };

    return (
        <div className="container">
            <h2>Sign Up</h2>
            <form onSubmit={handleSignup}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button>Sign Up</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}
