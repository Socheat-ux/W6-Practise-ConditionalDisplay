function Statistic ({courseResults}) {
    const scores = courseResults.map(student => student.score);
    const average = Math.round(scores.reduce((sum, num) => sum + num, 0) / scores.length);
    const min = Math.min(...scores);
    const max = Math.max(...scores);

    return(
        <div className="statistic">
            <div>
                <p>AVERAGE</p>
                <span>{average}</span>
            </div>
            <div>
                <p>MIN</p>
                <span>{min}</span>
            </div>
            <div>
                <p>MAX</p>
                <span>{max}</span>
            </div>
        </div>
    );
}

export default Statistic;

