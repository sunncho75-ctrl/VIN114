// VIN114 설치형 앱용 서비스 워커
// 앱 화면은 항상 인터넷에서 새로 불러옵니다 (비번 순서가 늘 최신이어야 하므로 저장해 두지 않음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => new Response(
        '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<div style="font-family:sans-serif;padding:40px 20px;text-align:center">' +
        '<h2>인터넷 연결이 없습니다</h2><p>연결된 뒤 다시 열어 주세요.</p></div>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      ))
    );
  }
});
