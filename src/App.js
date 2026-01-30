import './App.css';
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy } from '@fortawesome/free-solid-svg-icons'


function App() {
  const [text, setText] = useState("");
  const [ascii, setAscii] = useState("");
  const [binary, setBinary] = useState("");


  const convertToAscii = (value) => {
    const result = value
      .split("")
      .map(char => char.charCodeAt(0))
      .join(" ");
    setAscii(result);
  };

  const convertToBinary = (value) =>{
    const result = value 
    .split("")
    .map(char => char.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");
    setBinary(result);
  };

  const copyAscii = () => {
    navigator.clipboard.writeText(ascii);
  };

  const copyBinary = () => {
    navigator.clipboard.writeText(binary);
  };

  return (
    <div className='container'>
      <h2 className='title'>ASCII and Binary Converter</h2>

      <textarea
        className='textarea'
        rows="4"
        placeholder="Enter text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          convertToAscii(e.target.value);
          convertToBinary(e.target.value);
        }}
      />
      <div className='ascii'> ASCII Output:
        <button className='copyAsciiButton' onClick={copyAscii}>
          <FontAwesomeIcon icon={faCopy} />
        </button>
       <div className='output'>
         {ascii}
       </div>
      </div>
      
      <div className='binary'> Binary Output:
        <button className='copyBinaryButton' onClick={copyBinary}>
          <FontAwesomeIcon icon={faCopy} />
        </button>
       <div className='output'>
         {binary}
       </div>
      </div>

    </div>
  );
}

export default App;


