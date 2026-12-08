import { useState } from "react";
import { occupations } from "../data/demoData.js";


export default function RegisterPage() {

    const [role, setRole] = useState("worker");
    const [message, setMessage] = useState("");


    function submitRegistration(event) {

   event.preventDefault();


   setMessage(
        "Demo profile prepared. No account was created because backend authentication and OTP are not connected."
   );
    }


    return (

   <main className="page-section">
        <div className="page-intro">
          <span className="eyebrow">Demo registration</span>
          <h1>Create your Smart Labour Connect profile</h1>

          <p className="lead">
              Choose your role and complete the sample form. A real account is not
              created in this frontend version.
          </p>

        </div>


        <form className="form-panel registration-form" onSubmit={submitRegistration}>
          <label>

              Register as
              <select
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
              >

                  <option value="worker">Worker</option>
                  <option value="customer">Customer</option>
                  <option value="contractor">Contractor or business</option>
              </select>

          </label>









          <div className="form-row">
               <label>

                    Full name
                    <input required placeholder="Enter full name" />

               </label>


               <label>
                    Mobile number

                    <input
                         required

                         inputMode="numeric"
                         maxLength="10"

                         placeholder="10-digit mobile number"
                    />

               </label>
          </div>


          {role === "contractor" && (
               <label>

                    Business name
                    <input required placeholder="Enter business name" />

               </label>
          )}


          {role === "worker" && (

               <>
                    <label>

                         Main skill
                         <select required defaultValue="">

                          <option value="" disabled>
                             Select skill
                          </option>
                          {occupations.map((occupation) => (
                             <option key={occupation}>{occupation}</option>

                          ))}
                         </select>

                    </label>


                    <div className="form-row">
                         <label>

                          Experience
                          <input placeholder="Example: 5 years" />








                      </label>


                      <label>
                         Expected daily wage

                         <input placeholder="Example: ₹800" />
                      </label>

                  </div>
               </>

          )}


          <label>
               Location
               <input required placeholder="Jhajjar, Bahadurgarh or another area" />
          </label>


          <label className="checkbox-label">
               <input required type="checkbox" />
               I consent to the use of this information for the demo profile.
          </label>


          <button className="button button-primary" type="submit">

               Prepare demo profile
          </button>


          {message && <div className="success-message">{message}</div>}
      </form>


      <div className="information-box">
          Real mobile verification must only be shown after an OTP provider has
          been configured and tested.
      </div>

    </main>
    );
}
