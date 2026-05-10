const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  ...(isGithubPages && {
    output: "export",
    trailingSlash: true,
    basePath: "/MUTASIM-S-PORTFOLIO",
    assetPrefix: "/MUTASIM-S-PORTFOLIO/",
    images: {
      unoptimized: true,
    },
  }),
};

module.exports = nextConfig;