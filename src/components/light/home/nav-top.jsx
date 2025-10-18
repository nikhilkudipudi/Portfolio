import React from 'react';

function NavTop() {
  return (
    <div className="nav-top pt-30 pb-30">
      <div className="container">
        <div className="row">
          <div className="col-md-4 valign">
            
          </div>
          <div className="col-md-4 valign">
            <div className="social text-center full-width">
            
              <a href="https://github.com/nikhilkudipudi">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/nikhil-vijay-kumar-kudipudi">
                <i className="fab fa-linkedin-in"></i>
              </a>
               <a href="https://leetcode.com/u/nikhilkudipudi/">
                <i class="fas fa-code"></i>
              </a> 
            </div>
          </div>
          <div className="col-md-4 valign">
            <div className="full-width info">
              {/* <div className="d-flex justify-content-end">
                <a href="mailto:abc@example.com">
                  <span className="sub-title fz-12">Gavi@website.com</span>
                </a>
              </div> */}
            </div>
          </div>
        </div>
        <div className="nav-butn">
          <span className="pe-7s-menu"></span>
        </div>
      </div>
    </div>
  );
}

export default NavTop;
