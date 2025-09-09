import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getStoreAverageRating, getUserById } from '../../utils/dataUtils';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [storeRating, setStoreRating] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = getUserById(id);
    if (!userData) {
      navigate('/admin/users');
      return;
    }
    
    setUser(userData);
    
    if (userData.role === 'store') {
      const storeId = `store${userData.id.replace('user', '')}`;
      const avgRating = getStoreAverageRating(storeId);
      setStoreRating(avgRating);
    }
    
    setLoading(false);
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (!user) {
    return <div className="text-center mt-5 text-danger fw-bold">User not found</div>;
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">
          <i className="bi bi-person-circle me-2"></i>User Details
        </h2>
        <Link to="/admin/users" className="btn btn-outline-primary shadow-sm">
          <i className="bi bi-arrow-left me-1"></i> Back to Users
        </Link>
      </div>
      
      <div className="card shadow-lg border-0 rounded-3">
        <div className="card-header bg-gradient text-white d-flex justify-content-between align-items-center"
          style={{ background: "linear-gradient(90deg, #4facfe, #00f2fe)" }}>
          <h5 className="mb-0 fw-bold">
            {user.name}
          </h5>
          <span className={`badge px-3 py-2 fs-6 bg-${user.role === 'admin' ? 'danger' : user.role === 'store' ? 'warning text-dark' : 'success'}`}>
            {user.role === 'admin' ? 'Admin' : user.role === 'store' ? 'Store Owner' : 'Normal User'}
          </span>
        </div>

        <div className="card-body p-4">
          <div className="row">
            <div className="col-md-6 mb-3">
              <p className="mb-2"><strong>User ID:</strong> <span className="text-muted">{user.id}</span></p>
              <p className="mb-2"><strong>Email:</strong> <span className="text-muted">{user.email}</span></p>
              <p className="mb-2"><strong>Role:</strong> 
                <span className="ms-1 fw-semibold">
                  {user.role === 'admin' ? 'Admin' : user.role === 'store' ? 'Store Owner' : 'Normal User'}
                </span>
              </p>
              
              {user.role === 'store' && storeRating !== null && (
                <p className="mb-2"><strong>Store Rating:</strong> ⭐ {storeRating}</p>
              )}
            </div>

            <div className="col-md-6">
              <p className="mb-2"><strong>Address:</strong></p>
              <div className="border rounded-3 p-3 bg-light shadow-sm">
                {user.address}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
