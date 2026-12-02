import "server-only";
import { profileInfo } from "@/data/profile-info";

export interface ProjectInfo {
    name: string,
    description: string,
    url: string,
    language: string,
}

export async function fetchProjects(): Promise<ProjectInfo[]> {
    const response = await fetch(
        `https://api.github.com/users/${profileInfo.username}/repos?sort=updated&per_page=100`,
        {
            headers: {
                Accept: "application/vnd.github+json",
            },
            next: { revalidate: 3600 },
        }
    );

    if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
    }

    const repos = await response.json();

    return repos
        .filter((repo: any) => !repo.fork && repo.name !== profileInfo.username)
        .map((repo: any) => ({
            name: repo.name,
            description: repo.description ?? "No description.",
            url: repo.html_url,
            language: repo.language ?? "None",
        }));
}