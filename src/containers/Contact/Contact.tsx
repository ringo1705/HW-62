import { Mail, GitBranch, Send, type LucideIcon } from 'lucide-react';
import SectionHeader from "../../components/SectionHeader/SectionHeader.tsx";

interface ContactItem {
    title: string;
    value: string;
    link: string;
    icon: LucideIcon;
}

const CONTACTS: ContactItem[] = [
    {
        title: 'Email',
        value: 'zulajkamoldomuratova@gmail.com',
        link: 'https://mail.google.com/mail/?view=cm&fs=1&to=zulajkamoldomuratova@gmail.com',
        icon: Mail
    },

    {
        title: 'GitHub',
        value: 'github.com/ringo1705',
        link: 'https://github.com/ringo1705',
        icon: GitBranch
    },

    {
        title: 'Telegram',
        value: '@Zul1705',
        link: 'https://t.me/Zul1705',
        icon: Send
    }
]

const Contact = () => {
    return (
        <div className="contact">
            <SectionHeader
                subtitle="Contact me"
                title="Let's get in touch!"
                description="Feel free to reach out if you'd like to connect, share ideas, or simply say hello. I'd love to hear
                    from you!"
            />

            <div className="contact-list">
                {CONTACTS.map(contact => {
                    return (
                        <div className="contact-card">
                            <div className="contact-icon">
                                <contact.icon size={28}/>
                            </div>
                            <div className="contact-info" key={contact.title}>
                                <h2>{contact.title}</h2>
                                <a href={contact.link}>
                                    {contact.value}
                                </a>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default Contact;