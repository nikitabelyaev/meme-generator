import React, { useState } from 'react';
import './App.css';
import ImageDisplay from './components/ImageDisplay';
import ImageSelector from './components/ImageSelector';

function App() {
  const [url, setUrl] = useState<string>("");

  return (
    <div className="App">
      <h1>Meme Generator</h1>

      <ImageSelector onSubmit={setUrl} />
      <ImageDisplay selectedUrl={url}/>
    </div>
  );
}

export default App;
