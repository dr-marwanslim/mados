# MADOS: دليل التشغيل

## التشغيل
1. ثبّت Node.js 20 أو أحدث، وفك الضغط، وافتح Terminal داخل فولدر `mados`.
2. من supabase.com اعمل **New project**.
3. **SQL Editor → New query**: الصق ملف `supabase-schema.sql` كله ثم **Run** (مرة واحدة).
4. **Authentication → Users → Add user**: إيميلك وباسورد قوي، وفعّل **Auto Confirm**. انسخ الـ User UID.
5. في SQL Editor: `insert into admins values ('PASTE-UID');`
6. **Authentication → Sign In / Providers**: اقفل **Allow new users to sign up**.
7. انسخ `.env.example` باسم `.env.local`، وحط **Project URL** و**anon / publishable key** (من Project Settings → API). لا تستخدم `service_role` أبدًا.
8. `npm install` ثم `npm run dev` وافتح http://localhost:3000
9. ادخل من http://localhost:3000/login . أول حفظ من لوحة التحكم ينقل المحتوى لقاعدة البيانات.

## النشر على Vercel
1. ارفع الفولدر على GitHub (ملف `.env.local` لا يُرفع).
2. vercel.com → **Add New Project** → اختر المستودع.
3. **Environment Variables**: أضف `SUPABASE_URL` و`SUPABASE_ANON_KEY` ثم **Deploy**.

## الملفات
- الواجهة: `public/app.js` و`app/globals.css`
- الحماية والـ API: `lib/supa.ts` و`app/api/*/route.ts`
- الصور: `public/images/` (غيّرها أو ارفع من لوحة التحكم)

## حل المشاكل
| المشكلة | الحل |
|---|---|
| Invalid API key أو الصفحة لا تحفظ | راجع `.env.local` ثم أعد تشغيل `npm run dev` |
| «بيانات الدخول غير صحيحة» | تأكد من Auto Confirm ومن صف `admins` بنفس الـ UID |
| `relation "content" does not exist` | ملف SQL لم يُنفّذ |
| `policy ... already exists` | الملف نُفّذ من قبل، لا تعده |
| `new row violates row-level security` | المستخدم غير موجود في `admins` |
| فشل رفع صورة | jpg أو png أو webp، أقل من 4MB، والـ bucket `media` موجود |
| CORS أو 403 | افتح الموقع والـ API من نفس الدومين. خلف proxy تأكد أن `Host` يطابق `Origin` |
| التغييرات لا تظهر على Vercel | بعد تعديل المتغيرات اعمل **Redeploy** |

## قبل الإطلاق
- [ ] استبدل المشاريع والشركاء والطلاب والأسعار
- [ ] راجع صورة كل مهندس واسمه، وأضف أدوار وروابط إبراهيم ودعاء
- [ ] جرّب حجزًا من موبايل وتأكد أنه ظهر في CRM
