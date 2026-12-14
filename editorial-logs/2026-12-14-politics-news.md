# יומן מערכת — 13 בדצמבר 2026: חדשות ישראל

## אותות חיפוש ומגמות
- Google Trends Israel (24 שעות) הציג בין היתר את החיפוש "עדי דויטש" בטווח 5K+; לא נמצא קשר חדשותי מאומת שמצדיק כתבה בנושא, ולכן הוא לא שימש בסיס לפרסום.
- SocialTrends תיעד את TheMarker במקום הראשון בלוח החיפושים בישראל בשעה 08:03 UTC. זהו אות חיפוש, לא מדד נפח מלא ולא הוכחה לסיבה לעלייה.
- נושאי החדשות שנבחרו אומתו מול דיווחים מ־13 בדצמבר ומקורות רשמיים. לא הוצג נושא כטרנד של Google ללא ראיה מפורשת.

## בדיקת כפילויות
- נבדקו 284 כתבות ב־app/articles.ts ו־41 כתבות ב־app/articles-extra.ts.
- כתבה על ועדת חקירה ממלכתית לאירועי 7 באוקטובר לא נבחרה: הנושא כבר מופיע בתוכן הקיים.
- כתבות קודמות על ממשלת איזנקוט, יחסי ישראל-סוריה והייטק נבדקו כדי למנוע חזרה על נושאים שכבר כוסו.

## כתבות מועמדות שאושרו לפרסום
1. `tel-aviv-netanyahu-opposition-protest-eisenkot-government-december-13-2026` — מחאת האופוזיציה בתל אביב; Reuters ו־The Times of Israel.
2. `lapid-spain-ireland-embassy-reset-israel-diplomacy-december-13-2026` — הצהרת שר החוץ על ספרד ואירלנד; RTE/AFP ו־The Times of Israel.
3. `idf-soldiers-syria-weapons-smuggling-investigation-december-13-2026` — פרשת הברחות הנשק; הודעת משטרת ישראל ב־gov.il ו־The Times of Israel.
4. `israel-tax-authority-workers-strike-border-crossings-resume-december-13-2026` — עיצומי רשות המסים והחזרה לעבודה; The Times of Israel, JNS ו־i24NEWS.
5. `israel-cost-of-living-knesset-survey-65-percent-december-2026` — סקר סדרי העדיפויות; Jerusalem Post, Israel Hayom ו־Israel National News.

## בדיקות עריכה
- כל כתבה כוללת כותרת, תיאור SEO, תאריך ושעת פרסום, מילות מפתח, כותרות משנה, הקשר וקישורי מקורות.
- טענות של גורמים פוליטיים וחשדות פליליים מיוחסים למקורם; לא הוצגו כעובדות מוכחות.
- כתבת השביתה מבהירה שהעובדים הונחו לחזור לעבודה, ולא מציגה את המעברים כסגורים בסוף היום.
- כתבת הסקר מציינת שהוא נערך בתחילת נובמבר ואינה מציגה אותו כמדידת מחירים בזמן אמת.
- לא הוספו תמונות: לא אומת רישיון שימוש חוזר נפרד לנכסים מתאימים.
- לא נוספו שדות למבנה Article; המערכים נשארים Article[] שטוחים והמטא-דאטה וה־JSON-LD הקיימים נשארים באחריות מנגנון האתר.

## שער פרסום
- נדרשת בדיקת CI מלאה על ה־PR head המדויק, וכן פריסת Preview מסוג READY לפני מיזוג ל־main.
- אין לפרסם לייצור אם אחד מהתנאים אינו מתקיים.

# יומן מערכת — 14 בדצמבר 2026: חדשות פוליטיות בישראל

## אותות Google Trends וחדשות חיות
- Google Trends Israel, חלון 24 שעות: אמיר פרחי — 5K+ חיפושים, פעיל; יצחק עמית — 2K+ חיפושים, פעיל. גיא מרקיזנו הופיע בפירוק שאילתת אמיר פרחי.
- חיפושים נוספים שנצפו: ריאל מדריד נגד אוסאסונה (ספורט) ויגאל עמיר (500+). לא נמצא דיווח חדשותי עדכני מאומת שמצדיק כתבה על יגאל עמיר, ולכן הנושא לא פורסם.
- Google Year in Search 2026 הציג את איראן במקום הראשון בין החיפושים הטרנדיים בישראל לאורך השנה, ואת גדי איזנקוט כאישיות הפוליטית הבולטת בחיפוש השנתי. נתוני שנה אינם מוצגים כנתוני 24 שעות.
- אותות חיפוש שימשו לבחירת נושאים בלבד; כל טענה עובדתית נבדקה מול מקורות חדשותיים ומקורות רשמיים.

