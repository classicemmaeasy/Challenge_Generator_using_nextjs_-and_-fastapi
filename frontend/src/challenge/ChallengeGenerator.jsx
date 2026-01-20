import "react"
import { useEffect, useState } from "react"
import { MCQChallenge } from "./MCQchallenge"
import {useApi} from "../utils/api.js"

export function ChallengeGenerator(){
    const [challenge, setchallenge] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)
    const [difficulty, setDifficulty] = useState("easy")
    const [quota, setQuota] = useState(null)
    const {makeRequest} = useApi()

    useEffect(() => {
        fetchQuota()
    }, [])


    const fetchQuota = async () => {
        try {
            const data = await makeRequest("quota")
            setQuota(data)
        }
        catch (err){
            console.log("Failed to fetch quota", err)
        }
    }


    const generateChallenge =  async () => {
        setIsLoading (true)
        setError (null)
        try{
            const data = await makeRequest("generate-challenge", {
                method: "POST",
                body: JSON.stringify({difficulty:difficulty})
            })
            setchallenge(data)
            fetchQuota()
        }
        catch (err){
            setError(err.message || "Failed to generate challenge")
        } finally {
            setIsLoading(false)
        }
    }

    const getNextResetTime = () => {
        if (!quota?.last_reset_date) return null
        const resetDate = new Date(quota.last_reset_date)
        resetDate.setDate(resetDate.getHours() +24)
        return resetDate
    }

    return <div className="challenge-container">
            <h2>Coding Challenge </h2>
            <div className="quota-display">
                <p>challenges remaining today: {quota?.quota_remaining || 0 } </p>
                {quota?.quota_remaining == 0 && (
                    <p>Next reset:{getNextResetTime()?.toLocaleString()}</p>
                )}
            </div>
            <div className="difficulty-selector">
                <label htmlFor="difficulty">Select Difficulty</label>
                <select id="difficulty" value={difficulty} onChange={(e) => setDifficulty (e.target.value)} disabled = {isLoading}>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select> 
               
            </div>
            
           
            <button type="button" onClick = {generateChallenge}  disabled= {isLoading || quota?.quota_remaining === 0} className="generate-button">
                
                {isLoading ? "Generating..": "Generate Challenge"}

            </button>

            {error && <div className="error-message">
                <p>{error}</p></div>}

           {challenge && challenge.title ? (
    <MCQChallenge challenge={challenge}/>
) : (
    challenge && <div className="error-message">Error: Malformed challenge data.</div>
)}
      
</div>}