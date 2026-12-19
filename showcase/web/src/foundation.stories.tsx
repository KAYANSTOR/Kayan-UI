import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { KayanButton, KayanCard, KayanField, KayanSkeleton, KayanStatePanel, KayanAdaptiveNavigation, KayanSheet, KayanMetricCard, KayanSwipeConfirm, KayanAdaptiveGrid } from '../../../packages/web/src';

const meta = { title: 'Foundation', parameters: { layout: 'centered' } } satisfies Meta;
export default meta;

type ButtonStory = StoryObj<typeof KayanButton>;
export const Button: ButtonStory = { render: args => <KayanButton {...args}>Continue</KayanButton>, args: { variant: 'primary', size: 'md', onClick: fn() }, argTypes: { variant: { control: 'select', options: ['primary','secondary','outline','ghost','danger'] }, size: { control: 'inline-radio', options: ['sm','md','lg'] }, loading: { control: 'boolean' }, fullWidth: { control: 'boolean' } }, tags: ['autodocs'] };
export const ButtonStates = { render: () => <div style={{display:'grid',gap:'1rem'}}>{(['primary','secondary','outline','ghost','danger'] as const).map(variant => <div key={variant} style={{display:'flex',gap:'.75rem',alignItems:'center',flexWrap:'wrap'}}><strong style={{width:90}}>{variant}</strong><KayanButton variant={variant}>Default</KayanButton><KayanButton variant={variant} disabled>Disabled</KayanButton><KayanButton variant={variant} loading>Loading</KayanButton></div>)}</div>, tags: ['autodocs'] };

export const Card: StoryObj<typeof KayanCard> = { render: args => <KayanCard {...args}><h3 style={{marginTop:0}}>Kayan Card</h3><p>A reusable surface with semantic theme tokens and platform parity.</p><KayanButton size="sm">Action</KayanButton></KayanCard>, args: { variant: 'elevated', padding: 'lg' }, argTypes: { variant: { control: 'select', options: ['standard','outlined','elevated','interactive'] }, padding: { control: 'inline-radio', options: ['none','sm','md','lg'] } }, tags: ['autodocs'] };
export const CardVariants = { render: () => <div style={{display:'grid',gap:'1rem'}}>{(['standard','outlined','elevated','interactive'] as const).map(variant => <KayanCard key={variant} variant={variant}><strong>{variant}</strong><p style={{marginBottom:0}}>Surface state preview.</p></KayanCard>)}</div>, tags: ['autodocs'] };

export const Field: StoryObj<typeof KayanField> = { render: args => <KayanField {...args} />, args: { label: 'Email address', placeholder: 'you@example.com', hint: 'We will never share your email.' }, argTypes: { fieldSize: { control: 'inline-radio', options: ['sm','md','lg'] }, error: { control: 'text' }, success: { control: 'text' } }, tags: ['autodocs'] };
export const FieldStates = { render: () => <div style={{display:'grid',gap:'1rem'}}><KayanField label="Default" placeholder="Enter a value" /><KayanField label="Focused" autoFocus placeholder="Focus state" /><KayanField label="Error" defaultValue="wrong" error="Please enter a valid value." /><KayanField label="Success" defaultValue="valid@example.com" success="Looks good." /><KayanField label="Disabled" disabled defaultValue="Unavailable" /></div>, tags: ['autodocs'] };

export const StatePanel: StoryObj<typeof KayanStatePanel> = { render: args => <KayanStatePanel {...args} />, args: { state: 'empty' }, argTypes: { state: { control: 'select', options: ['loading','empty','error','success','offline'] }, title: { control: 'text' }, description: { control: 'text' } }, tags: ['autodocs'] };
export const StatePanelAll = { render: () => <div style={{display:'grid',gap:'1rem'}}>{(['loading','empty','error','success','offline'] as const).map(state => <KayanStatePanel key={state} state={state} />)}</div>, tags: ['autodocs'] };

export const Skeleton: StoryObj<typeof KayanSkeleton> = { render: args => <KayanSkeleton {...args} />, args: { variant: 'card' }, argTypes: { variant: { control: 'select', options: ['text','avatar','card','list'] }, width: { control: 'text' }, height: { control: 'text' } }, tags: ['autodocs'] };
export const SkeletonSet = { render: () => <div style={{display:'grid',gap:'1rem'}}><KayanSkeleton variant="avatar" /><KayanSkeleton variant="text" /><KayanSkeleton variant="list" /><KayanSkeleton variant="card" /></div>, tags: ['autodocs'] };


export const AdaptiveNavigation = { render: () => <KayanAdaptiveNavigation items={[{id:'home',label:'Home',icon:'⌂'},{id:'reports',label:'Reports',icon:'▤'},{id:'settings',label:'Settings',icon:'⚙'}]} activeId="home" mode="auto" />, tags: ['autodocs'] };
export const Sheet = { render: () => { const [open, setOpen] = React.useState(false); return <><KayanButton onClick={() => setOpen(true)}>Open sheet</KayanButton><KayanSheet open={open} title="Quick actions" onClose={() => setOpen(false)}><p>Reusable overlay content with keyboard and dismissal semantics.</p><KayanButton onClick={() => setOpen(false)}>Done</KayanButton></KayanSheet></>; }, tags: ['autodocs'] };
export const MetricCard = { render: () => <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1rem'}}><KayanMetricCard label="Revenue" value="$24,560" change="12.4%" trend="positive" /><KayanMetricCard label="Tickets" value="184" change="4.1%" trend="negative" /><KayanMetricCard label="Latency" value="120ms" change="Stable" /></div>, tags: ['autodocs'] };
export const SwipeConfirm = { render: () => <KayanSwipeConfirm onConfirm={fn()} />, tags: ['autodocs'] };
export const AdaptiveGrid = { render: () => <KayanAdaptiveGrid minItemWidth="180px">{['One','Two','Three','Four'].map(item => <KayanCard key={item} variant="outlined"><strong>{item}</strong><p style={{marginBottom:0}}>Responsive grid item.</p></KayanCard>)}</KayanAdaptiveGrid>, tags: ['autodocs'] };
