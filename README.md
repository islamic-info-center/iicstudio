# IIC Studio

موقع حجز استوديو IIC ولوحة الإدارة.

- `site/` : ملفات الموقع كما هي (بدون بناء). Netlify ينشر هذا المجلد تلقائياً عند كل تعديل.
- `apps-script/` : كود Google Apps Script (الخلفية). يُنسخ `Code.gs` إلى محرر Apps Script ثم يُنشر من جديد.

كلمات السر ومفاتيح واتساب محفوظة في Script Properties داخل Apps Script، وليست في هذا المستودع.

## Cloudflare (بدل Netlify)
- `wrangler.jsonc` و`worker/index.js`: الموقع يُنشر على Cloudflare Workers من مجلد `site/` كما هو، والعامل يجيب فقط عن رابط واتساب `/.netlify/functions/wa-webhook` بالعنوان نفسه، فلا يتغير شيء في إعدادات Meta.
- الربط مرة واحدة: Cloudflare ← Workers & Pages ← Create ← Connect GitHub ← `iicstudio`، المسار `/`، أمر البناء فارغ، أمر النشر `npx wrangler deploy`. كل دمج في `main` يُنشر تلقائيًا.
- التحويل: Custom domain للنطاق `iicstudio.com` على العامل `iicstudio`. الرجوع: حذف النطاق من العامل وإعادة سجلات DNS إلى Netlify.
