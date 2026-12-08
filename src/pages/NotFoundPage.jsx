import { Link } from "react-router-dom";


export default function NotFoundPage() {
    return (
         <main className="page-section empty-page">
           <span className="eyebrow">404</span>

           <h1>Page not found</h1>
           <p>The requested page does not exist in this demonstration.</p>


           <Link className="button button-primary" to="/">

               Return home
           </Link>

         </main>
    );
}
