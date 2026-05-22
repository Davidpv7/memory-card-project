import styles from './Scoreboard.module.css'

function Scoreboard({score, bestScore}){
    return (
        <div className={styles.scoreboard}>
            <p>Score: {score}</p>
            <p>Best Score: {bestScore}</p>
        </div>
    )
}

export default Scoreboard