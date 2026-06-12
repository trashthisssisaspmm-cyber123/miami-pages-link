import { createFileRoute } from "@tanstack/react-router";
import miamiBg from "../assets/miami-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Miami Vibes" },
      { name: "description", content: "A Miami-themed static page with a notebook-style link." },
      { property: "og:title", content: "Miami Vibes" },
      { property: "og:description", content: "A Miami-themed static page with a notebook-style link." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div
      className="relative flex min-h-screen items-start justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${miamiBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <a
        href="https://duck.ai/"
        target="_blank"
        rel="noopener noreferrer"
        className="notebook-tab group"
      >
        <span className="notebook-text">Amazon</span>
      </a>
    </div>
  );
}
