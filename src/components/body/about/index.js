import React from "react";
import "./about.css";
import SocialContact from "../../common/social-contact/index";

function About() {
  return (
    <div className="about">
      <div className="about-top">
        <div className="about-info">
          <p>Hola ✋, soy <span className="info-name">Diego Castro Cifuentes</span>.</p>
          <p>
            Ingeniero Civil en Informática titulado (2026) por la Universidad Católica de Temuco.
            Me interesa el desarrollo de software, la resolución de problemas algorítmicos y el análisis de datos.
          </p>
          <p>
            Experiencia en desarrollo full-stack (React/Next.js), algoritmos de optimización,
            análisis de datos con Python/R, y bases de datos relacionales/no relacionales.
            Busco oportunidades para aplicar y seguir creciendo en estos ámbitos.
          </p>
        </div>
        <div className="about-photo">
          <img
            src={require("../../../assets/programing.png")}
            alt="Diego Castro Cifuentes - Ingeniero Civil en Informática"
            className="picture"
          />
        </div>
      </div>
      <SocialContact />
    </div>
  );
}

export default About;