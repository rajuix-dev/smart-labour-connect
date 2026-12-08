import { NavLink } from "react-router-dom";
import ProtectedDemo from "./ProtectedDemo.jsx";


export default function DashboardLayout({
    title,
    role,
    links,
    children
}) {
    return (

    <ProtectedDemo>
      <main className="dashboard-page">
          <div className="dashboard-shell">
              <aside className="dashboard-sidebar">
                  <div className="dashboard-role">{role}</div>
                  <h2>{title}</h2>


                  <nav>
                      {links.map((link) => (
                         <NavLink key={link.path} to={link.path}>
                             {link.label}
                         </NavLink>
                      ))}

                  </nav>
              </aside>


              <section className="dashboard-content">{children}</section>
          </div>
      </main>
    </ProtectedDemo>
    );
}
