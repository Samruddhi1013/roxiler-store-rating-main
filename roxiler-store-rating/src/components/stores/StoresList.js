import React, { useEffect, useState } from 'react';
import { FaSortDown, FaSortUp, FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { addOrUpdateRating, getAllStoresWithRatings, getRatingByUserAndStore } from '../../utils/dataUtils';

const StoresList = ({ currentUser }) => {
  const [stores, setStores] = useState([]);
  const [filteredStores, setFilteredStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'asc'
  });
  const [userRatings, setUserRatings] = useState({});
  const [hoveredRatings, setHoveredRatings] = useState({});
  const [ratingSuccess, setRatingSuccess] = useState({});

  useEffect(() => {
    const allStores = getAllStoresWithRatings();
    setStores(allStores);
    setFilteredStores(allStores);

    const ratings = {};
    if (currentUser) {
      allStores.forEach(store => {
        const rating = getRatingByUserAndStore(currentUser.id, store.id);
        if (rating) {
          ratings[store.id] = rating.rating;
        }
      });
      setUserRatings(ratings);
    }
  }, [currentUser]);

  useEffect(() => {
    let result = stores;
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      result = result.filter(store =>
        store.name.toLowerCase().includes(lowercasedTerm) ||
        store.address.toLowerCase().includes(lowercasedTerm)
      );
    }

    result = [...result].sort((a, b) => {
      if (sortConfig.key === 'rating') {
        const ratingA = parseFloat(a[sortConfig.key]);
        const ratingB = parseFloat(b[sortConfig.key]);
        if (ratingA < ratingB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (ratingA > ratingB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      } else {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      }
    });

    setFilteredStores(result);
  }, [stores, searchTerm, sortConfig]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'asc'
        ? <FaSortUp className="ms-1 text-primary" />
        : <FaSortDown className="ms-1 text-primary" />;
    }
    return null;
  };

  const handleRatingHover = (storeId, rating) => {
    setHoveredRatings({ ...hoveredRatings, [storeId]: rating });
  };

  const handleRatingLeave = (storeId) => {
    setHoveredRatings({ ...hoveredRatings, [storeId]: 0 });
  };

  const handleRatingClick = (storeId, rating) => {
    addOrUpdateRating(currentUser.id, storeId, rating);
    setUserRatings({ ...userRatings, [storeId]: rating });
    setRatingSuccess({ ...ratingSuccess, [storeId]: true });

    setTimeout(() => {
      setRatingSuccess({ ...ratingSuccess, [storeId]: false });
    }, 2000);

    const updatedStores = stores.map(store => {
      if (store.id === storeId) {
        const allStores = getAllStoresWithRatings();
        const updatedStore = allStores.find(s => s.id === storeId);
        return updatedStore || store;
      }
      return store;
    });

    setStores(updatedStores);
  };

  const RatingStars = ({ storeId }) => {
    const currentRating = userRatings[storeId] || 0;
    const hoverRating = hoveredRatings[storeId] || 0;
    const hasSuccessIndicator = ratingSuccess[storeId];

    return (
      <div className="text-center">
        <div className="rating-container d-flex justify-content-center">
          {[1, 2, 3, 4, 5].map(star => (
            <FaStar
              key={star}
              className={`mx-1 ${star <= (hoverRating || currentRating) ? 'text-warning' : 'text-secondary'}`}
              style={{
                fontSize: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                transform: hoverRating === star ? 'scale(1.2)' : 'scale(1)'
              }}
              onMouseEnter={() => handleRatingHover(storeId, star)}
              onMouseLeave={() => handleRatingLeave(storeId)}
              onClick={() => handleRatingClick(storeId, star)}
            />
          ))}
        </div>

        {hasSuccessIndicator && (
          <div className="text-success small mt-1">✔ Rating saved</div>
        )}
        {!currentRating && !hoverRating && (
          <div className="text-muted small mt-1">Click to rate</div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">Stores</h2>
        {currentUser?.role === 'admin' && (
          <Link to="/admin/stores/add" className="btn btn-primary shadow-sm">
            + Add Store
          </Link>
        )}
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="🔍 Search by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          {filteredStores.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="clickable" onClick={() => handleSort('name')}>
                      Store Name {getSortIcon('name')}
                    </th>
                    <th className="clickable" onClick={() => handleSort('address')}>
                      Address {getSortIcon('address')}
                    </th>
                    <th className="clickable" onClick={() => handleSort('rating')}>
                      Overall Rating {getSortIcon('rating')}
                    </th>
                    {currentUser?.role !== 'store' && <th>Your Rating</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredStores.map(store => (
                    <tr key={store.id}>
                      <td className="fw-semibold">{store.name}</td>
                      <td className="text-muted">
                        {store.address.length > 50 ? `${store.address.substring(0, 50)}...` : store.address}
                      </td>
                      <td>
                        <span className="badge bg-primary">{store.rating}</span>
                      </td>
                      {currentUser?.role !== 'store' && (
                        <td>
                          <RatingStars storeId={store.id} />
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-info m-3">No stores found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoresList;
