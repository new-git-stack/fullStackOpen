import { useState } from 'react'

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const total = good + neutral + bad

  return (
    <div>
      <Header text='give feedback'/>

      <Button text='good' onClick={() => setGood(good + 1)}/>
      <Button text='neutral' onClick={() => setNeutral(neutral + 1)}/>
      <Button text='bad' onClick={() => setBad(bad + 1)}/>

      <Header text='statistics'/>
      <Statistics good={good} neutral={neutral} bad={bad} total={total} />

    </div>
  )
}

const Button = ({ onClick, text}) => <button onClick={onClick}>{text}</button>

const Header = ({text}) => <h2>{text}</h2>

const Statistic = ({ text, value }) => <tr><td>{text}</td><td>{value}</td></tr>

const Statistics = ({ good, neutral, bad, total }) => {
  if (total === 0) {
    return (
      <p>No feedback given</p>
    )
  }
  return (
    <>
      <table>
        <tbody>
          <Statistic text='good' value={good}/>
          <Statistic text='neutral' value={neutral}/>
          <Statistic text='bad' value={bad}/>
          <Statistic text='all' value={total}/>
          <Statistic text='average' value={total / 3}/>
          <Statistic text='positive' value={`${total > 0 ? (good / total) * 100 : 0} %`}/>
        </tbody>
      </table>
    </>
  )
}

export default App