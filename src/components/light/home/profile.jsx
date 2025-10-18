import React from 'react';

function Profile() {
  return (
    <section className="intro-profile md-mb50">
      <div className="row rest">
        <div className="col-lg-4 box-img main-bg">
          <div className="cont valign">
            <div className="full-width">
              <div className="img">
                {/* <img src="/light/assets/imgs/header/profile.jpg" alt="" /> */}
                {/* <span className="icon">
                  <img src="/light/assets/imgs/header/icon1.png" alt="" />
                </span>
                <span className="icon">
                  <img src="/light/assets/imgs/header/icon2.png" alt="" />
                </span>
                <span className="icon">
                  <img src="/light/assets/imgs/header/icon4.png" alt="" />
                </span> */}
              </div>
              <div className="info text-center mt-30">
                <h5>Nikhil Vijay Kumar Kudipudi</h5>
                
              </div>
              <div className="social text-center mt-20">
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
          </div>
        </div>
        <div className="col-lg-8 content main-bg">
          <h1>
            Hello, I’m <span className="main-color">Nikhil Vijay Kumar Kudipudi</span>, FullStack Developer and{' '}
            <span className="bord">
              Servicenow Enthusiast <i></i>
            </span>{' '}
            
          </h1>
          <div className="stauts mt-80">
            <div className="d-flex align-items-center">
              {/* <div className="mr-40">
                <div className="d-flex align-items-center">
                  <h2>14</h2>
                  <p>
                    Years <br /> of Experance
                  </p>
                </div>
              </div>
              <div className="mr-40">
                <div className="d-flex align-items-center">
                  <h2>6k</h2>
                  <p>
                    Clients <br /> Worldwide
                  </p>
                </div>
              </div> */}
              <div>
                <div className="butn-presv">
                  <a href="#0" className="butn butn-md butn-bord radius-5 skew">
                    <span>Downlaod Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
