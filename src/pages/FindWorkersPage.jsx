import { useState } from "react";
import WorkerCard from "../components/WorkerCard.jsx";
import { occupations, workers } from "../data/demoData.js";


export default function FindWorkersPage() {
    const [skill, setSkill] = useState("All");
    const [availableOnly, setAvailableOnly] = useState(false);
    const [message, setMessage] = useState("");


    const filteredWorkers = workers.filter((worker) => {
   const matchesSkill = skill === "All" || worker.skill === skill;
   const matchesAvailability =

        !availableOnly ||
        worker.availability.toLowerCase().includes("today");


   return matchesSkill && matchesAvailability;
    });


    function sendHiringRequest(worker) {
   setMessage(
        `Demo hiring request prepared for ${worker.name}. A production version would ask

for confirmation and send the request through the API.`
   );
    }


    return (
   <main className="page-section">

        <div className="page-intro">
          <span className="eyebrow">Digital labour chowk</span>

          <h1>Find available workers</h1>
          <p className="lead">
              Personal phone numbers and exact locations are hidden in this public
              demo.
          </p>

        </div>


        <div className="filter-panel">
          <label>

              Skill
              <select








                    value={skill}
                    onChange={(event) => setSkill(event.target.value)}

               >
                    <option>All</option>

                    {occupations.map((occupation) => (
                         <option key={occupation}>{occupation}</option>

                    ))}
               </select>

          </label>


          <label className="checkbox-label">
               <input

                    type="checkbox"
                    checked={availableOnly}

                    onChange={(event) => setAvailableOnly(event.target.checked)}
               />

               Show workers available today
          </label>
      </div>


      {message && <div className="success-message">{message}</div>}


      <div className="worker-grid">

          {filteredWorkers.length > 0 ? (
               filteredWorkers.map((worker) => (

                    <WorkerCard
                         key={worker.id}

                         worker={worker}
                         onHire={sendHiringRequest}

                    />
               ))
          ) : (
               <div className="empty-state">
                    No demo workers match the selected filters.

               </div>
          )}

      </div>
    </main>

    );
}
