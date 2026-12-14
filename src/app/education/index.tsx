import { GraduationCap } from "lucide-react";
import "./education.css";

const degrees = [
  {
    title: "Master of Computer Applications (MCA)",
    institution: "Nirmala College, Muvattupuzha",
    period: "2022 — 2024",
    score: "CGPA: 7.58",
  },
  {
    title: "B.Sc. Computer Science",
    institution: "Swamy Saswathikanand College, Poothotta",
    period: "2019 — 2022",
  },
];

const certifications = [
  "Microsoft Technology Associate - Networking",
  "Software Testing - ISTP Digital",
  "Python Fundamentals - Udemy",
];

export default function Education() {
  return (
    <div className="education-section" id="education">
      <h2 className="edu-title">Education</h2>

      <ol className="edu-list">
        {degrees.map((degree) => (
          <li className="edu-item" key={degree.title}>
            <span className="year">{degree.period}</span>

            <div className="edu-card">
              <h3>
                <GraduationCap size={22} aria-hidden="true" />
                {degree.title}
              </h3>
              <p>{degree.institution}</p>
              {degree.score && <p>{degree.score}</p>}
            </div>
          </li>
        ))}
      </ol>

      <div className="edu-certs">
        <h3>Certifications</h3>
        <ul>
          {certifications.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </div>
  );
}