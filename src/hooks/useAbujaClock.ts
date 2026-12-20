import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' });

/** "HH:MM in Abuja", refreshed every 30 s. Empty during prerender so hydration matches. */
export function useAbujaClock() {
  const [text, setText] = useState('');
  useEffect(() => {
    const tick = () => setText(`${fmt.format(new Date())} in Abuja`);
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return text;
}
