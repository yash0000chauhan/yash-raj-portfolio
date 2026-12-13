import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected systems by ${site.name}: RAG, ranking, computer vision, and backend work. Only verified GitHub links are shown.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.24em] text-sky-300/80 uppercase">
          Projects
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-zinc-50">
          Systems with published case studies
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Featured work first. GitHub is linked only for the verified Candidate
          Ranking repository.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
