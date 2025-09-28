function ScoreContainer({currentScore=0 , bestScore=0}) {
    return  (
        <>
            <div>Best Score: {bestScore}</div>
            <div>CurrentScore {currentScore}</div>
        </>
    );
}

export default ScoreContainer;