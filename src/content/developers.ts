/* Developers: the SDK Portal. It has no public URL yet, so every portal call to action leads to the demo form, tagged for developers. */

export const DEVELOPERS_PATH = '/developers';
export const PORTAL_CTA = '/demo?interest=developers';

export const portal = [
  { id: 'signup', title: 'Sign up', body: 'Create your SDK Portal account.' },
  { id: 'keys', title: 'API keys', body: 'Get keys for your team in one place.' },
  { id: 'docs', title: 'Docs', body: 'Guides and the API reference.' },
  { id: 'usage', title: 'Usage', body: 'Track what your app is calling.' },
] as const;
