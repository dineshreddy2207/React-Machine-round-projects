import React from 'react'
import './App.css'


const ProgressBar = ({ progress }) => {
  return (
    <div className='outer'>
      <div className="inner" style={{ width: `${progress}%`,color:progress<5?'black':'white' }}>
        {progress}%
      </div>
      
    </div>
  )
}

const App = () => {

const bars = [1,10, 30, 50, 70, 90]
  return (
    <div>
      <h1>Progress Bar</h1>
      {bars.map(value => (
        <ProgressBar progress={value} />
      ))}
    </div>
  )
}

export default App