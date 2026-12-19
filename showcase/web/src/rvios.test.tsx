import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RVIOSHero, RVIOSServiceRail, RVIOSTrustMetrics, KayanIcon } from '../../../packages/web/src';
describe('RVIOS web showcase',()=>{
 it('renders the RTL hero with actionable CTAs',()=>{const html=renderToStaticMarkup(<RVIOSHero/>);expect(html).toContain('نبني الأنظمة');expect(html).toContain('ابدأ مشروعك');});
 it('renders service tabs and metrics',()=>{const html=renderToStaticMarkup(<><RVIOSServiceRail/><RVIOSTrustMetrics/></>);expect(html).toContain('role="tablist"');expect(html).toContain('99.98%');});
 it('renders named accessible icon SVGs',()=>{const html=renderToStaticMarkup(<KayanIcon name="spark" label="Spark"/>);expect(html).toContain('aria-label="Spark"');});
});
