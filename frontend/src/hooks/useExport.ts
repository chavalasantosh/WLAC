import { useState, useCallback } from 'react';

export function useExport() {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);

  const download = useCallback(async (format: string, include: string) => {
    setDownloading(true);
    setProgress(0);
    try {
      const response = await fetch(`/api/v1/export/${format}?include=${include}`);
      const reader = response.body?.getReader();
      const contentLength = +(response.headers.get('Content-Length') || 0);
      const chunks: Uint8Array[] = [];
      let received = 0;

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          if (contentLength > 0) setProgress(Math.round((received / contentLength) * 100));
        }
      }

      const blob = new Blob(chunks as BlobPart[]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `wlac_export.${format === 'unicode' ? 'txt' : format}`;
      a.click();
      URL.revokeObjectURL(url);
      setProgress(100);
    } catch (err) {
      console.error('Download failed:', err);
    }
    setDownloading(false);
  }, []);

  return { download, downloading, progress };
}
