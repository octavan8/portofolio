import { Link } from "react-scroll";

const Navbar = () => {
  const myFunction = () => {};
  return (
    <header className="shadow">
      <nav>
        <div className="logo">
          <img src="./code-square.svg" alt="logo" />

          <p>Octavan</p>
        </div>

        <div className="menus-container">
          <ul>
            <li>
              <Link to="hero-container" smooth={true} offset={0} duration={500}>
                Home
              </Link>
            </li>
            <li>
              <Link
                to="project-container"
                smooth={true}
                offset={0}
                duration={500}
              >
                App Saya
              </Link>
            </li>
            <li>
              <Link
                to="services-container"
                smooth={true}
                offset={0}
                duration={500}
              >
                Layanan
              </Link>
            </li>
            <li>
              <Link
                to="contact-container"
                smooth={true}
                offset={0}
                duration={500}
              >
                Pesan
              </Link>
            </li>
          </ul>

          <div className="container" onClick={myFunction}>
            <div className="bar1"></div>
            <div className="bar2"></div>
            <div className="bar3"></div>
          </div>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
