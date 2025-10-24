const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2 className="section-title">Contact Me</h2>
                <div className="contact-grid">
                    <div className="contact-card">
                        <div className="contact-icon">📱</div>
                        <h3>Phone</h3>
                        <p>09436871743</p>
                    </div>
                    <div className="contact-card">
                        <div className="contact-icon">✉️</div>
                        <h3>Email</h3>
                        <p>ivyjeangador5@gmail.com</p>
                    </div>
                    <div className="contact-card">
                        <div className="contact-icon">📍</div>
                        <h3>Address</h3>
                        <p>Compostela, Cebu City</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Contact;