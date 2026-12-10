'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Pills from '@/components/Pills';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import { FRAMES, FILTERS, STICKERS, getFrame } from '@/lib/frames';
import { HARGA, PEMBAYARAN_AKTIF } from '@/lib/config';
import { load, save } from '@/lib/store';

const opsi = (list) => list.map((v) => ({ value: v, text: v }));

export default function Hias() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('Frame');
  useEffect(() => setData(load()), []);
  const ubah = (patch) => setData(save(patch));

  if (!data) return <Header langkah={2} />;
  if (!data.photos.length) return <><Header langkah={2} /><main><BelumAdaFoto /></main></>;

  const premium = PEMBAYARAN_AKTIF && getFrame(data.frame).premium;
  const daftar = (p) => FRAMES.filter((f) => f.premium === p).map((f) => ({ value: f.id, text: f.nama }));

  return (
    <>
      <Header langkah={2} />
      <main className="hias">
        <h1>Hias strip kamu</h1>
        <Strip data={{ ...data, watermark: premium }} />
        <div className="kartu">
          <Pills label="Menu hias" options={opsi(['Frame', 'Filter', 'Stiker', 'Teks'])} isOn={(v) => v === tab} onPick={setTab} />
          {tab === 'Frame' && (
            <>
              {PEMBAYARAN_AKTIF ? (
                <>
                  <strong>Gratis</strong>
                  <Pills label="Frame gratis" options={daftar(false)} isOn={(v) => v === data.frame} onPick={(frame) => ubah({ frame })} />
                  <strong>Premium, {HARGA} per frame</strong>
                  <Pills label="Frame premium" options={daftar(true)} isOn={(v) => v === data.frame} onPick={(frame) => ubah({ frame })} />
                </>
              ) : (
                <Pills label="Frame" options={FRAMES.map((f) => ({ value: f.id, text: f.nama }))} isOn={(v) => v === data.frame} onPick={(frame) => ubah({ frame })} />
              )}
            </>
          )}
          {tab === 'Filter' && <Pills label="Filter" options={opsi(FILTERS)} isOn={(v) => v === data.filter} onPick={(filter) => ubah({ filter })} />}
          {tab === 'Stiker' && (
            <Pills label="Stiker" options={opsi(STICKERS)} isOn={(v) => data.stickers.includes(v)}
              onPick={(s) => ubah({ stickers: data.stickers.includes(s) ? data.stickers.filter((x) => x !== s) : [...data.stickers, s] })} />
          )}
          {tab === 'Teks' && (
            <label><strong>Teks di bawah strip</strong>
              <input type="text" maxLength={24} value={data.caption} onChange={(e) => ubah({ caption: e.target.value })} />
            </label>
          )}
        </div>
        <div className="bar">
          <Link className="btn utama" href={premium ? '/bayar' : '/hasil'}>{premium ? 'Bayar dan simpan' : 'Lanjut simpan'}</Link>
          <Link className="btn" href="/foto">Foto ulang</Link>
        </div>
      </main>
    </>
  );
}
