'use client';
import { useState } from 'react';
import Pills from '@/components/Pills';
import { FRAMES, FILTERS, STICKERS } from '@/lib/frames';
import { HARGA, PEMBAYARAN_AKTIF } from '@/lib/config';

const opsi = (list) => list.map((v) => ({ value: v, text: v }));
const daftar = (p) => FRAMES.filter((f) => f.premium === p).map((f) => ({ value: f.id, text: f.nama }));

// Panel edit (frame, filter, stiker, teks) dipakai di Mode Langsung dan LDR.
export default function Hiasan({ data, ubah }) {
  const [tab, setTab] = useState('Frame');
  const pilihFrame = (frame) => ubah({ frame });
  return (
    <div className="kartu lembut-peri kartu-bento">
      <div className="kartu-kepala mint">
        <span>Studio edit</span>
        <span>{tab}</span>
      </div>
      <div className="kartu-isi">
        <Pills label="Menu edit" options={opsi(['Frame', 'Filter', 'Stiker', 'Teks'])} isOn={(v) => v === tab} onPick={setTab} />
        {tab === 'Frame' && (PEMBAYARAN_AKTIF ? (
          <>
            <strong>Gratis</strong>
            <Pills label="Frame gratis" options={daftar(false)} isOn={(v) => v === data.frame} onPick={pilihFrame} />
            <strong>Premium, {HARGA} per frame</strong>
            <Pills label="Frame premium" options={daftar(true)} isOn={(v) => v === data.frame} onPick={pilihFrame} />
          </>
        ) : (
          <Pills label="Frame" options={FRAMES.map((f) => ({ value: f.id, text: f.nama }))} isOn={(v) => v === data.frame} onPick={pilihFrame} />
        ))}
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
    </div>
  );
}
