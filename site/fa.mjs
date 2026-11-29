import { processChapters, tools, interests, education, credentials } from './content.mjs';

export const faPhrases = new Map(Object.entries({
  'Home':'خانه','Gallery':'گالری','My process':'روند کار من','About':'دربارهٔ من','Academic':'نگاه دانشگاهی','Contact':'ارتباط','404':'۴۰۴',
  'Skip to content':'رفتن به محتوای اصلی','Main navigation':'ناوبری اصلی','Footer navigation':'ناوبری پایین صفحه','Mobile navigation':'ناوبری موبایل','Navigation':'ناوبری',
  'VOID — Home':'VOID — خانه','Open navigation':'باز کردن فهرست','Close navigation':'بستن فهرست','Let’s talk':'گفت‌وگو کنیم',
  'DON’T YOU':'نکنه می‌خوای','DARE':'به این زودی','LEAVE THIS':'از اینجا','WEBSITE!':'بری!',
  '(Come back here! I bet you haven’t even found the hidden section.)':'(برگرد! شرط می‌بندم هنوز بخش مخفی رو پیدا نکردی.)',
  'OK DUDE, CHILL. I WON’T.':'باشه بابا، آروم! نمی‌رم.',
  'Parsa Solhjoo':'پارسا صلح‌جو','Parsa':'پارسا','Solhjoo.':'صلح‌جو.','Visual design & photography':'طراحی بصری و عکاسی',
  'Visual designer & photographer':'طراح بصری و عکاس','I turn observation into identity,':'از مشاهده به هویت،','imagery, and experiences.':'تصویر و تجربه می‌رسم.',
  'Explore my work':'دیدن کارهایم','A little about me':'کمی دربارهٔ من','Based in Shiraz, Iran':'ساکن شیراز، ایران','Available for freelance':'آمادهٔ همکاری پروژه‌ای',
  'A different point of view.':'از زاویه‌ای دیگر.',
  'Black-and-white self-portrait of Parsa Solhjoo, partially obscured by a moving hand':'خودنگارهٔ سیاه‌وسفید پارسا صلح‌جو؛ بخشی از چهره پشت حرکت دست قرار دارد',
  'A photographic self-portrait of Parsa Solhjoo':'خودنگارهٔ پارسا صلح‌جو','Parsa Solhjoo / [.VOID.]':'پارسا صلح‌جو / [.VOID.]',
  'A way of seeing, before a way of making.':'پیش از ساختن، نگاهی برای دیدن.','View the gallery':'دیدن گالری',
  'The thinking behind the work':'نگاهی پشتِ کارها','Emotion, purpose,':'احساس، هدف،','and a sense of form.':'و درکِ فرم.',
  'Design starts with listening and looking closely. I’m interested in the space where visual craft and an understanding of people meet.':'طراحی برای من با شنیدن و دقیق دیدن آغاز می‌شود. به نقطه‌ای علاقه دارم که مهارت بصری و شناخت آدم‌ها به هم می‌رسند.',
  'My creative process':'روند خلاقهٔ من','My academic side':'وجه دانشگاهی من',
  'A way':'نگاهی','of seeing.':'برای دیدن.','A personal collection of objects, places, and moments. Take your time. There’s always something in the details.':'مجموعه‌ای شخصی از اشیا، مکان‌ها و لحظه‌ها. با حوصله ببینید؛ همیشه چیزی در جزئیات پنهان است.',
  'Photography collection':'مجموعهٔ عکس‌ها','Filter photographs':'فیلتر عکس‌ها','All work':'همهٔ عکس‌ها',
  'Object':'اشیا','Urban':'شهر','Macro':'ماکرو','Nature':'طبیعت','object':'اشیا','urban':'شهر','macro':'ماکرو','nature':'طبیعت',
  'Photograph viewer':'نمایش عکس','Close photograph':'بستن عکس','Previous photograph':'عکس قبلی','Next photograph':'عکس بعدی',
  'A way of seeing.':'راهی برای دیدن.','A way of making.':'راهی برای ساختن.',
  'My process starts long before the first sketch. These are the ideas, observations, and relationships that shape the work.':'روند کار من خیلی پیش از اولین طرح شروع می‌شود. این‌ها ایده‌ها، مشاهده‌ها و رابطه‌هایی هستند که به کارهایم شکل می‌دهند.',
  'Follow the thought.':'مسیر فکر را دنبال کنید.','Previous process chapter':'بخش قبلی روند کار','Next process chapter':'بخش بعدی روند کار',
  'Creative process chapters. Use the arrow buttons or swipe to explore.':'بخش‌های روند خلاقه؛ با دکمه‌های جهت یا کشیدن انگشت بین آن‌ها جابه‌جا شوید.',
  'From observation':'از مشاهده','to something real.':'تا چیزی واقعی.',
  'The aim is always the same: work that feels intentional, speaks clearly, and gives people something to connect with.':'هدف همیشه یکی است: کاری آگاهانه که روشن حرف بزند و فرصتی برای ارتباط بسازد.',
  'Talk about your project':'دربارهٔ پروژه‌تان صحبت کنیم',
  'A person behind':'آدمی پشتِ','the perspective.':'این نگاه.',
  'I’m Parsa Solhjoo—a visual designer and photographer based in Shiraz, Iran. I work where emotion, purpose, and form meet.':'من پارسا صلح‌جو هستم؛ طراح بصری و عکاس، ساکن شیراز. جایی کار می‌کنم که احساس، هدف و فرم به هم می‌رسند.',
  'About me':'دربارهٔ من','Good work begins':'کار خوب، با','with understanding.':'فهمیدن آغاز می‌شود.',
  'My craft is about building emotions: shaping visuals and experiences that bring real value to people while celebrating the harmony between function and form.':'کار من ساختن احساس است؛ شکل دادن به تصویرها و تجربه‌هایی که برای آدم‌ها ارزشی واقعی دارند و هماهنگی میان کارکرد و فرم را نشان می‌دهند.',
  'Design, to me, is about listening, understanding, and giving creativity the freedom to speak for itself. Every project is a dialogue between feeling and structure, where purpose drives aesthetics and meaning defines beauty.':'طراحی برای من یعنی شنیدن، فهمیدن و آزاد گذاشتن خلاقیت تا زبان خودش را پیدا کند. هر پروژه گفت‌وگویی میان احساس و ساختار است؛ جایی که هدف به زیبایی‌شناسی جهت می‌دهد و معنا به زیبایی شکل می‌بخشد.',
  'Experience':'تجربه','7 years':'۷ سال','Based in':'محل زندگی','Shiraz, Iran':'شیراز، ایران','Freelance':'همکاری پروژه‌ای','Available':'آمادهٔ همکاری','See how I work':'نگاهی به شیوهٔ کارم',
  'The practical side':'وجه عملی کار','The tools change.':'ابزارها عوض می‌شوند.','The intention stays.':'نگاه پابرجاست.',
  'A flexible set of tools for identity, imagery, digital experiences, and the work in between.':'مجموعه‌ای منعطف از ابزارها برای هویت بصری، تصویر، تجربه‌های دیجیتال و آنچه میان آن‌هاست.',
  'Curious about':'کنجکاو دربارهٔ','what moves people.':'آنچه بر آدم‌ها تأثیر می‌گذارد.',
  'Alongside design, I study psychology. That curiosity about perception, behavior, and experience also shapes the way I approach creative work.':'در کنار طراحی، روان‌شناسی می‌خوانم. کنجکاوی دربارهٔ ادراک، رفتار و تجربه بر شیوهٔ نزدیک شدنم به کار خلاقه هم تأثیر می‌گذارد.',
  'Explore my academic side':'دیدن وجه دانشگاهی من',
  'Start with':'با یک ایده','an idea.':'شروع کنیم.',
  'Have a project in mind, a question, or just something worth sharing? I’d love to hear it.':'پروژه‌ای در ذهن دارید؟ سؤالی یا چیزی برای به‌اشتراک‌گذاشتن؟ خوشحال می‌شوم بشنوم.',
  'Say hello':'سلام کنیم','Let’s talk about what you’re making.':'دربارهٔ چیزی که می‌سازید صحبت کنیم.','Copy email':'کپی ایمیل','Open for freelance projects':'آمادهٔ همکاری در پروژه‌های مستقل',
  'A useful place to start':'نقطه‌ای خوب برای شروع','Tell me what you’re imagining.':'از چیزی که در ذهن دارید بگویید.',
  'A little about the project, what you need, and the timing is enough to start a conversation.':'کمی دربارهٔ پروژه، نیازها و زمان‌بندی‌تان بگویید؛ همین برای شروع گفت‌وگو کافی است.',
  'Instagram':'اینستاگرام','Telegram':'تلگرام','WhatsApp':'واتس‌اپ','Phone':'تلفن','Talk about an idea':'دربارهٔ یک ایده صحبت کنیم',
  'Understanding':'برای فهمیدنِ','what moves us.':'آنچه بر ما تأثیر می‌گذارد.',
  'Psychology, perception, and the structures beneath human experience.':'روان‌شناسی، ادراک و ساختارهای زیرین تجربهٔ انسانی.',
  'Academic / Parsa Solhjoo':'نگاه دانشگاهی / پارسا صلح‌جو','The human side':'وجه انسانیِ','of my practice.':'مسیر من.','Copy academic email':'کپی ایمیل دانشگاهی',
  'I am a psychology student interested in the structures underlying human thought, behavior, and experience. My academic interests center around analytical and psychodynamic psychology, particularly Jungian archetypes, Freudian theory, personality, belief formation, and the relationship between psychological and somatic processes.':'من دانشجوی روان‌شناسی هستم و به ساختارهای زیرین فکر، رفتار و تجربهٔ انسانی علاقه دارم. علاقه‌های دانشگاهی من بیشتر پیرامون روان‌شناسی تحلیلی و روان‌پویشی شکل می‌گیرند؛ به‌ویژه کهن‌الگوهای یونگی، نظریهٔ فروید، شخصیت، شکل‌گیری باورها و ارتباط فرایندهای روانی و جسمانی.',
  'My work currently focuses on developing my understanding of these areas through independent research, theoretical exploration, and psychological research methodology. I am particularly interested in bringing classical psychological frameworks into conversation with contemporary perspectives on cognition, development, and human behavior.':'در حال حاضر از راه پژوهش مستقل، مطالعهٔ نظری و آشنایی با روش‌شناسی پژوهش روان‌شناختی، درکم از این حوزه‌ها را گسترش می‌دهم. به‌طور خاص، علاقه دارم چارچوب‌های کلاسیک روان‌شناسی را در گفت‌وگو با دیدگاه‌های معاصر دربارهٔ شناخت، رشد و رفتار انسان قرار دهم.',
  'Areas of interest':'حوزه‌های علاقه','A few questions I keep coming back to.':'پرسش‌هایی که مدام به آن‌ها برمی‌گردم.',
  'Academic background':'پیشینهٔ تحصیلی','Current studies and previous academic experience.':'تحصیل فعلی و تجربه‌های دانشگاهی پیشین.',
  'Courses & credentials':'دوره‌ها و گواهی‌ها','Learning across psychology, design, and business.':'یادگیری در روان‌شناسی، طراحی و کسب‌وکار.',
  'Currently exploring':'در حال مطالعه',
  'Contemporary interpretations of Jungian psychology':'برداشت‌های معاصر از روان‌شناسی یونگی',
  'Classical psychoanalytic theory and modern psychological research':'نظریهٔ کلاسیک روان‌کاوی و پژوهش روان‌شناختی معاصر',
  'Psychological mechanisms underlying belief formation and change':'سازوکارهای روان‌شناختی شکل‌گیری و تغییر باورها',
  'The interaction between psychological and physiological processes':'تعامل فرایندهای روان‌شناختی و فیزیولوژیک',
  'A small detour':'یک انحراف کوچک','A little':'کمی','off course.':'از مسیر دور شدیم.',
  'The page you’re looking for isn’t here.':'صفحه‌ای که دنبالش هستید اینجا نیست.','There’s still plenty to explore.':'هنوز چیزهای زیادی برای کشف کردن هست.',
  'Back to home':'بازگشت به خانه','Error 404':'خطای ۴۰۴','Snake game. Start the game, then swipe the board or use WASD, arrow keys, or the direction buttons.':'بازی مار؛ بازی را شروع کنید، سپس روی صفحهٔ بازی بکشید یا از کلیدهای WASD، جهت‌نما و دکمه‌ها استفاده کنید.',
  'Take a detour.':'کمی از مسیر بیرون برویم.','Play a little':'کمی بازی کنیم','A little game while you’re here.':'تا اینجا هستید، کمی بازی کنید.','Score: 0':'امتیاز: ۰',
  'Pause':'توقف','Game direction':'جهت حرکت در بازی','Move up':'حرکت به بالا','Move down':'حرکت به پایین','Move left':'حرکت به چپ','Move right':'حرکت به راست',
  'Let’s make':'بیایید چیزی','something matter.':'معنادار بسازیم.','Start a conversation':'شروع یک گفت‌وگو','Look inside the VOID':'نگاهی به درون VOID','Replay intro':'نمایش دوبارهٔ آغاز',
  'Close hidden section':'بستن بخش مخفی','You looked a little closer.':'کمی دقیق‌تر نگاه کردید.','That’s where':'چیزهای خوب،','the good stuff is.':'همین‌جا پیدا می‌شوند.',
  'Welcome inside the VOID. A small collection of the details that started it all.':'به درون VOID خوش آمدید؛ مجموعه‌ای کوچک از جزئیاتی که همه‌چیز از آن‌ها شروع شد.','Keep exploring':'بیشتر کشف کنید',
  'Switch to Persian':'تغییر زبان به فارسی','Switch to English':'تغییر زبان به انگلیسی',
  'Visual design and photography by Parsa Solhjoo. A portfolio of observations, ideas, and experiences.':'طراحی بصری و عکاسی از پارسا صلح‌جو؛ مجموعه‌ای از مشاهده‌ها، ایده‌ها و تجربه‌ها.',
  'Photography by Parsa Solhjoo. Explore objects, urban scenes, macro studies, and nature.':'عکاسی پارسا صلح‌جو؛ اشیا، صحنه‌های شهری، عکس‌های ماکرو و طبیعت.',
  'The observations and ideas behind Parsa Solhjoo’s creative process.':'مشاهده‌ها و ایده‌های پشت روند خلاقهٔ پارسا صلح‌جو.',
  'Meet Parsa Solhjoo, a visual designer and photographer based in Shiraz, Iran.':'آشنایی با پارسا صلح‌جو، طراح بصری و عکاس ساکن شیراز، ایران.',
  'Get in touch with Parsa Solhjoo about freelance design, photography, and creative projects.':'ارتباط با پارسا صلح‌جو برای پروژه‌های طراحی، عکاسی و کارهای خلاقه.',
  'Parsa Solhjoo’s academic interests in psychology, perception, behavior, and human experience.':'علاقه‌های دانشگاهی پارسا صلح‌جو در روان‌شناسی، ادراک، رفتار و تجربهٔ انسانی.',
  'A small detour. Find your way back to the VOID portfolio.':'یک انحراف کوچک؛ راه بازگشت به مجموعه‌کارهای VOID را پیدا کنید.',
}));

