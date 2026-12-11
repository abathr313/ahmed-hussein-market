احمد حسين — نسخة 100% محلية (Offline-First · 60fps)

التشغيل:
1) فك ضغط الملف كاملاً في مجلد.
2) اضغط مرتين على start_server.bat لتشغيل السيرفر المحلي (http://localhost:8080) وفتح المتصفح تلقائياً.
   أو افتح index.html مباشرة في أي متصفح حديث بدون سيرفر.

المزايا التقنية:
- بدون أي روابط CDN خارجية (لا Tailwind، لا Swiper، لا Lucide، لا Google Fonts، لا Unsplash).
- محرك سلايدر 3D مخصص بـ Vanilla JS و CSS translate3d / perspective(1200px) بسرعة 60fps مع دعم السحب بالماوس واللمس في وضع RTL العربي.
- أيقونات SVG مدمجة محلياً في icons.js وصور بطاقات مولدة محلياً (SVG Data URI) في dataService.js مع شعار المشروع logo.jpg.
- حفظ البيانات محلياً في localStorage وجاهزية الربط بـ firebase.js (USE_FIREBASE=false افتراضياً).
