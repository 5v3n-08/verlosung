// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  devtools: { enabled: false },
  build: { transpile: ["vuetify"] },
  modules: [
    "nuxt-socket-io",
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }));
      });
    },
  ],
  vite: { vue: { template: { transformAssetUrls } } },
  io: { sockets: [{ name: "main", url: "http://localhost:3000" }] },
});
