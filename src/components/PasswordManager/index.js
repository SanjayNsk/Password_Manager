import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

function PasswordManager() {
  const [website, setWebsite] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [passwordsList, setPasswordsList] = useState([])
  const [showPassword, setShowPassword] = useState(false)

  const onAddPassword = event => {
    event.preventDefault()
    if (website !== '' && username !== '' && password !== '') {
      const newPassword = {
        id: uuidv4(),
        website,
        username,
        password,
      }

      setPasswordsList(prev => [...prev, newPassword])
      setWebsite('')
      setUsername('')
      setPassword('')
    }
  }

  const onDeletePassword = id => {
    setPasswordsList(prev => prev.filter(each => each.id !== id))
  }

  const filteredList = passwordsList.filter(each =>
    each.website.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="app-container">
      <div className="app-responsive-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />

        <div className="manager-container">
          <form className="inputs-card" onSubmit={onAddPassword}>
            <h1 className="title">Add New Password</h1>

            <div className="input-field">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="icon"
              />
              <input
                value={website}
                onChange={e => setWebsite(e.target.value)}
                placeholder="Enter Website"
                className="input"
                type="text"
              />
            </div>

            <div className="input-field">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="icon"
              />
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter Username"
                className="input"
                type="text"
              />
            </div>

            <div className="input-field">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="icon"
              />
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="input"
                type="password"
              />
            </div>

            <button className="add-btn" type="submit">
              Add
            </button>
          </form>

          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            className="password-img-sm"
          />
        </div>

        <div className="passwords-container">
          <div className="header">
            <h1 className="title">
              Your Passwords{' '}
              <span className="count">{filteredList.length}</span>
            </h1>

            <div className="search-field">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
                className="icon"
              />
              <input
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                placeholder="Search"
                className="input"
                type="search"
              />
            </div>
          </div>

          <div className="checkbox-field">
            <input
              id="showPassword"
              type="checkbox"
              onChange={() => setShowPassword(prev => !prev)}
            />
            <label htmlFor="showPassword">Show Passwords</label>
          </div>

          {filteredList.length === 0 ? (
            <div className="no-passwords">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="no-img"
              />
              <p>No Passwords</p>
            </div>
          ) : (
            <ul className="password-list">
              {filteredList.map(each => (
                <PasswordItem
                  key={each.id}
                  item={each}
                  showPassword={showPassword}
                  onDeletePassword={onDeletePassword}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default PasswordManager
