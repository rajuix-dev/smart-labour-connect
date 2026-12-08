import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";


const links = [

{ label: "Dashboard", path: "/contractor/dashboard" },
{ label: "Find workers", path: "/find-workers" },
{ label: "Bulk hiring", path: "/for-contractors" },
{ label: "Help", path: "/help" }

];


const projects = [
{

     id: 1,
     name: "Jhajjar housing site",
     needed: 14,

     confirmed: 11,
     status: "Hiring"

},
{
     id: 2,
     name: "Bahadurgarh shop renovation",

     needed: 8,
     confirmed: 8,
     status: "Confirmed"
},

{
     id: 3,

     name: "Rohtak painting project",
     needed: 6,

     confirmed: 3,
     status: "Hiring"
}
];


export default function ContractorDashboard() {
return (
     <DashboardLayout
       title="Contractor portal"

       role="Contractor"
       links={links}








  >
      <div className="dashboard-heading">

          <div>
              <span className="eyebrow">Business overview</span>

              <h1>Projects and workforce</h1>
          </div>


          <button className="button button-primary" type="button">

              Post bulk job
          </button>

      </div>


      <div className="dashboard-stat-grid">
          <StatCard value="3" label="Active projects" />

          <StatCard value="28" label="Workers required" />
          <StatCard value="22" label="Confirmed workers" />

          <StatCard value="6" label="Current shortage" />
      </div>


      <section className="table-panel">
          <div className="table-heading">

              <div>
                  <h2>Project workforce status</h2>

                  <p>Track required and confirmed workers</p>
              </div>

          </div>


          <div className="table-scroll">
              <table>

                  <thead>
                      <tr>
                         <th>Project</th>
                         <th>Required</th>
                         <th>Confirmed</th>

                         <th>Shortage</th>
                         <th>Status</th>

                      </tr>
                  </thead>


                  <tbody>

                      {projects.map((project) => {
                         const shortage = project.needed - project.confirmed;








                         return (

                              <tr key={project.id}>
                                  <td>{project.name}</td>

                                  <td>{project.needed}</td>
                                  <td>{project.confirmed}</td>

                                  <td>{shortage}</td>
                                  <td>

                                    <span
                                        className={

                                            shortage === 0
                                              ? "status status-complete"
                                              : "status status-pending"
                                        }

                                    >
                                        {project.status}
                                    </span>
                                  </td>
                              </tr>

                         );
                      })}

                  </tbody>
              </table>

          </div>
      </section>
    </DashboardLayout>
    );

}
