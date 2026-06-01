import "./styles/About.css";
import { siteConfig } from "../data/siteConfig";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <div className="about-photo-wrapper">
          <div className="about-photo-glow"></div>
          <img
            src="/images/soham-profile.jpg"
            alt={siteConfig.name.full}
            className="about-photo"
          />
        </div>
        <div className="about-text">
          <h3 className="title">About Me</h3>
          <p className="para">{siteConfig.about}</p>
        </div>
      </div>
    </div>
  );
};

export default About;
