import './index.css'

function PasswordItem(props) {
  const {item, showPasswords, onDeletePassword} = props
  const {id, website, username, password} = item

  const onDelete = () => {
    onDeletePassword(id)
  }

  return (
    <li className="password-item">
      <div className="text-container">
        <p className="website-name">{website}</p>
        <p className="username">{username}</p>
        {showPasswords ? (
          <p className="password">{password}</p>
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
            className="stars-img"
          />
        )}
      </div>
      <button
        type="button"
        className="delete-btn"
        onClick={onDelete}
        data-testid="delete"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="delete-icon"
        />
      </button>
    </li>
  )
}

export default PasswordItem
