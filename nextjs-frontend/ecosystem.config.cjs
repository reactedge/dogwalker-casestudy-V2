module.exports = {
  apps: [
    {
      name: "reactedge-go-frontend",
      cwd: __dirname,
      script: "pnpm",
      interpreter: "none",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: process.env.PORT || 3008,
      },
    },
  ],
};
