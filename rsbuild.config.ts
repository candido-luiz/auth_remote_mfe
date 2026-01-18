import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import { dependencies } from "./package.json";

// Não foi necessário utilizar o plugin direto do rsBuildPlugin, mas
//também funciona com ele, e pode ser uma forma de padronizar todos os mfes que usarmos
// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginReact(),
    // pluginModuleFederation({
    //   name: 'auth',
    //   manifest: true,
    //   exposes: {
    //     './AuthApp': './src/bootstrap',
    //   },
    //   shared: {
    //     ...dependencies,
    //     react: {
    //       singleton: true,
    //       requiredVersion: dependencies.react
    //     },
    //     'react-dom': {
    //       singleton: true,
    //       requiredVersion: dependencies['react-dom']
    //     },
    //     'react-router': {
    //       singleton: true,
    //       requiredVersion: dependencies['react-router'],
    //     },
    //   }
    // }),
  ],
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
      manifest: true,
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
