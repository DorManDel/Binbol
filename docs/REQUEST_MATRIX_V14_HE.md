# BinBol v1.4 — בקשות, סטטוס וראיות

**ענף מטרה:** `development` בלבד. **מקור מאושר:** `home-approved-original.html` — אין לשנותו. **מצב:** סבב שיפור מדורג, לא סגירת מוצר.

סימון: ✅ בוצע ונבדק נקודתית; 🟡 בוצע חלקית / דורש אישור; ⏳ לא בוצע; 🧪 ניסוי ולא פורמט אמיתי.

| # | דרישה מפורשת | סטטוס v1.4 | איפה / מגבלות |
|---:|---|---|---|
| 1 | אותו אייקון BinBol בדיוק ב־Home וביתר המסכים | ✅ | `assets/site-shell-v14.js` מזריק מקור HTML אחד, בדיקת 44px / 40px |
| 2 | Header / Nav באותו גובה ובאותו סדר | ✅ | `site-shell-v14.css` + תבנית ניווט משותפת |
| 3 | לחיצה על הלוגו/Home מחזירה ל־Home ומנגנת שוב Intro | ✅ | מסמך עצמאי v1.4 ועמודים רגילים; שוחזר ב־iframe `srcdoc` |
| 4 | להפסיק פס Shine מלבני ו־glow-up מוזר בסוף | ✅ | אנימציה קיימת מוגבלת ל־`is-replaying`; הוסרו shimmer/bridge/idle glow |
| 5 | להפחית תו 0 מיותר בצורת `n` | ✅ | הוסר רק `x=241,y=88` באות n, בלי לשנות ASCII של שאר התווים |
| 6 | ריווח Bin/Bol ואיזון גודל ה־Liquid Glass | 🟡 | הותאם רוחב Hero בדסקטופ ומובייל; דורש אישור חזותי שלך |
| 7 | להסיר תו 0/כוכב/1 המרחף בין שתי המילים | ✅ | `.logo-transition` מוסתר |
| 8 | אייקון GitHub עקבי ובולט | 🟡 | אותו SVG מוכר בכל Header; טרם נבחר סט אייקונים מלא ואושר |
| 9 | Replay Debug בלבד, לא ציבורי | ✅ | `data-dev-only` מוסתר; Dev Mode בלבד |
| 10 | Spotlight ממוסך על כפתורי ניווט והגדרות | ✅ | גבולות ניווט באמצעות radial-gradient עם mask בתוך הרכיב |
| 11 | Liquid Glass אחיד בכל האתר, עריכה עצמאית בעתיד | 🟡 | טוקנים משותפים ומרקם זהה כבסיס; Editor לכל רכיב עדיין עתידי |
| 12 | Wrapper משותף לכל מסך | ✅ | `site-shell-v14.js/css` מטפלים ב־brand, nav, header, links, replay |
| 13 | Auto-hide ל־Header עם החזרת העכבר ל־15% העליונים | 🟡 | כפתור collapse והעדפה בדסקטופ; במובייל נשאר גלוי מסיבות שימושיות |
| 14 | הסבר קצר לכל כפתור / value / byte order | 🟡 | tooltips + help נגישים בלחיצה לנושאים מרכזיים; לא לכל השדות והנתיבים |
| 15 | לסדר Discover: כותרת → דוגמה → הסבר | ✅ | שונתה היררכיית Story; צומצמו רווחים |
| 16 | Try a real message לא יהיה סטטי | ✅ | UTF-8/hex/glyph קיים; נוספה סינכרוניות ל־A→Wire→B עם PASS/FAIL |
| 17 | Two Computers עם הודעה זהה, dictionary lookup, bytes ו־decode | 🟡 | הדגמה חיה של תרחיש טוקנים והעברה מקומית; לא BNB1 wire codec ולא רשת אמיתית |
| 18 | Shared Dictionary / Symbolic Action כמתג זכוכית | ✅ | סטייל glass segmented + הסבר |
| 19 | Lab קומפקטי עם 8 שלבים ברורים | 🟡 | צומצמו גובה/מרווחים; בגלילה במסכים נמוכים עדיין יופיע תוכן מתקדם |
| 20 | Bitfield, decoder & registers עם תגובה אמיתית | 🟡 | 16 ביטים, אופראנד ובאפֶר עובדים; הוצגה נקודת כניסה אחת למפת הזיכרון; סנכרון כל שלב יושלם בהמשך |
| 21 | הסבר Big/Little Endian כשנוגעים בשדה | ✅ | כפתור ? ותיאור עם הדוגמה `0x101B` |
| 22 | Explorer: פרויקטים ברשימה שבתיבה נגללת פנימית | ✅ | רשימה אנכית מוגבלת גובה בדסקטופ, פס נגלל אופקית במובייל |
| 23 | Analyze file במקום מרכזי, בלי duplicate | ✅ | כפתור בראש Explorer, input קיים מוסתר חזותית אך נגיש |
| 24 | Known Projects / Number Bases / Benchmark פחות מפוצלים | 🟡 | Number Bases ו־Benchmark נראים יחד במסך Compare; לא כל תוכן Explorer בגובה viewport אחד |
| 25 | איורים נאים ומזוהים עבור משחקים ומערכות | ⏳ | איורים שהמשתמש דחה **לא** מוצגים; placeholder עד בחירה/בדיקת זכויות |
| 26 | Forge: רקע לכל סמל או רקע לקונטיינר | 🧪 | מצב Shared / Individual עם בחירת ארבעה צבעים; תצוגה בלבד |
| 27 | Forge: ליצור Shape עצמאי | 🧪 | עורך פיקסלים 8×8 עם ייצוא SVG; עדיין לא משויך למילון כ־codec |
| 28 | Forge: Nested containers / image encoding | ⏳ | דורש חוזה בינארי, סדר שכבות ושחזור |
| 29 | Research: Hash/XOR זה לצד זה | ✅ | שני מודולים באותו Grid, roadmap מתחת ב־Details |
| 30 | מחקר security ו־Random Generator layer | ⏳ | ברודמאפ בלבד; XOR אינו הצפנה, לא נטען אחרת |
| 31 | מינימום גלילה במחשב/מובייל בלי לדחוס תוכן | 🟡 | צומצמו מרווחים, פרטים טכניים מתקפלים, עדיין יש גלילה במעבדות ארוכות |
| 32 | תמיכה ב־Dev/PCM ובשחזור מאושר | ✅ | הקובץ `home-approved-original.html` נשאר; מסמך זה ו־WRAPPER_CONTRACT |
| 33 | Preview ב־GitHub development, בלי Main | ✅ אחרי push | נבדק ב־GitHub אחר העלאה. Pages נפרד מוגבל בהגדרות GitHub |
| 34 | מעבר מצבים/אנימציות כווננות בנפרד | ⏳ | הגדרות גלובליות קיימות; עורך מעבר פר־מסך עדיין עתידי |
| 35 | בעיית הדבקה לטקסט במובייל | ⏳ | לא שוחזרה באמינות; ייתכנו הרשאות `content://` או clipboard; צריך בדיקת מכשיר |

## ראיות ובדיקות
- Node syntax checks: `site-shell-v14.js`, `experience-v14.js`.
- `tests/memory-core.test.cjs`: כל **65,536** מילות ה־VM16 עברו round-trip, בתוספת בדיקות endian/unsupported.
- Chromium `set_content` מקומי: 390px / 768px / 1365px; כותרת 70/76px, אייקון 40/44px; אין גלילה אופקית לאחר תיקון Settings drawer.
- UI flow: הודעה חופשית -> 11 raw bytes / 15 demo packet bytes -> PASS; הודעה חוזרת 200 raw bytes / 20 **teaching frame** bytes -> PASS; התוצאה האחרונה **אינה** ה־BNB1 benchmark הוותיק (23 B).
- Standalone: Home → Discover iframe → Home, כולל replay, נבדק ב־Chromium `set_content`.
- אין מסקנה שבחירת בסיס גדול מקטינה את הקובץ או שהמסגרת הדידקטית היא דחיסה אמיתית.
- ייתכנו הבדלי התנהגות בדפדפני Android עם `content://`. בדיקת מכשיר אמיתי עדיין פתוחה.
