import { useState } from 'react';
import Display from './Display';
import Button from './Button';


function App() {
  const [input, setInput] = useState('');
  // input stores what the user types

  function handleClick(value) {
    setInput(input + value);
  }


  return (
    <div className='calculator'>
      <Display value={input || "0"} />
      <div className='buttons'>
        <Button label="1" onClick={handleClick} />
        <Button label="2" onClick={handleClick} />
        <Button label="+" onClick={handleClick} />
      </div>
    </div>
  )
}

export default App
