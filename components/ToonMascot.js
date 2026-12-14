// Ilustrasi maskot gaya rubber-hose toon (mata pie-cut, outline tinta tebal, sarung tangan putih)
// Selaras dengan palet fotoin.: #17131F, #FF6B57, #FFD84D, #B9B4FF, #A8E6CF.

export function MaskotKamera({ className = '' }) {
  return (
    <svg className={`toon-svg ${className}`} viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* kilau & garis gerak kartun */}
      <path d="M28 42l6 12 12 4-12 4-6 12-6-12-12-4 12-4z" fill="#FFD84D" stroke="#17131F" strokeWidth="3" strokeLinejoin="round" />
      <path d="M222 28l4 8 8 3-8 3-4 8-4-8-8-3 8-3z" fill="#FF6B57" stroke="#17131F" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M230 92c8-6 14-6 18-2" stroke="#17131F" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M234 106c9-2 15 0 18 5" stroke="#17131F" strokeWidth="3.5" strokeLinecap="round" />

      {/* lengan kiri melambai (rubber-hose) */}
      <path d="M56 128c-22 2-32-16-24-38" stroke="#17131F" strokeWidth="14" strokeLinecap="round" />
      <path d="M56 128c-22 2-32-16-24-38" stroke="#FFD84D" strokeWidth="7" strokeLinecap="round" />
      {/* sarung tangan kiri */}
      <g transform="translate(10 56)">
        <path d="M18 34c-8 0-14-7-14-15 0-6 5-10 9-9V4c0-3 5-3 5 0v7c0-4 6-4 6 0v2c1-3 6-3 6 1v4c2-2 6 0 5 5l-2 9c-2 5-8 8-15 2z" fill="#FFFFFF" stroke="#17131F" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M14 21v7M20 20v8M26 21v6" stroke="#17131F" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* lengan kanan pegang pinggang */}
      <path d="M204 126c24 4 30 24 14 40" stroke="#17131F" strokeWidth="14" strokeLinecap="round" />
      <path d="M204 126c24 4 30 24 14 40" stroke="#FFD84D" strokeWidth="7" strokeLinecap="round" />
      <circle cx="212" cy="168" r="13" fill="#FFFFFF" stroke="#17131F" strokeWidth="3.5" />
      <path d="M208 164l6 6" stroke="#17131F" strokeWidth="2.5" strokeLinecap="round" />

      {/* kaki rubber-hose & sepatu */}
      <path d="M104 184c-2 12-4 20-8 26" stroke="#17131F" strokeWidth="13" strokeLinecap="round" />
      <path d="M104 184c-2 12-4 20-8 26" stroke="#FFD84D" strokeWidth="6" strokeLinecap="round" />
      <path d="M156 184c2 12 4 20 8 26" stroke="#17131F" strokeWidth="13" strokeLinecap="round" />
      <path d="M156 184c2 12 4 20 8 26" stroke="#FFD84D" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="90" cy="210" rx="18" ry="8" fill="#FF6B57" stroke="#17131F" strokeWidth="3.5" />
      <ellipse cx="170" cy="210" rx="18" ry="8" fill="#FF6B57" stroke="#17131F" strokeWidth="3.5" />

      {/* lampu flash / topi kamera di atas */}
      <rect x="66" y="46" width="32" height="16" rx="6" fill="#FF6B57" stroke="#17131F" strokeWidth="3.5" />
      <path d="M102 48l10-20h36l10 20z" fill="#FFD84D" stroke="#17131F" strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="116" y="33" width="28" height="10" rx="4" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />

      {/* badan kamera */}
      <rect x="52" y="48" width="156" height="136" rx="34" fill="#B9B4FF" stroke="#17131F" strokeWidth="4" />
      {/* pita atas koral */}
      <path d="M54 78h152" stroke="#17131F" strokeWidth="3.5" />
      <path d="M56 76c0-16 12-26 28-26h92c16 0 28 10 28 26H56z" fill="#FF6B57" />
      <path d="M54 78h152" stroke="#17131F" strokeWidth="3.5" />

      {/* bintik pipi putih ala referensi */}
      <circle cx="70" cy="126" r="4" fill="#FFFFFF" />
      <circle cx="78" cy="134" r="3" fill="#FFFFFF" />
      <circle cx="190" cy="126" r="4" fill="#FFFFFF" />
      <circle cx="182" cy="134" r="3" fill="#FFFFFF" />

      {/* sepasang mata pie-cut besar */}
      <ellipse cx="107" cy="102" rx="22" ry="28" fill="#FFFFFF" stroke="#17131F" strokeWidth="4" />
      <ellipse cx="153" cy="102" rx="22" ry="28" fill="#FFFFFF" stroke="#17131F" strokeWidth="4" />
      {/* pupil dengan potongan segitiga (pie-cut) */}
      <path d="M111 103l11-7a13 13 0 1 0 0 14l-11-7z" fill="#17131F" />
      <path d="M157 103l11-7a13 13 0 1 0 0 14l-11-7z" fill="#17131F" />

      {/* mulut tersenyum lebar ala toon */}
      <rect x="86" y="136" width="88" height="36" rx="18" fill="#FF6B57" stroke="#17131F" strokeWidth="3.5" />
      <rect x="94" y="142" width="72" height="24" rx="12" fill="#17131F" />
      {/* gigi kartun */}
      <path d="M108 142h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-7z" fill="#FFFFFF" />
      <path d="M124 142h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-7z" fill="#FFFFFF" />
      <path d="M140 142h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-7z" fill="#FFFFFF" />
      {/* lidah */}
      <path d="M114 166c4-7 28-7 32 0z" fill="#FFD84D" />
    </svg>
  );
}

