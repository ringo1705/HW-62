import SectionHeader from "../../components/SectionHeader/SectionHeader.tsx";
import aboutMeImage from "../../assets/about-me.jpg";

const AboutMe = () => {
    return (
        <div className="about-me">
            <SectionHeader
                subtitle="Get to know me"
                title="About Me"
                description="My background, experience, and learning journey."
            />

            <div className="about-me-content">
                <div className="about-me-image">
                    <img src={aboutMeImage} alt="Girl in front of the bush" />
                </div>

                <div className="about-me-text">
                    <h2>A Little About Me</h2>
                    <p>I'm from Kyrgyzstan and have a background in English Philology. I currently work in recruitment and study Full-Stack JavaScript development. I enjoy challenging myself, gaining new skills, and exploring different career opportunities.</p>
                </div>
            </div>
        </div>
    );
};

export default AboutMe;