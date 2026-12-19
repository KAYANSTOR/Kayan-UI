import type { Preview } from '@storybook/react';
import '../../../tokens/generated/kayan.css';
import '../../../packages/web/src/styles.css';
import './preview.css';

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    backgrounds: { default: 'surface', values: [{ name: 'surface', value: 'var(--k-color-background)' }, { name: 'dark', value: '#101811' }] },
    layout: 'centered',
  },
  globalTypes: {
    brand: { description: 'Kayan visual identity', toolbar: { icon: 'paintbrush', items: ['kayan-default', 'web-reference'], dynamicTitle: true } },
    mode: { description: 'Color mode', toolbar: { icon: 'sun', items: ['light', 'dark'], dynamicTitle: true } },
    direction: { description: 'Layout direction', toolbar: { icon: 'transfer', items: ['ltr', 'rtl'], dynamicTitle: true } },
  },
  decorators: [
    (Story, context) => {
      const brand = context.globals.brand ?? 'kayan-default';
      const mode = context.globals.mode ?? 'light';
      const direction = context.globals.direction ?? 'ltr';
      return <div data-kayan-brand={brand} data-kayan-mode={mode} dir={direction} className="kayan-story-frame"><Story /></div>;
    },
  ],
};

export default preview;
