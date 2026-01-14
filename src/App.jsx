import UserFilter from './components/UserFilter'
import UserList from './components/UserList'
import './App.css'
import users from './data/users'
import { useState } from 'react'


function App() {
  const [searchText , setSearchText] = useState("")
  const [selectedRole, setSelectedRole] = useState("all");
  const [onlyActive, setOnlyActive] = useState(false);

  const filteredUsers = users.filter(user => {
    const nameMatch = user.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const roleMatch =
      selectedRole === "all" || user.role === selectedRole;

    const activeMatch =
      onlyActive ? user.isActive : true;

    return nameMatch && roleMatch && activeMatch;
  });

  return (
    <>
      <UserFilter 
        searchText={searchText}
        setSearchText={setSearchText}
        selectedRole={selectedRole}
        setSelectedRole={setSelectedRole}
        onlyActive={onlyActive}
        setOnlyActive={setOnlyActive}
      />
      <UserList 
        users={filteredUsers}
      />
    </>
  )
}

export default App;
