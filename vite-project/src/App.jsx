import { useState } from "react";

const GreetingRender = ({ fontSize, greeting }) => {
  return <h1 style={{ fontSize: fontSize }}>{greeting}</h1>
}

const FontSizeSelect = ({ fontDecrease, fontIncrease }) => {
  return (
    <ul>
      <li><button onClick={fontDecrease}>A-</button></li>
      <li><button onClick={fontIncrease}>A+</button></li>
    </ul>
  )
}

const LanguageHistory = ({ history, length, resetHistory }) => {
  return (
    <section>
      <h2>History</h2>
      <ul>
        {length === 0 ? <p>No selections yet.</p> : history.map((language, index) => <li key={index}><p>{language}</p></li>)}
      </ul>
      <button onClick={resetHistory}>Clear History</button>
    </section>
  )
}

function ThemeColor({ isDarkMode, setIsDarkMode }) {
  return (
    <button
      onClick={() => {
        setIsDarkMode(currentMode => !currentMode)
      }}
    >{isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}</button>
  )
}

function LanguageSelect({ currentGreeting, greeting, select, setHistory }) {
  const isActive = currentGreeting === greeting.greeting;
  return (
    <button style={{
      backgroundColor: isActive ? "lightblue" : "",
      color: isActive ? "white" : "",
      borderColor: isActive ? "blue" : ""
    }}
      onClick={() => {
        select(greeting.greeting)
        if (!isActive) setHistory(his => [greeting.language, ...his].slice(0, 5));
      }
      }>{greeting.language}</button>
  )
}

function App() {
  let id = 1;
  const getId = () => {
    return id++;
  }

  const languages = [
    { id: getId(), language: 'English', greeting: 'Good Morning' },
    { id: getId(), language: 'Spanish', greeting: 'Buenos Dias' },
    { id: getId(), language: 'Haitian Creole', greeting: 'Bon Maten' },
    { id: getId(), language: 'Portuguese', greeting: 'Bom Dia' },
    { id: getId(), language: 'French', greeting: 'Bonjour' },
    { id: getId(), language: 'Japanese', greeting: 'おはよう' }
  ]

  const [greeting, setGreeting] = useState('Good Morning')
  const [fontSize, setFontSize] = useState(45)
  const [history, setHistory] = useState([])
  const [isDarkMode, setIsDarkMode] = useState(false)

  const fontIncrease = () => { if (fontSize < 72) setFontSize(fontSize => fontSize + 1) }

  const fontDecrease = () => { if (fontSize > 12) setFontSize(fontSize => fontSize - 1) }
  const resetHistory = () => {
    setGreeting('Good Morning')
    setHistory([])
  }

  return (
    <main className={isDarkMode ? "dark" : "light"}>
      <ThemeColor isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <GreetingRender fontSize={fontSize} greeting={greeting} />
      <div>
        <FontSizeSelect fontDecrease={fontDecrease} fontIncrease={fontIncrease} />
        <ul>
          {languages.map(name => <li key={name.id}><LanguageSelect currentGreeting={greeting} greeting={name} select={setGreeting} setHistory={setHistory} /></li>)}
        </ul>
        <LanguageHistory history={history} setHistory={setHistory} length={history.length} resetHistory={resetHistory} />
      </div>
    </main>
  )
}

export default App