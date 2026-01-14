import '../styles/user-item.css'


const UserItem = ({user}) => {
  return (
    <div className="user-row">
        <span className="name-btn" style={{color : user.isActive? 'green' : 'red'}}>
            {user.name}
        </span>
        <span className="role-btn">
            {user.role}
        </span>
        <span className="active-btn">
            {user.isActive ? 'Active' : 'Inactive'}
        </span>
    </div>
  )
}

export default UserItem;