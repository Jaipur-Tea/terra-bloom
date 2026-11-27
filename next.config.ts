import type { NextConfig } from "next";

const REPO_NAME = "terra-bloom";

const useGithubPagesSubpath =
  process.env.GITHUB_ACTIONS === "true" &&
  process.env.CUSTOM_DOMAIN !== "true";

const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: useGithubPagesSubpath ? `/${REPO_NAME}` : "",
  },
  ...(useGithubPagesSubpath
    ? {
        basePath: `/${REPO_NAME}`,
        assetPrefix: `/${REPO_NAME}/`,
      }
    : {}),
};

export default nextConfig;
