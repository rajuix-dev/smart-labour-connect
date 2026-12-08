import { Link } from "react-router-dom";


export default function Footer() {
    return (
  <footer className="site-footer">
      <div className="footer-grid">
          <div>
              <Link className="brand footer-brand" to="/">
                  <span className="brand-mark">SLC</span>
                  <span>Smart Labour Connect</span>
              </Link>


              <p>
                  A voice-first digital labour chowk connecting workers, customers
                  and contractors in Haryana.
              </p>
          </div>


          <div>
              <h3>Platform</h3>
              <Link to="/how-it-works">How It Works</Link>

              <Link to="/find-jobs">Find Jobs</Link>
              <Link to="/find-workers">Find Workers</Link>
              <Link to="/voice-demo">Voice Assistant</Link>
          </div>


          <div>
              <h3>For users</h3>
              <Link to="/for-workers">For Workers</Link>
              <Link to="/for-customers">For Customers</Link>
              <Link to="/for-contractors">For Contractors</Link>
              <Link to="/help">Help Centre</Link>
          </div>


          <div>
              <h3>Information</h3>
              <Link to="/contact">Contact</Link>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms and Conditions</Link>
              <p className="footer-note">Initial target market: Jhajjar, Haryana.</p>








          </div>
         </div>
    </footer>
    );
}
