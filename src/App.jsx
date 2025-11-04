import { useState } from 'react'

const App = () => {
  const [calcInput, setCalcInput] = useState('')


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
              <td style={{}} onClick={() => setCalcInput(calcInput + '/')}>/</td>
              <td onClick={() => setCalcInput(calcInput + '%')}>%</td>
              <td onClick={() => setCalcInput('')}>c</td>
              <td onClick={() => setCalcInput(calcInput.slice(0,-1))}>Del</td>
            </tr>
            <tr>
              <td style={{}} onClick={() => setCalcInput(calcInput + '1')}>1</td>
              <td onClick={() => setCalcInput(calcInput + '2')}>2</td>
              <td onClick={() => setCalcInput(calcInput + '3')}>3</td>
              <td onClick={() => setCalcInput(calcInput + '*')}>*</td>
            </tr>
            <tr>
              <td onClick={() => setCalcInput(calcInput + '4')}>4</td>
              <td onClick={() => setCalcInput(calcInput + '5')}>5</td>
              <td onClick={() => setCalcInput(calcInput + '6')}>6</td>
              <td onClick={() => setCalcInput(calcInput + '+')}>+</td>
            </tr>
            <tr>
              <td onClick={() => setCalcInput(calcInput + '7')}>7</td>
              <td onClick={() => setCalcInput(calcInput + '8')}>8</td>
              <td onClick={() => setCalcInput(calcInput + '9')}>9</td>
              <td onClick={() => setCalcInput(calcInput + '-')}>-</td>
            </tr>
            <tr>
              <td onClick={() => setCalcInput(calcInput + '0')}>0</td>
              <td onClick={() => setCalcInput(calcInput + '00')}>00</td>
              <td onClick={() => setCalcInput(calcInput + '.')}>.</td>
              <td onClick={() => setCalcInput(String(eval(calcInput)))}>=</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App
