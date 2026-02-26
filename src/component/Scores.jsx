function Scores ({courseName, courseResults}) {

    function getScoreClass(score) {
        return score < 50 ? 'warning' : '';
    }

    return(
      <main className="scores-container">
        <div className="scores">
          <h1>{courseName}</h1>
          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {courseResults.map((student) => (
                <tr>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td>{student.score}</td>
                  <td className={getScoreClass(student.score)}>{student.score}</td>
                </tr> 
              ))}
            </tbody>
          </table> 
        </div>
      </main>
    );
}

export default Scores;