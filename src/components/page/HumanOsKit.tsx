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
import type { AppSlug } from '../../content/human-os';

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
