import { Link } from "react-scroll";

const Projects = () => {
  const clickLink = (param) => {
    // e.preventDefault();
    if (param === "1") {
      window.open("https://hospital-profile.vercel.app/", "_blank");
    } else if (param === "2") {
      window.open(
        "https://react-admin-dashboard-olive-eta.vercel.app/",
        "_blank"
      );
    }
  };
  return (
    <section id="projects" className="project-container">
      <h1>Projects</h1>
      <div className="project-wrapper">
        <div className="project-card shadow">
          <img src="./scr1.png" alt="project1" />
          <div className="card-text-wrapper">
            <p className="card-title">Web Profil Rumah Sakit</p>
            <p className="card-text">
              Ini adalah proyek website tentang profil Rumah Sakit Saiful Anwar,
              Proyek ini dibangun menggunakan HTML,CSS,Javascript dan React JS
            </p>
            <button onClick={() => clickLink("1")}>Link</button>
          </div>
        </div>

        <div className="project-card shadow">
          <img src="./scr2.png" alt="project2" />
          <div className="card-text-wrapper">
            <p className="card-title">React Admin Dashboard</p>
            <p className="card-text">
              Ini adalah proyek website tentang profil Dashboard Penjualan
              sebuah toko, Proyek ini dibangun menggunakan
              HTML,TailwindCSS,Javascript dan React JS
            </p>
            <button onClick={() => clickLink("2")}>Link</button>
          </div>
        </div>

        <div className="project-card shadow">
          <img src="./portofolio.png" alt="project3" />
          <div className="card-text-wrapper">
            <p className="card-title">Web Portofolio</p>
            <p className="card-text">
              Ini adalah sebuah website front-end yang menggambarkan tentang
              seorang front end developer.
            </p>
            <Link to="logo" smooth={true} offset={0} duration={500}>
              <button>Link</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Projects;
