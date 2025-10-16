// src/lib/useFeed.ts
import { useEffect, useState } from 'react';

export type FeedEvent = { t:string; type:string; [k:string]:any };

export function useFeed(){
  const [events, setEvents] = useState<FeedEvent[]>([]);
  useEffect(()=>{
    const es = new EventSource('/api/feed');
    const onSignal = (e: MessageEvent) => {
      try { setEvents(prev => [JSON.parse(e.data), ...prev].slice(0, 200)); } catch {}
    };
    es.addEventListener('signal', onSignal as any);
    return () => { es.close(); };
  }, []);
  return events;
}
