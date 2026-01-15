import React from 'react';
import Terminal from './components/Terminal';
import DraggableWindow from './components/DraggableWindow';
import './styles/terminal.css';

function App() {
  return (
    <>
      <div className="scanline"></div>
      <DraggableWindow>
        <Terminal />
      </DraggableWindow>
    </>
  );
}

export default App;
