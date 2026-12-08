import { Briefcase, Clock, MapPin, Users } from "lucide-react";


export default function JobCard({ job, onAction, onListen }) {
    return (

  <article className="job-card">
      <div className="job-card-content">
          <div className="card-label-row">
              <span className="tag">{job.skill}</span>
              <span className="tag">{job.matchScore}% match</span>
              <span className="status status-open">{job.status}</span>
          </div>


          <h3>{job.title}</h3>


          <div className="job-meta">
              <span>
                  <MapPin size={17} />
                  {job.location}
              </span>


              <span>
                  <Clock size={17} />
                  {job.date}, {job.startTime}
              </span>


              <span>
                  <Users size={17} />
                  {job.workerCount} worker(s)
              </span>


              <span>
                  <Briefcase size={17} />

                  {job.duration}
              </span>
          </div>


          <p>
              Posted by a demo {job.employerType.toLowerCase()}. Contact details
              remain private until the relevant hiring stage.
          </p>








      </div>


      <div className="job-card-action">
          <strong>{job.wage}</strong>


          <button

              className="button button-outline"
              type="button"
              onClick={() => onListen(job)}
          >
              Listen
          </button>


          <button
              className="button button-primary"
              type="button"
              onClick={() => onAction(job)}
          >
              View job

          </button>
      </div>
    </article>
    );
}
