# مساعد ماجد V8 | Majid AI

[العربية](https://majid-alsakani.github.io/majid-alsakani-portfolio/ar/#ask) · [English](https://majid-alsakani.github.io/majid-alsakani-portfolio/#ask)

النسخة الأساسية تعمل مباشرة من ملفات الموقع، بلا تنزيل نموذج أو حساب للزائر. جرّب «وش أفضل مشاريع ماجد؟» ثم «الثاني وش تقنياته؟» ثم «قارنه بالأول». زر دليل ماجد يغيّر نوع الزائر. الحفظ اختياري على الجهاز. الإملاء قد يستخدم خدمة المتصفح بعد موافقة الزائر.

## تفعيل التوليد التلقائي لحساب المالك

استخدم حساب [Cloudflare](https://dash.cloudflare.com/) بخطة Workers Free، واترك الترقية المدفوعة معطّلة. يتطلب النشر Node.js حديثًا. افتح مجلد المشروع بعد فك الضغط وشغّل الأوامر التالية. يسجّل الأمر الأول الدخول من متصفحك. اختر نطاق workers.dev إذا طلب منك ذلك.

    npx wrangler@4 login
    npx wrangler@4 deploy --config cloud/wrangler.jsonc

بعد النشر انسخ عنوان الخدمة العام فقط. يمكن إرسال هذا الرابط لصيانة الموقع دون مشاركة أي كلمة مرور أو رمز. للربط اليدوي استبدل العنوان التجريبي في الأمر التالي بعنوانك ثم انشر ملفات docs المعدلة.

    node cloud/link.cjs https://majid-ai-v8.example.workers.dev

تعمل خدمة Workers AI عبر الربط المضمّن في الإعدادات. بعد ربط العنوان، يعالج الموقع الأسئلة محليًا فورًا ويطلب صياغة سحابية للأسئلة المناسبة. عند نفاد الحصة أو تأخّر الخدمة أو عدم اجتياز التحقق تبقى الإجابة المحلية. يمكن للزائر تعطيل الإرسال من زر تلقائي. تُرسل صيغة السؤال الحالي فقط مع اللغة ونوع الزائر ومعرّفات المشاريع المطابقة. تجنّب إدخال معلومات حساسة.

## Optional providers

The default deployment uses the Workers AI binding. To prefer Groq and optionally use Gemini as backup, set secrets privately in the Worker dashboard or via these interactive commands. Never paste secrets in chat, source files, GitHub Pages or command arguments. Enable only providers whose free plans and data policies you accept. Free availability and quotas vary.

    npx wrangler@4 secret put GROQ_API_KEY --config cloud/wrangler.jsonc
    npx wrangler@4 secret put GEMINI_API_KEY --config cloud/wrangler.jsonc

The provider order is Groq, Gemini, Workers AI, then local sources. Unconfigured providers are skipped. Optional GROQ_MODEL and GEMINI_MODEL variables override provider IDs. Review current model availability and free quotas before activation. Rate limits are per Cloudflare location, not a global spending cap. Keep paid upgrades off. Allowed browser origin is https://majid-alsakani.github.io. Origin filtering does not authenticate visitors.

## Maintenance

The client refreshes GitHub metadata on demand after six hours. The Worker requests the public README for a single matched project and caches an excerpt for up to 24 hours at the edge. Updates are demand-driven. Core bilingual facts are reviewed manually. Keep both stories files in the same order, edit records in v8.js, run node cloud/build.cjs and redeploy the Worker after changing these facts. No external model weights are packaged.

    node tests/assistant.cjs
    node tests/worker.mjs
    node tests/portfolio-quality.cjs
    npx wrangler@4 deploy --dry-run --config cloud/wrangler.jsonc

Browser tests need Playwright and Chromium. Worker tests use simulated providers. On activation, check an Arabic and English question, look for the AI summary with citations and verify local mode still works. History remains on the browser when enabled. A draft is transferred to the contact form via session storage only on a user click. No automatic submission.
