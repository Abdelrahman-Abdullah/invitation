# دعوة عقد القران — عبدالرحمن & إيمان
React + Vite، بدون أي مكتبات إضافية. 
```
npm install
npm run dev      # تجربة محلية
npm run build    # البناء → dist/
```
## النشر على Vercel
1. ارفع المجلد إلى GitHub ثم Import في vercel.com (Framework: Vite تُكتشف تلقائيًا)، أو شغّل `npx vercel --prod`.
2. الدومين الحالي `invitation-pi-bay.vercel.app` مضبوط في `index.html`؛ غيّره في 4 مواضع إن تغيّر.
3. حوّل `public/og.svg` إلى `public/og.png` بمقاس 1200×630 (واتساب لا يعرض SVG). مثلًا بفتحه في المتصفح أو Figma وتصديره PNG.
4. اختبر الرابط في https://developers.facebook.com/tools/debug/ لتحديث ذاكرة المعاينة.

## ملاحظات التصميم الجديد
- كل بيانات الحدث (التاريخ، المكان، الموعد، روابط الخريطة والتقويم) في `src/config.js`.
- الزخارف أصبحت SVG داخل الكود؛ لم تعد الصور `emb-*` و`flower` و`couple` مستخدمة.
- صورة البصمتين `public/img/prints.webp` ما زالت مستخدمة وتُخفى تلقائيًا إن لم تكن موجودة.
- لتحديد وقت العقد بدقة (للعدّاد والتقويم) ضع `START_TIME = '20:00'` مثلًا في `src/config.js`.
- `public/og.png` جاهزة؛ بقي فقط استبدال `YOUR-DOMAIN.vercel.app` في `index.html`.
