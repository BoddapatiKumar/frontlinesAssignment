import { useEffect, useState } from "react";
import "./index.css";
import CompanyCard from "../components/CompanyCard";

function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const response = await fetch("/companies.json");
      const data = await response.json();
      setCompanies(data);
      console.log(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  };

  return (
    <div className="flex flex-col items-center p-5">
      <h1 className="font-bold text-3xl mb-6 text-violet-700 shadow-md p-4 rounded-lg">Companies List</h1>
      <div className="mt-6 w-full">
       {loading?<h1 className="font-bold text-5xl text-center">Loading....</h1>:<CompanyCard companies={companies} />}
      </div>
    </div>
  );
}

export default App;
