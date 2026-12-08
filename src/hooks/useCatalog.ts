import { useEffect, useState } from 'react';
import { supabase, type Title } from '@/lib/supabase';

export function useCatalog() {
  const [titles, setTitles] = useState<Title[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error: err } = await supabase
        .from('titles')
        .select('*')
        .order('sort_order');

      if (cancelled) return;
      if (err) {
        setError('Could not load the catalog. Please try refreshing.');
        setLoading(false);
        return;
      }
      setTitles((data ?? []) as Title[]);
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { titles, loading, error };
}

export function useMyListIds() {
  const [ids, setIds] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error: err } = await supabase.from('my_list').select('id, title_id');
      if (cancelled) return;
      if (!err) setIds(new Set((data ?? []).map((r) => r.title_id)));
      setReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const toggle = async (titleId: string) => {
    const saved = ids.has(titleId);
    setIds((prev) => {
      const next = new Set(prev);
      if (saved) next.delete(titleId);
      else next.add(titleId);
      return next;
    });

    if (saved) {
      const { error: err } = await supabase.from('my_list').delete().eq('title_id', titleId);
      if (err) {
        setIds((prev) => {
          const next = new Set(prev);
          next.add(titleId);
          return next;
        });
      }
    } else {
      const { error: err } = await supabase
        .from('my_list')
        .insert({ title_id: titleId });
      if (err) {
        setIds((prev) => {
          const next = new Set(prev);
          next.delete(titleId);
          return next;
        });
      }
    }
  };

  return { ids, ready, toggle };
}
