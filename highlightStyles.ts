import { ElementHighlightState } from '../../types/dsa';

export const STATE_STYLES: Record<
  ElementHighlightState,
  {
    bg: string;
    border: string;
    text: string;
    bar: string;
    svgFill: string;
    svgStroke: string;
    label: string;
  }
> = {
  default: {
    bg: 'bg-[#121A33]',
    border: 'border-slate-700',
    text: 'text-slate-100',
    bar: 'bg-indigo-500/75 border-indigo-400/50',
    svgFill: '#16203D',
    svgStroke: '#475569',
    label: 'Default',
  },
  comparing: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-400',
    text: 'text-amber-200',
    bar: 'bg-amber-500 border-amber-300',
    svgFill: '#78350F',
    svgStroke: '#F59E0B',
    label: 'Comparing',
  },
  swapping: {
    bg: 'bg-rose-500/25',
    border: 'border-rose-400',
    text: 'text-rose-200',
    bar: 'bg-rose-500 border-rose-300',
    svgFill: '#881337',
    svgStroke: '#F43F5E',
    label: 'Swapping',
  },
  pivot: {
    bg: 'bg-violet-500/25',
    border: 'border-violet-400',
    text: 'text-violet-200',
    bar: 'bg-violet-500 border-violet-300',
    svgFill: '#4C1D95',
    svgStroke: '#A855F7',
    label: 'Pivot / Key',
  },
  sorted: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-400',
    text: 'text-emerald-200',
    bar: 'bg-emerald-500 border-emerald-300',
    svgFill: '#064E3B',
    svgStroke: '#10B981',
    label: 'Sorted',
  },
  found: {
    bg: 'bg-emerald-500/25',
    border: 'border-emerald-400',
    text: 'text-emerald-200',
    bar: 'bg-emerald-500 border-emerald-300',
    svgFill: '#065F46',
    svgStroke: '#34D399',
    label: 'Found / Inserted',
  },
  active: {
    bg: 'bg-sky-500/20',
    border: 'border-sky-400',
    text: 'text-sky-200',
    bar: 'bg-sky-500 border-sky-300',
    svgFill: '#0C4A6E',
    svgStroke: '#38BDF8',
    label: 'Active Range',
  },
  shifted: {
    bg: 'bg-indigo-500/25',
    border: 'border-indigo-400',
    text: 'text-indigo-100',
    bar: 'bg-indigo-500 border-indigo-300',
    svgFill: '#312E81',
    svgStroke: '#818CF8',
    label: 'Shifted',
  },
  deleted: {
    bg: 'bg-rose-600/25',
    border: 'border-rose-500',
    text: 'text-rose-200',
    bar: 'bg-rose-600 border-rose-400',
    svgFill: '#7F1D1D',
    svgStroke: '#EF4444',
    label: 'Removed',
  },
  visiting: {
    bg: 'bg-amber-500/25',
    border: 'border-amber-400',
    text: 'text-amber-100',
    bar: 'bg-amber-500 border-amber-300',
    svgFill: '#92400E',
    svgStroke: '#FBBF24',
    label: 'Visiting Now',
  },
  visited: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-400',
    text: 'text-emerald-200',
    bar: 'bg-emerald-500 border-emerald-300',
    svgFill: '#064E3B',
    svgStroke: '#10B981',
    label: 'Visited',
  },
  rotating: {
    bg: 'bg-fuchsia-500/25',
    border: 'border-fuchsia-400',
    text: 'text-fuchsia-200',
    bar: 'bg-fuchsia-500 border-fuchsia-300',
    svgFill: '#701A75',
    svgStroke: '#E879F9',
    label: 'Rotating',
  },
};
