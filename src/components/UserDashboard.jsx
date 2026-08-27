import { useContext } from 'react'
import { AppContext } from '../App'
import ProfilePanel from './ProfilePanel'
function UserDashboard() {
  const { darkMode } = useContext(AppContext)
  return (
    <section className="dashboard-layer">
      <div className="layer-heading">
        <div>
          <span className="layer-number">01</span>
          <h3>User Dashboard</h3>
        </div>
        <span className="component-tag">Component 1</span>
      </div>
      <p className="layer-description">
        This component receives the current theme directly from Context.
      </p>
      <div className="mini-status">
        Current Theme:
        <strong>{darkMode ? ' Dark Mode' : ' Light Mode'}</strong>
      </div>
      <ProfilePanel />
    </section>
  )
}
export default UserDashboard