import { useState } from 'react';
import Display from './Display';
import Button from './Button';
import { evaluate } from 'mathjs';


function App() {
  const [input, setInput] = useState('');
  // input stores what the user types

  function handleClick(value) {
    setInput(input + value);
  }

  function handleOPerators(){
    setInput(evaluate(input))
  }

  function handleClearButton(){
    setInput("")
  }
  return (
    <div className='calculator'>
      <Display value={input || "0"} />
      <div className='buttons'>
        <div className="btn">
          <Button label="7" onClick={handleClick} />
          <Button label="8" onClick={handleClick} />
          <Button label="9" onClick={handleClick} />
          <Button label="/" onClick={handleOPerators} />
        </div>
        <div className="btn">
          <Button label="4" onClick={handleClick} />
          <Button label="5" onClick={handleClick} />
          <Button label="6" onClick={handleClick} />
          <Button label="x" onClick={handleOPerators} />
        </div>
        <div className="btn">
          <Button label="1" onClick={handleClick} />
          <Button label="2" onClick={handleClick} />
          <Button label="3" onClick={handleClick} />
          <Button label="-" onClick={handleOPerators} />
        </div>
        <div className="btn">
          <Button label="0" onClick={handleClick} />
          <Button label="+" onClick={handleClick} />
          <Button label="=" onClick={handleOPerators} />
        </div>
        <Button label="Clear" onClick={handleClearButton} />
      </div>
    </div>
  )
}

export default App
