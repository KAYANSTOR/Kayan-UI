import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  KayanAdaptiveGrid,
  KayanAdaptiveNavigation,
  KayanMetricCard,
  KayanSheet,
  KayanSwipeConfirm,
} from '../../../packages/web/src';

describe('extended foundation components', () => {
  it('renders adaptive navigation with an active item', () => {
    const html = renderToStaticMarkup(
      <KayanAdaptiveNavigation items={[{ id: 'home', label: 'Home' }]} activeId="home" />,
    );
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('Home');
  });

  it('does not render a closed sheet and renders an open sheet', () => {
    expect(renderToStaticMarkup(<KayanSheet open={false} title="Actions" />)).toBe('');
    expect(renderToStaticMarkup(<KayanSheet open title="Actions"><p>Content</p></KayanSheet>)).toContain('role="dialog"');
  });

  it('renders metric trend and responsive grid style', () => {
    expect(renderToStaticMarkup(<KayanMetricCard label="Revenue" value="$24" trend="positive" change="12%" />)).toContain('↑ 12%');
    expect(renderToStaticMarkup(<KayanAdaptiveGrid minItemWidth="180px"><span>Item</span></KayanAdaptiveGrid>)).toContain('--k-grid-min:180px');
  });

  it('renders swipe confirmation in its ready state', () => {
    const html = renderToStaticMarkup(<KayanSwipeConfirm />);
    expect(html).toContain('Slide to confirm');
    expect(html).toContain('aria-label="Slide to confirm"');
  });
});
