import React from "react";
import { SocialData } from "../../data/social";
import "./social-contact.css";

function SocialContact() {
  const data = SocialData;
  return (
    <div className="social-contact">
      {data.map((item) => (
        <a key={item.platform} href={item.link} target="_blank" rel="noopener noreferrer" aria-label={item.platform}>
          <div className="social-icon-div">
            <img src={item.icon} alt={`${item.platform} icon`} className="social-icon" />
          </div>
        </a>
      ))}
    </div>
  );
}

export default SocialContact;