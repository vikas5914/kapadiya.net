const metaData = {
  baseUrl: "https://kapadiya.net",
  title: "Vikas Kapadiya: AI engineer building Sloosh",
  name: "Vikas Kapadiya",
  description:
    "AI engineer building Sloosh, an AI image and video studio. Side projects and field notes on AI agents, TypeScript and macOS.",
};

const socialLinks = {
  twitter: "https://x.com/kapadiyavikas",
  github: "https://github.com/vikas5914/",
  instagram: "https://www.instagram.com/kapadiyavikas",
  linkedin: "https://www.linkedin.com/in/vikaskapadiya/",
  email: "mailto:vikas@kapadiya.net",
  bluesky: "https://bsky.app/profile/kapadiya.net",
};

const skillGroups = [
  {
    title: "AI / LLM",
    items: ["Claude API", "Agents", "RAG", "MCP"],
  },
  {
    title: "Day to day",
    items: ["TypeScript", "Python", "React", "Node.js"],
  },
  {
    title: "Infra",
    items: ["AWS", "Docker", "MySQL", "Postgres", "Redis"],
  },
  {
    title: "Also",
    items: ["PHP", "Laravel", "Astro", "Tailwind"],
  },
];

const projects = [
  {
    name: "google-photos-backup",
    title: "Google Photos Backup",
    summary: "Back up your Google Photos library to a local drive with Playwright.",
    description:
      "Pull a full Google Photos library down with Playwright. No official bulk export that didn't suck.",
    stars: "261",
    url: "https://github.com/vikas5914/google-photos-backup",
    tags: ["Playwright", "Node.js", "Automation"],
  },
  {
    name: "helium-drm-fixer",
    title: "Helium DRM Fixer",
    summary: "Restore Widevine to play Netflix in the Helium browser.",
    description:
      "CLI that puts Widevine back into the Helium browser so Netflix and friends work.",
    stars: "82",
    url: "https://github.com/vikas5914/helium-drm-fixer",
    tags: ["TypeScript", "CLI", "Browser"],
  },
  {
    name: "astro-takumi",
    title: "Astro Takumi",
    summary: "Generate a social preview image for each Astro post. This site uses it.",
    description: "OG image generation for Astro. This site runs on it.",
    stars: "32",
    url: "https://github.com/vikas5914/astro-takumi",
    tags: ["Astro", "OG Images", "TypeScript"],
  },
  {
    name: "sumie",
    title: "Sumie",
    summary: "Read manga on an iPhone with an app built in PHP.",
    description: "Manga reader for iOS, built with NativePHP Mobile.",
    stars: "2",
    url: "https://github.com/vikas5914/sumie",
    tags: ["PHP", "NativePHP", "iOS"],
  },
];

export {
  metaData,
  socialLinks,
  skillGroups,
  projects,
};
