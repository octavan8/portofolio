const Hero = () => {
  return (
    <section id="hero" className="hero-container">
      <div className="text-container">
        <h1>Octavan Adiputra</h1>
        <p>
          Halo, saya Octavan Adiputra, seorang front-end developer yang
          bersemangat menciptakan pengalaman pengguna yang intuitif dan
          responsif.
        </p>
      </div>
      <div className="animation-container">
        <div className="animation">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <img src="./icon.avif" alt="icon" />
      </div>
    </section>
  );
};
export default Hero;
