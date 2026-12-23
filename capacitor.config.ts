import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.personal.musclelog',
  appName: 'MuscleLog',
  webDir: 'dist',
  android: {
    backgroundColor: '#0B0F17',
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
