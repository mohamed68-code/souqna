# SOUQNA / سوقنا

**Live:** https://mohamed68-code.github.io/souqna/ · **Repo:** https://github.com/mohamed68-code/souqna


متجر تجريبي بسيط عربي وانجلش، شكله زي نون بس أبسط. فرونت إند بس: HTML و CSS و JavaScript،
من غير أي مكتبة خارجية ومن غير سيرفر.

A simple bilingual (Arabic / English) demo storefront, laid out like noon.com but simpler.
Front-end only: plain HTML, CSS and JavaScript. No build step, no server, no CDN.

## طريقة الفتح / How to open

1. فك الضغط في أي مكان.
2. دوس دبل كليك على `index.html`.

كله بيشتغل من غير نت. البيانات محفوظة في المتصفح (localStorage) على نفس الجهاز.

1. Unzip the folder anywhere.
2. Double-click `index.html`.

Everything works offline. Data is stored in the browser (localStorage) on that machine.

## اللي جواه / What is inside

- **عربي وانجلش**: زرار اللغة فوق على اليمين. الصفحة كلها تتقلب RTL/LTR، والاختيار بيتبقى محفوظ.
- **8 صفحات**: الرئيسية، المتجر (فلاتر وترتيب وبحث)، صفحة المنتج، السلة، إتمام الشراء، تأكيد الطلب،
  تسجيل الدخول/حساب جديد، حسابي (طلباتي، المفضلة، بياناتي، العناوين).
- **36 منتج** في 7 أقسام، بأسعار بالجنيه المصري وتقييمات وخصومات.
- **سلة كاملة**: كمية، حذف، نقل للمفضلة، كود خصم، حساب الشحن والتوصيل المجاني فوق 500 ج.م.
- **إتمام شراء**: فاليديشن للاسم والموبايل المصري والعنوان، و3 طرق دفع (كاش عند الاستلام، كارت، محفظة).
- **الحساب**: تسجيل دخول/إنشاء حساب، وتاريخ الطلبات، والمفضلة.
- **صور المنتجات** كلها SVG مرسومة هنا، فمفيش صور خارجية.

- **Arabic + English** with a language switch in the top bar. The whole page flips RTL/LTR and the choice is remembered.
- **8 pages**: home, shop (filters, sort, search), product, cart, checkout, order confirmation,
  sign in / sign up, account (orders, saved items, profile, addresses).
- **36 products** in 7 categories, priced in EGP with ratings and discounts.
- **Working cart**: quantity, remove, move to saved items, promo code, shipping and the free-delivery threshold.
- **Checkout** with validation (name, Egyptian mobile, address) and 3 payment methods (cash, card, wallet).
- **Account**: sign in / sign up, order history, saved items.
- All product images are hand-drawn SVG files, so nothing loads from the internet.

## حساب تجريبي / Demo account

- Email: `demo@souqna.com`
- Password: `123456`

## أكواد الخصم / Promo codes

- `SOUQ10` — 10% off the subtotal
- `FREESHIP` — free shipping

## الملفات / Files

```
index.html  shop.html  product.html  cart.html  checkout.html  order.html  auth.html  account.html
css/  base.css + one file per page (home, shop, product, cart, checkout, order, auth, account)
js/   data.js (products), icons.js, i18n.js (dictionary + language), store.js (cart/session/orders),
      ui.js (shared UI), and one script per page
img/  4 SVG views for each of the 36 products + favicon
```

## ملاحظات / Notes

- دي نسخة تجريبية: مفيش باك إند ومفيش دفع حقيقي. كلمات السر محفوظة في المتصفح للعرض بس، مش آمنة لموقع حقيقي.
- عشان تمسح كل حاجة: من إعدادات المتصفح امسح بيانات الموقع، أو من الـ Console اكتب `localStorage.clear()`.
- لو عايز تحطها على GitHub Pages أو أي استضافة: ارفع محتويات الفولدر زي ما هي، والـ entry هو `index.html`.

- This is a demo: no backend, no real payment. Passwords live in the browser for demonstration only and are not secure.
- To reset everything: clear site data in the browser, or run `localStorage.clear()` in the console.
- To publish: upload the folder contents as they are (GitHub Pages, Netlify, any static host). Entry point is `index.html`.
