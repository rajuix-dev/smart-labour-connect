import { useState } from "react";

import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";


const navigation = [
{ label: "Home", path: "/" },
{ label: "How It Works", path: "/how-it-works" },
{ label: "Workers", path: "/for-workers" },
{ label: "Customers", path: "/for-customers" },
{ label: "Contractors", path: "/for-contractors" },
{ label: "Find Jobs", path: "/find-jobs" },
{ label: "Find Workers", path: "/find-workers" }
];


export default function Header() {
const [menuOpen, setMenuOpen] = useState(false);


function closeMenu() {
    setMenuOpen(false);
}


return (
    <>
         <div className="demo-notice">
          Demo only: OTP, payments and identity verification are not active
          integrations.
         </div>


         <header className="site-header">

          <div className="nav-container">
              <Link className="brand" to="/" onClick={closeMenu}>
                  <span className="brand-mark">SLC</span>


                  <span>
                      Smart Labour Connect
                      <small>Kaam Sabke Liye, Samman Sabka</small>
                  </span>








              </Link>


              <nav className={menuOpen ? "main-nav main-nav-open" : "main-nav"}>
                  {navigation.map((item) => (
                      <NavLink
                          key={item.path}

                          to={item.path}
                          onClick={closeMenu}
                          className={({ isActive }) => (isActive ? "active-link" : "")}
                      >
                          {item.label}
                      </NavLink>
                  ))}
              </nav>


              <div className="header-actions">
                  <Link className="button button-outline" to="/login">
                      Login
                  </Link>


                  <Link className="button button-primary" to="/register">
                      Register
                  </Link>
              </div>


              <button
                  className="mobile-menu-button"
                  type="button"
                  aria-label="Open navigation"
                  onClick={() => setMenuOpen((current) => !current)}
              >
                  {menuOpen ? <X /> : <Menu />}
              </button>
          </div>
      </header>
    </>
    );
}
