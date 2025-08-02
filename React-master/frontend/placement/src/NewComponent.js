import React, { useState, useEffect } from "react";
import "./styles/NewComponent.css";

const NewComponent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Fetch company data from the backend when the component mounts
  useEffect(() => {
    fetch("http://localhost:5000/companies")
      .then((response) => response.json())
      .then((data) => {
        setCompanies(data);
        setFilteredCompanies(data);
      })
      .catch((error) => console.error("Error fetching companies:", error));
  }, []);

  // Handle search term input
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Filter companies based on the search term
    const filtered = companies.filter((company) =>
      company.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredCompanies(filtered);
  };

  // Handle click on a company
  const handleCompanyClick = (companyName) => {
    fetch(`http://localhost:5000/company/${companyName}`)
      .then((response) => response.json())
      .then((data) => {
        setSelectedCompany(data);
      })
      .catch((error) => console.error("Error fetching company details:", error));
  };

  return (
    <div className="newcomponent">
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search for companies..."
        className="newcomponent-search-bar"
      />
      <ul className="newcomponent-company-list">
        {filteredCompanies.length > 0 ? (
          filteredCompanies.map((company, index) => (
            <li
              key={index}
              className="newcomponent-company-item"
              onClick={() => handleCompanyClick(company)}
            >
              {company}
            </li>
          ))
        ) : (
          <li>No companies found</li>
        )}
      </ul>

      {selectedCompany && (
        <div className="newcomponent-company-details">
          <h2>{selectedCompany.name}</h2>
          <img
            src={selectedCompany.logo}
            alt={`${selectedCompany.name} Logo`}
            className="company-logo"
          />
          <img
            src={selectedCompany.photo}
            alt={`${selectedCompany.name} Photo`}
            className="company-photo"
          />
          <p>{selectedCompany.profile}</p>

          <h3>Aptitude Questions</h3>
          <ul>
            {selectedCompany.aptitudeQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>

          <h3>Technical Questions</h3>
          <ul>
            {selectedCompany.technicalQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>

          <h3>FAQs</h3>
          <ul>
            {selectedCompany.faqs.map((faq, idx) => (
              <li key={idx}>{faq}</li>
            ))}
          </ul>

          <h3>Preparation Tips</h3>
          <ul>
            {selectedCompany.preparationTips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>

          <h3>Job Role Requirements</h3>
          <ul>
            {Object.keys(selectedCompany.jobRoleRequirements).map((role) => (
              <li key={role}>
                <strong>{role}:</strong>
                <ul>
                  {selectedCompany.jobRoleRequirements[role].map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <h3>Download Materials</h3>
          <a href={selectedCompany.downloadLinks.aptitude} target="_blank" rel="noopener noreferrer">
            Download Aptitude Material
          </a>
          <br />
          <a href={selectedCompany.downloadLinks.technical} target="_blank" rel="noopener noreferrer">
            Download Technical Material
          </a>
        </div>
      )}
    </div>
  );
};

export default NewComponent;
