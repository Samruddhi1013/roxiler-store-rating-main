import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRatingByUserAndStore, getRatingsByStoreId, getStores } from '../../utils/dataUtils';

const UserDashboard = () => {
  const [stats, setStats] = useState({
    totalStores: 0,
    ratedStores: 0,
    averageRating: 0
  });
  const [recentRatings, setRecentRatings] = useState([]);
  
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const stores = getStores();
    const ratings = [];
    let totalRating = 0;
    let ratedCount = 0;
    
    stores.forEach(store => {
      const rating = getRatingByUserAndStore(currentUser.id, store.id);
      if (rating) {
        totalRating += rating.rating;
        ratedCount++;
        const storeRatings = getRatingsByStoreId(store.id);
        const storeAvgRating = storeRatings.length > 0 
          ? storeRatings.reduce((sum, r) => sum + r.rating, 0) / storeRatings.length 
          : 0;
        
        ratings.push({
          storeId: store.id,
          storeName: store.name,
          userRating: rating.rating,
          storeAvgRating: storeAvgRating.toFixed(1),
          updatedAt: new Date(rating.updatedAt).toLocaleDateString()
        });
      }
    });
    
    ratings.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    
    setRecentRatings(ratings.slice(0, 5));
    
    setStats({
      totalStores: stores.length,
      ratedStores: ratedCount,
      averageRating: ratedCount > 0 ? (totalRating / ratedCount).toFixed(1) : 0
    });
  }, []);
  
  return (
    <div className="container py-4">
      <h2 className="mb-4 fw-bold text-dark">User Dashboard</h2>
      
    
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="stat-card shadow-sm rounded p-3 bg-white text-center border">
            <h6 className="text-muted">Total Stores</h6>
            <p className="fs-4 fw-semibold text-primary mb-0">{stats.totalStores}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card shadow-sm rounded p-3 bg-white text-center border">
            <h6 className="text-muted">Stores You've Rated</h6>
            <p className="fs-4 fw-semibold text-success mb-0">{stats.ratedStores}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card shadow-sm rounded p-3 bg-white text-center border">
            <h6 className="text-muted">Your Avg. Rating</h6>
            <p className="fs-4 fw-semibold text-warning mb-0">{stats.averageRating}</p>
          </div>
        </div>
      </div>
      
      
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-semibold">Your Recent Ratings</h5>
          <Link to="/stores" className="btn btn-sm btn-primary">View All Stores</Link>
        </div>
        <div className="card-body">
          {recentRatings.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Store Name</th>
                    <th>Your Rating</th>
                    <th>Store Avg. Rating</th>
                    <th>Rated On</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRatings.map(rating => (
                    <tr key={rating.storeId}>
                      <td className="fw-medium">{rating.storeName}</td>
                      <td>{rating.userRating}</td>
                      <td>{rating.storeAvgRating}</td>
                      <td>{rating.updatedAt}</td>
                      <td className="text-center">
                        <Link to={`/stores`} className="btn btn-sm btn-outline-primary">
                          Update Rating
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-info mb-0">
              You haven't rated any stores yet. <Link to="/stores">Browse stores</Link> to submit ratings.
            </div>
          )}
        </div>
      </div>
      
   
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white border-bottom">
          <h5 className="mb-0 fw-semibold">Quick Actions</h5>
        </div>
        <div className="card-body">
          <div className="d-flex gap-2">
            <Link to="/stores" className="btn btn-primary">Browse Stores</Link>
            <Link to="/change-password" className="btn btn-outline-secondary">Change Password</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
