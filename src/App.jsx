import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";


function App() {
  return (
    <>
      {/* Universal Sticky/Top Navigation Header Header Elements */}
      <Navbar />

      {/* Dynamic Main Workspace Container Panel layout rendering screen targets */}
      <main>
        <AppRoutes />
      </main>
    </>
  );
}

export default App;