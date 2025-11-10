import { useEffect, useState } from "react";
import { getGames } from "../Game";
import { useNavigate } from "react-router-dom";
import { tokenstore } from "../auth/tokenstore";

export const GamesPage = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    tokenstore.clear();
    navigate("/Login", { replace: true });
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    getGames()
      .then(data => {
        setGames(data);
      })
      .catch((err) => {
        console.error("Failed to fetch games:", err);
        setError("Failed to load games. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ 
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto',
      marginLeft:'35vw'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px',
        borderBottom: '2px solid #ddd',
        paddingBottom: '15px'
      }}>
        <h1 style={{ margin: 0, color: '#f5f1f1ff' }}>Games List</h1>
        <button 
          onClick={handleLogout}
          style={{
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#d32f2f'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#f44336'}
        >
          Logout
        </button>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#f5f1f1ff' }}>
          <p style={{ fontSize: '18px' }}>Loading games...</p>
        </div>
      )}

      {error && (
        <div style={{
          textAlign: 'center',
          padding: '20px',
          backgroundColor: '#f44336',
          color: 'white',
          borderRadius: '8px'
        }}>
          <p style={{ fontSize: '18px', margin: 0 }}>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div>
          {games.length > 0 ? (
          <div>
            {games.map((game) => (
              <div 
                key={game.gameId} 
                style={{ 
                  marginBottom: '20px', 
                  padding: '20px',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #e0e0e0'
                }}
              >
                <h2 style={{ 
                  margin: '0 0 10px 0',
                  color: '#1976d2',
                  fontSize: '24px'
                }}>
                  {game.gameName}
                </h2>
                <p style={{ 
                  margin: '5px 0',
                  color: '#666',
                  fontSize: '14px'
                }}>
                  <strong>Developer:</strong> {game.developer} | <strong>Release Year:</strong> {game.releaseYear}
                </p>
                <p style={{ 
                  margin: '10px 0 0 0',
                  color: '#333',
                  lineHeight: '1.6'
                }}>
                  {game.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px'
          }}>
            <p style={{ 
              fontSize: '18px',
              color: '#666'
            }}>
              No games found.
            </p>
          </div>
        )}
        </div>
      )}
    </div>
  );
};
