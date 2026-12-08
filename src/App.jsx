import { Route, Routes } from "react-router-dom";


import Layout from "./components/Layout.jsx";


import HomePage from "./pages/HomePage.jsx";
import HowItWorksPage from "./pages/HowItWorksPage.jsx";
import WorkersPage from "./pages/WorkersPage.jsx";
import CustomersPage from "./pages/CustomersPage.jsx";
import ContractorsPage from "./pages/ContractorsPage.jsx";
import FindJobsPage from "./pages/FindJobsPage.jsx";
import FindWorkersPage from "./pages/FindWorkersPage.jsx";
import VoiceDemoPage from "./pages/VoiceDemoPage.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import WorkerDashboard from "./pages/WorkerDashboard.jsx";
import CustomerDashboard from "./pages/CustomerDashboard.jsx";
import ContractorDashboard from "./pages/ContractorDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import HelpPage from "./pages/HelpPage.jsx";

import ContactPage from "./pages/ContactPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import TermsPage from "./pages/TermsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";


export default function App() {

    return (
       <Routes>
           <Route element={<Layout />}>
               <Route path="/" element={<HomePage />} />
               <Route path="/how-it-works" element={<HowItWorksPage />} />
               <Route path="/for-workers" element={<WorkersPage />} />
               <Route path="/for-customers" element={<CustomersPage />} />

               <Route path="/for-contractors" element={<ContractorsPage />} />
               <Route path="/find-jobs" element={<FindJobsPage />} />
               <Route path="/find-workers" element={<FindWorkersPage />} />
               <Route path="/voice-demo" element={<VoiceDemoPage />} />
               <Route path="/login" element={<LoginPage />} />
               <Route path="/register" element={<RegisterPage />} />
               <Route path="/help" element={<HelpPage />} />
               <Route path="/contact" element={<ContactPage />} />








               <Route path="/privacy" element={<PrivacyPage />} />
               <Route path="/terms" element={<TermsPage />} />


               <Route path="/worker/dashboard" element={<WorkerDashboard />} />
               <Route path="/customer/dashboard" element={<CustomerDashboard />} />
               <Route

                    path="/contractor/dashboard"
                    element={<ContractorDashboard />}
               />
               <Route path="/admin/dashboard" element={<AdminDashboard />} />


               <Route path="*" element={<NotFoundPage />} />

           </Route>
         </Routes>
    );
}
