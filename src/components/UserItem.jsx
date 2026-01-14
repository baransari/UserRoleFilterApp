const UserItem = ({user}) => {
  return (
    <div>
        <span style={{color : user.isActive? 'green' : 'red'}}>
            {user.name}
        </span>
        <span>
            {user.role}
        </span>
        <span>
            {user.isActive ? 'Active' : 'Inactive'}
        </span>
    </div>
  )
}

export default UserItem;