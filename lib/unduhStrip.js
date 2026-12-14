'use client';

// Unduh PNG lewat form POST ke /api/unduh agar browser langsung memicu download (Content-Disposition: attachment)
// dan tidak membuka tab baru seperti <a download> pada blob URL di iframe/mobile WebView.
export function unduhPng(dataUrl, filename = 'fotoin.png') {
  if (!dataUrl || typeof document === 'undefined') return;
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = '/api/unduh';
  form.style.display = 'none';

  const imgInput = document.createElement('input');
  imgInput.type = 'hidden';
  imgInput.name = 'image';
  imgInput.value = dataUrl;

  const nameInput = document.createElement('input');
  nameInput.type = 'hidden';
  nameInput.name = 'filename';
  nameInput.value = filename;

  form.appendChild(imgInput);
  form.appendChild(nameInput);
  document.body.appendChild(form);
  form.submit();
  setTimeout(() => form.remove(), 1000);
}
