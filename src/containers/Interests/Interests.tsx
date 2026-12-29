import { CodeXml, Languages, MountainSnow, Headphones } from 'lucide-react';

const Interests = () => {
    return (
        <div className="interests">
            <div className="section-header">
                <span>Beyond work & study</span>
                <h1>My Interests</h1>
                <p>A few things that make me happy, keep me curious, and inspire me in everyday life.</p>
            </div>

            <div className="interests-grid">
                <div className="interest-card">
                    <div className="interest-icon">
                        <CodeXml size={28} />
                    </div>
                    <h2>Technology</h2>
                    <p>I enjoy learning programming and exploring the world of web development.</p>
                </div>

                <div className="interest-card">
                    <div className="interest-icon">
                        <Languages size={28} />
                    </div>
                    <h2>Languages</h2>
                    <p>I'm interested in foreign languages and different cultures.</p>
                </div>

                <div className="interest-card">
                    <div className="interest-icon">
                        <MountainSnow size={28} />
                    </div>
                    <h2>Nature & Travel</h2>
                    <p>I love peaceful walks, beautiful landscapes, and discovering new places.</p>
                </div>

                <div className="interest-card">
                    <div className="interest-icon">
                        <Headphones size={28} />
                    </div>
                    <h2>Entertainment</h2>
                    <p>In my free time, I enjoy reading manga, listening to music, and watching interesting shows.</p>
                </div>
            </div>
        </div>
    );
};

export default Interests;