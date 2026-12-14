import { User, Instagram, Linkedin, Github, X, Menu } from "lucide-react";
import "./navbar.css";
import { useState } from "react";

const links = ["Home", "About", "Experience", "Education", "Skills", "Contact"];

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    const goTo = (id: string) => {
        setIsOpen(false);
        // Home is position: fixed, so scrollIntoView can't reach it
        if (id === "home") {
            window.scrollTo({ top: 0 });
            return;
        }
        document.getElementById(id)?.scrollIntoView();
    };

    return (
        <div className="navbar">

            <div className="user">
                <div className="usericon">
                    <User size={18} />
                </div>
                <p className="username">Veena Suresh</p>
            </div>

            <div className={`nav-menu ${isOpen ? "active" : ""}`}>
                <nav className="nav-items">
                    {links.map((link) => (
                        <button type="button" key={link} onClick={() => goTo(link.toLowerCase())}>
                            {link}
                        </button>
                    ))}
                </nav>

                <div className="social">
                    <Instagram size={20} />
                    <Linkedin size={20} />
                    <Github size={20} />
                </div>
            </div>

            <button
                type="button"
                className="hamburger"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

        </div>
    );
}