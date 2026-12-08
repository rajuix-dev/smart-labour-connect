import { Link } from "react-router-dom";
import { Headphones, History, Mic, Shield, Wallet } from "lucide-react";


const features = [

{
     icon: <Mic />,

     title: "Voice registration",
     text: "Collect profile details conversationally and read them back before saving."

},
{

     icon: <Headphones />,
     title: "Listen to jobs",

     text: "Workers can hear the location, wage, duration and instructions."
},
{
     icon: <History />,
     title: "Work history",

     text: "Completed work creates an organised employment record."
},

{
     icon: <Wallet />,

     title: "Recorded earnings",
     text: "Display recorded wages without falsely presenting them as payments."

},
{

     icon: <Shield />,
     title: "Help and complaints",

     text: "Report incorrect listings, disputes, unsafe work or bad behaviour."
}

];


export default function WorkersPage() {

return (
     <main>

       <section className="page-section split-section page-hero-small">
          <div>

              <span className="eyebrow">For workers</span>
              <h1>Find nearby work without complicated typing.</h1>

              <p className="lead">
                  The worker application prioritises large controls, simple language,








                  voice support and manual fallback.
              </p>


              <div className="button-row">

                  <Link className="button button-primary" to="/register">
                      Register as worker
                  </Link>


                  <Link className="button button-green" to="/voice-demo">
                      Try voice assistant
                  </Link>
              </div>
          </div>


          <div className="worker-action-panel">
              <h2>Worker dashboard</h2>


              <button className="large-worker-action primary-action" type="button">
                  <Mic />

                  Voice assistant
              </button>


              <button className="large-worker-action available-action" type="button">
                  Main aaj available hoon
              </button>


              <div className="worker-action-grid">
                  <button type="button">Find work</button>
                  <button type="button">New offers</button>
                  <button type="button">My jobs</button>
                  <button type="button">Meri kamai</button>

                  <button type="button">My profile</button>
                  <button type="button">Help</button>
              </div>
          </div>
      </section>


      <section className="page-section">
          <div className="section-heading">
              <h2>Worker-first features</h2>
          </div>









          <div className="feature-grid">
              {features.map((feature) => (
                  <article className="feature-card" key={feature.title}>
                      {feature.icon}
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                  </article>
              ))}
          </div>
      </section>
    </main>
    );

}
