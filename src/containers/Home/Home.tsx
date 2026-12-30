import { Link } from "react-router-dom";
import homeImage from "../../assets/home.jpg";

const Home = () => {
    return (
        <div className="home">
            <div className="home-content">
                <span className="home-subtitle">Welcome to my website</span>
                <h1>Hello, I'm Zulaika!</h1>
                <p>A little corner of the internet where I share my story, interests, and journey.</p>

                <Link to="/about-me" className="home-button">
                    More about me
                </Link>
            </div>

            <div className="home-image">
                <img src={homeImage} alt="Workspace" />
            </div>
        </div>
    );
};

export default Home;