import React from 'react'; 
import { FaGithub, FaGlobe, FaLinkedin } from 'react-icons/fa';

const About = () => {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <div className="card border-0 shadow">
            <div className="card-body p-5">
              <h2 className="text-center mb-4">About Store Rating System</h2>
              
              
              <div className="mb-4">
                <h4>Project Overview</h4>
                <p>
                  The Store Rating System is a full-featured web application that allows users to submit ratings for stores
                  registered on the platform. This project was built as part of a hands-on learning initiative.
                </p>
                <p>
                  The application features a role-based access control system with three user types: System Administrator,
                  Normal User, and Store Owner, each with their own set of functionalities.
                </p>
              </div>
              
            
              <div className="mb-4">
                <h4>Technologies Used</h4>
                <ul>
                  <li><strong>Frontend:</strong> React.js, Bootstrap</li>
                  <li><strong>State Management:</strong> React Hooks</li>
                  <li><strong>Routing:</strong> React Router</li>
                  <li><strong>Database:</strong> MySQL, MongoDB</li>
                  <li><strong>Backend:</strong> PHP, APIs (Postman tested)</li>
                  <li><strong>Version Control:</strong> Git & GitHub</li>
                </ul>
              </div>
              
             
              <div className="mb-4">
                <h4>About the Developer</h4>
                <div className="d-flex align-items-center mb-3">
                  <div className="me-3">
                    <img 
                      src="https://avatars.githubusercontent.com/u/141735037?v=4" 
                      alt="Samruddhi Shirole" 
                      className="rounded-circle" 
                      style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/80';
                      }}
                    />
                  </div>
                  <div>
                    <h5 className="mb-1">Samruddhi Shirole</h5>
                    <p className="mb-0 text-muted">Aspiring Junior Web Developer | Full Stack Enthusiast</p>
                    <div className="social-links d-flex gap-2 mt-2">
                      <a href="https://github.com/Samruddhi1013" target="_blank" rel="noopener noreferrer" className="text-dark fs-5">
                        <FaGithub />
                      </a>
                      <a href="https://linkedin.com/in/samruddhi-shirole-a83695270" target="_blank" rel="noopener noreferrer" className="text-primary fs-5">
                        <FaLinkedin />
                      </a>
                      <a href="mailto:samruddhishirole10@gmail.com" className="text-danger fs-5">
                        <FaGlobe />
                      </a>
                    </div>
                  </div>
                </div>
                <p>
                  I am passionate about building responsive and user-friendly web applications. 
                  I have hands-on experience in both frontend and backend development, RESTful API integration, 
                  and version control using Git. I enjoy learning new technologies and applying them to real-world projects.
                </p>
              </div>

             
              <div className="mb-4">
                <h4>Intern Experience</h4>
                <p><strong>Full Stack Web Development Intern</strong> – Sudaku’s CodeClause (Jan 2025 – June 2025)</p>
                <ul>
                  <li>Designed and implemented responsive front-end interfaces with Bootstrap and React.js.</li>
                  <li>Integrated dynamic backend functionality using PHP and MySQL.</li>
                  <li>Worked with RESTful APIs (tested via Postman) and Git-based workflows.</li>
                  <li>Collaborated in a 5-member team, following Agile methodologies.</li>
                </ul>
              </div>

           
              <div className="mb-4">
                <h4>Projects</h4>
                <ul>
                  <li>
                    <strong>ClauseX – Education & Learning Platform:</strong> 
                    Developed a responsive platform offering live sessions, job listings, online code compiler, 
                    and curated Udemy courses. Implemented authentication, dashboards, and RESTful APIs.
                  </li>
                  <li>
                    <strong>Paint Plus:</strong> 
                    Built a client website for a paint company to showcase products, services, and customer inquiries. 
                    Integrated forms, galleries, and optimized responsiveness.
                  </li>
                </ul>
              </div>

              
              <div className="mb-4">
                <h4>Education</h4>
                <ul>
                  <li><strong>B.Tech in Computer Science Engineering</strong> – JSPM’s Bhivarabai Sawant Institute of Technology and Research, Wagholi | CGPA: 8.2</li>
                  <li><strong>Diploma in Computer Technology</strong> – Samarth Polytechnic, Belhe | 85%</li>
                  <li><strong>SSC</strong> – SPJ English Medium, Pabal | 78%</li>
                </ul>
              </div>
              
              
              <div className="text-center mt-5">
                <a href="https://github.com/Samruddhi1013" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary me-2">
                  View My GitHub
                </a>
                <a href="https://linkedin.com/in/samruddhi-shirole-a83695270" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
