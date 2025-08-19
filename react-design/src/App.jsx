import { useEffect, useState } from "react";
import SplashScreen from "./components/ui/SplashScreen";
import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000); // fake splash timeout
  }, []);

  if (loading) return <SplashScreen />;

  return (
    <Layout>
      <Dashboard />
    </Layout>
  );
}

export default App;
