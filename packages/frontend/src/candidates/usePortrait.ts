import { useEffect, useState } from 'react';
import api from '@/services/api';

// Use authenticated requests for local photos. Never forward a token to a stored URL.
export function usePortrait(id?: string, photo?: string) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    setUrl(undefined);
    if (!id || !photo) return;
    const controller = new AbortController();
    let objectUrl: string | undefined;
    api
      .get<Blob>('/fighters/' + encodeURIComponent(id) + '/photo', {
        responseType: 'blob',
        signal: controller.signal,
      })
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(data);
        setUrl(objectUrl);
      })
      .catch(() => {
        /* Initials remain visible when a portrait is unavailable. */
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id, photo]);
  return url;
}
