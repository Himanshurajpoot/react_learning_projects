import img from "./assets/react.svg"
import "./App.css"

export default function App() {

  function callFun() {
    alert("function called")
  }

  return (
    <>
      <h1>Hello Himanshu Rajpoot</h1>

      <div className="framework">
        <img src={img} alt="img" />
      </div>

      <div>
        <li>my name is himanshu rajpoot</li>
        <li>my profession is coding</li>
        <li>my college is galgotias university</li>
      </div>

      <button onClick={callFun}>click me</button>
    </>
  )
}