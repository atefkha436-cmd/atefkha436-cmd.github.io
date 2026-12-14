# بورتفوليو عاطف خالد

## التشغيل
محتاج Node.js (نسخة 18 أو أحدث).

    npm install
    npm run build

الناتج ملف واحد: `index.html` في أول الفولدر. الموقع منشور على https://atefkha436-cmd.github.io/
بعد أي تعديل شغّل `npm run build` وبعدين:

    git add -A
    git commit -m "Update portfolio"
    git push

## عايز تعدل إيه؟
| التعديل | الملف |
|---|---|
| الاسم، الإيميل، التليفون، اللينكات | `src/config.js` |
| الخبرات، المشاريع، الشهادات، المهارات، المحاكي | `src/data.js` |
| الألوان والتصميم | `src/styles/style.css` (المتغيرات في أول سطر) |
| صفحة معينة | `src/pages/` |
| جزء متكرر (أزرار، عدادات، المحاكي) | `src/components/` |

## تغيير الملفات (بنفس الأسماء، جوه `assets/`)
- `portrait.jpg` صورتك، و`avatar.jpg` صورة مربعة للـsidebar
- `cv.pdf` الـCV (بينزل باسم Atef-Khaled-CV.pdf)
- `cert-pentest.jpg`، `cert-cloud.jpg`، `cert-humavolve.jpg`، `cert-php.jpg`

## فورم التواصل
الافتراضي بيفتح برنامج الإيميل. لو عايزه يبعت مباشرة، اعمل فورم على formspree.io
وحط اللينك في `formspreeEndpoint` جوه `src/config.js`.

