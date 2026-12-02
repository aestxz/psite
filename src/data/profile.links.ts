export interface LinkInfo {
    name: string,
    icon: string,
    url: string,
}

export const links: {[k:string]: LinkInfo} = {
    linkedin: {
        name: "LinkedIn",
        icon: "/icons/linkedin_icon.svg",
        url: "https://linkedin.com",
    },
    github: {
        name: "GitHub",
        icon: "/icons/github_icon.svg",
        url: "https://github.com",
    }
};