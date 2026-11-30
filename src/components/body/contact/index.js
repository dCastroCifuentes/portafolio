import React from "react";
import "./contact.css";
import Separator from "../../common/separator";
import SocialContact from "../../common/social-contact";

function Contact() {
  const email = "diegocastrocifuentes@gmail.com";

  return (
    <div className="contact">
      <Separator />
      <label className="section-title">Contacto</label>
      <div className="contact-container">
        <div className="contact-left">
          <p>¿Te interesa colaborar o tienes alguna consulta? Estoy abierto a oportunidades y nuevos proyectos.</p>
          <div className="contact-email">
            <a href={`mailto:${email}`} target="_blank" rel="noopener noreferrer">
              {email}
            </a>
          </div>
          <SocialContact />
        </div>
      </div>
    </div>
  );
}

export default Contact;