import {
    BriefcaseBusiness,
    Building2,

    CheckCircle2,
    Mic,

    Search,
    ShieldCheck,

    UserRound
} from "lucide-react";

import { Link } from "react-router-dom";
import StatCard from "../components/StatCard.jsx";


export default function HomePage() {
    return (
  <main>
      <section className="page-section hero-section">
          <div className="hero-copy">
              <span className="eyebrow">

                  Voice-first digital labour chowk for Haryana
              </span>


              <h1>Kaam Sabke Liye, Samman Sabka.</h1>


              <p className="lead">

                  Smart Labour Connect helps daily-wage workers find nearby work,
                  customers find suitable workers, and contractors build project

                  teams through one simple platform.
              </p>


              <div className="button-row">
                  <Link className="button button-primary" to="/find-jobs">

                      Find work
                  </Link>


                  <Link className="button button-outline" to="/find-workers">

                      Hire workers
                  </Link>








                  <Link className="button button-green" to="/voice-demo">
                      <Mic size={19} />
                      Try voice assistant
                  </Link>
              </div>


              <div className="proof-row">

                  <span>
                      <CheckCircle2 size={17} />

                      Initial pilot: Jhajjar
                  </span>

                  <span>
                      <CheckCircle2 size={17} />

                      Hindi and Hinglish demo
                  </span>

                  <span>
                      <CheckCircle2 size={17} />
                      Worker-first mobile design
                  </span>
              </div>

          </div>


          <div className="hero-product">
              <div className="phone-frame">

                  <div className="phone-status">
                      <span>Worker dashboard</span>

                      <span className="available-dot">Available today</span>
                  </div>


                  <div className="phone-intro">

                      <button className="hero-microphone" type="button">
                         <Mic size={46} />
                      </button>
                      <h2>Bolkar kaam dhundho</h2>
                      <p>“Mujhe aaj electrician ka kaam chahiye.”</p>

                  </div>


                  <div className="phone-message">
                      Aapke aas paas 3 demo jobs available hain.

                  </div>









                  <div className="phone-card">
                      <strong>Nearby job</strong>

                      <span>Electrician, Jhajjar City</span>
                      <b>₹800/day</b>

                  </div>


                  <div className="phone-card">
                      <strong>Pending offer</strong>

                      <span>3-day wiring project</span>
                      <b>Listen to details</b>

                  </div>
              </div>

          </div>
      </section>


      <section className="impact-strip">
          <div className="impact-grid">
              <StatCard value="100" label="Pilot worker target" />
              <StatCard value="20–30" label="Pilot employer target" />

              <StatCard value="3" label="Initial voice modes" />
              <StatCard value="4" label="Role-based interfaces" />

          </div>
      </section>


      <section className="page-section">

          <div className="section-heading">
              <span className="eyebrow">One connected platform</span>

              <h2>Built for every side of the local employment market</h2>
              <p>

                  Each user receives a dedicated interface without losing the shared
                  job and hiring lifecycle.
              </p>
          </div>


          <div className="feature-grid feature-grid-four">
              <article className="feature-card">

                  <UserRound />
                  <h3>Workers</h3>

                  <p>
                      Find nearby work, listen to job details, manage offers and build

                      work history.
                  </p>








              </article>


              <article className="feature-card">
                  <Search />

                  <h3>Customers</h3>
                  <p>

                      Find workers, post jobs, confirm hiring and record completion.
                  </p>

              </article>


              <article className="feature-card">
                  <Building2 />
                  <h3>Contractors</h3>
                  <p>
                      Post bulk requirements, create teams and manage project
                      workforce.
                  </p>
              </article>


              <article className="feature-card">
                  <ShieldCheck />

                  <h3>Administrators</h3>
                  <p>

                      Manage users, verification, complaints, jobs and platform
                      activity.
                  </p>
              </article>
          </div>
      </section>


      <section className="page-section split-section">
          <div>
              <span className="eyebrow">Designed around real behaviour</span>
              <h2>More than a normal job-listing website</h2>


              <div className="check-list">

                  <div>
                      <CheckCircle2 />

                      <span>
                         <strong>Aaj Available Hoon</strong>
                         Workers can show same-day availability with one action.
                      </span>








                  </div>


                  <div>
                      <CheckCircle2 />

                      <span>
                         <strong>Listen to job details</strong>
                         Job information can be read aloud through speech synthesis.
                      </span>
                  </div>


                  <div>
                      <CheckCircle2 />
                      <span>
                         <strong>Digital labour chowk</strong>
                         Search local demand and available workers by area and skill.
                      </span>
                  </div>


                  <div>

                      <CheckCircle2 />
                      <span>
                         <strong>Two-way trust</strong>
                         Workers and employers can both build accountable work history.
                      </span>
                  </div>
              </div>
          </div>


          <div className="labour-chowk-panel">
              <div className="panel-heading">
                  <BriefcaseBusiness />

                  <div>
                      <h3>Jhajjar today</h3>
                      <p>Illustrative demo numbers</p>
                  </div>
              </div>


              <div className="small-stat-grid">
                  <StatCard value="42" label="Available workers" />
                  <StatCard value="18" label="Open jobs" />
                  <StatCard value="12" label="Electricians" />
                  <StatCard value="8" label="Plumbers" />








              </div>


              <Link className="button button-primary button-full" to="/find-workers">
                  Explore demo workers
              </Link>
          </div>
      </section>


      <section className="closing-callout">
          <div>
              <span>Start with the Jhajjar pilot</span>
              <h2>Connect local skills with local work opportunities.</h2>

          </div>


          <Link className="button button-light" to="/register">
              Create demo account

          </Link>
      </section>
    </main>
    );
}