const chapterTranslations = [
  ['طبیعت','با توجه کردن شروع کنیم.','همه‌چیز از طبیعت آغاز می‌شود؛ از ایده و خلاقیت تا شکل گرفتن نگاه. مشاهدهٔ جهان طبیعی، الگوها، ارتباط‌ها و امکان‌هایی را آشکار می‌کند که بر شیوهٔ خلق کردن من اثر می‌گذارند.'],
  ['فصل‌ها','برای تغییر جا بگذاریم.','ایده‌ها و نگاه‌ها تغییر می‌کنند. هر مرحله، مثل فصل‌ها، راه تازه‌ای برای دیدن پیش رو می‌گذارد. پذیرفتن این تغییر، فرصتی برای رشد است و اجازه می‌دهد هر ایده، ایدهٔ بعدی را غنی‌تر کند.'],
  ['الگوها','ریتم پنهان را پیدا کنیم.','میان آشفتگی ظاهری، الگوها پدیدار می‌شوند: ریتم‌ها، تکرارها و رابطه‌هایی که معنای عمیق‌تری را نشان می‌دهند. شناخت این ساختارها کمک می‌کند پیچیدگی را به ایده‌هایی روشن و آگاهانه تبدیل کنیم.'],
  ['جاذبه','آنچه توجه را نگه می‌دارد دنبال کنیم.','بعضی ایده‌ها ما را به خود نزدیک‌تر می‌کنند. فهمیدن این کشش، خلاقیت را متمرکز می‌کند؛ احساس را با هدف هم‌سو می‌سازد و به چیزی که مجذوبمان می‌کند فرم می‌دهد.'],
  ['رنگ','احساسش را بشناسیم.','رنگ به ادراک شکل می‌دهد، احساس برمی‌انگیزد و معنا حمل می‌کند. توجه را هدایت می‌کند و چیزهایی را می‌گوید که کلمه‌ها نمی‌گویند. انتخاب یک رنگ، انتخاب حسِ یک تجربه هم هست.'],
  ['موج‌ها','با جریان حرکت کنیم.','فرهنگ مانند موج حرکت می‌کند و توجه، ادراک و بیان را تغییر می‌دهد. فهمیدن این حرکت کمک می‌کند کاری بسازم که با زمانهٔ خود در ارتباط باشد و فراتر از آن هم حرفی داشته باشد.'],
  ['زیبایی','در چیزهای معمولی دقیق شویم.','زیبایی اغلب در جزئیات است: یک فرم، یک بافت یا لحظه‌ای کوتاه از هماهنگی. دقیق دیدن، این مشاهده‌های آرام را وارد روند خلاقه می‌کند.'],
  ['معماری','به ایده ساختار بدهیم.','فرم، کارکرد و نظم به تجربه شکل می‌دهند. ساختار، زمینه‌ای برای خلاقیت فراهم می‌کند و ایده را به سیستمی سنجیده و منسجم تبدیل می‌سازد.'],
  ['انسجام','بگذاریم هر بخش، متعلق به کل باشد.','انسجام، ایده‌ها، فرم‌ها و هدف را در یک کل هماهنگ قرار می‌دهد. جایی است که اجزای جدا به تجربه‌ای متعادل و روشن تبدیل می‌شوند.'],
  ['روایت','آن را به آدم‌ها پیوند بزنیم.','هر اثر روایتی در خود دارد. لایه‌های معنا، احساس و نیت به کار زمینه می‌دهند. هدف، ساختن چیزی است که آدم‌ها بتوانند با آن ارتباط بگیرند و همراه خود ببرند.'],
];
const toolTranslations = [
  ['ادوبی فتوشاپ','طراحی بصری و تصویرسازی'],['ادوبی ایلاستریتور','تصویرسازی و هویت بصری'],['فیگما','طراحی رابط و محصول'],['ادوبی لایت‌روم','عکاسی و پرداخت نهایی تصویر'],['داوینچی ریزالو','فیلم، رنگ و پس‌تولید'],['افینیتی','طراحی گرافیک و کار خلاقه'],['نوشن','پژوهش و سازمان‌دهی'],['جریان‌های کاری هوش مصنوعی','کاوش و تولید خلاقه'],
];
toolTranslations.push(['تاچ‌دیزاینر','تصاویر تعاملی و تجربه‌های بلادرنگ'],['فریمر','وب‌سایت‌های تعاملی و نمونه‌سازی']);
const interestTranslations = [
  ['روان‌شناسی تحلیلی','روان‌شناسی یونگی، کهن‌الگوها، نمادپردازی، ناخودآگاه و تفسیرهای معاصر روان‌شناسی تحلیلی.'],
  ['روان‌شناسی روان‌پویشی','نظریهٔ فروید، عقده‌ها، تجربه‌های رشدی، فرایندهای ناخودآگاه و تعارض روانی.'],
  ['فرایندهای روان‌تنی','رابطهٔ حالات روان‌شناختی، استرس و ادراک با تجربه‌های جسمانی.'],
  ['باور و رشد','چگونگی تأثیر باورها، روایت‌ها و تجربه‌های آغازین بر رشد روانی و رفتار.'],
  ['پژوهش روان‌شناختی','روش‌شناسی پژوهش، روان‌سنجی، طراحی پرسش‌نامه و تفاوت‌های فردی.'],
];
const educationTranslations = [
  ['روان‌شناسی','در حال تحصیل در مقطع کارشناسی'],['مدیریت کسب‌وکار (MBA)','در حال تحصیل در مقطع کارشناسی ارشد · FMUT'],['مهندسی صنایع','پیشینهٔ تحصیلی قبلی'],['حسابداری','پیشینهٔ تحصیلی قبلی'],
];
const credentialTranslations = [
  ['انجمن روان‌شناسی آمریکا','عضویت فعال','از ۲۰۲۵'],['پژوهشگر اخلاق‌مدار شدن','اخلاق پژوهش','۲۰۲۶'],['برندسازی راهبردی: هویت و تجربهٔ برند','دانشگاه هنر لندن','۲۰۲۶'],['مدیریت برند','دانشگاه هنر لندن','۲۰۲۶'],['تحقیقات بازار و رفتار مصرف‌کننده','مدرسهٔ کسب‌وکار IE','۲۰۲۶'],['بازاریابی ویروسی و ساخت محتوای فراگیر','دانشگاه پنسیلوانیا','۲۰۲۶'],['طراحی برای کارگردانی هنری','دانشگاه هنر لندن','۲۰۲۵'],['طراحی تایپوگرافی برای روایت برند','تایپوگرافی و طراحی هویت بصری','۲۰۲۵'],['مدیریت خلاقیت در رسانه‌های دیجیتال','دانشگاه هنر لندن','۲۰۲۴'],['گواهی حرفه‌ای ادوبی در طراحی بصری','ادوبی','۲۰۲۴'],['گواهی تجربهٔ کاربری','گروه نیلسن نورمن','۲۰۲۳'],['طراحی تایپوگرافی برای روایت برند','الن لوپتون','۲۰۲۲'],['مسترکلاس طراحی گرافیک','لیندسی مارش','۲۰۲۲'],
];
for (const [source, translated] of [[processChapters,chapterTranslations],[tools,toolTranslations],[interests,interestTranslations],[education,educationTranslations],[credentials,credentialTranslations]]) {
  source.forEach((row,i)=>row.forEach((phrase,j)=>{ if (!/^\d+$/.test(phrase)) faPhrases.set(phrase,translated[i][j]); }));
}

