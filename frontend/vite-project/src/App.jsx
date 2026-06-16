import EmployeeDirectory from "./pages/EmployeeDirectory"
import "./App.css"

function App() {
  return (
    <div className="mainContainer">
    <div className="headLine">
      <div className="title">
        <h1>Find anyone,</h1>
        <p>fast.</p>
      </div>
      <p className="tagLine">Search across names & departments. Update details in one place.</p>
    </div>
      <EmployeeDirectory/>
    </div>
  )
}

export default App
