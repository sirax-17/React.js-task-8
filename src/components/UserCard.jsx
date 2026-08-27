import { useContext } from 'react'
import { AppContext } from '../App'
function UserCard() {
  const { userData, darkMode } = useContext(AppContext)
  return (
    <section className="user-card">
      <div className="card-top">
        <div>
          <span className="layer-number">03</span>
          <span className="component-tag">Component 3</span>
        </div>
        <span className="context-status">
          ● Context Connected
        </span>
      </div>
      <div className="profile-avatar">
        {userData.name.charAt(0)}
      </div>
      <h2>{userData.name}</h2>
      <p className="user-role">
        {userData.role}
      </p>
      <div className="status-pill">
        <span></span>
        {userData.status}
      </div>
      <div className="user-details">
        <div className="detail-box">
          <span>Location</span>
          <strong>{userData.location}</strong>
        </div>
        <div className="detail-box">
          <span>Experience</span>
          <strong>{userData.experience}</strong>
        </div>
        <div className="detail-box">
          <span>Email</span>
          <strong>{userData.email}</strong>
        </div>
        <div className="detail-box">
          <span>Theme</span>
          <strong>
            {darkMode ? 'Dark' : 'Light'}
          </strong>
        </div>
      </div>
      <div className="no-props-message">
        <span>✓</span>
        Data received using useContext — no prop drilling.
      </div>
    </section>
  )
}
export default UserCard