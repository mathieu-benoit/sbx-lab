/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets the dev server be reached through 127.0.0.1 (e.g. `sbx ports` publishes on it).
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Keeps `next dev` from writing an AGENTS.md into the source folder, which Docker Compose
  // mounts from the sandbox's workspace: it would show up as an untracked file in the lab's repository.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
