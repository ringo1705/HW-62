import { Mail, GitBranch, Send } from 'lucide-react';

const Contact = () => {
    return (
        <div className="contact">
            <div className="section-header">
                <span>Contact me</span>
                <h1>Let's get in touch!</h1>
                <p>Feel free to reach out if you'd like to connect, share ideas, or simply say hello. I'd love to hear from you!</p>
            </div>

            <div className="contact-list">
                <div className="contact-card">
                    <div className="contact-icon">
                        <Mail size={28} />
                    </div>
                    <div className="contact-info">
                        <h2>Email</h2>
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=zulajkamoldomuratova@gmail.com">
                            zulajkamoldomuratova@gmail.com
                        </a>
                    </div>
                </div>

                <div className="contact-card">
                    <div className="contact-icon">
                        <GitBranch size={28} />
                    </div>
                    <div className="contact-info">
                        <h2>GitHub</h2>
                        <a href="https://github.com/ringo1705">
                            github.com/username
                        </a>
                    </div>
                </div>

                <div className="contact-card">
                    <div className="contact-icon">
                        <Send size={28} />
                    </div>
                    <div className="contact-info">
                        <h2>Telegram</h2>
                        <a href="https://t.me/Zul1705">
                            @Zul1705
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;