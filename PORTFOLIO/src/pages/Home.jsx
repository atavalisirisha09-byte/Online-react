import profileImage from "../assets/portfolioreact.png";

const Home = () => {
  return (
    <section style={{marginTop:"70px"}}>
      <h1 className="title">
        Portfo<span>lio.</span>
      </h1>

      <div className="hero">
        <div className="hero-text">
          <h1 >Hello, I'm Sirisha Atavali</h1>

          <p className="blue">
            A Passionate Web Developer &
            Designer
          </p>
        </div>

        <div className="photo-container">
          <img
            src={profileImage}
            alt="Profile"
            className="profile"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;