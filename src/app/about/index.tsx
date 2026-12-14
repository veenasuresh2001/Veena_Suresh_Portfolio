import { Mail, MapPin, Phone } from 'lucide-react'
import './about.css'

export default function About() {
  return (

    <div className="about" id='about'>

      <div className="about-right"></div>

      <div className="about-left">
        <div className="about-content">
          <div className='about-me'>
            <h6 className="tag">HELLO THERE</h6>
            <h2>About Me</h2>

            <p>
              Front-End Developer with approximately 2 years of experience building
              responsive, component-driven web applications using React.js, Next.js,
              Angular, JavaScript and TypeScript.
            </p>

            <p>
              Experienced in reusable UI components, API-driven interfaces, translating
              UI/UX designs into responsive layouts, and performance optimization,
              including a 25% improvement in initial page rendering time. I hold a
              Master of Computer Applications (MCA).
            </p>
          </div>

          <div className="personal-details">
            <div className="detail-item">
              <Phone size={18} />
              <span>+91 9745579031</span>
            </div>

            <div className="detail-item">
              <Mail size={18} />
              <span>veenasuresh28487@gmail.com</span>
            </div>

            <div className="detail-item">
              <MapPin size={18} />
              <span>Kochi, Kerala</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  )
}