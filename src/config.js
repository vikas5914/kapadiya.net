const metaData = {
  baseUrl: "https://kapadiya.net",
  title: "Vikas Kapadiya: AI engineer at ShopOS, building Sloosh",
  name: "Vikas Kapadiya",
  description:
    "AI engineer at ShopOS. I work on Sloosh, an AI image and video studio, and build the agents and services behind it.",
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
    story: "I wanted my photo library on my own drive.",
    description:
      "Pull a full Google Photos library down with Playwright. No official bulk export that didn't suck.",
    stars: "261",
    url: "https://github.com/vikas5914/google-photos-backup",
    tags: ["Playwright", "Node.js", "Automation"],
  },
  {
    name: "helium-drm-fixer",
    title: "Helium DRM Fixer",
    story: "I wanted Netflix to work in Helium.",
    description:
      "CLI that puts Widevine back into the Helium browser so Netflix and friends work.",
    stars: "82",
    url: "https://github.com/vikas5914/helium-drm-fixer",
    tags: ["TypeScript", "CLI", "Browser"],
  },
  {
    name: "astro-takumi",
    title: "Astro Takumi",
    story: "Every new post needed a preview image.",
    description: "OG image generation for Astro. This site runs on it.",
    stars: "32",
    url: "https://github.com/vikas5914/astro-takumi",
    tags: ["Astro", "OG Images", "TypeScript"],
  },
  {
    name: "sumie",
    title: "Sumie",
    story: "I wanted to run PHP on an iPhone.",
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
