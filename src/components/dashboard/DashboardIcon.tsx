export default function DashboardIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'web' && <><rect x="2.5" y="3.5" width="19" height="13" rx="1"/><path d="M12 17v4m-4 0h8"/></>}
    {name === 'app' && <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/></>}
    {name === 'automation' && <path d="m14 2-9 12h6l-1 8 9-13h-6l1-7Z"/>}
    {name === 'data' && <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 10c0 4 16 4 16 0M4 15c0 4 16 4 16 0"/></>}
    {name === 'bars' && <><rect x="3" y="13" width="4" height="8" rx="1"/><rect x="10" y="8" width="4" height="13" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></>}
  </svg>;
}
