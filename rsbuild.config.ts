import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { dependencies } from "./package.json";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  server: {
    port: 3001,
  },
  html: {
    mountId: 'auth-remote-root'
  },
  moduleFederation: {
    options: {
      name: "auth",
      filename: "remoteEntry.js",
      exposes: {
        './AuthApp': './src/bootstrap',
      },
      shared: {
        ...dependencies,
        react: {
          singleton: true,
          requiredVersion: dependencies.react
        },
        'react-dom': {
          singleton: true,
          requiredVersion: dependencies['react-dom']
        },
        'react-router': {
          singleton: true,
          requiredVersion: dependencies['react-router'],
        },
      }
    }
  }
});
