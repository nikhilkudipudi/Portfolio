import React from 'react';
import data2 from '../../../ldata/home/skills2.json';

import { useState } from "react";
const ImageModal = ({ imageUrl, onClose }) => {
  // Inline styles for simplicity, avoiding external CSS dependencies
  const modalStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  };

  const imageStyle = {
    maxWidth: '90%',
    maxHeight: '90%',
    borderRadius: '8px',
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '20px',
    right: '30px',
    fontSize: '30px',
    color: 'white',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
  };

  return (
    <div style={modalStyle} onClick={onClose}>
      <button style={closeButtonStyle} onClick={onClose}>&times;</button>
      <img src={imageUrl} alt="Certificate Preview" style={imageStyle} />
    </div>
  );
};

function Awards(){
    const [selectedImage, setSelectedImage] = useState(null);
    return(
        <>
        <div
      className="sec-box skills section-padding bord-thin-bottom"
      id="skills"
    >
      <div className="row">
        <div className="col-lg-4 valign">
          <div className="sec-head md-mb80 wow fadeIn">
            
            <h3>
              <span className="main-color">Awards</span> & Recognitions
            </h3>
          </div>
        </div>
        </div>
        <div className="awards mt-100">
        <div className="row md-marg">
          {data2.map((item, index) => (
            <div key={index} className="col-lg-4 mb-25">
              <div
                className="award-item sub-bg md-mb30 wow fadeInUp"
                data-wow-delay={`${0.2 + index * 0.1}s`} // Stagger the animation delay
              >
                <div className="d-flex">
                  {/* <div>
                   
                    <span>0{index + 1}</span>
                  </div> */}
                  <div className="ml-auto">
                    <span>{item.year}</span>
                  </div>
                </div>
                {/* Added cursor-pointer and onClick handler */}
                <div 
                  className="img icon-img-150 " 
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedImage(item.photo)}
                >
                  <img src={item.photo} alt={item.title} />
                </div>
                {/* Made the title dynamic from data */}
                <h6>{item.issuer}</h6> 
                <span className="sub-title main-color mt-10">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conditionally render the modal */}
      {selectedImage && <ImageModal imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />}
        </div>
        </>)
}
export default Awards;
    
