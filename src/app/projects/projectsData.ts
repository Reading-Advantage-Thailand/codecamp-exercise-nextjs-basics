export interface Project {
  slug: string;
  title: string;
  description: string;
  content: string;
}

export const projects: Project[] = [
  {
    slug: "portfolio",
    title: "Portfolio Website",
    description: "A personal portfolio built with Next.js App Router.",
    content: "This project uses Next.js 15 Server Components, dynamic routing, and proper metadata for SEO. It demonstrates layout persistence and clean architecture."
  },
  {
    slug: "task-manager",
    title: "Task Manager",
    description: "A CRUD application to manage daily tasks.",
    content: "Built with React state, this application allows users to create, read, update, and delete tasks entirely on the client side using modern hooks."
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description: "Real-time weather data visualization app.",
    content: "Fetches data from a public weather API, allowing users to search for cities and display current conditions and forecasts."
  }
];
