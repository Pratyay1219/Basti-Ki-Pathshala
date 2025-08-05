import React from "react";
import Footer from "../components/Footer";
import certificateImage from "../images/certificate.avif";

const OurCertificates = () => {
    return (
        <div>
            <div className="our-certificates">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <h1>Our Certificates</h1>
                            <div className="certificate-content">
                                <h2>Indian Society Registration Certificate</h2>
                                <div className="certificate-image">
                                    <div className="certificate-placeholder">
                                        <h3>Your Certificate Here</h3>
                                        <p>Upload your organization's certificate or registration document</p>
                                    </div>
                                </div>
                                <div className="certificate-text">
                                    <p>
                                        We are proud to be registered under the Indian Society Act, 1860, and we are committed to operating with transparency and accountability. Our registration is a testament to our dedication to creating positive change in the world and to our commitment to providing quality education to children in underserved communities.
                                    </p>
                                    <p>
                                        As a registered non-profit organization, we are held to a high standard of integrity and professionalism, and we take that responsibility very seriously. We are honored to have received this certificate from the government, and we are committed to upholding the values of the Basti Ki Pathshala as we continue our mission to break the barriers of education and create a better world for all children.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default OurCertificates; 