import {useState, useEffect} from 'react'
import './App.css';

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch('http://localhost:5000/api')
        .then(response => response.json())
        .then(data => setMsg(data.message))
        .catch(error => console.error('Error fetching data:', error));
}, []);
  return (
    <div className="App">
      <header className="App-header">
        <h1>React + Node App</h1>
        <p>{msg}</p>
      </header>
    </div>
  );
}

export default App;
