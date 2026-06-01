/**
 * Central site configuration — single source of truth for all personal info.
 * Update this file to change name, links, email, etc. across the entire site.
 */

export const siteConfig = {
  name: {
    first: "SOHAM",
    last: "KUNDU",
    initials: "SK",
    full: "Soham Kundu",
  },

  title: "Full Stack Developer",
  taglines: ["Developer", "Engineer"],

  about:
    "I'm a passionate Full Stack Developer with a strong foundation in the MERN stack. Currently pursuing my B.Tech in Computer Science & Engineering, I love building scalable web applications with clean architecture. From AI-powered interview platforms to payment backends, I enjoy turning complex problems into elegant, user-friendly solutions.",

  contact: {
    email: "sohamkundu84@gmail.com",
    phone: "+91 75578 04027",
    phoneHref: "tel:+917557804027",
  },

  social: {
    github: "https://github.com/code-with-soham",
    linkedin: "https://www.linkedin.com/in/soham-kundu-b5a9a0250/",
    resume:
      "https://drive.google.com/file/d/1QAyFLZG58PWMLWgMNOAtws3teEIbf38-/view?usp=sharing",
  },

  copyright: {
    year: 2026,
    text: "Designed and Developed",
  },
} as const;
