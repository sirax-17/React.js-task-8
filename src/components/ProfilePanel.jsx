import { useContext } from 'react'
import { AppContext } from '../App'
import UserCard from './UserCard'
function ProfilePanel() {
  const { userData } = useContext(AppContext)
  return (
    <section className="profile-layer">
      <div className="layer-heading">
        <div>
          <span className="layer-number">02</span>
          <h3>Profile Panel</h3>
        </div>
        <span className="component-tag">Component 2</span>
      </div>
      <p className="layer-description">
        Welcome, {userData.name}. Your information is available here
        without receiving any props.
      </p>
      <UserCard />
    </section>
  )
}
export default ProfilePanel