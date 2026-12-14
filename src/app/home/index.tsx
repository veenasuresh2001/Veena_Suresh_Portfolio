import './home.css'

const stack = ['React', 'Next.js', 'Angular', 'TypeScript']

export default function Home() {
    return (
        <div className="home" id='home'>
            <div className="home-content">
                <span className='who'>Who I am</span>
                <h1>I’m Veena Suresh</h1>
                <p>A Front-End Developer building responsive, component-driven web apps.</p>

                <ul className="home-stack">
                    {stack.map((item) => <li key={item}>{item}</li>)}
                </ul>

                <a className="home-cta" href="#contact">Get in touch</a>
            </div>

            <div className="home-photo" aria-hidden="true"></div>
        </div>
    )
}