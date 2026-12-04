// Contact settings. Fill in to choose how the form delivers messages.
var CONTACT = { email: "youssef3brahim@gmail.com", whatsapp: "201033838648" };

var T = {
  en:{nav_about:"About",st1:"Services",st2:"Languages",st3:"Giza, Egypt",h_about:"About",
    about_lead:"Programming is my passion, and I love technology. I want programming to be easier and more open to beginners.",
    p1_t:"Passion",p1_d:"I enjoy writing code and I keep learning.",p2_t:"Technology",p2_d:"I love tech and work with the web and apps.",p3_t:"Clarity",p3_d:"I explain programming simply so beginners can follow.",skip:"Skip to content",nav_work:"What I do",nav_stack:"Stack",nav_contact:"Say hello",
    tag:"Web developer & designer · Giza, EG",
    lede:"I build websites and apps that feel clear and easy to use, and I like teaching programming in plain words so beginners can follow.",
    cta:"Start a conversation",cap:"Based in Giza",h_work:"What I do",
    s1_t:"Web design",s1_d:"Layouts, colour and type that make a page easy to read and hard to forget.",
    s2_t:"Web development",s2_d:"Websites coded from scratch with clean HTML, CSS and JavaScript, fast on any screen.",
    s3_t:"App programming",s3_d:"Apps designed and built from the first sketch to a working screen.",
    h_stack:"Languages I write",h_contact:"Say hello",contact_big:"Got an idea for a site or an app? Tell me about it.",
    f_name:"Your name",f_email:"Your email",f_msg:"Your message",f_email_btn:"Send by email",f_wa_btn:"Send on WhatsApp",top:"Back to top",visits:"visits",nav_tips:"Tips",h_process:"How I work",
    w1_t:"We talk",w1_d:"You tell me the idea, who it is for, and when you need it.",
    w2_t:"Plan",w2_d:"I send a short plan with the pages, the steps and the price before any code.",
    w3_t:"Build",w3_d:"I build it and send you a live link to try, so you watch it come together.",
    w4_t:"Hand over",w4_d:"You get the files and the logins, and I stay around for fixes after launch.",
    h_tools:"Tools I use",h_tips:"Tips & notes",tips_empty:"Short tips about programming will appear here.",wa_label:"Chat on WhatsApp",read_more:"Read the post →",
    ok_mail:"Opening your email app…",ok_wa:"Opening WhatsApp…",ok_tg:"Message copied. Paste it into the Telegram chat that just opened.",
    bad:"Please fill in every field with a valid email.",
    f_send_btn:"Send message",ok_sent:"Message sent. Thank you!",err_sent:"Could not send. Opening your email app instead…"},
  ar:{nav_about:"نبذة",st1:"خدمات",st2:"لغات",st3:"الجيزة، مصر",h_about:"نبذة عني",
    about_lead:"البرمجة شغفي، وأحب التكنولوجيا. أريد أن تصبح البرمجة أسهل وأقرب للمبتدئين.",
    p1_t:"الشغف",p1_d:"أستمتع بكتابة الكود وأتعلم دائمًا.",p2_t:"التكنولوجيا",p2_d:"أحب التقنية وأعمل في الويب والتطبيقات.",p3_t:"الوضوح",p3_d:"أشرح البرمجة ببساطة ليفهمها المبتدئون.",skip:"تخطَّ إلى المحتوى",nav_work:"ماذا أفعل",nav_stack:"أدواتي",nav_contact:"تواصل معي",
    tag:"مطوّر ومصمّم ويب · الجيزة، مصر",
    lede:"أبني مواقع وتطبيقات واضحة وسهلة الاستخدام، وأحب تبسيط البرمجة بكلام بسيط حتى يفهمها المبتدئون.",
    cta:"لنبدأ الحديث",cap:"من الجيزة",h_work:"ماذا أفعل",
    s1_t:"تصميم المواقع",s1_d:"تخطيط وألوان وخطوط تجعل الصفحة مريحة للقراءة وصعبة النسيان.",
    s2_t:"تطوير المواقع",s2_d:"مواقع مكتوبة من الصفر بـ HTML وCSS وJavaScript نظيفة، وتعمل بسرعة على أي شاشة.",
    s3_t:"برمجة التطبيقات",s3_d:"تطبيقات أصممها وأبنيها من أول رسمة حتى تصبح شاشة تعمل.",
    h_stack:"اللغات التي أكتب بها",h_contact:"تواصل معي",contact_big:"عندك فكرة لموقع أو تطبيق؟ احكِ لي عنها.",
    f_name:"اسمك",f_email:"بريدك الإلكتروني",f_msg:"رسالتك",f_email_btn:"أرسل بالبريد",f_wa_btn:"أرسل على واتساب",top:"إلى الأعلى",visits:"زيارة",nav_tips:"نصائح",h_process:"طريقة شغلي",
    w1_t:"نتكلم",w1_d:"تحكيلي الفكرة، ولمين، وعايزها إمتى.",
    w2_t:"خطة",w2_d:"أبعتلك خطة قصيرة بالصفحات والخطوات والسعر قبل أي كود.",
    w3_t:"تنفيذ",w3_d:"أبني الموقع وأبعتلك لينك تجربه، فتشوفه وهو بيكبر.",
    w4_t:"تسليم",w4_d:"تستلم الملفات والدخول، وأفضل موجود لأي تعديل بعد النشر.",
    h_tools:"أدوات بستخدمها",h_tips:"نصائح وملاحظات",tips_empty:"نصائح قصيرة عن البرمجة هتظهر هنا.",wa_label:"كلّمني على واتساب",read_more:"اقرأ المقال ←",
    ok_mail:"جارٍ فتح تطبيق البريد…",ok_wa:"جارٍ فتح واتساب…",ok_tg:"تم نسخ الرسالة. الصقها في محادثة تيليجرام التي فُتحت.",
    bad:"من فضلك املأ كل الحقول وأدخل بريدًا صحيحًا.",
    f_send_btn:"أرسل الرسالة",ok_sent:"تم إرسال رسالتك. شكرًا لك!",err_sent:"تعذّر الإرسال. جارٍ فتح تطبيق البريد بدلًا من ذلك…"}
};
var root = document.documentElement;
var lang = localStorage.getItem("lang") || ((navigator.language||"").slice(0,2) === "ar" ? "ar" : "en");
function setLang(l){
  lang = l; localStorage.setItem("lang", l); root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){ var v = T[l][el.dataset.i18n]; if (v) el.textContent = v; });
  document.querySelectorAll("[data-i18n-aria]").forEach(function(el){ var v = T[l][el.dataset.i18nAria]; if (v) el.setAttribute("aria-label", v); });
  document.getElementById("lang").textContent = l === "ar" ? "EN" : "AR";
  document.title = l === "ar" ? "يوسف إبراهيم | مطوّر ومصمّم ويب، الجيزة" : "Youssef Ebrahim | Web Developer & Designer, Giza";
}
function setTheme(t){ root.dataset.theme = t; localStorage.setItem("theme", t); }
setTheme(localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
setLang(lang);
document.getElementById("year").textContent = new Date().getFullYear();
function smooth(fn){
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(fn);
  else { fn(); document.body.classList.remove("fade-switch"); void document.body.offsetWidth; document.body.classList.add("fade-switch"); }
}
document.getElementById("lang").onclick = function(){ smooth(function(){ setLang(lang === "ar" ? "en" : "ar"); }); };
document.getElementById("theme").onclick = function(){ smooth(function(){ setTheme(root.dataset.theme === "dark" ? "light" : "dark"); }); };

// illustrations: normalise stroke length so they can draw themselves
document.querySelectorAll(".art .a-line,.art .a-stroke,.art .a-dot-stroke,.art .a-ink").forEach(function(el){ el.setAttribute("pathLength","1"); });

// glow follows the pointer (mouse) or finger (touch)
document.querySelectorAll(".tile").forEach(function(t){
  function move(e){ var r = t.getBoundingClientRect(); t.style.setProperty("--mx",(e.clientX-r.left)+"px"); t.style.setProperty("--my",(e.clientY-r.top)+"px"); t.classList.add("glow"); }
  t.addEventListener("pointermove", move);
  t.addEventListener("pointerdown", move);
  ["pointerleave","pointerup","pointercancel"].forEach(function(n){ t.addEventListener(n, function(){ t.classList.remove("glow"); }); });
});

var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }); },{threshold:.15});
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
var st = document.querySelector(".stack");
new IntersectionObserver(function(es,o){ if(es[0].isIntersecting){ st.classList.add("in"); o.disconnect(); } },{threshold:.2}).observe(st);

var via = "server";
document.querySelectorAll("#form [data-via]").forEach(function(b){ b.addEventListener("click", function(){ via = b.dataset.via; }); });
document.getElementById("form").addEventListener("submit", function(e){
  e.preventDefault();
  var f = e.target, s = document.getElementById("status");
  if (!f.checkValidity()){ f.reportValidity(); s.textContent = T[lang].bad; return; }
  var text = f.name.value + " (" + f.email.value + ")\n\n" + f.msg.value;
  function viaEmail(){
    s.textContent = T[lang].ok_mail;
    location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("Message from " + f.name.value) + "&body=" + encodeURIComponent(text);
  }
  if (via === "server"){
    if (f.website && f.website.value) return; // spam trap
    if (!window.sendToServer){ viaEmail(); return; }
    s.textContent = "…";
    window.sendToServer({ name: f.name.value, email: f.email.value, message: f.msg.value, lang: lang }).then(function(){
      s.textContent = T[lang].ok_sent; f.reset();
    }, function(){ s.textContent = T[lang].err_sent; setTimeout(viaEmail, 1200); });
  } else if (via === "whatsapp"){
    s.textContent = T[lang].ok_wa;
    window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  } else viaEmail();
});
