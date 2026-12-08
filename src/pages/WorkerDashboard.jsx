import { useState } from "react";

import {
Bell,
Briefcase,
Headphones,

History,
Mic,
Wallet
} from "lucide-react";

import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import { jobs, workHistory } from "../data/demoData.js";


const links = [

{ label: "Dashboard", path: "/worker/dashboard" },
{ label: "Find jobs", path: "/find-jobs" },
{ label: "Voice assistant", path: "/voice-demo" },
{ label: "Help", path: "/help" }

];


export default function WorkerDashboard() {
const [available, setAvailable] = useState(true);

const [message, setMessage] = useState("");


function changeAvailability() {
    const nextStatus = !available;


    setAvailable(nextStatus);
    setMessage(
         nextStatus
          ? "Demo availability changed to available today."

          : "Demo availability changed to unavailable."
    );
}


return (
    <DashboardLayout








      title="Worker application"
      role="Worker"

      links={links}
  >

      <div className="dashboard-heading">
          <div>
               <span className="eyebrow">Namaste Ramesh</span>
               <h1>Aaj kaam dhundhein?</h1>

          </div>


          <button
               className={

                   available
                      ? "button button-green"
                      : "button button-outline"
               }

               type="button"
               onClick={changeAvailability}
          >
               {available ? "Available today" : "Set available today"}
          </button>

      </div>


      {message && <div className="success-message">{message}</div>}


      <div className="dashboard-stat-grid">
          <StatCard value="3" label="Nearby jobs" />
          <StatCard value="2" label="Pending offers" />
          <StatCard value="1" label="Active job" />

          <StatCard
               value="₹4,800"

               label="Recorded earnings"
               note="Not payment confirmation"
          />

      </div>


      <div className="worker-dashboard-actions">
          <button className="dashboard-action primary-dashboard-action">

               <Mic />
               <span>
                   <strong>Voice assistant</strong>
                   Search or manage work by speaking








              </span>
          </button>


          <button className="dashboard-action">
              <Briefcase />
              <span>

                  <strong>Find work</strong>
                  Browse nearby jobs
              </span>
          </button>


          <button className="dashboard-action">

              <Bell />
              <span>

                  <strong>New offers</strong>
                  Review hiring requests

              </span>
          </button>


          <button className="dashboard-action">
              <Wallet />
              <span>
                  <strong>Meri kamai</strong>

                  View recorded wages
              </span>

          </button>


          <button className="dashboard-action">
              <History />

              <span>
                  <strong>Work history</strong>

                  Review completed jobs
              </span>
          </button>


          <button className="dashboard-action">

              <Headphones />
              <span>
                  <strong>Help</strong>
                  Get support or complain

              </span>
          </button>








      </div>


      <section className="table-panel">
          <div className="table-heading">

              <div>
                  <h2>Recommended jobs</h2>

                  <p>Demo matches based on skill and location</p>
              </div>

          </div>


          <div className="table-scroll">
              <table>

                  <thead>
                      <tr>

                         <th>Job</th>
                         <th>Location</th>

                         <th>Wage</th>
                         <th>Match</th>
                      </tr>
                  </thead>


                  <tbody>
                      {jobs.slice(0, 3).map((job) => (

                         <tr key={job.id}>
                             <td>{job.title}</td>

                             <td>{job.location}</td>
                             <td>{job.wage}</td>

                             <td>{job.matchScore}%</td>
                         </tr>

                      ))}
                  </tbody>

              </table>
          </div>
      </section>


      <section className="table-panel">

          <div className="table-heading">
              <div>

                  <h2>Work history</h2>
                  <p>Recorded wages are not payment confirmations</p>

              </div>
          </div>








          <div className="table-scroll">

              <table>
                  <thead>

                      <tr>
                         <th>Job</th>

                         <th>Employer</th>
                         <th>Date</th>

                         <th>Recorded wage</th>
                         <th>Status</th>

                      </tr>
                  </thead>


                  <tbody>

                      {workHistory.map((item) => (
                         <tr key={item.id}>

                             <td>{item.job}</td>
                             <td>{item.employer}</td>
                             <td>{item.date}</td>

                             <td>{item.recordedWage}</td>
                             <td>

                                  <span className="status status-complete">
                                    {item.status}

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
