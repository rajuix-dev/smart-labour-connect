import { useState } from "react";
import JobCard from "../components/JobCard.jsx";

import { jobs, occupations } from "../data/demoData.js";


export default function FindJobsPage() {
    const [skill, setSkill] = useState("All");

    const [location, setLocation] = useState("");
    const [message, setMessage] = useState("");


    const filteredJobs = jobs.filter((job) => {

   const matchesSkill = skill === "All" || job.skill === skill;
   const matchesLocation = job.location

        .toLowerCase()
        .includes(location.toLowerCase());


   return matchesSkill && matchesLocation;
    });


    function handleAction(job) {

   setMessage(
        `You selected "${job.title}". Login as a worker to accept or reject the offer after

confirmation.`
   );

    }


    function handleListen(job) {
   const text = `${job.title}. Location ${job.location}. Wage ${job.wage}. Work date

${job.date}. Duration ${job.duration}.`;


   if (!window.speechSynthesis) {
        setMessage("Speech output is not supported by this browser.");
        return;

   }


   window.speechSynthesis.cancel();


   const utterance = new SpeechSynthesisUtterance(text);
   utterance.lang = "en-IN";

   utterance.rate = 0.9;









   window.speechSynthesis.speak(utterance);
   setMessage(`Reading "${job.title}" aloud.`);

    }


    return (
   <main className="page-section">
      <div className="page-intro">
          <span className="eyebrow">Demo job discovery</span>

          <h1>Find jobs near you</h1>
          <p className="lead">
              These are sample listings for interface testing. They are not live
              employment opportunities.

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


          <label>
              Location

              <input
                   value={location}
                   onChange={(event) => setLocation(event.target.value)}

                   placeholder="Search Jhajjar, Rohtak..."
              />
          </label>
      </div>


      {message && <div className="information-box">{message}</div>}


      <div className="job-list">








          {filteredJobs.length > 0 ? (
               filteredJobs.map((job) => (

                    <JobCard
                         key={job.id}
                         job={job}
                         onAction={handleAction}

                         onListen={handleListen}
                    />
               ))
          ) : (

               <div className="empty-state">
                    No demo jobs match the selected filters.

               </div>
          )}

      </div>
    </main>

    );
}
