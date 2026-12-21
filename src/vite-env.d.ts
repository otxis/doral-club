/// <reference types="vite/client" />

declare module 'virtual:doral-assets' {
  export const images: string[];
  export const videos: string[];
  export const docs: string[];
  const manifest: {
    images: string[];
    videos: string[];
    docs: string[];
  };
  export default manifest;
}
