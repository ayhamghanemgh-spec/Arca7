# ARKAN Connect — تشغيل المشروع محليًا

تعليمات سريعة لتشغيل المشروع محليًا:

- تنصيب التبعيات:

```bash
npm install
```

- إعداد متغيرات البيئة (انسخ المثال):

```bash
cp .env.example .env.local
# ثم افتح .env.local وأضف قيمة المفتاح
# GEMINI_API_KEY=your_key_here
```

- تشغيل بيئة التطوير (Vite):

```bash
npm run dev
# أو
npm start
```

ملاحظات سريعة:
- مفتاح Gemini محفوظ في `GEMINI_API_KEY` ويُعرّف بواسطة Vite عبر `vite.config.ts`.
- مكتبة `@google/genai` قد تتطلب إعدادات خاصة أو تشغيل على بيئة تدعم سرية المفاتيح (لا تُضمّن مفاتيح في المستودع).
- إن ظهر خطأ متعلقًا بمكتبات Node عند استخدام `@google/genai` في المتصفح، ففكر في تنفيذ واجهة خادم (server) وسيط للتعامل مع واجهة Gemini آمنًا.
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1WdeTWl-TBlP5g4DgcDSXexTYS2SJRRcv

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
