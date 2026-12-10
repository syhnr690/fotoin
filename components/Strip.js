'use client';
import { useEffect, useRef } from 'react';
import { renderStrip } from '@/lib/renderStrip';

export default function Strip({ data, onReady }) {
  const ref = useRef(null);
  const kunci = JSON.stringify([data.frame, data.filter, data.stickers, data.caption, data.watermark, data.photos.map((p) => p?.length ?? 0), data.partner?.map((p) => p?.length ?? 0)]);

  useEffect(() => {
    let batal = false;
    const kanvas = document.createElement('canvas');
    renderStrip(kanvas, data).then(() => {
      if (batal || !ref.current) return;
      ref.current.width = kanvas.width;
      ref.current.height = kanvas.height;
      ref.current.getContext('2d').drawImage(kanvas, 0, 0);
      onReady?.(ref.current);
    });
    return () => { batal = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kunci]);

  return <canvas ref={ref} className="strip" role="img" aria-label="Preview photo strip" />;
}
