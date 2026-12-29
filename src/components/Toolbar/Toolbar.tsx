import {NavLink} from "react-router-dom";

const Toolbar = () => {
    return (
        <nav className="toolbar">
            <div className="toolbar-brand">
                My Home Page
            </div>

            <ul className="toolbar-menu">
                <li>
                    <NavLink to="/">
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/about-me">
                        About Me
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/interests">
                        Interests
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contacts">
                        Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Toolbar;