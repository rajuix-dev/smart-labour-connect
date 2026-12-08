import { Link } from "react-router-dom";


const dashboards = [
{

     role: "Worker",
     description: "Find jobs, manage offers and review work history.",

     path: "/worker/dashboard"
},

{
     role: "Customer",

     description: "Find workers, post jobs and manage hiring.",
     path: "/customer/dashboard"

},
{
     role: "Contractor",

     description: "Build teams and manage workforce requirements.",
     path: "/contractor/dashboard"

},
{

     role: "Admin",
     description: "Review platform activity, complaints and verification.",

     path: "/admin/dashboard"
}

];


export default function LoginPage() {
return (
     <main className="page-section login-page">
       <div className="page-intro">

          <span className="eyebrow">Demo login</span>
          <h1>Choose an interface to explore</h1>
          <p className="lead">

              Authentication is not active in this frontend demo. Use the links
              below to open role-based dashboards.

          </p>
       </div>


       <div className="role-grid">

          {dashboards.map((item) => (
              <article className="role-card" key={item.role}>








                  <h2>{item.role}</h2>
                  <p>{item.description}</p>

                  <Link className="button button-primary" to={item.path}>
                      Open {item.role.toLowerCase()} demo
                  </Link>
              </article>

          ))}
      </div>
    </main>
    );

}
