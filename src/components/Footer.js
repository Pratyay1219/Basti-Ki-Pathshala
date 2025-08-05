import LogoImg from "../images/logo-light.png";

export default function Footer() {
    return (
        <div className="footer">
            <div className="row">
                <div className="footer-row col-md-4 col-12">
                    <a href=""><img src={LogoImg} style={{ width: "190px" }} /></a><br />
                    <p>
                        RAHUL SHARMA
                        <br></br>
                        Founder & President, Basti Ki Pathshala
                    </p>
                </div>
                <div className="footer-row col-md-4 col-12">
                    <h4>Our Work</h4>
                    <p>Educational Programs</p>
                    <p>School Supplies</p>
                    <p>Learning Centers</p>
                    <p>Community Outreach</p>
                </div>
                <div className="footer-row col-md-4 col-12">
                    <h4>Contact</h4>
                    <p>Email: info@bastikipathshala.org</p>
                    <p>Phone: +91 9876543210</p>
                </div>
                <div className="footer-row-2 col-12" style={{ marginTop: "20px" }}>
                    <span>Terms of Service &emsp; Privacy Policy</span>
                </div>
                <div className="footer-row-3 col-12" style={{ marginTop: "20px" }}>
                    <span>All Rights Reserved.</span>
                </div>
            </div>
        </div>
    );
}