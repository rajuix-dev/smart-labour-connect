const steps = [
{

     title: "Employer posts a job",
     text: "Skill, location, date, duration, wage and worker count are entered."
},
{
     title: "The system validates the listing",
     text: "Required data and allowed status transitions are checked."
},
{
     title: "Matching workers are notified",
     text: "Workers discover suitable jobs according to skill and location."
},
{
     title: "Worker accepts or rejects",

     text: "The worker reads or listens to details before responding."
},
{
     title: "Employer confirms hiring",
     text: "Acceptance alone does not complete the hiring process."
},
{
     title: "Work begins",
     text: "The confirmed job moves into the in-progress stage."
},
{
     title: "Completion is confirmed",
     text: "Work history and the recorded wage are created."
},

{
     title: "Review and closure",
     text: "Users submit feedback, and disputes can be raised when necessary."
}
];


export default function HowItWorksPage() {
return (
     <main className="page-section">
       <div className="page-intro">
          <span className="eyebrow">Complete job lifecycle</span>








          <h1>Discover → Connect → Hire → Work → Earn</h1>
          <p className="lead">

              Every job follows explicit status transitions so workers and
              employers understand what is happening.

          </p>
      </div>


      <div className="timeline-grid">

          {steps.map((step, index) => (
              <article className="timeline-card" key={step.title}>

                  <span>{index + 1}</span>
                  <div>

                      <h3>{step.title}</h3>
                      <p>{step.text}</p>

                  </div>
              </article>

          ))}
      </div>


      <div className="information-box">
          Cancellations, expired offers, rejected requests and disputes should

          have separate statuses. Important actions must ask for confirmation.
      </div>

    </main>
    );

}
