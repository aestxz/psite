import { ProjectCarousel } from "@/components/ProjectsCarousel";
import { ProfileCard } from "@/components/ProfileCard";

import { links } from "@/data/profile-links";
import { profileInfo } from "@/data/profile-info";
import { fetchProjects, type ProjectInfo } from "@/tools/repo-fetcher";

export default async function Home() {
  const projects: ProjectInfo[] = await fetchProjects();

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 w-full lg:w-auto">
        <ProfileCard {...profileInfo} {...links} />
        <ProjectCarousel projects={projects} />
      </div>
    </main>
  );
}