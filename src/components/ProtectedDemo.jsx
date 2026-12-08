export default function ProtectedDemo({ children }) {
    return (
    <>
         <div className="dashboard-demo-label">
          Demonstration interface using sample data
         </div>
         {children}
    </>
    );

}
