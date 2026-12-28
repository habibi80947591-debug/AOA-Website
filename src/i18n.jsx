import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const translations = {
  en: {
    home: 'Home', about: 'About AOA', communities: 'Communities', instagram: 'Instagram',
    joinWinter: 'Join Winter Classes', language: 'دری', heroEyebrow: 'Afghanistan Online Academy',
    heroTitle: 'A Center for Women’s Transformation',
    heroText: 'A learning community sharing knowledge, opening doors, and supporting Afghan girls through education and opportunity.',
    discover: 'Discover AOA', followInstagram: 'Follow us on Instagram',
    slideOne: 'Celebrating four years of learning and community', slideTwo: 'Bringing people together for a brighter future',
    freeLearning: 'Free learning', freeLearningText: 'Learning opportunities offered freely',
    supportive: 'Supportive network', supportiveText: 'A community built around shared growth',
    opportunities: 'Open opportunities', opportunitiesText: 'Knowledge, skills, and new possibilities',
    welcome: 'Welcome to AOA', homeSectionTitle: 'Knowledge can transform a life — and a community.',
    homeSectionText: 'AOA brings people together around a shared belief: every Afghan girl should have the chance to learn, develop her potential, and help shape her future.',
    learnMore: 'Learn more about our mission', learningFirst: 'Learning first', learningFirstText: 'Sharing educational resources and learning experiences.',
    stronger: 'Stronger together', strongerText: 'Connecting learners with supportive communities.',
    volunteer: 'Volunteer spirit', volunteerText: 'People contributing their time and knowledge.',
    roomGrow: 'Room to grow', roomGrowText: 'Encouraging confidence, skills, and ambition.',
    winterTitle: 'Winter Classes are coming soon.', winterText: 'Join the AOA Winter Classes WhatsApp group for class announcements and joining information.',
    winterButton: 'Join the Winter Class Group', stayConnected: 'Stay connected',
    communityTitle: 'Find your learning community.', communityText: 'Explore AOA’s WhatsApp channels and connect with topics and opportunities that matter to you.',
    officialChannel: 'Follow the official AOA WhatsApp channel for academy announcements and updates.',
    followAOA: 'Follow AOA', aboutEyebrow: 'About the academy', aboutTitle: 'A place where learning creates possibility.',
    aboutIntro: 'Afghanistan Online Academy (AOA) is a community initiative committed to making knowledge, learning, and opportunities more accessible to Afghan girls.',
    ourStory: 'Our story', storyTitle: 'Education should open doors for everyone.',
    storyOne: 'AOA brings together a team of people who freely share their time, skills, and knowledge to support Afghan girls. Its work is grounded in the belief that learning can strengthen confidence, expand choices, and help individuals contribute to their communities.',
    storyTwo: 'Through classes, educational information, and interest-based communities, the academy aims to create an encouraging environment where learners can connect, ask questions, and continue growing.',
    slogan: 'The academy’s guiding slogan is: “A Center for Women’s Transformation.”',
    founderTeam: 'Founder & team', founderTitle: 'A shared commitment to opportunity.',
    founderText: 'Mohammad Naeem Syawash is the founder of Afghanistan Online Academy. The academy’s work is supported by a volunteer-minded team that contributes time and knowledge to make learning resources and opportunities available to Afghan girls.',
    teamText: 'AOA values collaboration, generosity, and the idea that meaningful change is built when people work together in service of education.',
    meetCommunity: 'Meet the community', values: 'What guides us', valuesTitle: 'Our values, in action.',
    valuesText: 'A community shaped by generosity, inclusion, and a belief in the power of education.',
    accessible: 'Accessible learning', accessibleText: 'Sharing knowledge and learning opportunities without charging learners.',
    service: 'Volunteer service', serviceText: 'Contributing time, experience, and skills for the benefit of others.',
    empowerment: 'Women’s empowerment', empowermentText: 'Encouraging Afghan girls to build skills, confidence, and independence.',
    stayTouch: 'Stay in touch with AOA', whatsappTitle: 'Join our official WhatsApp channel.',
    whatsappText: 'Follow academy news, learning updates, and new opportunities.', followChannel: 'Follow channel',
    explore: 'Explore', connect: 'Connect', footerText: 'A Center for Women’s Transformation. Supporting Afghan girls through free learning, shared knowledge, and community.',
    footerNote: 'Educational opportunities and community initiatives for Afghan girls.', footerTag: 'Learning • Growth • Opportunity',
    jobs: 'Jobs & Scholarships', jobsText: 'Opportunities to learn about vacancies, scholarships, fellowships, and career growth.',
    trading: 'Trading Community', tradingText: 'A space to explore trading knowledge, market learning, and responsible financial education.',
    islamic: 'Islamic Community', islamicText: 'A community for sharing beneficial Islamic reminders, reflections, and learning resources.',
    medical: 'Medical Info', medicalText: 'Health and medical information shared for general awareness and educational purposes.',
    englishDev: 'English Developers', englishDevText: 'Build English communication skills and connect through technology and development topics.',
    mainChannel: 'AOA Main Channel', mainText: 'Follow academy announcements, learning updates, and the latest opportunities from AOA.',
    career: 'Career opportunities', learningCommunity: 'Learning community', faith: 'Faith & reflection',
    health: 'Health awareness', languageTech: 'Language & technology', officialUpdates: 'Official updates',
    exploreChannel: 'Explore channel'
  },
  fa: {
    home: 'صفحه اصلی', about: 'درباره آکادمی', communities: 'انجمن‌ها', instagram: 'اینستاگرام',
    joinWinter: 'اشتراک در صنف‌های زمستانی', language: 'English', heroEyebrow: 'آکادمی آنلاین افغانستان',
    heroTitle: 'کانونِ تغییر بانوان افغان',
    heroText: 'جامعه‌ای آموزشی برای شریک‌ساختن دانش، گشودن فرصت‌ها و حمایت از دختران افغانستان از راه آموزش و یادگیری.',
    discover: 'آشنایی با آکادمی', followInstagram: 'ما را در اینستاگرام دنبال کنید',
    slideOne: 'چهار سال آموزش، همدلی و رشد را تجلیل می‌کنیم', slideTwo: 'برای ساختن آینده‌ای روشن‌تر، در کنار هم',
    freeLearning: 'آموزش رایگان', freeLearningText: 'فرصت‌های آموزشی رایگان برای همه',
    supportive: 'شبکه پشتیبان', supportiveText: 'جامعه‌ای بر پایه رشد و همکاری',
    opportunities: 'فرصت‌های تازه', opportunitiesText: 'دانش، مهارت و چشم‌اندازهای نو',
    welcome: 'به آکادمی آنلاین افغانستان خوش آمدید', homeSectionTitle: 'دانش می‌تواند زندگی و جامعه را دگرگون سازد.',
    homeSectionText: 'آکادمی آنلاین افغانستان با این باور افراد را گردهم می‌آورد که هر دختر افغان باید فرصت آموزش، رشد استعدادها و سهم‌گیری در ساختن آینده خود را داشته باشد.',
    learnMore: 'بیشتر درباره مأموریت ما', learningFirst: 'آموزش در اولویت', learningFirstText: 'شریک‌ساختن منابع و تجربه‌های آموزشی.',
    stronger: 'باهم نیرومندتر', strongerText: 'پیوند دادن فراگیران با جوامع پشتیبان.',
    volunteer: 'روحیه داوطلبی', volunteerText: 'افرادی که وقت و دانش خود را وقف می‌کنند.',
    roomGrow: 'فرصت رشد', roomGrowText: 'تقویت اعتمادبه‌نفس، مهارت‌ها و انگیزه.',
    winterTitle: 'صنف‌های زمستانی به‌زودی آغاز می‌شود.', winterText: 'برای دریافت اطلاعیه‌ها و معلومات ثبت‌نام، به گروه واتساپ صنف‌های زمستانی آکادمی بپیوندید.',
    winterButton: 'پیوستن به گروه صنف زمستانی', stayConnected: 'با ما در ارتباط باشید',
    communityTitle: 'جامعه آموزشی خود را پیدا کنید.', communityText: 'کانال‌های واتساپ آکادمی را ببینید و با موضوعات و فرصت‌های مورد علاقه خود ارتباط بگیرید.',
    officialChannel: 'برای دریافت خبرها و اطلاعیه‌های آکادمی، کانال رسمی واتساپ را دنبال کنید.',
    followAOA: 'دنبال‌کردن آکادمی', aboutEyebrow: 'درباره آکادمی', aboutTitle: 'جایی که آموزش، فرصت می‌آفریند.',
    aboutIntro: 'آکادمی آنلاین افغانستان یک ابتکار اجتماعی است که برای دسترس‌پذیرساختن دانش، آموزش و فرصت‌ها برای دختران افغانستان فعالیت می‌کند.',
    ourStory: 'داستان ما', storyTitle: 'آموزش باید دروازه‌ها را به روی همه بگشاید.',
    storyOne: 'آکادمی آنلاین افغانستان گروهی از افراد را گردهم آورده است که داوطلبانه وقت، مهارت و دانش خود را برای حمایت از دختران افغانستان شریک می‌سازند. باور ما این است که آموزش می‌تواند اعتمادبه‌نفس را تقویت کند، انتخاب‌ها را گسترش دهد و زمینه سهم‌گیری افراد در جامعه را فراهم سازد.',
    storyTwo: 'این آکادمی از طریق صنف‌ها، معلومات آموزشی و انجمن‌های موضوعی می‌کوشد محیطی دلگرم‌کننده ایجاد کند تا فراگیران با یکدیگر ارتباط بگیرند، پرسش کنند و به رشد خود ادامه دهند.',
    slogan: 'شعار راهنمای آکادمی: «کانونِ تغییر بانوان افغان».',
    founderTeam: 'بنیان‌گذار و تیم', founderTitle: 'تعهد مشترک برای ایجاد فرصت‌ها.',
    founderText: 'محمد نعیم سیاوش بنیان‌گذار آکادمی آنلاین افغانستان است. فعالیت‌های آکادمی با پشتیبانی تیمی داوطلب انجام می‌شود که وقت و دانش خود را برای فراهم‌ساختن منابع و فرصت‌های آموزشی برای دختران افغانستان اختصاص می‌دهند.',
    teamText: 'آکادمی به همکاری، سخاوت و این باور ارزش می‌دهد که تغییر معنادار زمانی پدید می‌آید که افراد برای آموزش باهم کار کنند.',
    meetCommunity: 'آشنایی با جامعه ما', values: 'ارزش‌های راهنمای ما', valuesTitle: 'ارزش‌های ما در عمل.',
    valuesText: 'جامعه‌ای بر پایه سخاوت، فراگیری و باور به نیروی آموزش.',
    accessible: 'آموزش در دسترس', accessibleText: 'شریک‌ساختن دانش و فرصت‌های آموزشی بدون دریافت هزینه از فراگیران.',
    service: 'خدمت داوطلبانه', serviceText: 'اختصاص وقت، تجربه و مهارت برای سودرسانی به دیگران.',
    empowerment: 'توانمندسازی بانوان', empowermentText: 'تشویق دختران افغانستان به رشد مهارت، اعتمادبه‌نفس و استقلال.',
    stayTouch: 'با آکادمی در ارتباط باشید', whatsappTitle: 'به کانال رسمی واتساپ ما بپیوندید.',
    whatsappText: 'خبرها، تازه‌ترین برنامه‌های آموزشی و فرصت‌های جدید آکادمی را دنبال کنید.', followChannel: 'دنبال‌کردن کانال',
    explore: 'بخش‌ها', connect: 'ارتباط', footerText: 'کانونِ تغییر بانوان افغان؛ حمایت از دختران افغانستان از راه آموزش رایگان، دانش مشترک و همکاری اجتماعی.',
    footerNote: 'فرصت‌های آموزشی و ابتکارهای اجتماعی برای دختران افغانستان.', footerTag: 'آموزش • رشد • فرصت',
    jobs: 'کاریابی و بورسیه‌ها', jobsText: 'آگاهی از فرصت‌های کاری، بورسیه‌ها، برنامه‌های فلوشیپ و رشد شغلی.',
    trading: 'انجمن تجارت', tradingText: 'فضایی برای آشنایی با دانش تجارت، بازار و آموزش مسئولانه مالی.',
    islamic: 'انجمن اسلامی', islamicText: 'جامعه‌ای برای شریک‌ساختن یادآوری‌های اسلامی، اندیشه‌ها و منابع آموزشی مفید.',
    medical: 'معلومات صحی', medicalText: 'معلومات صحی و طبی برای آگاهی عمومی و اهداف آموزشی.',
    englishDev: 'انگلیسی و توسعه‌دهندگان', englishDevText: 'تقویت مهارت‌های ارتباطی انگلیسی و پیوند با موضوعات فناوری و توسعه.',
    mainChannel: 'کانال اصلی آکادمی', mainText: 'اطلاعیه‌ها، تازه‌های آموزشی و فرصت‌های جدید آکادمی را دنبال کنید.',
    career: 'فرصت‌های شغلی', learningCommunity: 'جامعه آموزشی', faith: 'باورها و اندیشه‌ها',
    health: 'آگاهی صحی', languageTech: 'زبان و فناوری', officialUpdates: 'اطلاعیه‌های رسمی',
    exploreChannel: 'مشاهده کانال'
  }
}

const LanguageContext = createContext(null)
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('aoa-language') === 'fa' ? 'fa' : 'en' }
    catch { return 'en' }
  })
  useEffect(() => {
    const direction = lang === 'fa' ? 'rtl' : 'ltr'
    try { localStorage.setItem('aoa-language', lang) } catch { /* Storage may be unavailable. */ }
    document.documentElement.lang = lang === 'fa' ? 'fa' : 'en'
    document.documentElement.dir = direction
  }, [lang])
  const value = useMemo(() => ({ lang, setLang, t: (key) => translations[lang][key] || translations.en[key] || key }), [lang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider')
  return value
}
