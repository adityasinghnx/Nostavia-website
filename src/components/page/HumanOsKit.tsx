import {
  ClipboardList,
  FileText,
  Gauge,
  HeartPulse,
  Home,
  LayoutDashboard,
  MessageCircle,
  PhoneCall,
  Pill,
  RefreshCw,
  Route,
  Watch,
  type LucideIcon,
} from 'lucide-react';
import React from 'react';
import { COMING_TAG, isComing, LIVE_TAG, type AppSlug } from '../../content/human-os';
import { cn } from '../../lib/cn';

/* Pieces shared by the Human OS page and the home page's Human OS section. */

export const appIcons: Record<AppSlug, LucideIcon> = {
  'smart-report': FileText,
  'care-loop': RefreshCw,
  'health-score': Gauge,
  companion: MessageCircle,
  programmes: Route,
  'chronic-care': HeartPulse,
  'front-desk': PhoneCall,
  'visit-brief': ClipboardList,
  discharge: Home,
  medication: Pill,
  'command-center': LayoutDashboard,
  'device-hub': Watch,
};

/** An app's status: "Live" or "Coming in 2027". No dot or icon before it. */
export const StatusTag: React.FC<{ soon?: boolean; className?: string }> = ({ soon, className }) => (
  <span className={cn('inline-flex shrink-0 items-center whitespace-nowrap rounded-[5px] bg-fg/[0.08] px-2 py-0.5 align-middle text-[11.5px] font-medium leading-[1.5] text-fg/65', className)}>
    {soon ? COMING_TAG : LIVE_TAG}
  </span>
);

/** An app's name as listed in text, with "Coming in 2027" after it when it is not live yet. */
export const AppName: React.FC<{ name: string; tagClassName?: string }> = ({ name, tagClassName }) => (
  <>
    {name}
    {isComing(name) && <StatusTag soon className={cn('ml-2', tagClassName)} />}
  </>
);

/** A list of app names, comma separated, each coming app tagged. */
export const AppNames: React.FC<{ names: string[]; tagClassName?: string }> = ({ names, tagClassName }) => (
  <>
    {names.map((n, i) => (
      <React.Fragment key={n}>
        {i > 0 && ', '}
        <AppName name={n} tagClassName={tagClassName} />
      </React.Fragment>
    ))}
  </>
);
