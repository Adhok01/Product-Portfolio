import { projectsData } from "@/data/projects";
import ProjectDetailView from "@/components/ProjectDetailView";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData[slug];

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | AI Product Portfolio`,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      type: "website",
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData[slug];

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}
