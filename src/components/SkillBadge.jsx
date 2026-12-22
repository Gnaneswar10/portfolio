import React from 'react';
import './SkillBadge.css';

function SkillBadge({ name, icon, detail }) {
  return (
    <div className="skill-card glass-card">
      <div className="skill-header">
        <div className="skill-icon">{icon}</div>
        <h4 className="skill-name">{name}</h4>
      </div>
      {detail && <p className="skill-detail">{detail}</p>}
    </div>
  );
}

export default SkillBadge;
