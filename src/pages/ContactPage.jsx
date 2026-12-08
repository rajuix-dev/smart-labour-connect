import { useState } from "react";


export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);


    function submitForm(event) {

   event.preventDefault();
   setSubmitted(true);

    }


    return (
   <main className="page-section">

      <div className="split-section form-section">
          <div>
              <span className="eyebrow">Contact</span>

              <h1>Connect with the pilot team</h1>
              <p className="lead">
                  Use this demonstration form for worker support, employer
                  participation or local partnership enquiries.

              </p>


              <div className="information-box">
                  Initial target locations include Jhajjar, Bahadurgarh, Rohtak,

                  Gurugram and nearby Haryana areas.
              </div>

          </div>


          <form className="form-panel" onSubmit={submitForm}>
              <label>

                  Name
                  <input required placeholder="Your name" />
              </label>


              <label>
                  Mobile
                  <input required placeholder="Your mobile number" />

              </label>


              <label>
                  Enquiry type








                   <select required defaultValue="">
                      <option value="" disabled>

                         Choose enquiry
                      </option>

                      <option>Worker support</option>
                      <option>Customer support</option>

                      <option>Contractor enquiry</option>
                      <option>Pilot partnership</option>

                   </select>
              </label>


              <label>
                   Message
                   <textarea required placeholder="Write your message" />

              </label>


              <button className="button button-primary" type="submit">
                   Submit demo enquiry
              </button>


              {submitted && (

                   <div className="success-message">
                      Demo enquiry prepared. It was not sent to a server.

                   </div>
              )}
          </form>
      </div>

    </main>
    );
}
