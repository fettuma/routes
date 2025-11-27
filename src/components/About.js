import "./About.css";

// import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";

export default function About() {
  return (
    <div className="about-container">

      <section className="about-section">
        <img src="/blackpu.png" alt="About us" className="about-img" />

        <h2>À propos de nous</h2>

        <p>
          Bienvenue sur <strong>Fettuma</strong>, une plateforme dédiée à
          l’apprentissage du développement web de manière simple, moderne et
          pratique. <br /><br />
          Notre objectif est d’aider les débutants et passionnés à progresser
          grâce à des exercices HTML/CSS, des mini-projets et des explications
          claires. <br /><br />
          Nous croyons que tout le monde peut apprendre à créer des sites web,
          à son rythme et en s’amusant !
        </p>
{/* 
        <div className="social-icons">
          <a href="https://www.facebook.com/fett.uma"><FaFacebook /></a>
          <a href="https://www.instagram.com/fett_uma/"><FaInstagram /></a>
          <a href="https://github.com/fettuma"><FaGithub /></a>
        </div> */}
      </section>
    </div>
  );
}
