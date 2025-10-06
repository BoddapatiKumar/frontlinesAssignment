import { useEffect, useState } from "react";

const CompanyCard = ({ companies }) => {
  const [userInput, setUserInput] = useState("");
  const [companyList, setCompanyList] = useState(companies);
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    const filteredCompanies = companies.filter(
      (company) =>
        company.name.toLowerCase().includes(userInput.toLowerCase()) ||
        company.location.toLowerCase().includes(userInput.toLowerCase()) ||
        company.industry.toLowerCase().includes(userInput.toLowerCase())
    );
    setCompanyList(filteredCompanies);

    if (sortBy) {
      const sortedCompanies = [...companyList].sort((a, b) =>
        a[sortBy].localeCompare(b[sortBy]) );
      setCompanyList(sortedCompanies);
    }
  }, [userInput,sortBy]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center w-1/2">
        <input
          type="text"
          placeholder="Search for the Company"
          className="flex-1 p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          onChange={(e) => setUserInput(e.target.value)}
        />
      </div>
      <div className="p-3 m-3">
        <select
          onChange={(e) => setSortBy(e.target.value)}
          className="p-2 border border-gray-300 rounded-md shadow-sm  text-gray-700"
        >
          <option value="">Sort by</option>
          <option value="name">name</option>
          <option value="location">location</option>
          <option value="industry">industry</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 px-4">
        {companyList.map((company) => (
          <div
            key={company.id}
            className="p-5 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition bg-white"
          >
            <h2 className="text-xl font-semibold text-violet-700 mb-1">
              {company.name}
            </h2>
            <p className="text-gray-600 text-sm">📍 {company.location}</p>
            <p className="text-gray-500 text-sm mt-1">🏢 {company.industry}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyCard;
