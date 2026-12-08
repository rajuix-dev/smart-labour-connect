import { Link } from "react-router-dom";


const teamData = [
{ skill: "Mason", required: 4, confirmed: 3 },

{ skill: "General Helper", required: 6, confirmed: 6 },
{ skill: "Painter", required: 2, confirmed: 0 },
{ skill: "Electrician", required: 2, confirmed: 1 }
];


export default function ContractorsPage() {
return (
  <main className="page-section">

      <div className="page-intro">
          <span className="eyebrow">For contractors and businesses</span>
          <h1>Hire individual workers or build complete project teams.</h1>
          <p className="lead">
              Contractors can publish bulk requirements, send requests to several

              workers and monitor individual responses.
          </p>


          <Link className="button button-primary" to="/contractor/dashboard">

              Open contractor demo
          </Link>
      </div>


      <section className="table-panel">
          <div className="table-heading">

              <div>
                  <h2>Project team builder</h2>

                  <p>Illustrative workforce requirement</p>
              </div>


              <button className="button button-outline" type="button">
                  Add skill requirement

              </button>
          </div>


          <div className="table-scroll">

              <table>
                  <thead>








                      <tr>
                         <th>Skill</th>

                         <th>Required</th>
                         <th>Confirmed</th>

                         <th>Shortage</th>
                         <th>Status</th>

                      </tr>
                  </thead>


                  <tbody>

                      {teamData.map((item) => {
                         const shortage = item.required - item.confirmed;


                         return (
                              <tr key={item.skill}>
                                  <td>{item.skill}</td>

                                  <td>{item.required}</td>
                                  <td>{item.confirmed}</td>
                                  <td>{shortage}</td>

                                  <td>
                                    <span

                                        className={
                                            shortage === 0

                                              ? "status status-complete"
                                              : "status status-pending"

                                        }
                                    >

                                        {shortage === 0 ? "Complete" : "Hiring"}
                                    </span>

                                  </td>
                              </tr>
                         );
                      })}
                  </tbody>

              </table>
          </div>

      </section>
    </main>

    );
}
