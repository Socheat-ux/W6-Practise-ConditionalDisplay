
import Header from "./component/Header";
import Scores from "./component/Scores";
import { JAVA_RESULTS } from "./data";

function App() {
  return (
    <>
      <Header batchName="batch 2026"/>     
      <Scores courseName="JAVA" courseResults={JAVA_RESULTS}/>
    </>
  );
}

export default App;