export function MaskotStrip({ className = '' }) {
  return (
    <svg className={`toon-svg ${className}`} viewBox="0 0 190 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* lengan kiri acung jempol / OK */}
      <path d="M52 108c-22-4-32-22-22-38" stroke="#17131F" strokeWidth="13" strokeLinecap="round" />
      <path d="M52 108c-22-4-32-22-22-38" stroke="#A8E6CF" strokeWidth="6" strokeLinecap="round" />
      <circle cx="28" cy="64" r="12" fill="#FFFFFF" stroke="#17131F" strokeWidth="3.5" />
      <path d="M24 52v-8a4 4 0 0 1 8 0v8" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" strokeLinecap="round" />

      {/* lengan kanan melambai */}
      <path d="M138 112c22 6 32-8 28-28" stroke="#17131F" strokeWidth="13" strokeLinecap="round" />
      <path d="M138 112c22 6 32-8 28-28" stroke="#A8E6CF" strokeWidth="6" strokeLinecap="round" />
      <circle cx="165" cy="78" r="12" fill="#FFFFFF" stroke="#17131F" strokeWidth="3.5" />
      <path d="M161 74l7 7" stroke="#17131F" strokeWidth="2.5" strokeLinecap="round" />

      {/* kaki menyilang ceria seperti maskot burger di referensi */}
      <path d="M80 172c-4 18-10 26-20 34" stroke="#17131F" strokeWidth="13" strokeLinecap="round" />
      <path d="M80 172c-4 18-10 26-20 34" stroke="#A8E6CF" strokeWidth="6" strokeLinecap="round" />
      <path d="M112 172c6 18 14 26 20 34" stroke="#17131F" strokeWidth="13" strokeLinecap="round" />
      <path d="M112 172c6 18 14 26 20 34" stroke="#A8E6CF" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="56" cy="208" rx="18" ry="8" fill="#FF6B57" stroke="#17131F" strokeWidth="3.5" />
      <ellipse cx="134" cy="208" rx="18" ry="8" fill="#FF6B57" stroke="#17131F" strokeWidth="3.5" />

      {/* badan photo strip */}
      <rect x="48" y="16" width="94" height="158" rx="18" fill="#FFD84D" stroke="#17131F" strokeWidth="4" />
      {/* slot foto 1 (wajah mata pie-cut) */}
      <rect x="60" y="30" width="70" height="48" rx="10" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />
      <ellipse cx="82" cy="54" rx="12" ry="15" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />
      <ellipse cx="108" cy="54" rx="12" ry="15" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />
      <path d="M84 54l7-4a7.5 7.5 0 1 0 0 8l-7-4z" fill="#17131F" />
      <path d="M110 54l7-4a7.5 7.5 0 1 0 0 8l-7-4z" fill="#17131F" />

      {/* slot foto 2 (senyum + bintang) */}
      <rect x="60" y="88" width="70" height="48" rx="10" fill="#B9B4FF" stroke="#17131F" strokeWidth="3" />
      <path d="M76 108c6 14 32 14 38 0" stroke="#17131F" strokeWidth="4" strokeLinecap="round" fill="#FF6B57" />
      <path d="M86 108h18v6H86z" fill="#FFFFFF" />
      <path d="M68 96l3 5 5 1-4 4 1 5-5-3-5 3 1-5-4-4 5-1z" fill="#FFD84D" stroke="#17131F" strokeWidth="1.5" />

      {/* tulisan strip mini */}
      <rect x="64" y="146" width="62" height="14" rx="7" fill="#FF6B57" stroke="#17131F" strokeWidth="2.5" />
    </svg>
  );
}

export function MaskotLdr({ className = '' }) {
  return (
    <svg className={`toon-svg ${className}`} viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* kamera kiri */}
      <rect x="14" y="28" width="74" height="64" rx="18" fill="#FFD84D" stroke="#17131F" strokeWidth="3.5" />
      <rect x="26" y="18" width="18" height="10" rx="4" fill="#FF6B57" stroke="#17131F" strokeWidth="3" />
      <ellipse cx="40" cy="54" rx="10" ry="13" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />
      <ellipse cx="62" cy="54" rx="10" ry="13" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />
      <path d="M42 54l6-4a6.5 6.5 0 1 0 0 8l-6-4z" fill="#17131F" />
      <path d="M64 54l6-4a6.5 6.5 0 1 0 0 8l-6-4z" fill="#17131F" />
      <path d="M40 74c5 7 17 7 22 0" stroke="#17131F" strokeWidth="3.5" strokeLinecap="round" />

      {/* hati & sinyal penghubung */}
      <path d="M94 60h14l6-12 8 24 8-18 5 6h12" stroke="#17131F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M120 42c-7-10-20-3-16 8 3 8 16 17 16 17s13-9 16-17c4-11-9-18-16-8z" fill="#FF6B57" stroke="#17131F" strokeWidth="3" strokeLinejoin="round" />

      {/* kamera kanan */}
      <rect x="152" y="28" width="74" height="64" rx="18" fill="#A8E6CF" stroke="#17131F" strokeWidth="3.5" />
      <rect x="196" y="18" width="18" height="10" rx="4" fill="#FFD84D" stroke="#17131F" strokeWidth="3" />
      <ellipse cx="178" cy="54" rx="10" ry="13" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />
      <ellipse cx="200" cy="54" rx="10" ry="13" fill="#FFFFFF" stroke="#17131F" strokeWidth="3" />
      <path d="M176 54l-6-4a6.5 6.5 0 1 1 0 8l6-4z" fill="#17131F" />
      <path d="M198 54l-6-4a6.5 6.5 0 1 1 0 8l6-4z" fill="#17131F" />
      <path d="M178 74c5 7 17 7 22 0" stroke="#17131F" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function MaskotMata() {
  return null;
}
