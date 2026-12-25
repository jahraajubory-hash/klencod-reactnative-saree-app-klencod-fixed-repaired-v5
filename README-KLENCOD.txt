مشروع سريع - متوافق كبداية مع بيئة Klencod React Native
- تم الحفاظ على واجهة الويب الأصلية وملفات Supabase كما هي.
- التطبيق يفتح index.html محلياً داخل WebView، لذلك لا يحتاج استضافة حتى تظهر الواجهة.
- driver.html موجود داخل Android assets أيضاً ويمكن فتحه محلياً من خلال file:///android_asset/driver.html عند الحاجة.
- بناء APK: npm install ثم cd android && ./gradlew assembleRelease
- متطلبات البيئة: Node 18 أو أحدث، Java 17، Android SDK 35.
ملاحظة: إذا كان Workflow الخاص بك يفرض قالباً أو مساراً مختلفاً، أرسل ملف .github/workflows حتى أضبطه حرفياً.
