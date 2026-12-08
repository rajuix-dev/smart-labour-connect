import { Briefcase, MapPin, Star } from "lucide-react";


export default function WorkerCard({ worker, onHire }) {
    return (
  <article className="worker-card">
      <div className="worker-heading">
          <div className="worker-avatar">{worker.name.charAt(0)}</div>


          <div>
              <h3>{worker.name}</h3>
              <p>
                  {worker.skill} · {worker.experience}
              </p>
          </div>
      </div>


      <div className="worker-details">
          <span>
              <MapPin size={17} />
              {worker.location}
          </span>


          <span>
              <Briefcase size={17} />
              {worker.completedJobs} completed demo jobs
          </span>


          <span>
              <Star size={17} />
              {worker.rating} from {worker.reviewCount} reviews
          </span>
      </div>


      <div className="card-label-row">
          <span className="tag tag-green">{worker.availability}</span>
          <span className="tag">{worker.verification}</span>
          <span className="tag">{worker.wage}</span>
      </div>


      <p>Languages: {worker.languages.join(", ")}</p>








      <button

          className="button button-primary button-full"
          type="button"

          onClick={() => onHire(worker)}
      >

          Send hiring request
      </button>

    </article>
    );

}
