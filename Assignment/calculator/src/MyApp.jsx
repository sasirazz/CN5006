import { useState } from 'react';

function SimpleCalculator() {
  const [display, setDisplay] = useState('');

  // Add clicked number or operator to the display
  const handleClick = (value) => {
    setDisplay(display + value);
  };

  // Clear the screen
  const handleClear = () => {
    setDisplay('');
  };

    // clear the digit
    const handleBackspace =() => {
        setDisplay((prev) => (prev === 'Error' ? '' : prev.slice(0, -1)));
  };

  // Calculate the final result
  const handleCalculate = () => {
    try {
      // Evaluates basic math expressions safely for simple learning demos
      const result = Function(`'use strict'; return (${display})`)();
      setDisplay(String(result));
    } catch {
      setDisplay('Error');
    }
  };

  const buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '40px', fontFamily: 'sans-serif' }}>
      {/* Heading above the container */}
      <h2 style={{ marginBottom: '15px', color: '#333' }}>Calculator</h2>

      {/* Calculator Container */}
      <div
        style={{
          width: '240px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          border: '2px solid #dee2e6',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        }}
      >
    
      {/* Calculator Screen */}
      <input 
        type="text" 
        value={display} 
        readOnly 
        style={{ 
            width: '100%', 
            height: '40px', 
            fontSize: '20px', 
            textAlign: 'right', 
            marginBottom: '10px', 
            padding: '5px', 
            boxSizing: 'border-box' }} 
      />

      {/* Button Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5px' }}>
        <button 
          onClick={handleClear} 
          style={{ gridColumn: 'span 2', padding: '10px', fontSize: '16px', backgroundColor: '#ff6b6b', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Clear
        </button>

         <button 
          onClick={handleBackspace} 
          style={{ gridColumn: 'span 2', padding: '10px', fontSize: '16px', backgroundColor: '#ff6b6b', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          BackSpace
        </button>

        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => (btn === '=' ? handleCalculate() : handleClick(btn))}
            style={{ padding: '15px', fontSize: '18px', cursor: 'pointer' }}
          >
            {btn}
          </button>
        ))}
        
      </div>
    </div>
    </div>
  );
}

export default SimpleCalculator; 