import '../styles/user-filter.css'

const UserFilter = ({searchText, setSearchText, selectedRole, setSelectedRole, onlyActive, setOnlyActive}) => {
  return (
    <div className="user-filter">
        <input 
            className="search-input"
            placeholder="Search by name..." 
            type="text" value={searchText} 
            onChange={(e) => setSearchText(e.target.value)} 
        />
        
        <select  className="role-select" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
            <option value="all">All</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="user">User</option>
        </select>

        <label className='label-input'>
            <input 
                className="active-checkbox"
                type="checkbox" 
                checked={onlyActive} 
                onChange={(e) => setOnlyActive(e.target.checked)}
            />
            Only Active
        </label>
    </div>
  )
}

export default UserFilter
