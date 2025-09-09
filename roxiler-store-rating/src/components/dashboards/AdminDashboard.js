import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../../utils/dataUtils';
import { FaUsers, FaStore, FaStar, FaUserTie, FaUserFriends, FaUserShield } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
    normalUsers: 0,
    storeOwners: 0,
    adminUsers: 0
  });

  useEffect(() => {
    const dashboardStats = getDashboardStats();
    setStats(dashboardStats);
  }, []);

  return (
    <div className="container py-4">
      <h2 className="fw-bold text-dark mb-4">Admin Dashboard</h2>
      
     
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-3">
            <FaUsers size={28} className="text-secondary mb-2" />
            <h6 className="text-muted">Total Users</h6>
            <p className="fs-4 fw-semibold mb-0">{stats.totalUsers}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-3">
            <FaStore size={28} className="text-secondary mb-2" />
            <h6 className="text-muted">Total Stores</h6>
            <p className="fs-4 fw-semibold mb-0">{stats.totalStores}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-3">
            <FaStar size={28} className="text-secondary mb-2" />
            <h6 className="text-muted">Total Ratings</h6>
            <p className="fs-4 fw-semibold mb-0">{stats.totalRatings}</p>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-3">
            <FaUserFriends size={28} className="text-secondary mb-2" />
            <h6 className="text-muted">Normal Users</h6>
            <p className="fs-5 fw-semibold mb-0">{stats.normalUsers}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-3">
            <FaUserTie size={28} className="text-secondary mb-2" />
            <h6 className="text-muted">Store Owners</h6>
            <p className="fs-5 fw-semibold mb-0">{stats.storeOwners}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-3">
            <FaUserShield size={28} className="text-secondary mb-2" />
            <h6 className="text-muted">Admin Users</h6>
            <p className="fs-5 fw-semibold mb-0">{stats.adminUsers}</p>
          </div>
        </div>
      </div>

     
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
              <h6 className="mb-0 fw-semibold">Manage Users</h6>
              <Link to="/admin/users" className="btn btn-sm btn-outline-secondary">
                View All
              </Link>
            </div>
            <div className="card-body">
              <p className="text-muted small">You can manage all users from here:</p>
              <ul className="small text-muted">
                <li>View all registered users</li>
                <li>Add new users with different roles</li>
                <li>View user details</li>
              </ul>
              <Link to="/admin/users/add" className="btn btn-dark btn-sm">
                Add New User
              </Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
              <h6 className="mb-0 fw-semibold">Manage Stores</h6>
              <Link to="/stores" className="btn btn-sm btn-outline-secondary">
                View All
              </Link>
            </div>
            <div className="card-body">
              <p className="text-muted small">You can manage all stores from here:</p>
              <ul className="small text-muted">
                <li>View all registered stores</li>
                <li>Add new stores</li>
                <li>View store ratings</li>
              </ul>
              <Link to="/admin/stores/add" className="btn btn-dark btn-sm">
                Add New Store
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
