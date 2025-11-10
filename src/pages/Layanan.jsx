const Layanan = () => {
  return (
    <section id="services" className="services-container">
      <h1>Melayani</h1>
      <div className="services-wrapper">
        <div className="service-card shadow">
          <img src="./front-end.png" alt="front-end icon" width="150" />

          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>Bootstrap</li>
            <li>Tailwind</li>
            <li>React js</li>
            <li>Context API</li>
            <li>Redux</li>
          </ul>

          <p>Frontend</p>
        </div>

        <div className="service-card shadow">
          <img src="./cloud-server.png" alt="front-end icon" width="150" />

          <ul>
            <li>CPanel</li>
            <li>aaPanel</li>
            <li>Socket.io</li>
            <li>Nginx</li>
            <li>Apache</li>
          </ul>

          <p>Cloud Server</p>
        </div>

        <div className="service-card shadow">
          <img src="./backend.png" alt="front-end icon" width="150" />

          <ul>
            <li>Node Js</li>
            <li>Express JS</li>
            <li>PostgreSQL</li>
            <li>MongoDB</li>
            <li>Auth</li>
            <li>RESTful API</li>
            <li>Debuging</li>
          </ul>

          <p>Backend</p>
        </div>
      </div>
    </section>
  );
};
export default Layanan;
