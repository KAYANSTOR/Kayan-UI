/// <reference types="vite/client" />

declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}

declare module '*.css';

declare namespace React {
  interface HTMLAttributes<T> {
    inert?: string | boolean;
  }
}

declare const process: {
  env: Record<string, string | undefined>;
};
