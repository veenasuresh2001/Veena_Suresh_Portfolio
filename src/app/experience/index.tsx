import { BriefcaseBusiness } from "lucide-react";
import "./experience.css";

const jobs = [
  {
    role: "Junior React Developer",
    company: "Global Health Opinion",
    period: "Sept 2024 — Present",
    points: [
      "Develop and maintain production features in React.js, Next.js and TypeScript for a healthcare patient portal, working across React and Angular codebases.",
      "Build reusable UI components, shared hooks, services and utility packages, improving development efficiency by 30%.",
      "Manage server data from REST APIs with TanStack Query and Zustand.",
      "Optimize bundle sizes with Webpack, contributing to a 25% improvement in initial page rendering time.",
      "Work with backend and QA teams to debug issues and improve release quality.",
    ],
  },
  {
    role: "MERN Stack Developer Intern",
    company: "Camerinfolks",
    period: "Feb 2024 — Aug 2024",
    points: [
      "Developed responsive interfaces with React.js, JavaScript and Tailwind CSS, connected to Node.js and Express.js REST APIs.",
      "Built patient tracking, status update and workflow synchronization features.",
      "Implemented JWT authentication and MongoDB operations, and integrated Google Location and OpenAI APIs.",
      "Worked with shared components, hooks and utility packages in a Turborepo monorepo.",
    ],
  },
];

export default function Experience() {
  return (
    <div className="experience-section" id="experience">
      <h2 className="exp-title">Experience</h2>

      <ol className="exp-timeline">
        {jobs.map((job) => (
          <li className="exp-item" key={job.company}>
            <div className="exp-meta">
              <span className="year">{job.period}</span>
              <p className="company">{job.company}</p>
            </div>

            <div className="exp-card">
              <h3>
                <BriefcaseBusiness size={20} aria-hidden="true" />
                {job.role}
              </h3>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}