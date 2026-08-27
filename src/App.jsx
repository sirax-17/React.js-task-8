import { createContext, useState } from 'react'
import './App.css'
import UserDashboard from './components/UserDashboard'
export const AppContext = createContext()
function App() {
  const [darkMode, setDarkMode] = useState(false)
  const userData = {
    name: 'Siranjith',
    role: 'Full Stack Developer',
    location: 'Chennai',
    status: 'Available',
    email: 'siranjith@example.com',
    experience: 'Fresher'
  }
  const toggleTheme = () => {
    setDarkMode(!darkMode)
  }
  return (
    <AppContext.Provider
      value={{
        userData,
        darkMode,
        toggleTheme
      }}
    >
      <div className={darkMode ? 'app dark' : 'app'}>
        <header className="header">
          <div className="brand">
            <div className="logo">C</div>
            <div>
              <h1>ContextFlow</h1>
              <p>React State Network</p>
            </div>
          </div>
          <button className="theme-button" onClick={toggleTheme}>
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </header>
        <main className="main-container">
          <section className="hero-section">
            <p className="task-label">REACT CONTEXT API / TASK 08</p>
            <h2>
              One source.
              <br />
              Every component.
            </h2>
            <p className="hero-description">
              Share application data across deeply nested components
              without passing props at every level.
            </p>
            <div className="context-badge">
              <span>App</span>
              <b>→</b>
              <span>Context</span>
              <b>→</b>
              <span>Component 1</span>
              <b>→</b>
              <span>Component 2</span>
              <b>→</b>
              <span>Component 3</span>
            </div>
          </section>
          <UserDashboard />
        </main>

        <footer>
          <p>Task 8 • React useContext Hook Implementation</p>
        </footer>
      </div>
    </AppContext.Provider>
  )
}
export default App