const category = { object:'اشیا', nature:'طبیعت', urban:'شهر', macro:'ماکرو' };
const chapterNames = Object.fromEntries(processChapters.map((row,i)=>[row[0].toLowerCase(),chapterTranslations[i][0]]));
const digits = value => String(value).replace(/\d/g, n=>'۰۱۲۳۴۵۶۷۸۹'[n]);
faPhrases.set('VOID','VOID');
faPhrases.set('Enter the VOID','ورود به VOID');
faPhrases.set('Close fullscreen effect','بستن نمای تمام‌صفحه');
faPhrases.set('Pulse the VOID','نشان VOID را به تپش درآورید');
faPhrases.set('Inside the VOID.','درون VOID.');
faPhrases.set('Move your cursor or drag to explore.','برای کشف این فضا، نشانگر را حرکت دهید یا انگشتتان را بکشید.');
faPhrases.set('Tap the skull to pulse.','برای ایجاد تپش، جمجمه را لمس کنید.');
faPhrases.set('Animate the VOID skull','نشان جمجمهٔ VOID را حرکت دهید');
faPhrases.set('VOID skull logo','نشان جمجمهٔ VOID');
faPhrases.set('VOID skull logo — Parsa Solhjoo, visual design and photography','نشان جمجمهٔ VOID — پارسا صلح‌جو، طراحی بصری و عکاسی');
const decode = value => value.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&#x27;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
const encode = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const missingFa = new Set();

