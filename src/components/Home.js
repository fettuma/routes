
import "./Home.css"; // make sure path is correct

const Home = () => {
 

  return (
    <div >
     

      <section className="hero-section" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + '/black.jpg'})` }} >
        <div className="content">
          <h2>Apprenez HTML & CSS en pratiquant !</h2>
          <p>Découvrez des exercices interactifs avec leurs solutions détaillées.</p>
          <a href="/About">
            <button>Commencer</button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