## בדיקת כפילויות והחרגות
- נבדקו 318 כתבות ב־app/articles.ts ו־56 כתבות ב־app/articles-extra.ts, כולל כותרות ו־slugs.
- לא נוצרה כתבה נוספת על המחאה בתל אביב, ועדת החקירה לאירועי 7 באוקטובר, השבעת הממשלה, הרכב הקבינט, מינוי קובי הבר או היחסים עם ארה״ב באופן כללי: נושאים אלה כבר מכוסים באתר.
- לא נוצרה כתבה נפרדת על פגישת טראמפ-איזנקוט בפלורידה: האתר כבר מכיל כתבה על הזמנת איזנקוט לפגישה; פרטי המועד והמיקום נחשבים עדכון לאותו נושא.
- לא נוצרה כתבה על יגאל עמיר: נצפתה עלייה בחיפושים אך לא נמצא אירוע חדשותי חדש ומאומת.
- נושאי ועדת החקירה ואלימות מתנחלים נבדקו מול כתבות קיימות. כתבת המעצר החדשה מתמקדת באירוע אכיפה ספציפי ב־13 בדצמבר; היא אינה משכפלת את כתבת הנתונים ההומניטריים או את כתבת המעצר המנהלי.

## כתבות מועמדות שנוספו לבדיקה
1. `eisenkot-amir-farhi-military-secretary-appointment-december-14-2026` — מינוי אמיר פרחי למזכיר הצבאי; PMO, IDF ו־The Times of Israel.
2. `nitzan-alon-national-security-council-chief-appointment-december-14-2026` — בחירת ניצן אלון לראש המל״ל; PMO, Anadolu ו־Jerusalem Post.
3. `israel-ron-prosor-us-ambassador-appointment-eisenkot-december-14-2026` — מינוי רון פרושאור לשגריר בארה״ב; PMO, The Times of Israel ו־Reuters.
4. `oded-forer-isaac-amit-justice-minister-relationship-december-14-2026` — שיחת שר המשפטים עופר פורר עם נשיא העליון יצחק עמית; The Times of Israel ו־PMO.
5. `eisenkot-first-security-assessment-iran-december-14-2026` — הערכת מצב ראשונה עם ראשי מערכת הביטחון, איראן במוקד; PMO ו־Jerusalem Post.
6. `west-bank-outpost-demolition-settler-riot-nine-detained-december-14-2026` — תשעה חשודים נעצרו במהלך פעולות אכיפה בשלושה מאחזים; The Times of Israel והודעות רשמיות.

## בקרת איכות
- שש כתבות נכתבו בעברית טבעית, עם כותרת, תיאור SEO, תאריך ושעה, מילות מפתח, פתיח, כותרות משנה, הקשר וקישורי מקורות.
- המינויים של ניצן אלון ורון פרושאור מתוארים כבחירות/הודעות מינוי, ולא ככניסה לתפקיד שהושלמה.
- חשודים באירועי הגדה אינם מוצגים כמורשעים.
- אין טענה שהערכת המצב באיראן הובילה להחלטה מבצעית; פרטים מסווגים לא ניחשו.
- כל שש הכתבות משתמשות בקטגוריה `פוליטיקה וממשל` כדי להתאים לבקשת המערכת להרחיב את מדור הפוליטיקה.
- לא נוספו תמונות משום שלא אומת רישיון שימוש חוזר לתמונה מתאימה.
- לא שונו שדות Article, מטא־דאטה, מבנה RTL או workflow של CI.
- `articles-extra.ts` נשאר מערך שטוח `Article[]`; כל אובייקט נוסף הוא איבר עמית במערך.

## שער פרסום
- יש להריץ CI מלא על ה־PR head המדויק ולוודא type-check ו־production build.
- יש להמתין ל־Vercel Preview במצב READY לפני מיזוג.
- אין למזג ל־main אם CI או Preview נכשלים או אם לא ניתן לאמת את התוכן.

# תוספת יומן מערכת — 14 בדצמבר 2026: 20 כתבות נוספות

