import { useState, useEffect } from "react";
import { MCQChallenge } from "../challenge/MCQchallenge";

export function HistoryPanel() { 
    const [history, setHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null); 
    
    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Replace actual data source (API call or localStorage)
            const data = JSON.parse(localStorage.getItem("challenge_history") || "[]");
            setHistory(data); 
        } catch (err) {
            setError("Failed to load history");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="Loading">Loading History...</div>;

    if (error) {
        return (
            <div className="error-message">
                <p>{error}</p> 
                <button onClick={fetchHistory}>Retry</button>
            </div>
        );
    }

    return (
        <div className="history-panel">
            <h2>History</h2>
            {history.length === 0 ? (
                <p>No challenge history</p>
            ) : (
                <div className="history-list">
                    {history.map((challenge) => ( 
                        <MCQChallenge 
                            challenge={challenge} 
                            key={challenge.id} 
                            showExplanation 
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
