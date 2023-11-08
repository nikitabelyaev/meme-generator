import React from 'react';
import logo from './logo.svg';
import './App.css';
import ImageDisplay from './components/ImageDisplay';

function App() {
  return (
    <div className="App">
      <h1>Meme Generator</h1>


      <ImageDisplay />

      <h2>controls</h2>
      <h2>Image area</h2>




      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
    </div>
  );
}

export default App;
