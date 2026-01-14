import React from 'react'

const UserFilter = ({searchText, setSearchText, selectedRole, setSelectedRole, onlyActive, setOnlyActive}) => {
  return (
    <div>
        <input type="text" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
        
        <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
            <option value="all">All</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="user">User</option>
        </select>

        <input type="checkbox" checked={onlyActive} onChange={(e) => setOnlyActive(e.target.checked)}/>
    </div>
  )
}

export default UserFilter
