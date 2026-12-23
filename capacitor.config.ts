import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.personal.musclelog',
  appName: 'GymLog',
  webDir: 'dist',
  android: {
    backgroundColor: '#09090B',
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
