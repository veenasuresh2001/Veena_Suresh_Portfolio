import './skills.css'

const categories = [
    {
        title: "Frontend",
        skills: ["React.js", "Next.js", "Angular", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "ShadCN UI", "Responsive Design"],
    },
    {
        title: "Data & State",
        skills: ["REST APIs", "TanStack Query", "Zustand", "RxJS", "JWT Authentication", "React Hook Form", "Zod"],
    },
    {
        title: "Backend",
        skills: ["Node.js", "Express.js", "MongoDB", "SQL"],
    },
    {
        title: "Tools & Cloud",
        skills: ["Git & GitHub", "GitHub Actions", "Webpack", "Turborepo", "npm", "pnpm", "Postman", "AWS S3", "AWS Amplify"],
    },
];

const moreSkills = [
    "Creative Thinking", "Problem Solving", "Communication Skills", "Team Collaboration", "Time Management",
    "Adaptability", "Attention to Detail", "UI/UX Sensibility", "Analytical Thinking", "Quick Learner",
];

export default function Skills() {
    return (
        <div className="skills-section" id='skills'>
            <h2 className="skills-title">Skills</h2>

            <div className="skills-container">
                {categories.map((category) => (
                    <div className="skill-category" key={category.title}>
                        <h3>{category.title}</h3>
                        <ul className="skill-tags">
                            {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="more-skills">
                <h3>More skills</h3>
                <ul className="skill-tags">
                    {moreSkills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
            </div>
        </div>
    )
}