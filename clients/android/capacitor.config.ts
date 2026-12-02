import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "mx.yomdental.analisisdentales",
  appName: "Yom Dental · Análisis Dentales",
  webDir: "../web/dist",
  bundledWebRuntime: false,
  server: {
    androidScheme: "https"
  }
};

export default config;
