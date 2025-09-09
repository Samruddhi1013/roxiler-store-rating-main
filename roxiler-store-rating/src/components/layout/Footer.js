import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row gy-3">
         
          <div className="col-md-6">
            <h5 className="fw-bold">Store Rating System</h5>
            <p className="mb-0 small text-secondary">
              Developed by <span className="fw-semibold text-white">Samruddhi Shirole</span>
            </p>
          </div>

        
          <div className="col-md-3">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><Link to="/" className="text-decoration-none text-white-50">Home</Link></li>
              <li><Link to="/login" className="text-decoration-none text-white-50">Login</Link></li>
              <li><Link to="/register" className="text-decoration-none text-white-50">Register</Link></li>
            </ul>
          </div>

         
          <div className="col-md-3">
            <h6 className="fw-bold">Connect With Me</h6>
            <div className="d-flex gap-3 mt-2">
              <a 
                href="https://github.com/Samruddhi1013" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white fs-5"
              >
                <FaGithub />
              </a>
              <a 
                href="https://linkedin.com/in/samruddhi-shirole-a83695270" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white fs-5"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light" />
        <div className="text-center small text-secondary">
          &copy; {new Date().getFullYear()} Store Rating System | Created by Samruddhi Shirole
        </div>
      </div>
    </footer>
  );
};

export default Footer;
