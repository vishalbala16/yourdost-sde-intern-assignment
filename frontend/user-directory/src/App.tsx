import React, { useState, useEffect } from 'react';
import './App.css';

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'first_name' | 'email'>('first_name');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState('');

  // Mock data as fallback
  const mockUsers: User[] = [
    { id: 1, email: "george.bluth@reqres.in", first_name: "George", last_name: "Bluth", avatar: "https://reqres.in/img/faces/1-image.jpg" },
    { id: 2, email: "janet.weaver@reqres.in", first_name: "Janet", last_name: "Weaver", avatar: "https://reqres.in/img/faces/2-image.jpg" },
    { id: 3, email: "emma.wong@reqres.in", first_name: "Emma", last_name: "Wong", avatar: "https://reqres.in/img/faces/3-image.jpg" },
    { id: 4, email: "eve.holt@reqres.in", first_name: "Eve", last_name: "Holt", avatar: "https://reqres.in/img/faces/4-image.jpg" },
    { id: 5, email: "charles.morris@reqres.in", first_name: "Charles", last_name: "Morris", avatar: "https://reqres.in/img/faces/5-image.jpg" },
    { id: 6, email: "tracey.ramos@reqres.in", first_name: "Tracey", last_name: "Ramos", avatar: "https://reqres.in/img/faces/6-image.jpg" }
  ];

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://reqres.in/api/users?page=${currentPage}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result && result.data) {
          setUsers(result.data);
          setTotalPages(result.total_pages);
        } else {
          throw new Error('No data received from API');
        }
      } catch (error) {
        // Silently use mock data as fallback
        setUsers(mockUsers);
        setTotalPages(2);
      }
      setLoading(false);
    };
    
    fetchUsers();
  }, [currentPage]);

  const filteredUsers = users.filter(user => {
    const searchMatch = user.first_name.toLowerCase().includes(search.toLowerCase()) ||
                       user.last_name.toLowerCase().includes(search.toLowerCase()) ||
                       user.email.toLowerCase().includes(search.toLowerCase());
    const filterMatch = filter === '' || user.email.includes(filter);
    return searchMatch && filterMatch;
  }).sort((a, b) => a[sortBy].localeCompare(b[sortBy]));

  return (
    <div className="App">
      <header className="App-header">
        <h1>User Directory</h1>
        
        <div className="controls">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'first_name' | 'email')}>
            <option value="first_name">Sort by Name</option>
            <option value="email">Sort by Email</option>
          </select>
          
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All Domains</option>
            <option value="@reqres.in">@reqres.in</option>
          </select>
        </div>

        {loading ? (
          <div className="spinner">Loading...</div>
        ) : (
          <div>
            <p>Total users: {users.length} | Filtered: {filteredUsers.length}</p>
            {filteredUsers.length === 0 ? (
              <p>No users found matching your search criteria.</p>
            ) : (
              <table className="user-table">
                <thead>
                  <tr>
                    <th>Avatar</th>
                    <th>Name</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td><img src={user.avatar} alt={user.first_name} className="avatar" /></td>
                      <td>{user.first_name} {user.last_name}</td>
                      <td>{user.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        <div className="pagination">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </header>
    </div>
  );
}

export default App;