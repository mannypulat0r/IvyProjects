import Profile from '../assets/profile.jpg';

const Hero = () => {
    return (
        <section id="profile" className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>Hi, I'm <span className="highlight">Ivy Jean Gador</span></h1>
                        <p className="subtitle">BSIT Student & McDonald's Employee</p>
                        <p className="description">
                            Passionate about Information Technology and building a career in tech while gaining valuable work experience.
                        </p>
                        <button className="cta-button" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                            Get In Touch
                        </button>
                    </div>
                    <div className="hero-image">
                        <div className="avatar">
                            <img src={Profile} className="img" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Hero;