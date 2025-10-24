import {useState} from "react";


const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="container">
                <div className="logo">Ivy Jean</div>
                <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
                    <a onClick={() => scrollToSection('profile')}>Profile</a>
                    <a onClick={() => scrollToSection('about')}>About</a>
                    <a onClick={() => scrollToSection('education')}>Education</a>
                    <a onClick={() => scrollToSection('experience')}>Experience</a>
                    <a onClick={() => scrollToSection('contact')}>Contact</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;