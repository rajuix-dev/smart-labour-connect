import { useState } from "react";
import { Link } from "react-router-dom";

import { occupations } from "../data/demoData.js";


export default function CustomersPage() {
    const [message, setMessage] = useState("");


    function submitDemoJob(event) {
   event.preventDefault();
   setMessage(
        "Demo job saved locally for this screen. A production version would send it to the Express API."
   );
    }


    return (
   <main className="page-section">
        <div className="page-intro">
          <span className="eyebrow">For customers</span>
          <h1>Find suitable local workers when you need them.</h1>
          <p className="lead">
              Customers can search by skill, location, expected wage,
              availability, rating and verification status.
          </p>


          <Link className="button button-primary" to="/find-workers">
              Search workers
          </Link>
        </div>


        <div className="split-section form-section">
          <div>
              <h2>Post a demo job</h2>
              <p>
                  This form demonstrates the required fields. Data is not sent to a
                  server in this frontend version.
              </p>
          </div>


          <form className="form-panel" onSubmit={submitDemoJob}>








              <label>
                  Job title

                  <input
                       required

                       name="title"
                       placeholder="Example: Bathroom plumbing repair"

                  />
              </label>


              <label>

                  Required skill
                  <select required name="skill" defaultValue="">

                       <option value="" disabled>
                         Select skill

                       </option>
                       {occupations.map((occupation) => (

                         <option key={occupation}>{occupation}</option>
                       ))}
                  </select>

              </label>


              <label>
                  Job location

                  <input required name="location" placeholder="Jhajjar" />
              </label>


              <div className="form-row">

                  <label>
                       Work date

                       <input required name="date" type="date" />
                  </label>


                  <label>
                       Start time

                       <input required name="time" type="time" />
                  </label>

              </div>


              <div className="form-row">
                  <label>

                       Wage or budget
                       <input required name="wage" placeholder="₹800/day" />








                  </label>


                  <label>
                       Workers required

                       <input
                         required

                         name="workers"
                         type="number"

                         min="1"
                         defaultValue="1"

                       />
                  </label>
              </div>


              <label>
                  Instructions
                  <textarea
                       name="instructions"
                       placeholder="Describe the work and any requirements"

                  />
              </label>


              <button className="button button-primary" type="submit">

                  Post demo job
              </button>


              {message && <div className="success-message">{message}</div>}
          </form>
      </div>
    </main>
    );
}
