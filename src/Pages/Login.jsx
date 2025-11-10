import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getToken } from "../auth/auth.api";
import { tokenstore } from "../auth/tokenstore";
import { jwtDecode } from "jwt-decode";

export const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState(null);

    const nav = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const submit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const { token } = await getToken(credentials);
            const decodedToken = jwtDecode(token);
            
            if (decodedToken.role === "Player" || decodedToken.role === "Moderator") {
                tokenstore.set(token);
                nav("/GamesPage", { replace: true });
            } else {
                setError("You do not have permission to access this application.");
            }
        } catch (err) {
            console.error(err);
            setError("Login failed. Please check your email and password.");
        }
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            backgroundColor: '#1a237e',
            marginLeft:'35vw'
        }}>
            <div style={{
                padding: '40px',
                backgroundColor: '#263238',
                color: 'white',
                borderRadius: '8px',
                minWidth: '300px',
                maxWidth: '400px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
            }}>
                <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Login</h1>
                
                <form onSubmit={submit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px' }}>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={credentials.email}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                backgroundColor: '#37474f',
                                color: 'white',
                                fontSize: '16px'
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px' }}>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={credentials.password}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                backgroundColor: '#37474f',
                                color: 'white',
                                fontSize: '16px'
                            }}
                            required
                        />
                    </div>

                    <button 
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '12px',
                            backgroundColor: '#42a5f5',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '16px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#2196f3'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#42a5f5'}
                    >
                        Login
                    </button>

                    {error && (
                        <div style={{ 
                            marginTop: '20px', 
                            padding: '10px', 
                            backgroundColor: '#f44336',
                            borderRadius: '4px',
                            textAlign: 'center'
                        }}>
                            {error}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};