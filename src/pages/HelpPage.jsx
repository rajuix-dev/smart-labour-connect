import { useState } from "react";


export default function HelpPage() {
    const [message, setMessage] = useState("");


    function submitComplaint(event) {

   event.preventDefault();
   setMessage(

        "Demo complaint recorded on this screen. No information was sent to a server."
   );

    }


    return (
   <main className="page-section">
        <div className="page-intro">

          <span className="eyebrow">Help Centre</span>
          <h1>Support, safety and complaints</h1>

          <p className="lead">
              Users should be able to report fake jobs, unsafe work, incorrect job

              details, wage disputes and inappropriate behaviour.
          </p>

        </div>


        <div className="split-section form-section">
          <div>

              <h2>Common help topics</h2>
              <div className="faq-list">
                  <details>
                      <summary>How do I accept a job?</summary>

                      <p>
                         Open the offer, review or listen to the details, choose accept,
                         and confirm the action.

                      </p>
                  </details>


                  <details>

                      <summary>Are recorded earnings payments?</summary>
                      <p>

                         No. They are work-history records unless a payment gateway and
                         payment confirmation system are active.








                       </p>
                  </details>


                  <details>
                       <summary>Can workers search for work without paying?</summary>
                       <p>

                         Workers should not be charged simply to search for employment.
                       </p>
                  </details>
              </div>

          </div>


          <form className="form-panel" onSubmit={submitComplaint}>
              <h2>Submit a demo complaint</h2>


              <label>

                  Complaint category
                  <select required defaultValue="">
                       <option value="" disabled>

                         Select category
                       </option>
                       <option>Wage not received</option>
                       <option>Unsafe work</option>

                       <option>Incorrect job details</option>
                       <option>Fake job</option>

                       <option>Misbehaviour</option>
                       <option>Employer did not appear</option>

                       <option>Other</option>
                  </select>

              </label>


              <label>
                  Description
                  <textarea
                       required
                       placeholder="Explain what happened without sharing passwords or OTPs"

                  />
              </label>


              <button className="button button-primary" type="submit">

                  Record demo complaint
              </button>








              {message && <div className="success-message">{message}</div>}
          </form>
      </div>

    </main>
    );

}
