import "./styles/Work.css";
import { useEffect, useRef, useCallback } from "react";
import { projects } from "../data/projects";
import type { Project } from "../data/projects";
import { MdArrowOutward } from "react-icons/md";

const gridSpanClass: Record<Project["gridSpan"], string> = {
  large: "bento-large",
  tall: "bento-tall",
  wide: "bento-wide",
  normal: "",
};

const Work = () => {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const setCardRef = useCallback(
    (el: HTMLDivElement | null, index: number) => {
      cardsRef.current[index] = el;
    },
    []
  );

  // IntersectionObserver-based scroll reveal (lightweight, no GSAP overhead)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("work-card-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <h2>
            Selected <span className="gradient-text">Work</span>
          </h2>
          <p className="work-subtitle">
            A curated collection of projects showcasing full-stack development and AI integration.
          </p>
        </div>

        <div className="bento-grid work-grid">
          {projects.map((project, index) => (
            <div
              className={`work-card ${gridSpanClass[project.gridSpan]}`}
              key={index}
              ref={(el) => setCardRef(el, index)}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="work-card-glow"></div>
              <div className="work-card-content">
                <div className="work-card-top">
                  <span className="work-card-number">
                    0{index + 1}
                  </span>
                  <span className="work-card-category">
                    {project.category}
                  </span>
                </div>

                <div className="work-card-body">
                  <h3 className="work-card-title">{project.name}</h3>
                  <p className="work-card-desc">{project.description}</p>
                </div>

                <div className="work-card-bottom">
                  <div className="work-card-tools">
                    {project.tools.map((tool, i) => (
                      <span className="work-tool-tag" key={i}>
                        {tool}
                      </span>
                    ))}
                  </div>

                  {project.link && project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-card-link"
                      data-cursor="disable"
                    >
                      <MdArrowOutward />
                    </a>
                  )}
                </div>
              </div>

              {/* Gradient border effect */}
              <div className="work-card-border"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
