import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    async function fetchData() {
      try {
        const url = 'https://api.freeapi.app/api/v1/public/randomusers';
        const options = { method: 'GET', headers: { accept: 'application/json' } };
        const response = await fetch(url, options)

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json()
        setUsers(data.data.data)

      } catch (error) {
        console.log(error)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="app-container">
      <header className="header">
        <h1>Random <span>Users</span></h1>
        <p>Discover new people from around the world</p>
      </header>

      <div className='card-grid'>
        {users.length > 0 ? (
          users.map((u) => (
            <div key={u.login.uuid} className='user-card'>
              <div className="card-header"></div>
              <div className="avatar-wrapper">
                <img src={u.picture.large} alt={u.name.first} className="user-avatar" />
              </div>
              <div className="user-info">
                <h3>{u.name.first} {u.name.last}</h3>
                <p className="user-email">{u.email}</p>
                <div className="user-location">
                   {u.location.city}, {u.location.country}
                </div>
              </div>
              <button className="view-profile">View Profile</button>
            </div>
          ))
        ) : (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Fetching users...</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App