export function translateFa(value) {
  const text=decode(value).trim();
  if (!text) return value;
  if (faPhrases.has(text)) return encode(faPhrases.get(text));
  let match;
  if ((match=text.match(/^(\d+) photographs$/))) return `${digits(match[1])} عکس`;
  if ((match=text.match(/^Open (object|nature|urban|macro) photograph (\d+)$/))) return `باز کردن عکس ${category[match[1]]} ${digits(match[2])}`;
  if ((match=text.match(/^(Object|Nature|Urban|Macro) study (\d+), photographed by Parsa Solhjoo$/))) return `مطالعهٔ ${category[match[1].toLowerCase()]} ${digits(match[2])}، عکس از پارسا صلح‌جو`;
  if ((match=text.match(/^Explore (object|nature|urban|macro) photography$/))) return `دیدن عکس‌های ${category[match[1]]}`;
  if ((match=text.match(/^(Object|Nature|Urban|Macro) photography by Parsa Solhjoo$/))) return `عکاسی ${category[match[1].toLowerCase()]} از پارسا صلح‌جو`;
  if ((match=text.match(/^A detail from Parsa’s photography, (\d+)$/))) return `جزئیاتی از عکس‌های پارسا، ${digits(match[1])}`;
  if ((match=text.match(/^A visual study of (.+) from Parsa’s creative process$/))) return `مطالعه‌ای تصویری از ${chapterNames[match[1]]} در روند خلاقهٔ پارسا`;
  if ((match=text.match(/^Open (.+) image$/))) return `باز کردن عکس ${chapterNames[match[1]]}`;
  if (text==='VOID — Parsa Solhjoo') return 'VOID — پارسا صلح‌جو';
  if ((match=text.match(/^(.+) — VOID \/ Parsa Solhjoo$/))) return `${faPhrases.get(match[1]) || match[1]} — VOID / پارسا صلح‌جو`;
  if ((match=text.match(/^© (\d+) Parsa Solhjoo$/))) return `© ${digits(match[1])} پارسا صلح‌جو`;
  if (/^[\d\s/]+$/.test(text)) return digits(text);
  if (!/[a-zA-Z]/.test(text) || text.includes('@') || text==='[.VOID.]' || ['EN','فا'].includes(text)) return value;
  missingFa.add(text);
  return value;
}

