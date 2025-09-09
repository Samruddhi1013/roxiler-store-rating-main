import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addStore, addUser, getUserByEmail } from '../../utils/dataUtils';
import { validatePassword, validateStoreForm } from '../../utils/validationUtils';

const AddStore = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: 'Store@123', // Default password
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }

    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStoreForm(formData);
    const passwordError = validatePassword(formData.password);

    if (passwordError) {
      validationErrors.password = passwordError;
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const existingUser = getUserByEmail(formData.email);
    if (existingUser) {
      setSubmitError('Email already registered');
      return;
    }

    const newStore = {
      name: formData.name,
      email: formData.email,
      address: formData.address,
    };

    addStore(newStore);

    const storeOwner = {
      name: formData.name,
      email: formData.email,
      address: formData.address,
      password: formData.password,
      role: 'store'
    };

    addUser(storeOwner);
    setSuccess(true);

    setFormData({
      name: '',
      email: '',
      address: '',
      password: 'Store@123'
    });

    setTimeout(() => {
      navigate('/stores');
    }, 2000);
  };

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg rounded-4 border-0">
            <div className="card-body p-4">
              <h2 className="mb-4 text-center fw-bold text-primary">➕ Add New Store</h2>

              {success && (
                <div className="alert alert-success text-center rounded-3" role="alert">
                  ✅ Store created successfully! Redirecting...
                </div>
              )}

              {submitError && (
                <div className="alert alert-danger text-center rounded-3" role="alert">
                  ⚠️ {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">Store Name</label>
                  <input
                    type="text"
                    className={`form-control rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Min 20 characters, Max 60 characters"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">Store Email</label>
                  <input
                    type="email"
                    className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@store.com"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="address" className="form-label fw-semibold">Store Address</label>
                  <textarea
                    className={`form-control rounded-3 ${errors.address ? 'is-invalid' : ''}`}
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Max 400 characters"
                  ></textarea>
                  {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-semibold">Store Owner Password</label>
                  <input
                    type="password"
                    className={`form-control rounded-3 ${errors.password ? 'is-invalid' : ''}`}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="8-16 chars, include uppercase & special"
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                  <div className="form-text">Default password is set. You can change it if needed.</div>
                </div>

                <div className="d-flex justify-content-between mt-4">
                  <button type="submit" className="btn btn-primary px-4 rounded-3" disabled={success}>
                    Create Store
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4 rounded-3"
                    disabled={success}
                    onClick={() => navigate('/stores')}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStore;
