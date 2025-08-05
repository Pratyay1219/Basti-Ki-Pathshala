import React from "react";
import Footer from "../components/Footer";

const ContactUs = () => {
    return (
        <div>
            <div className="contact-us-page" style={{ marginTop: '110px', padding: '50px 20px' }}>
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center">
                            <h1 style={{ color: 'rgb(237, 7, 1)', marginBottom: '30px' }}>
                                Contact <span style={{ color: '#163172' }}>Basti Ki Pathshala</span>
                            </h1>
                            <p style={{ fontSize: '18px', color: '#666', marginBottom: '50px' }}>
                                Get in touch with us to learn more about our educational programs and how you can help.
                            </p>
                        </div>
                    </div>
                    
                    <div className="row">
                        <div className="col-lg-6 col-12">
                            <div style={{ background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
                                <h3 style={{ color: '#333', marginBottom: '30px' }}>Contact Information</h3>
                                <div style={{ marginBottom: '20px' }}>
                                    <p><i className="fa-solid fa-envelope" style={{ marginRight: '10px', color: 'rgb(237, 7, 1)' }}></i>
                                    Email: info@bastikipathshala.org</p>
                                </div>
                                <div style={{ marginBottom: '20px' }}>
                                    <p><i className="fa-solid fa-phone" style={{ marginRight: '10px', color: 'rgb(237, 7, 1)' }}></i>
                                    Phone: +91 9876543210</p>
                                </div>
                                <div style={{ marginBottom: '20px' }}>
                                    <p><i className="fa-solid fa-map-pin" style={{ marginRight: '10px', color: 'rgb(237, 7, 1)' }}></i>
                                    Address: Mumbai, Maharashtra, India</p>
                                </div>
                                <div style={{ marginBottom: '20px' }}>
                                    <p><i className="fa-solid fa-clock" style={{ marginRight: '10px', color: 'rgb(237, 7, 1)' }}></i>
                                    Office Hours: Monday to Friday, 9:00 AM to 6:00 PM</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-lg-6 col-12">
                            <div style={{ background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
                                <h3 style={{ color: '#333', marginBottom: '30px' }}>Send us a Message</h3>
                                <form>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Name:</label>
                                        <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }} />
                                    </div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Email:</label>
                                        <input type="email" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }} />
                                    </div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Subject:</label>
                                        <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }} />
                                    </div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Message:</label>
                                        <textarea rows="5" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}></textarea>
                                    </div>
                                    <button type="submit" style={{ 
                                        background: 'rgb(237, 7, 1)', 
                                        color: 'white', 
                                        padding: '12px 30px', 
                                        border: 'none', 
                                        borderRadius: '5px',
                                        cursor: 'pointer',
                                        fontSize: '16px'
                                    }}>
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
  };
  
  export default ContactUs;
  