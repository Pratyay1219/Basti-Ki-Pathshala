import AboutImg from "../images/about4.jpg";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ImageSlider from "../components/ImageSlider";
import FeaturesCard from "../components/FeaturesCard";
import AdoptPetComponent from "../components/AdoptPet";
import Footer from "../components/Footer";


const Home = () => {
  const username = localStorage.getItem("username");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        const offset = 100; // Adjust the margin from the top
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <div>
      <ImageSlider />

      <div id="about-us" className="about-us">
        <div className="row">
          <div className="col-lg-6 col-12 order-md-1 order-sm-1 order-2 about-body">
            <h4>About Us</h4>
            <h2>What is <span className="she-can">Basti Ki Pathshala</span>?</h2>
            <p>Basti Ki Pathshala is a non-profit organization dedicated to breaking the barriers of education in underserved communities. We provide quality education to children living in slum areas, empowering them with the knowledge and skills they need to build a brighter future. <br /><br />
              We believe that every child deserves the opportunity to learn and grow, regardless of their background or circumstances, and we work tirelessly to create a world where education is accessible to all. We are committed to breaking down barriers and creating lasting change, and we invite you to join us in our mission to empower children through education and create a better future for all.</p>
          </div>
          <div className="col-lg-6 col-12 order-md-2 order-sm-2 order-1 about-body">
            <img src={AboutImg} alt="Basti Ki Pathshala - Children Education" />
          </div>
        </div>
      </div>
      <div className="features">
      <FeaturesCard />
      </div>

      <div id="release-pet" className="release-pet">
        {/* <img src="../../images/release-pet.jpg" /> */}
        <div className="row">
          <div className="col-lg-6 col-12 text-center">
            <img src="../../images/release-pet-normal.jpg" alt="Children learning together" />
          </div>
          <div className="col-lg-6 col-12 release-content">
            <h1>Together, Let's Make a Difference!</h1>
            <p>At Basti Ki Pathshala, our mission is to break the barriers of education in underserved communities. We provide quality education to children living in slum areas, empowering them with the knowledge and skills they need to build a brighter future. We believe every child deserves the chance to learn and grow, regardless of their background. Through educational programs, skill-building workshops, and learning resources, we strive to break the cycle of poverty through education.
            Your support can make a lasting impact — from school supplies to educational programs, every donation helps change lives. Join us in creating a world where every child can access quality education.</p>
            <button className="release-btn" onClick={() => navigate(`/donate`)}>
              <span>Donate</span>
            </button>
          </div>
        </div>
      </div>

      <div id="contact-us" className="contact-us">
        <div className="row contact-us-body">
          <div className=" contact-us-content col-lg-6 col-12">
            <h4>Contact Us</h4>
            <p>If you have any questions or enquiries,
              please don't hesitate to send us a message and we will try our best to get back to you shortly.</p>
            <p>
              <i className="fa-solid fa-envelope"></i> Email Us: info@bastikipathshala.org
            </p>
            <p>
              <i className="fa-solid fa-phone"></i> Call Us: +91 9876543210
            </p>
            <p>
              <i className="fa-solid fa-map-pin" style={{ paddingRight: "15px" }}></i> Visit Us: Mumbai, Maharashtra
            </p>
            <p>
              <i className="fa-solid fa-info-circle"></i> Operation Hours: Monday to Friday, 9am to 6pm
            </p>
          </div>

          <div className="col-lg-6 col-12">
            <div className="form-container">
              <h2>Send us an Enquiry</h2>
              <div className="col-12">
                <label className="label-style">Name:</label>
                <div className="input-icon">
                  <i className="fa-solid fa-address-card"></i>
                  <input type="text" id="name" name="name" />
                </div>
              </div>
              <div className="col-12">
                <label className="label-style">Email:</label>
                <div className="input-icon">
                  <i className="fa-solid fa-envelope"></i>
                  <input type="text" id="email" name="email" />
                </div>
              </div>
              <div className="col-12">
                <label className="label-style">Contact Number:</label>
                <div className="input-icon">
                  <i className="fa-solid fa-phone"></i>
                  <input type="text" id="phone" name="phone" />
                </div>
              </div>
              <div className="col-12">
                <label className="label-style">Message:</label>
                <div className="input-icon">
                  <textarea type="text" id="message" name="message" placeholder="Please type your message here" style={{backgroundColor : "transparent"}} />
                </div>
              </div>
              <div className="col-12">
                <button className="contact-btn"><i className="fa fa-paper-plane"></i> Send Message</button>
              </div>
            </div>
          </div>
          <div className="col-12">
            <h1>Our Headquarter</h1>
            <br/>

            <div style={{ width: "100%", height: "600px", overflow: "hidden", borderRadius: "10px" }}>
              <iframe
                title="Google Map"
                width="100%"
                height="100%"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.246111115834!2d77.3319035749553!3d28.592392685903356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4dccbf77f2d%3A0xe1d5749c92937804!2sNoida%20Rd!5e0!3m2!1sen!2sin!4v1754121035079!5m2!1sen!2sin"
              ></iframe>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
