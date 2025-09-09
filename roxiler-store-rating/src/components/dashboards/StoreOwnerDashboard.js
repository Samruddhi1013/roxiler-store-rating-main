import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStoreAverageRating, getStoreByEmail, getUsersWhoRatedStore } from '../../utils/dataUtils';

const StoreOwnerDashboard = () => {
  const [store, setStore] = useState(null);
  const [stats, setStats] = useState({
    totalRatings: 0,
    averageRating: 0
  });
  const [userRatings, setUserRatings] = useState([]);
  
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    const storeData = getStoreByEmail(currentUser.email);
    if (storeData) {
      setStore(storeData);
      const avgRating = getStoreAverageRating(storeData.id);
      const ratings = getUsersWhoRatedStore(storeData.id);
      setUserRatings(ratings);
      
      setStats({
        totalRatings: ratings.length,
        averageRating: avgRating
      });
    }
  }, []);
  
  if (!store) {
    return (
      <div className="alert alert-warning shadow-sm border-0">
        No store associated with your account. Please contact the administrator.
      </div>
    );
  }
  
  return (
    <div className="container py-4">
      <h2 className="fw-bold text-dark mb-4">Store Owner Dashboard</h2>
      
      
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white border-0">
          <h5 className="mb-0 fw-semibold">Store Information</h5>
        </div>
        <div className="card-body">
          <h4 className="fw-bold">{store.name}</h4>
          <p className="mb-1"><strong>Email:</strong> {store.email}</p>
          <p className="mb-1"><strong>Address:</strong> {store.address}</p>
        </div>
      </div>
   
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 text-center p-3">
            <h6 className="text-muted">Total Ratings</h6>
            <p className="fs-4 fw-semibold mb-0">{stats.totalRatings}</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow-sm border-0 text-center p-3">
            <h6 className="text-muted">Average Rating</h6>
            <p className="fs-4 fw-semibold mb-0">{stats.averageRating}</p>
          </div>
        </div>
      </div>
    
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-header bg-white border-0">
          <h5 className="mb-0 fw-semibold">User Ratings</h5>
        </div>
        <div className="card-body">
          {userRatings.length > 0 ? (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Rating</th>
                    <th>Rated On</th>
                  </tr>
                </thead>
                <tbody>
                  {userRatings.map((rating, index) => (
                    <tr key={index}>
                      <td>{rating.name}</td>
                      <td>{rating.email}</td>
                      <td>{rating.rating}</td>
                      <td>{new Date(rating.ratedAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-info border-0 shadow-sm">
              No ratings received yet.
            </div>
          )}
        </div>
      </div>
      
     
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-header bg-white border-0">
          <h5 className="mb-0 fw-semibold">Quick Actions</h5>
        </div>
        <div className="card-body">
          <Link to="/change-password" className="btn btn-dark btn-sm">
            Change Password
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StoreOwnerDashboard;