export function localizeFa(html) {
  return html.split(/(<[^>]+>)/g).map(part=>{
    if (!part.startsWith('<')) return translateFa(part);
    return part.replace(/\b(aria-label|alt|title|content)="([^"]*)"/g,(full,attribute,value)=>{
      if (attribute==='content' && /(?:property|name)="(?:og:(?:locale|image:(?:width|height|type))|twitter:card)"/.test(part)) return full;
      if (attribute==='content' && /^(https?:|width=|#|website|noindex)/.test(value)) return full;
      return `${attribute}="${translateFa(value)}"`;
    });
  }).join('');
}

faPhrases.set('There you go.','بفرما.');
faPhrases.set('You found the secret.','راز رو پیدا کردی.');
faPhrases.set('Drag to bend space. Tap the skull to unleash it.','انگشتت رو بکش تا فضا خم بشه. جمجمه رو لمس کن تا رها بشه.');
faPhrases.set('Move to bend space. Click the skull to unleash it.','نشانگر رو حرکت بده تا فضا خم بشه. روی جمجمه بزن تا رها بشه.');
faPhrases.set('Text me “the void is nigh”','بهم پیام بده «the void is nigh»');

faPhrases.set("VOID space shooter","بازی فضایی VOID");
faPhrases.set("Score","امتیاز");
faPhrases.set("Best","رکورد");
faPhrases.set("Wave","موج");
faPhrases.set("Lives","جان");
faPhrases.set("Steer left","حرکت به چپ");
faPhrases.set("Steer right","حرکت به راست");
faPhrases.set("Drag to steer. Auto-fire is on. A/D or ←/→ on keyboard.","برای هدایت بکش. شلیک خودکاره. روی کیبورد A/D یا ←/→.");
faPhrases.set("Flight paused.","پرواز متوقف شد.");
faPhrases.set("Resume flight","ادامهٔ پرواز");
faPhrases.set("Flight results","نتیجهٔ پرواز");
faPhrases.set("This run","این دست");
faPhrases.set("Your high score","رکورد تو");
faPhrases.set("Text me “the void is nigh” ↗","بهم پیام بده «the void is nigh» ↗");
faPhrases.set("Fly again","دوباره پرواز کن");
faPhrases.set("Your best is saved on this browser.","رکوردت توی همین مرورگر ذخیره می‌شه.");
faPhrases.set("Tap the skull to launch. Drag to steer.","برای پرواز جمجمه رو لمس کن. برای هدایت بکش.");
faPhrases.set("Click the skull to launch. Steer with A/D or ←/→.","برای پرواز روی جمجمه بزن. با A/D یا ←/→ هدایت کن.");
faPhrases.set("Launch the skull ship","پرواز با سفینهٔ جمجمه");