## אותות מגמה שנבדקו
- Google Trends Israel (24 שעות): `הפגנה` — 2K+ חיפושים, פעיל; `משטרת ישראל` — 2K+ חיפושים, פעיל; `אמיר פרחי` — 5K+ חיפושים, פעיל. שאילתות אלה משמשות אות עניין בלבד ולא מדד לעמדה פוליטית.
- נבדקו גם אותות חדשותיים ב־Reuters, AP, The Times of Israel, Globes, The Jerusalem Post והודעות משרד החוץ/לשכת ראש הממשלה.
- נתוני Google Year in Search אינם מוצגים כאילו הם נתוני 24 השעות האחרונות.

## בדיקת כפילויות
- נבדקו 284 כתבות ב־app/articles.ts ו־46 כתבות ב־app/articles-extra.ts בענף המועמד.
- הכתבה על 16 מעצרים מתייחסת להפגנה חדשה ב־13 בדצמבר ואינה משכפלת את הכתבה על ההפגנה הגדולה ב־12 בדצמבר.
- כתבות המינויים של אמיר פרחי, ניצן אלון ורון פרושאור, וכן שיחת עופר פורר עם יצחק עמית והערכת המצב בנושא איראן, נשארו נפרדות מהסבב החדש.
- כתבות על ועדת החקירה ל־7 באוקטובר, הרכב הממשלה, הקבינט, השביתה ברשות המסים, שגרירויות ספרד/אירלנד, יוקר המחיה וסקר הכנסת לא שוכפלו.
- התחייבויות שונות מתוך ההסכם הקואליציוני קיבלו כתבות נפרדות רק כאשר מדובר בתחומי מדיניות נבדלים עם השלכות ציבוריות שונות. הן מתויגות כהתחייבויות/תוכניות ולא כהחלטות שכבר נכנסו לתוקף.

## כתבות שנוספו
1. `tel-aviv-second-protest-arrests-december-13-2026` — המחאה נגד ממשלת איזנקוט נמשכה גם ביום ראשון: 16 מפגינים נעצרו בתל אביב
2. `lapid-gaza-humanitarian-west-bank-policy-december-14-2026` — לפיד: הסבל בעזה אינו מחזק את ביטחון ישראל; אין כרגע אופק למדינה פלסטינית
3. `lapid-jordan-egypt-diplomatic-calls-board-peace-december-2026` — לפיד שוחח עם שרי החוץ של ירדן ומצרים: ירושלים מבקשת לפתוח ערוץ אזורי חדש
4. `von-der-leyen-eisenkot-eu-israel-reset-december-2026` — האיחוד האירופי מאותת על התחלה חדשה מול ישראל: פון דר ליין שוחחה עם איזנקוט
5. `european-lawmakers-israel-relations-jerusalem-summit-december-2026` — היחסים עם אירופה במבחן: מחוקקים זרים מתווכחים על מדיניות ישראל ועל התמיכה בה
6. `israel-defense-budget-185-billion-coalition-pact-december-2026` — תקציב הביטחון עשוי להגיע ל־185 מיליארד שקל: האוצר מזהיר מפגיעה בתקציב האזרחי
7. `israel-reserve-duty-war-cost-269-billion-december-2026` — עלות שירות המילואים מאז המלחמה: האוצר מעריך שהנטל יגיע ל־269 מיליארד שקל עד סוף העשור
8. `israel-state-budget-conscription-law-condition-december-2026` — התקציב הבא תלוי בחוק השירות: ההסכם הקואליציוני קובע לוח זמנים לחקיקה
9. `israel-service-members-bill-benefits-discounts-december-2026` — הטבות למי שמשרתים: הממשלה מבטיחה הנחות בארנונה, חשמל ותחבורה ציבורית
10. `israel-food-market-competition-reform-coalition-december-2026` — הממשלה מבטיחה להגביר תחרות במזון ובמוצרי היגיינה: הצעת חוק בתוך 120 יום
11. `israel-government-ai-public-sector-plan-december-2026` — הממשלה החדשה רוצה לשלב בינה מלאכותית בעבודת משרדי הממשלה
12. `israel-bring-back-skilled-workers-abroad-incentives-december-2026` — תמריצים להחזרת ישראלים מיומנים מחו״ל: סעיף חדש בתוכנית הכלכלית של הממשלה
13. `israel-financial-regulation-reform-committee-240-days-december-2026` — ועדה חדשה תבחן ארגון מחדש של הרגולציה הפיננסית בישראל
14. `israel-emergency-transport-plan-tel-aviv-metro-december-2026` — תוכנית תחבורה לאומית צפויה להאיץ פרויקטים ובהם המטרו בגוש דן
15. `israel-healthcare-doctors-training-50-percent-expansion-december-2026` — הממשלה מציבה יעד להגדיל את מספר בוגרי הרפואה בישראל בעד 50% בטווח הקצר
16. `israel-climate-law-waste-management-coalition-december-2026` — הממשלה מתחייבת לקדם חוק אקלים ורפורמה בפסולת: מה מופיע בהסכם הקואליציוני
17. `israel-30-year-energy-independence-plan-december-2026` — תוכנית לעצמאות אנרגטית ל־30 שנה: הממשלה מתכננת צוות אסטרטגי חדש
18. `israel-coastal-master-plan-national-planning-december-2026` — תוכנית מתאר לחופי ישראל נכללה בהסכם הקואליציוני: מה היא עשויה להסדיר
19. `israel-national-planning-cabinet-urban-renewal-december-2026` — קבינט תכנון לאומי ורפורמה בהתחדשות עירונית: הממשלה מבטיחה לקצר את הדרך לדירה
20. `israel-local-government-decentralization-plan-december-2026` — הממשלה מבטיחה להעביר סמכויות לרשויות המקומיות: תוכנית לביזור השלטון
21. `israel-northern-region-development-regulatory-package-december-2026` — הממשלה מתכננת חבילת פיתוח לצפון: חקיקה והקלות רגולטוריות בדומה לתוכנית הדרום

