module.exports = {
  apps: [
    {
      name: "dogwalker-frontend",
      cwd: __dirname,
      script: "pnpm",
      interpreter: "none",
      args: "start --hostname 127.0.0.1",
      env: {
        NODE_ENV: "production",
        PORT: 3010,
      },
    },
  ],
};
