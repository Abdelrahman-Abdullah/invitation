# دعوة عقد القران — عبدالرحمن & إيمان
React + Vite، بدون أي مكتبات إضافية. 
```
npm install
npm run dev      # تجربة محلية
npm run build    # البناء → dist/
```
## النشر على Vercel
1. ارفع المجلد إلى GitHub ثم Import في vercel.com (Framework: Vite تُكتشف تلقائيًا)، أو شغّل `npx vercel --prod`.
2. بعد معرفة الدومين، استبدل `YOUR-DOMAIN.vercel.app` في `index.html` (4 مواضع) ثم أعد النشر.
3. حوّل `public/og.svg` إلى `public/og.png` بمقاس 1200×630 (واتساب لا يعرض SVG). مثلًا بفتحه في المتصفح أو Figma وتصديره PNG.
4. اختبر الرابط في https://developers.facebook.com/tools/debug/ لتحديث ذاكرة المعاينة.
