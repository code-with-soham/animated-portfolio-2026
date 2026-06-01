/**
 * Centralized project data — add, remove, or reorder projects here.
 * The bento grid layout will adapt automatically.
 *
 * `gridSpan`: Controls card size in the bento grid.
 *   - "large"  → spans 2 columns, 2 rows (featured project)
 *   - "tall"   → spans 1 column, 2 rows
 *   - "wide"   → spans 2 columns, 1 row
 *   - "normal" → spans 1 column, 1 row
 */

export interface Project {
  name: string;
  category: string;
  description: string;
  tools: string[];
  image: string;
  link: string;
  gridSpan: "large" | "tall" | "wide" | "normal";
}

export const projects: Project[] = [
  {
    name: "AI Mock Interview Platform",
    category: "Full Stack — AI Powered",
    description:
      "An AI-driven platform that simulates real technical interviews with adaptive questioning, real-time feedback, and performance analytics powered by Gemini API.",
    tools: ["React", "Node.js", "Express.js", "Gemini API", "MongoDB", "JWT"],
    image: "/images/placeholder.webp",
    link: "#",
    gridSpan: "large",
  },
  {
    name: "Event Booking System",
    category: "Full Stack — MERN",
    description:
      "A complete event management and booking platform with role-based access, real-time availability, and secure payment processing.",
    tools: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    image: "/images/placeholder.webp",
    link: "#",
    gridSpan: "tall",
  },
  {
    name: "PhonePe Backend",
    category: "Backend — REST API",
    description:
      "A production-grade payment backend clone with secure transaction handling, wallet management, and comprehensive REST API design.",
    tools: ["Node.js", "Express.js", "REST APIs", "JWT", "MongoDB"],
    image: "/images/placeholder.webp",
    link: "#",
    gridSpan: "normal",
  },
];
