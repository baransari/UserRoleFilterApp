import UserItem from './UserItem'
import '../styles/user-list.css'



const UserList = ({users}) => {
  return (
    <div className='user-list'>
        {users.map(user => (
            <UserItem
                key={user.id}
                user={user}
            />
      ))}
    </div>
  )
}

export default UserList
