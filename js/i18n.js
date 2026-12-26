/* i18n.js - language dictionary, direction switch, formatting */
var SOUQ = window.SOUQ || {};
window.SOUQ = SOUQ;

(function () {
  var DICT = {
"brand": {
"en": "SOUQNA",
"ar": "سوقنا"
},
"brand_tag": {
"en": "Everything you need, delivered",
"ar": "كل اللي محتاجه، يوصلك"
},
"demo_note": {
"en": "Demo storefront - sample data, no real orders.",
"ar": "متجر تجريبي - بيانات وهمية، مفيش طلبات حقيقية."
},
"deliver_to": {
"en": "Deliver to",
"ar": "التوصيل إلى"
},
"cairo": {
"en": "Cairo",
"ar": "القاهرة"
},
"lang_name": {
"en": "العربية",
"ar": "English"
},
"search_ph": {
"en": "Search for products, brands and more",
"ar": "ابحث عن منتج أو ماركة أو أكتر"
},
"search_btn": {
"en": "Search",
"ar": "بحث"
},
"all_cats": {
"en": "All categories",
"ar": "كل الأقسام"
},
"account": {
"en": "Account",
"ar": "حسابي"
},
"sign_in": {
"en": "Sign in",
"ar": "تسجيل الدخول"
},
"sign_out": {
"en": "Sign out",
"ar": "تسجيل الخروج"
},
"wishlist": {
"en": "Wishlist",
"ar": "المفضلة"
},
"cart": {
"en": "Cart",
"ar": "السلة"
},
"home": {
"en": "Home",
"ar": "الرئيسية"
},
"shop": {
"en": "Shop",
"ar": "المتجر"
},
"track_order": {
"en": "Track order",
"ar": "تتبع طلبك"
},
"help": {
"en": "Help",
"ar": "المساعدة"
},
"menu": {
"en": "Menu",
"ar": "القائمة"
},
"hero1_title": {
"en": "Big sale up to 60% off",
"ar": "تخفيضات لحد 60%"
},
"hero1_sub": {
"en": "Thousands of products across electronics, home, beauty and more.",
"ar": "آلاف المنتجات في الإلكترونيات والمنزل والجمال وأكتر."
},
"hero1_cta": {
"en": "Shop the sale",
"ar": "تسوق التخفيضات"
},
"hero2_title": {
"en": "Free delivery over EGP 500",
"ar": "توصيل مجاني فوق 500 ج.م"
},
"hero2_sub": {
"en": "Order today and get it at your door in 2-4 days.",
"ar": "اطلب النهاردة ويوصلك لحد باب البيت في 2-4 أيام."
},
"hero2_cta": {
"en": "Start shopping",
"ar": "ابدأ التسوق"
},
"hero3_title": {
"en": "New season, new arrivals",
"ar": "موسم جديد ووصل حديثاً"
},
"hero3_sub": {
"en": "Fresh fashion and home picks added every week.",
"ar": "أزياء ومستلزمات منزل جديدة كل أسبوع."
},
"hero3_cta": {
"en": "See what's new",
"ar": "شوف الجديد"
},
"shop_by_cat": {
"en": "Shop by category",
"ar": "تسوق حسب القسم"
},
"todays_deals": {
"en": "Today's deals",
"ar": "عروض اليوم"
},
"deals_ends": {
"en": "Ends in",
"ar": "ينتهي بعد"
},
"bestsellers": {
"en": "Best sellers",
"ar": "الأكثر مبيعاً"
},
"new_arrivals": {
"en": "New arrivals",
"ar": "وصل حديثاً"
},
"view_all": {
"en": "View all",
"ar": "عرض الكل"
},
"promo1_title": {
"en": "Free delivery",
"ar": "توصيل مجاني"
},
"promo1_sub": {
"en": "On every order over EGP 500",
"ar": "على كل طلب فوق 500 ج.م"
},
"promo2_title": {
"en": "Pay how you like",
"ar": "ادفع زي ما تحب"
},
"promo2_sub": {
"en": "Cash on delivery, card or wallet",
"ar": "كاش عند الاستلام، كارت أو محفظة"
},
"trust1": {
"en": "Free delivery over EGP 500",
"ar": "توصيل مجاني فوق 500 ج.م"
},
"trust2": {
"en": "14-day easy returns",
"ar": "استرجاع سهل خلال 14 يوم"
},
"trust3": {
"en": "Secure checkout",
"ar": "دفع آمن"
},
"trust4": {
"en": "Support 9am - 9pm",
"ar": "دعم من 9ص لـ 9م"
},
"add_to_cart": {
"en": "Add to cart",
"ar": "أضف إلى السلة"
},
"buy_now": {
"en": "Buy now",
"ar": "اشترِ الآن"
},
"added": {
"en": "Added to cart",
"ar": "اتضاف للسلة"
},
"in_cart": {
"en": "In cart",
"ar": "في السلة"
},
"out_of_stock": {
"en": "Out of stock",
"ar": "غير متوفر"
},
"in_stock": {
"en": "In stock",
"ar": "متوفر"
},
"save": {
"en": "Save",
"ar": "وفّر"
},
"off": {
"en": "off",
"ar": "خصم"
},
"reviews": {
"en": "reviews",
"ar": "تقييم"
},
"bestseller": {
"en": "Best seller",
"ar": "الأكثر مبيعاً"
},
"new": {
"en": "New",
"ar": "جديد"
},
"express": {
"en": "Express",
"ar": "توصيل سريع"
},
"free_delivery_badge": {
"en": "Free delivery",
"ar": "توصيل مجاني"
},
"filters": {
"en": "Filters",
"ar": "الفلاتر"
},
"clear_all": {
"en": "Clear all",
"ar": "مسح الكل"
},
"category": {
"en": "Category",
"ar": "القسم"
},
"price": {
"en": "Price",
"ar": "السعر"
},
"min": {
"en": "Min",
"ar": "من"
},
"max": {
"en": "Max",
"ar": "إلى"
},
"rating": {
"en": "Rating",
"ar": "التقييم"
},
"and_up": {
"en": "& up",
"ar": "وأعلى"
},
"any_rating": {
"en": "Any rating",
"ar": "كل التقييمات"
},
"only_discounts": {
"en": "Only discounted items",
"ar": "المنتجات المخفضة بس"
},
"sort_by": {
"en": "Sort by",
"ar": "ترتيب حسب"
},
"sort_reco": {
"en": "Recommended",
"ar": "الأكثر ملاءمة"
},
"sort_price_asc": {
"en": "Price: low to high",
"ar": "السعر: من الأقل للأعلى"
},
"sort_price_desc": {
"en": "Price: high to low",
"ar": "السعر: من الأعلى للأقل"
},
"sort_rating": {
"en": "Top rated",
"ar": "الأعلى تقييماً"
},
"sort_new": {
"en": "Newest",
"ar": "الأحدث"
},
"results": {
"en": "products",
"ar": "منتج"
},
"no_results": {
"en": "No products match these filters",
"ar": "مفيش منتجات مطابقة للفلاتر دي"
},
"no_results_sub": {
"en": "Try widening the price range or clearing filters.",
"ar": "جرب توسّع نطاق السعر أو امسح الفلاتر."
},
"apply": {
"en": "Apply",
"ar": "تطبيق"
},
"close": {
"en": "Close",
"ar": "إغلاق"
},
"home_crumb": {
"en": "Home",
"ar": "الرئيسية"
},
"brand_label": {
"en": "Brand",
"ar": "الماركة"
},
"color": {
"en": "Color",
"ar": "اللون"
},
"size": {
"en": "Size",
"ar": "المقاس"
},
"quantity": {
"en": "Quantity",
"ar": "الكمية"
},
"delivery_info": {
"en": "Delivery",
"ar": "التوصيل"
},
"delivery_body": {
"en": "Delivered in 2-4 working days. Free over EGP 500.",
"ar": "التوصيل في 2-4 أيام عمل. مجاني فوق 500 ج.م."
},
"returns_body": {
"en": "14-day returns on unopened items.",
"ar": "استرجاع خلال 14 يوم للمنتجات غير المفتوحة."
},
"specs": {
"en": "Specifications",
"ar": "المواصفات"
},
"description": {
"en": "Description",
"ar": "الوصف"
},
"related": {
"en": "You may also like",
"ar": "ممكن يعجبك كمان"
},
"seller": {
"en": "Sold by",
"ar": "يبيعه"
},
"cart_title": {
"en": "Shopping cart",
"ar": "سلة التسوق"
},
"cart_empty": {
"en": "Your cart is empty",
"ar": "سلتك فاضية"
},
"cart_empty_sub": {
"en": "Browse the store and add something you like.",
"ar": "اتفرج على المتجر وضيف حاجة تعجبك."
},
"continue_shopping": {
"en": "Continue shopping",
"ar": "متابعة التسوق"
},
"remove": {
"en": "Remove",
"ar": "حذف"
},
"move_wishlist": {
"en": "Move to wishlist",
"ar": "نقل للمفضلة"
},
"order_summary": {
"en": "Order summary",
"ar": "ملخص الطلب"
},
"subtotal": {
"en": "Subtotal",
"ar": "الإجمالي الفرعي"
},
"shipping": {
"en": "Shipping",
"ar": "الشحن"
},
"discount": {
"en": "Discount",
"ar": "الخصم"
},
"total": {
"en": "Total",
"ar": "الإجمالي"
},
"free": {
"en": "Free",
"ar": "مجاني"
},
"promo_code": {
"en": "Promo code",
"ar": "كود الخصم"
},
"promo_apply": {
"en": "Apply",
"ar": "تطبيق"
},
"promo_ok": {
"en": "Promo code applied",
"ar": "الكود اتطبق"
},
"promo_bad": {
"en": "This code is not valid",
"ar": "الكود ده مش صحيح"
},
"promo_hint": {
"en": "Try SOUQ10 or FREESHIP",
"ar": "جرب SOUQ10 أو FREESHIP"
},
"checkout": {
"en": "Checkout",
"ar": "إتمام الشراء"
},
"items": {
"en": "items",
"ar": "عناصر"
},
"step_cart": {
"en": "Cart",
"ar": "السلة"
},
"step_shipping": {
"en": "Shipping",
"ar": "الشحن"
},
"step_payment": {
"en": "Payment",
"ar": "الدفع"
},
"shipping_details": {
"en": "Shipping details",
"ar": "بيانات الشحن"
},
"full_name": {
"en": "Full name",
"ar": "الاسم بالكامل"
},
"phone": {
"en": "Phone number",
"ar": "رقم الموبايل"
},
"email": {
"en": "Email (optional)",
"ar": "الإيميل (اختياري)"
},
"governorate": {
"en": "Governorate",
"ar": "المحافظة"
},
"address": {
"en": "Street address",
"ar": "العنوان"
},
"notes": {
"en": "Delivery notes (optional)",
"ar": "ملاحظات للتوصيل (اختياري)"
},
"delivery_speed": {
"en": "Delivery speed",
"ar": "سرعة التوصيل"
},
"standard": {
"en": "Standard",
"ar": "عادي"
},
"standard_sub": {
"en": "2-4 working days",
"ar": "2-4 أيام عمل"
},
"express_del": {
"en": "Express",
"ar": "سريع"
},
"express_sub": {
"en": "Next working day",
"ar": "يوم العمل التالي"
},
"payment_method": {
"en": "Payment method",
"ar": "طريقة الدفع"
},
"pay_cod": {
"en": "Cash on delivery",
"ar": "كاش عند الاستلام"
},
"pay_cod_sub": {
"en": "Pay the courier when your order arrives",
"ar": "تدفع للمندوب لما الطلب يوصل"
},
"pay_card": {
"en": "Credit / debit card",
"ar": "بطاقة ائتمان / خصم"
},
"pay_card_sub": {
"en": "Visa, Mastercard, Meeza",
"ar": "فيزا، ماستركارد، ميزة"
},
"pay_wallet": {
"en": "Mobile wallet",
"ar": "محفظة موبايل"
},
"pay_wallet_sub": {
"en": "Vodafone Cash, InstaPay",
"ar": "فودافون كاش، إنستاباي"
},
"card_number": {
"en": "Card number",
"ar": "رقم البطاقة"
},
"card_exp": {
"en": "Expiry (MM/YY)",
"ar": "تاريخ الانتهاء (شهر/سنة)"
},
"card_cvv": {
"en": "CVV",
"ar": "CVV"
},
"wallet_number": {
"en": "Wallet number",
"ar": "رقم المحفظة"
},
"place_order": {
"en": "Place order",
"ar": "تأكيد الطلب"
},
"err_required": {
"en": "This field is required",
"ar": "الحقل ده مطلوب"
},
"err_phone": {
"en": "Enter a valid Egyptian mobile number",
"ar": "اكتب رقم موبايل مصري صحيح"
},
"err_email": {
"en": "Enter a valid email",
"ar": "اكتب إيميل صحيح"
},
"err_card": {
"en": "Enter a valid 16-digit card number",
"ar": "اكتب رقم بطاقة صحيح 16 رقم"
},
"err_exp": {
"en": "Use MM/YY, not expired",
"ar": "اكتب شهر/سنة، ومش منتهية"
},
"err_cvv": {
"en": "3 or 4 digits",
"ar": "3 أو 4 أرقام"
},
"order_done": {
"en": "Order placed",
"ar": "تم تأكيد الطلب"
},
"order_done_sub": {
"en": "We sent the details to your account. Keep the order number.",
"ar": "بعتنا التفاصيل على حسابك. احتفظ برقم الطلب."
},
"order": {
"en": "Order",
"ar": "الطلب"
},
"order_no": {
"en": "Order number",
"ar": "رقم الطلب"
},
"order_date": {
"en": "Order date",
"ar": "تاريخ الطلب"
},
"order_eta": {
"en": "Arrives by",
"ar": "يوصل بحلول"
},
"order_items": {
"en": "Items in this order",
"ar": "المنتجات في الطلب"
},
"order_address": {
"en": "Delivering to",
"ar": "التوصيل إلى"
},
"order_payment": {
"en": "Payment",
"ar": "الدفع"
},
"back_home": {
"en": "Back to home",
"ar": "الرجوع للرئيسية"
},
"track": {
"en": "Track order",
"ar": "تتبع الطلب"
},
"login": {
"en": "Sign in",
"ar": "تسجيل الدخول"
},
"signup": {
"en": "Create account",
"ar": "إنشاء حساب"
},
"login_sub": {
"en": "Sign in to see your orders and saved items.",
"ar": "سجل دخولك تشوف طلباتك والمفضلة."
},
"signup_sub": {
"en": "It takes a few seconds. No card needed.",
"ar": "بياخد ثواني. مش محتاج كارت."
},
"password": {
"en": "Password",
"ar": "كلمة السر"
},
"confirm_password": {
"en": "Confirm password",
"ar": "تأكيد كلمة السر"
},
"name": {
"en": "Name",
"ar": "الاسم"
},
"err_pass_short": {
"en": "At least 6 characters",
"ar": "6 حروف على الأقل"
},
"err_pass_match": {
"en": "Passwords do not match",
"ar": "كلمتين السر مش متطابقين"
},
"err_exists": {
"en": "This email already has an account",
"ar": "الإيميل ده عليه حساب بالفعل"
},
"err_login": {
"en": "Wrong email or password",
"ar": "الإيميل أو كلمة السر غلط"
},
"demo_login": {
"en": "Demo account: demo@souqna.com / 123456",
"ar": "حساب تجريبي: demo@souqna.com / 123456"
},
"welcome_back": {
"en": "Welcome back",
"ar": "أهلاً بيك تاني"
},
"my_account": {
"en": "My account",
"ar": "حسابي"
},
"profile": {
"en": "Profile",
"ar": "بياناتي"
},
"my_orders": {
"en": "My orders",
"ar": "طلباتي"
},
"addresses": {
"en": "Addresses",
"ar": "العناوين"
},
"no_orders": {
"en": "No orders yet",
"ar": "مفيش طلبات لسه"
},
"no_orders_sub": {
"en": "When you place an order it shows up here.",
"ar": "لما تعمل طلب هيظهر هنا."
},
"saved_items": {
"en": "Saved items",
"ar": "المحفوظات"
},
"empty_wishlist": {
"en": "Nothing saved yet",
"ar": "مفيش حاجة محفوظة"
},
"edit": {
"en": "Edit",
"ar": "تعديل"
},
"status_placed": {
"en": "Placed",
"ar": "اتأكد"
},
"status_shipped": {
"en": "Shipped",
"ar": "اتشحن"
},
"status_delivered": {
"en": "Delivered",
"ar": "اتسلم"
},
"default_address": {
"en": "Default address",
"ar": "العنوان الافتراضي"
},
"need_login": {
"en": "Sign in to open your account",
"ar": "سجل دخولك تفتح حسابك"
},
"footer_about": {
"en": "About SOUQNA",
"ar": "عن سوقنا"
},
"footer_about_txt": {
"en": "A simple bilingual demo storefront built with plain HTML, CSS and JavaScript.",
"ar": "متجر تجريبي بسيط عربي وانجلش، مبني بـ HTML و CSS و JavaScript بس."
},
"footer_shop": {
"en": "Shop",
"ar": "التسوق"
},
"footer_help": {
"en": "Help",
"ar": "المساعدة"
},
"footer_contact": {
"en": "Contact",
"ar": "اتصل بنا"
},
"footer_returns": {
"en": "Returns & refunds",
"ar": "الاسترجاع والاستبدال"
},
"footer_shipping": {
"en": "Shipping info",
"ar": "معلومات الشحن"
},
"footer_faq": {
"en": "FAQ",
"ar": "الأسئلة الشائعة"
},
"footer_terms": {
"en": "Terms of use",
"ar": "شروط الاستخدام"
},
"footer_privacy": {
"en": "Privacy",
"ar": "الخصوصية"
},
"footer_rights": {
"en": "SOUQNA demo store. Sample content only.",
"ar": "سوقنا - نسخة تجريبية. محتوى للعرض بس."
},
"payment_methods": {
"en": "We accept",
"ar": "بنقبل"
},
"governorates": {
"en": "Cairo,Giza,Alexandria,Port Said,Suez,Ismailia,North Sinai,South Sinai,Dakahlia,Sharqia,Qalyubia,Gharbia,Monufia,Beheira,Kafr El Sheikh,Damietta,Faiyum,Beni Suef,Minya,Asyut,Sohag,Qena,Luxor,Aswan,Red Sea,New Valley,Matrouh",
"ar": "القاهرة,الجيزة,الإسكندرية,بورسعيد,السويس,الإسماعيلية,شمال سيناء,جنوب سيناء,الدقهلية,الشرقية,القليوبية,الغربية,المنوفية,البحيرة,كفر الشيخ,دمياط,الفيوم,بني سويف,المنيا,أسيوط,سوهاج,قنا,الأقصر,أسوان,البحر الأحمر,الوادي الجديد,مطروح"
},
"back": {
"en": "Back",
"ar": "رجوع"
},
"returns": {
"en": "Returns",
"ar": "الاسترجاع"
},
"product": {
"en": "Product",
"ar": "منتج"
},
"auth": {
"en": "Sign in",
"ar": "تسجيل الدخول"
},
"sr_added_wish": {
"en": "Saved to wishlist",
"ar": "اتضاف للمفضلة"
},
"sr_removed_wish": {
"en": "Removed from wishlist",
"ar": "اتشال من المفضلة"
}
};
  var KEY = 'souqna.lang';

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  SOUQ.lsGet = lsGet; SOUQ.lsSet = lsSet;

  var lang = lsGet(KEY, 'ar') === 'en' ? 'en' : 'ar';

  function t(k) { var e = DICT[k]; if (!e) return k; return e[lang] || e.en || k; }
  function L(o) { if (o === null || o === undefined) return ''; if (typeof o === 'string') return o; return o[lang] || o.en || ''; }
  function money(n) {
    var v = Math.round((Number(n) + Number.EPSILON) * 100) / 100;
    var s = v.toLocaleString('en-US', { minimumFractionDigits: (v % 1 ? 2 : 0), maximumFractionDigits: 2 });
    return lang === 'ar' ? s + ' ج.م' : 'EGP ' + s;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    root.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    root.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var tk = document.body && document.body.getAttribute('data-title');
    if (tk) document.title = t(tk) + ' · ' + t('brand');
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'ar';
    lsSet(KEY, lang);
    apply(document);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  SOUQ.t = t; SOUQ.L = L; SOUQ.money = money;
  SOUQ.i18n = { t: t, L: L, money: money, apply: apply, setLang: setLang,
    get lang() { return lang; } };
  SOUQ.applyI18n = apply;
  SOUQ.setLang = setLang;
})();
