import React, { useEffect, useState } from 'react';
import { FaSortDown, FaSortUp, FaUsers, FaPlus, FaEye } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { getUsers } from '../../utils/dataUtils';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'asc'
  });
  const [filterRole, setFilterRole] = useState('all');

  useEffect(() => {
    const allUsers = getUsers();
    setUsers(allUsers);
    setFilteredUsers(allUsers);
  }, []);

  useEffect(() => {
    let result = users;
    
    if (filterRole !== 'all') {
      result = result.filter(user => user.role === filterRole);
    }
    
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      result = result.filter(user => 
        user.name.toLowerCase().includes(lowercasedTerm) ||
        user.email.toLowerCase().includes(lowercasedTerm) ||
        user.address.toLowerCase().includes(lowercasedTerm)
      );
    }
    
    result = [...result].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    
    setFilteredUsers(result);
  }, [users, searchTerm, sortConfig, filterRole]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'asc' ? <FaSortUp className="ms-1 text-primary" /> : <FaSortDown className="ms-1 text-primary" />;
    }
    return null;
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">
          <FaUsers className="me-2" /> Users Management
        </h2>
        <Link to="/admin/users/add" className="btn btn-success shadow-sm">
          <FaPlus className="me-1" /> Add New User
        </Link>
      </div>
      
      {/* Filters */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-body">
          <div className="row filter-container">
            <div className="col-md-6 mb-3">
              <input
                type="text"
                className="form-control shadow-sm"
                placeholder="🔍 Search by name, email, or address"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-6 mb-3">
              <select
                className="form-select shadow-sm"
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="user">Normal User</option>
                <option value="store">Store Owner</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      {/* Users Table */}
      <div className="card shadow-lg border-0 rounded-3">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table align-middle table-hover">
              <thead className="table-light">
                <tr>
                  <th className="clickable text-primary" onClick={() => handleSort('name')}>
                    Name {getSortIcon('name')}
                  </th>
                  <th className="clickable text-primary" onClick={() => handleSort('email')}>
                    Email {getSortIcon('email')}
                  </th>
                  <th className="clickable text-primary" onClick={() => handleSort('address')}>
                    Address {getSortIcon('address')}
                  </th>
                  <th className="clickable text-primary" onClick={() => handleSort('role')}>
                    Role {getSortIcon('role')}
                  </th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td className="fw-semibold">{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        {user.address.length > 50 
                          ? `${user.address.substring(0, 50)}...` 
                          : user.address
                        }
                      </td>
                      <td>
                        <span className={`badge px-3 py-2 bg-${user.role === 'admin' ? 'danger' : user.role === 'store' ? 'warning text-dark' : 'success'}`}>
                          {user.role === 'admin' ? 'Admin' : user.role === 'store' ? 'Store Owner' : 'Normal User'}
                        </span>
                      </td>
                      <td className="text-center">
                        <Link 
                          to={`/admin/users/${user.id}`} 
                          className="btn btn-sm btn-outline-info shadow-sm"
                        >
                          <FaEye className="me-1" /> View
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersList;
