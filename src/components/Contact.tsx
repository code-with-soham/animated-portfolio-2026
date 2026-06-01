import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { siteConfig } from "../data/siteConfig";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        {/* Gradient divider */}
        <div className="contact-divider"></div>

        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href={`mailto:${siteConfig.contact.email}`} data-cursor="disable">
                {siteConfig.contact.email}
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href={siteConfig.contact.phoneHref} data-cursor="disable">
                {siteConfig.contact.phone}
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href={siteConfig.social.github}
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              {siteConfig.copyright.text} <br />
              by <span>{siteConfig.name.full}</span>
            </h2>
            <h5>
              <MdCopyright /> {siteConfig.copyright.year}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
