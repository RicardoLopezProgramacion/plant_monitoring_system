import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="">
      <nav className="navbar navbar-expand" data-bs-theme="light">
        <ul className="nav w-100 d-flex justify-content-evenly justify-content-md-start">
          {["Project", "Home", "Chat", "About-us", "Support"].map(
            (item, index) => (
              <li className="nav-item" style={{ padding: "0px" }} key={index}>
                <NavLink
                  className={`nav-link p-1 px-md-4 fs-6 fs-3 ${({ isActive }) =>
                    isActive ? "active" : ""}`}
                  to={`/${item.toLowerCase()}`}
                >
                  {item.split("-").join(" ")}
                </NavLink>
              </li>
            )
          )}
          {/* <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/home"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/chat"
              >
                Chat
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/about-us"
              >
                About us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/support"
              >
                Support
              </NavLink>
            </li> */}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
