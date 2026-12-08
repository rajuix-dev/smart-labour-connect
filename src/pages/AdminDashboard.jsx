import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";

import { complaints } from "../data/demoData.js";


const links = [
     { label: "Dashboard", path: "/admin/dashboard" },

     { label: "Find workers", path: "/find-workers" },
     { label: "Jobs", path: "/find-jobs" },

     { label: "Help", path: "/help" }
];


const verificationQueue = [

     {
          id: "VER-101",
          user: "Demo Worker 1",

          type: "Profile review",
          status: "Pending"

     },
     {

          id: "VER-102",
          user: "Demo Contractor 1",

          type: "Business information",
          status: "Pending"

     },
     {

          id: "VER-103",
          user: "Demo Worker 2",
          type: "Submitted document",
          status: "Reviewing"

     }
];


export default function AdminDashboard() {
     return (

          <DashboardLayout
              title="Administration"

              role="Admin"
              links={links}

          >
              <div className="dashboard-heading">








               <div>
                   <span className="eyebrow">Platform overview</span>

                   <h1>Trust, moderation and operations</h1>
               </div>
           </div>


           <div className="dashboard-stat-grid dashboard-stat-grid-large">
               <StatCard value="128" label="Total demo users" />
               <StatCard value="86" label="Workers" />
               <StatCard value="24" label="Jobs" />

               <StatCard value="7" label="Verification requests" />
               <StatCard value="3" label="Complaints" />

               <StatCard value="64%" label="Voice success demo" />
           </div>


           <div className="admin-grid">

               <section className="table-panel">
                   <div className="table-heading">
                       <div>

                           <h2>Verification queue</h2>
                           <p>No verification is automatically approved</p>
                       </div>
                   </div>


                   <div className="table-scroll">

                       <table>
                           <thead>

                              <tr>
                                  <th>ID</th>

                                  <th>User</th>
                                  <th>Type</th>

                                  <th>Status</th>
                              </tr>
                           </thead>


                           <tbody>

                              {verificationQueue.map((item) => (
                                  <tr key={item.id}>
                                       <td>{item.id}</td>
                                       <td>{item.user}</td>

                                       <td>{item.type}</td>
                                       <td>








                                         <span className="status status-pending">
                                          {item.status}
                                         </span>
                                       </td>

                                  </tr>
                              ))}

                           </tbody>
                       </table>

                   </div>
               </section>


               <section className="table-panel">

                   <div className="table-heading">
                       <div>

                           <h2>Complaint queue</h2>
                           <p>Illustrative complaint records</p>

                       </div>
                   </div>


                   <div className="table-scroll">
                       <table>

                           <thead>
                              <tr>

                                  <th>ID</th>
                                  <th>Category</th>

                                  <th>Location</th>
                                  <th>Status</th>

                              </tr>
                           </thead>


                           <tbody>

                              {complaints.map((item) => (
                                  <tr key={item.id}>
                                       <td>{item.id}</td>

                                       <td>{item.category}</td>
                                       <td>{item.location}</td>

                                       <td>
                                         <span

                                          className={
                                               item.status === "Resolved"

                                                 ? "status status-complete"
                                                 : "status status-pending"








                                             }
                                         >

                                             {item.status}
                                         </span>

                                       </td>
                                  </tr>

                              ))}
                           </tbody>

                       </table>
                   </div>

               </section>
           </div>

         </DashboardLayout>
    );

}
