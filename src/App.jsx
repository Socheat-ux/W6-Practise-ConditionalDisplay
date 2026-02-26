
import Header from "./component/Header";
import Scores from "./component/Scores";
import { JAVA_RESULTS } from "./data";
import { PYTHON_RESULTS } from "./data";
import { HTML_RESULTS } from "./data";
import { ENGLISH_RESULTS } from "./data";


function App() {
  return (
    <>
      <Header batchName="batch 2026"/>  

      <main className="scores-container">
        <Scores courseName="JAVA" courseResults={JAVA_RESULTS}/>
        <Scores courseName="PYTHON" courseResults={PYTHON_RESULTS}/>
        <Scores courseName="HTML" courseResults={HTML_RESULTS}/>
        <Scores courseName="ENGLISH" courseResults={ENGLISH_RESULTS}/>
      </main>
      
    </>
  );
}

export default App;
