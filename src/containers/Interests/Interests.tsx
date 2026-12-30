import { CodeXml, Languages, MountainSnow, Headphones, type LucideIcon } from 'lucide-react';
import SectionHeader from "../../components/SectionHeader/SectionHeader.tsx";

interface Interest {
    title: string;
    description: string;
    icon: LucideIcon;
}

const INTERESTS: Interest[] = [
    {
        title: 'Technology',
        description: 'I enjoy learning programming and exploring the world of web development.',
        icon: CodeXml
    },

    {
        title: 'Languages',
        description: "I'm interested in foreign languages and different cultures.",
        icon: Languages
    },

    {
        title: 'Nature & Travel',
        description: 'I love peaceful walks, beautiful landscapes, and discovering new places.',
        icon: MountainSnow
    },

    {
        title: 'Entertainment',
        description: 'In my free time, I enjoy reading manga, listening to music, and watching interesting shows.',
        icon: Headphones
    }
];

const Interests = () => {
    return (
        <div className="interests">
            <SectionHeader
                subtitle="Beyond work & study"
                title="My Interests"
                description="A few things that make me happy, keep me curious, and inspire me in everyday life."
            />

            <div className="interests-grid">
                {INTERESTS.map(card => {
                    return (
                        <div className="interest-card" key={card.title}>
                            <div className="interest-icon">
                                <card.icon size={28} />
                            </div>
                            <h2>{card.title}</h2>
                            <p>{card.description}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Interests;