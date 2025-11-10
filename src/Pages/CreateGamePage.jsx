import { useState } from "react";
import { PostGame } from "../Game";

export const CreateGamePage = () => {
    const [game, setGame] = useState({
        gameName: '',
        description: '',
        developer: '',
        releaseYear: '',
        gameGenreId: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [submittedGame, setSubmittedGame] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
       
        const isNumericField = name === 'releaseYear' || name === 'gameGenreId';
        setGame(prevGame => ({
            ...prevGame,
            [name]: isNumericField ? (value ? parseInt(value, 10) : '') : value
        }));

    };

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSubmittedGame(null);
        try {
            const data = await PostGame(game);
            setSubmittedGame(data);
        } catch (err) {
            console.error("Submission failed:", err);
            // Better error message handling
            if (err.response) {
                // Handle structured error messages from the API (e.g., { message: "..." })
                // or plain text responses.
                const message = err.response.data?.message || (typeof err.response.data === 'string' ? err.response.data : "An unexpected error occurred.");
                setError(message);
            } else {
                setError("An unexpected error occurred. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '20px',
            backgroundColor: '#f4f6f8',
            minHeight: '100vh',
            marginLeft:'35vw'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                width: '100%',
                maxWidth: '500px',
                marginTop: '20px',
                boxSizing: 'border-box'
            }}>
                <h1 style={{ marginBottom: '20px', color: '#333' }}>Create a New Game</h1>
                
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color:'black' }}>
                            Game Name
                        </label>
                        <input
                            type="text"
                            name="gameName"
                            value={game.gameName}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ccc',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold',color:'black' }}>
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={game.description}
                            onChange={handleInputChange}
                            rows="3"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ccc',
                                fontSize: '14px',
                                resize: 'vertical',
                                boxSizing: 'border-box',
                                fontFamily: 'inherit'
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold',color:'black' }}>
                            Developer
                        </label>
                        <input
                            type="text"
                            name="developer"
                            value={game.developer}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ccc',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold',color:'black' }}>
                            Release Year
                        </label>
                        <input
                            type="number"
                            name="releaseYear"
                            value={game.releaseYear}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ccc',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold',color:'black' }}>
                            Game Genre ID
                        </label>
                        <input
                            type="number"
                            name="gameGenreId"
                            value={game.gameGenreId}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ccc',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                            required
                        />
                    </div>

                    <button 
                        type="submit"
                        style={{
                            width: '100%', 
                            padding: '12px',
                            backgroundColor: '#1976d2',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '16px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            opacity: loading ? 0.6 : 1
                        }}
                        disabled={loading}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#1565c0'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#1976d2'}
                    >
                        {loading ? 'Submitting...' : 'Submit'}
                    </button>
                </form>

                {error && (
                    <div style={{
                        marginTop: '20px',
                        padding: '10px',
                        backgroundColor: '#f44336',
                        color: 'white',
                        borderRadius: '4px',
                        textAlign: 'center'
                    }}>
                        {error}
                    </div>
                )}
            </div>

            {submittedGame && (
                <div style={{
                    backgroundColor: 'white',
                    padding: '30px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    width: '100%',
                    maxWidth: '500px',
                    marginTop: '20px',
                    boxSizing: 'border-box'
                }}>
                    <h2 style={{ marginBottom: '15px', color: '#333' }}>Submitted Game Details:</h2>
                    <p><strong>Name:</strong> {submittedGame.gameName}</p>
                    <p><strong>Description:</strong> {submittedGame.description}</p>
                    <p><strong>Developer:</strong> {submittedGame.developer}</p>
                    <p><strong>Release Year:</strong> {submittedGame.releaseYear}</p>
                    <p><strong>Genre ID:</strong> {submittedGame.gameGenreId}</p>
                </div>
            )}
        </div>
    );
};
