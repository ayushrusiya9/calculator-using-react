import { useState } from 'react'

const App = () => {
  const [calcInput, setCalcInput] = useState('')

  const handleInput = (value) => {
    const operators = ['-', '+', '%', '/', '*']

    if (operators.includes(value) && operators.includes(calcInput.slice(-1))) {
      if(value === calcInput.slice(-1)){
        setCalcInput(calcInput.slice(0,-1) + value);
      }else{
        setCalcInput(calcInput.slice(0,-1) + value);
      }
    }else{
      setCalcInput(calcInput + value);
    }
  }


  const calculate = () => {
    let operators = ['-', '+', '%', '/', '*']

    if(!calcInput){
      setCalcInput('');
      alert('Not valid!');
      return;
    }

    if(operators.includes(calcInput.slice(-1)) || ['%','/','*'].includes(calcInput[0])){
      alert('invalid expression!');
      return;
    }else{
      setCalcInput(String(eval(calcInput)))
    }

  }

return (
  <>
    <div >
      <table border={1} width={'300px'} height={'400px'}>
        <thead>
          <tr >
            <th colSpan={'4'} style={{ height: '50px' }}>
              {calcInput || '0'}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{}} onClick={() => handleInput('/')}>/</td>
            <td onClick={() => handleInput('%')}>%</td>
            <td onClick={() => setCalcInput('')}>c</td>
            <td onClick={() => setCalcInput(calcInput.slice(0, -1))}>Del</td>
          </tr>
          <tr>
            <td style={{}} onClick={() => handleInput('1')}>1</td>
            <td onClick={() => handleInput('2')}>2</td>
            <td onClick={() => handleInput('3')}>3</td>
            <td onClick={() => handleInput('*')}>*</td>
          </tr>
          <tr>
            <td onClick={() => handleInput('4')}>4</td>
            <td onClick={() => handleInput('5')}>5</td>
            <td onClick={() => handleInput('6')}>6</td>
            <td onClick={() => handleInput('+')}>+</td>
          </tr>
          <tr>
            <td onClick={() => handleInput('7')}>7</td>
            <td onClick={() => handleInput('8')}>8</td>
            <td onClick={() => handleInput('9')}>9</td>
            <td onClick={() => handleInput('-')}>-</td>
          </tr>
          <tr>
            <td onClick={() => handleInput('0')}>0</td>
            <td onClick={() => handleInput('00')}>00</td>
            <td onClick={() => handleInput('.')}>.</td>
            <td onClick={() => calculate()}>=</td>
          </tr>
        </tbody>
      </table>
    </div>
  </>
)

}

export default App
