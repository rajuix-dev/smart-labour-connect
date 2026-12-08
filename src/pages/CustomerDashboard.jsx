import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout.jsx";

import StatCard from "../components/StatCard.jsx";
import { workers } from "../data/demoData.js";


const links = [

{ label: "Dashboard", path: "/customer/dashboard" },
{ label: "Find workers", path: "/find-workers" },

{ label: "Post a job", path: "/for-customers" },
{ label: "Help", path: "/help" }

];


export default function CustomerDashboard() {
return (
  <DashboardLayout
      title="Customer application"
      role="Customer"

      links={links}
  >

      <div className="dashboard-heading">
          <div>

              <span className="eyebrow">Customer overview</span>
              <h1>Manage workers and jobs</h1>

          </div>


          <Link className="button button-primary" to="/for-customers">
              Post a job

          </Link>
      </div>


      <div className="dashboard-stat-grid">
          <StatCard value="12" label="Nearby workers" />

          <StatCard value="4" label="Hiring responses" />
          <StatCard value="2" label="Active jobs" />

          <StatCard value="6" label="Completed jobs" />
      </div>


      <section className="table-panel">

          <div className="table-heading">
              <div>








                  <h2>Suggested workers</h2>
                  <p>Illustrative profiles using demo data</p>

              </div>


              <Link className="button button-outline" to="/find-workers">
                  View all workers
              </Link>
          </div>


          <div className="table-scroll">
              <table>
                  <thead>

                      <tr>
                         <th>Worker</th>
                         <th>Skill</th>
                         <th>Location</th>

                         <th>Expected wage</th>
                         <th>Availability</th>
                      </tr>
                  </thead>


                  <tbody>
                      {workers.map((worker) => (
                         <tr key={worker.id}>
                             <td>{worker.name}</td>

                             <td>{worker.skill}</td>
                             <td>{worker.location}</td>
                             <td>{worker.wage}</td>
                             <td>

                                  <span className="status status-open">
                                    {worker.availability}

                                  </span>
                             </td>
                         </tr>

                      ))}
                  </tbody>
              </table>
          </div>

      </section>
  </DashboardLayout>









    );
}
