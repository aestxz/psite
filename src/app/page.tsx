import { ProjectCarousel } from "@/components/ProjectsCarousel";
import { ProfileCard } from "@/components/ProfileCard";

import { links } from "@/data/profile.links";
import { profileInfo } from "@/data/profile.info";
import { fetchProjects, ProjectInfo } from "@/tools/repo-fetcher";

const projects: ProjectInfo[] = await fetchProjects();

export default function Home() {
  return (
    <div>
      <main className="min-h-screen flex items-center justify-center p-4 gap-10">
        <div className="flex flex-col lg:flex-row items-start gap-12">
          <ProfileCard {...profileInfo} {...links} />
          <ProjectCarousel { ...{ projects } } />
        </div>
      </main>
    </div>
  );
}
