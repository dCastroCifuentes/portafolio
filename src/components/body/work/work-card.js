import React from "react";
import "./work-card.css";

function WorkCard({ item }) {
  const workItems = Array.isArray(item.work) ? item.work : [item.work];

  return (
    <div className="work-card">
      <img src={item.companyLogo} className="work-logo" alt={item.company} />
      <div className="work-info">
        <label className="company-name">{item.company}</label>
        <label className="work-role">{item.designation}</label>
        <div className="work-dates">
          <span>{item.dateJoining}</span> - <span>{item.dateEnd}</span>
        </div>
        <div className="work-desc">
          <ul>
            {workItems.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default WorkCard;