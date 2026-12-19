import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-links'],
  framework: { name: '@storybook/react-vite', options: { builder: { viteConfig: { esbuild: { jsx: 'automatic' } } }, reactDocgen: false } },
  docs: { autodocs: 'tag' },
};

export default config;