## מקורות עיקריים
- Google Trends Israel, 24 שעות: https://trends.google.com/trending?geo=il
- Reuters על קו המדיניות של לפיד: https://www.reuters.com/world/middle-east/israels-new-foreign-minister-says-relations-with-palestinians-not-zero-sum-game-2026-12-13/
- Reuters על פתיחת פרק חדש ביחסי האיחוד האירופי וישראל: https://www.reuters.com/world/middle-east/eus-von-der-leyen-congratulates-new-israeli-pm-eisenkot-says-ready-reset-ties-2026-12-13/
- The Times of Israel על המגעים עם ירדן ומצרים: https://www.timesofisrael.com/lapid-speaks-with-jordanian-fm-allies-praise-new-direction-in-foreign-policy/
- The Times of Israel על ההפגנה הנוספת: https://www.timesofisrael.com/liveblog_entry/16-arrested-as-right-wing-protesters-again-try-to-block-central-tel-aviv-highway/
- Globes על הסכם הקואליציה: https://en.globes.co.il/en/article-coalition-agreement-reveals-no-budget-without-conscription-law-1001566884
- Globes על מסגרת תקציב הביטחון: https://en.globes.co.il/en/article-treasury-stunned-by-coalition-military-spending-pact-1001567176
- The Jerusalem Post / The Media Line על יחסי ישראל ואירופה: https://www.jpost.com/israel-news/article-917982
- משרד החוץ על דברי לפיד: https://www.gov.il/en/pages/remarks-by-incoming-minister-of-foreign-affairs-yair-lapid-at-the-ministry-of-foreign-affairs-handover-ceremony-jerusalem-13-dec-2026

## בקרת עריכה
- כל 20 הכתבות כוללות שדות Article הנדרשים: slug, category, title, description, publishedAt, displayDate, readTime, keywords, intro, sections, sources.
- כל הכתבות בעברית ובמבנה RTL הקיים של האתר; לא שונו רכיבי תצוגה או schema.
- סעיפי קואליציה מתוארים כתוכניות עתידיות; לא נכתב שהתקבלו חוקים או שהוקצו תקציבים שלא אושרו.
- סכומי תקציב הביטחון ועלויות המילואים מיוחסים ל־Globes ולנתונים שצוטטו בו.
- אין תמונות חדשות: לא אומת רישיון שימוש חוזר נפרד לתמונות חדשות.
- המערך נשאר flat Article[]; כל 20 האובייקטים נוספו כאיברים עמיתים ולא כמערך מקונן.
- נדרשת בדיקת type-check ו־production build על ה־commit המדויק, CI Validate Israel Today בהצלחה ו־Vercel Preview במצב READY לפני מיזוג.
