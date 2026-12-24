
// ---------- جابه‌جایی بین صفحات ----------
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
  document.getElementById("navigation").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("navigation").classList.toggle("open");
});

// ---------- محتوای جزوه مهندسی اجتماعی ----------
const chapters = [
  {
    title: "هدف جزوه",
    content: `
      <p>هدف این جزوه آشنایی با مهندسی اجتماعی و نقش آن در امنیت اطلاعات است.</p>
      <p>در این آموزش یاد می‌گیریم چگونه نشانه‌های فریب را تشخیص دهیم، اطلاعات را با دقت بررسی کنیم و از افراد و سازمان‌ها در برابر سوءاستفاده محافظت کنیم.</p>
      <ul>
        <li>شناخت مفهوم مهندسی اجتماعی</li>
        <li>آشنایی با تهدیدهای رایج</li>
        <li>یادگیری روش‌های پیشگیری و گزارش‌دهی</li>
        <li>تقویت فرهنگ امنیت در تیم</li>
      </ul>`
  },
  {
    title: "تعریف مهندسی اجتماعی",
    content: `
      <p>مهندسی اجتماعی به مجموعه‌ای از روش‌های فریب و تأثیرگذاری روانی گفته می‌شود که در آن فرد مهاجم تلاش می‌کند با سوءاستفاده از اعتماد، احساسات یا ناآگاهی دیگران به اطلاعات یا دسترسی غیرمجاز برسد.</p>
      <p>در این نوع تهدید، به‌جای تمرکز صرف بر ضعف فنی، رفتار و تصمیم انسان هدف قرار می‌گیرد.</p>
      <p><strong>نکته:</strong> آگاهی و بررسی درخواست‌های غیرمنتظره از مهم‌ترین راه‌های کاهش این خطر هستند.</p>`
  },
  {
    title: "چرا مهندسی اجتماعی مهم است؟",
    content: `
      <p>حتی سیستم‌های فنی قدرتمند نیز ممکن است در برابر تصمیم اشتباه یک کاربر آسیب‌پذیر شوند.</p>
      <ul>
        <li>ممکن است اطلاعات شخصی یا سازمانی افشا شود.</li>
        <li>اعتماد میان اعضای تیم آسیب ببیند.</li>
        <li>فعالیت‌های روزمره یک مجموعه مختل شود.</li>
        <li>هزینه‌های بازیابی و بررسی حادثه افزایش پیدا کند.</li>
      </ul>
      <p>به همین دلیل امنیت فقط به نرم‌افزار و تجهیزات وابسته نیست؛ رفتار آگاهانه افراد نیز اهمیت زیادی دارد.</p>`
  },
  {
    title: "عناصر اصلی مهندسی اجتماعی",
    content: `
      <p>در بسیاری از حوادث مهندسی اجتماعی، چند عامل انسانی و ارتباطی دیده می‌شود:</p>
      <ul>
        <li><strong>اعتماد:</strong> تکیه بیش از اندازه به هویت ادعاشده یک فرد.</li>
        <li><strong>عجله:</strong> ایجاد فشار زمانی برای جلوگیری از بررسی.</li>
        <li><strong>ترس:</strong> استفاده از نگرانی برای تأثیر بر تصمیم فرد.</li>
        <li><strong>کنجکاوی:</strong> تحریک فرد برای باز کردن محتوای ناشناس.</li>
        <li><strong>اقتدار:</strong> ادعای مقام یا جایگاه سازمانی.</li>
      </ul>
      <p>شناخت این عوامل به ما کمک می‌کند پیش از هر اقدام، مکث و بررسی کنیم.</p>`
  },
  {
    title: "چرخه مهندسی اجتماعی",
    content: `
      <p>برای شناخت و پیشگیری، می‌توان چرخه کلی یک تهدید را در چند مرحله بررسی کرد:</p>
      <ul>
        <li>زمینه‌سازی و جمع‌آوری اطلاعات عمومی</li>
        <li>ایجاد ارتباط یا درخواست مشکوک</li>
        <li>تلاش برای جلب اعتماد یا ایجاد فشار</li>
        <li>درخواست اطلاعات یا اقدام حساس</li>
        <li>احتمال سوءاستفاده از اطلاعات به‌دست‌آمده</li>
      </ul>
      <p>این مراحل برای شناخت خطر هستند؛ هدف آموزش، شناسایی و متوقف کردن درخواست مشکوک در همان مراحل اولیه است.</p>`
  },
  {
    title: "انواع رایج مهندسی اجتماعی",
    content: `
      <p>مهندسی اجتماعی شکل‌های مختلفی دارد. شناخت نام و نشانه‌های آن‌ها به تشخیص تهدید کمک می‌کند:</p>
      <ul>
        <li><strong>Phishing:</strong> پیام یا صفحه جعلی برای فریب کاربر.</li>
        <li><strong>Spear Phishing:</strong> پیام فریبنده متناسب با یک فرد یا گروه مشخص.</li>
        <li><strong>Whaling:</strong> هدف قرار دادن مدیران یا افراد دارای مسئولیت بالا.</li>
        <li><strong>Vishing:</strong> فریب از طریق تماس صوتی.</li>
        <li><strong>Smishing:</strong> فریب از طریق پیامک.</li>
        <li><strong>Baiting:</strong> استفاده از وعده یا محتوای وسوسه‌انگیز.</li>
        <li><strong>Tailgating:</strong> ورود غیرمجاز با سوءاستفاده از دسترسی دیگران.</li>
        <li><strong>Pretexting:</strong> استفاده از هویت یا داستان ساختگی.</li>
        <li><strong>Quid Pro Quo:</strong> وعده ارائه خدمت در برابر اطلاعات یا اقدام.</li>
        <li><strong>Impersonation:</strong> جعل هویت شخص یا سازمان.</li>
        <li><strong>Watering Hole:</strong> آلوده یا دستکاری شدن منبعی که گروهی از کاربران به آن مراجعه می‌کنند.</li>
        <li><strong>Deepfake:</strong> محتوای صوتی یا تصویری دستکاری‌شده برای جعل هویت.</li>
      </ul>
      <p>در تمام این موارد، درخواست‌های غیرمنتظره باید از مسیر رسمی بررسی شوند.</p>`
  },
  {
    title: "نشانه‌های هشدار",
    content: `
      <p>موارد زیر می‌توانند نشانه یک پیام یا درخواست مشکوک باشند:</p>
      <ul>
        <li>درخواست فوری و غیرمعمول برای اطلاعات محرمانه</li>
        <li>لینک یا فایل ناشناس</li>
        <li>آدرس فرستنده متفاوت از نشانی رسمی</li>
        <li>تهدید به مسدود شدن حساب یا ایجاد مشکل فوری</li>
        <li>درخواست رمز عبور یا کد تأیید</li>
        <li>تغییر ناگهانی اطلاعات پرداخت یا مقصد انتقال</li>
        <li>اصرار بر دور زدن روال‌های عادی سازمان</li>
      </ul>
      <p>در صورت مشاهده این نشانه‌ها، از پاسخ عجولانه خودداری کنید و موضوع را از راه رسمی بررسی کنید.</p>`
  },
  {
    title: "توانایی‌ها و مهارت‌های دفاعی",
    content: `
      <p>برای مقابله با مهندسی اجتماعی، اعضای تیم باید مهارت‌های زیر را تمرین کنند:</p>
      <ul>
        <li>تشخیص پیام و درخواست مشکوک</li>
        <li>بررسی هویت از طریق راه ارتباطی مستقل</li>
        <li>حفظ محرمانگی اطلاعات</li>
        <li>استفاده از رمزهای عبور قوی و تأیید چندمرحله‌ای</li>
        <li>گزارش سریع اتفاق‌های مشکوک</li>
        <li>بررسی صحت فایل‌ها و پیوندها پیش از استفاده</li>
      </ul>`
  },
  {
    title: "کنترل‌های دفاعی سازمانی",
    content: `
      <p>سازمان‌ها باید علاوه بر آموزش کارکنان، کنترل‌های مشخصی برای کاهش خطر داشته باشند:</p>
      <ul>
        <li>تأیید چندمرحله‌ای برای حساب‌های مهم</li>
        <li>محدود کردن دسترسی بر اساس نیاز کاری</li>
        <li>فرایند رسمی برای درخواست و تغییر اطلاعات حساس</li>
        <li>ثبت و بررسی رخدادهای امنیتی</li>
        <li>پشتیبان‌گیری منظم و محافظت از نسخه‌ها</li>
        <li>مسیر مشخص برای گزارش پیام‌ها و درخواست‌های مشکوک</li>
      </ul>`
  },
  {
    title: "برنامه آگاهی‌رسانی",
    content: `
      <p>آموزش امنیتی باید پیوسته، ساده و متناسب با مسئولیت افراد باشد.</p>
      <ul>
        <li>برگزاری جلسه‌های کوتاه آموزشی</li>
        <li>انتشار راهنمای تشخیص پیام‌های مشکوک</li>
        <li>آموزش نحوه گزارش حادثه</li>
        <li>مرور نمونه‌های آموزشی و بی‌خطر</li>
        <li>به‌روزرسانی آموزش‌ها با توجه به تهدیدهای جدید</li>
      </ul>
      <p>هدف آموزش، سرزنش افراد نیست؛ هدف ساختن محیطی است که همه بتوانند خطر را زودتر تشخیص دهند.</p>`
  },
  {
    title: "سنجه‌های ارزیابی",
    content: `
      <p>برای ارزیابی کیفیت برنامه امنیتی می‌توان چند شاخص را بررسی کرد:</p>
      <ul>
        <li>میزان مشارکت افراد در آموزش</li>
        <li>زمان لازم برای گزارش یک پیام مشکوک</li>
        <li>میزان آشنایی اعضا با روش‌های تأیید هویت</li>
        <li>تعداد خطاهای تکرارشونده در فرایندها</li>
        <li>کیفیت رسیدگی به گزارش‌ها</li>
      </ul>
      <p>این شاخص‌ها باید برای بهبود آموزش استفاده شوند، نه برای تحقیر یا تنبیه افراد.</p>`
  },
  {
    title: "چک‌لیست فردی",
    content: `
      <p>پیش از پاسخ به یک درخواست حساس، این موارد را بررسی کن:</p>
      <ul>
        <li>آیا فرستنده را از راه مستقل تأیید کرده‌ام؟</li>
        <li>آیا درخواست با روال معمول هماهنگ است؟</li>
        <li>آیا لینک یا فایل ناشناس است؟</li>
        <li>آیا از من رمز یا کد تأیید خواسته شده است؟</li>
        <li>آیا درخواست، فشار زمانی غیرعادی ایجاد می‌کند؟</li>
        <li>آیا می‌دانم درخواست مشکوک را به کجا گزارش کنم؟</li>
      </ul>`
  },
  {
    title: "چک‌لیست سازمانی",
    content: `
      <p>هر مجموعه برای آمادگی بهتر باید موارد زیر را بررسی کند:</p>
      <ul>
        <li>سیاست روشن برای حفاظت از اطلاعات دارد.</li>
        <li>کارکنان روش گزارش حادثه را می‌دانند.</li>
        <li>درخواست‌های حساس با تأیید مستقل بررسی می‌شوند.</li>
        <li>دسترسی‌ها به‌صورت دوره‌ای بازبینی می‌شوند.</li>
        <li>آموزش امنیتی به شکل منظم برگزار می‌شود.</li>
        <li>برنامه پاسخ‌گویی به رخداد وجود دارد.</li>
      </ul>`
  },
  {
    title: "آزمون و شبیه‌سازی مجاز",
    content: `
      <p>تمرین‌های آگاهی‌رسانی امنیتی فقط باید با مجوز روشن، محدوده مشخص و نظارت مسئولان انجام شوند.</p>
      <ul>
        <li>هدف و محدوده تمرین از قبل تعیین شود.</li>
        <li>اطلاعات واقعی و محرمانه افراد جمع‌آوری نشود.</li>
        <li>از جعل هویت یا ایجاد آسیب واقعی جلوگیری شود.</li>
        <li>نتایج به شکل گروهی و بدون تحقیر افراد بررسی شوند.</li>
        <li>پس از تمرین، آموزش اصلاحی ارائه شود.</li>
      </ul>
      <p>تمرین مسئولانه باید به افزایش آگاهی کمک کند، نه اینکه افراد را در معرض خطر قرار دهد.</p>`
  },
  {
    title: "واژه‌نامه",
    content: `
      <ul>
        <li><strong>Phishing:</strong> فریب از طریق پیام یا صفحه جعلی.</li>
        <li><strong>Authentication:</strong> احراز هویت.</li>
        <li><strong>MFA:</strong> تأیید هویت با چند عامل.</li>
        <li><strong>Credential:</strong> اطلاعات ورود مانند نام کاربری و رمز.</li>
        <li><strong>Incident:</strong> رخداد امنیتی.</li>
        <li><strong>Pretexting:</strong> استفاده از داستان یا هویت ساختگی.</li>
        <li><strong>Deepfake:</strong> محتوای مصنوعی یا دستکاری‌شده شبیه فرد واقعی.</li>
        <li><strong>Awareness:</strong> آگاهی‌رسانی و آموزش امنیتی.</li>
      </ul>`
  },
  {
    title: "جمع‌بندی",
    content: `
      <p>مهندسی اجتماعی نشان می‌دهد که امنیت فقط یک موضوع فنی نیست و رفتار انسان‌ها نیز نقش مهمی دارد.</p>
      <p>شناخت نشانه‌های هشدار، بررسی هویت، حفظ محرمانگی و گزارش به‌موقع می‌تواند احتمال موفقیت فریب را کاهش دهد.</p>
      <p><strong>پیام پایانی آرگوس:</strong> آگاه باش، بررسی کن و از اطلاعات محافظت کن.</p>
      <p>پایان جزوه اول — ARGOS ACADEMY</p>`
  }
];

// ---------- نمایش جزوه ----------
let currentChapter = 0;

function openLesson() {
  showPage("reader");
  renderChapter(0);
}

function renderChapter(index) {
  currentChapter = index;
  const chapter = chapters[index];

  document.getElementById("chapterCounter").textContent =
    `فصل ${index + 1} از ${chapters.length}`;

  const percent = Math.round(((index + 1) / chapters.length) * 100);
  document.getElementById("progressPercent").textContent = `${percent}٪`;
  document.getElementById("progressBar").style.width = `${percent}%`;

  document.getElementById("slideContent").innerHTML =
    `<h3>${index + 1}. ${chapter.title}</h3>${chapter.content}`;

  document.querySelectorAll(".chapter-item").forEach((item, i) => {
    item.classList.toggle("selected", i === index);
  });

  document.getElementById("prevChapter").disabled = index === 0;
  document.getElementById("nextChapter").textContent =
    index === chapters.length - 1 ? "پایان جزوه" : "فصل بعدی";
}

function buildChapterList() {
  const list = document.getElementById("chapterList");
  list.innerHTML = "";

  chapters.forEach((chapter, index) => {
    const button = document.createElement("button");
    button.className = "chapter-item";
    button.textContent = `${index + 1}. ${chapter.title}`;
    button.addEventListener("click", () => renderChapter(index));
    list.appendChild(button);
  });
}

document.getElementById("prevChapter").addEventListener("click", () => {
  if (currentChapter > 0) renderChapter(currentChapter - 1);
});

document.getElementById("nextChapter").addEventListener("click", () => {
  if (currentChapter < chapters.length - 1) {
    renderChapter(currentChapter + 1);
  } else {
    showPage("exam");
  }
});

buildChapterList();

// ---------- آزمون تستی ----------
const questions = [
  {
    q: "مهندسی اجتماعی بیشتر بر چه چیزی تکیه دارد؟",
    options: [
      "فقط خرابی سخت‌افزار",
      "فریب و تأثیرگذاری بر رفتار انسان",
      "افزایش سرعت اینترنت",
      "طراحی ظاهر وب‌سایت"
    ],
    answer: 1
  },
  {
    q: "Phishing چیست؟",
    options: [
      "روش پشتیبان‌گیری",
      "ابزار مدیریت شبکه",
      "فریب از طریق پیام یا صفحه جعلی",
      "روش رمزگذاری فایل"
    ],
    answer: 2
  },
  {
    q: "در صورت دریافت درخواست غیرمنتظره برای رمز عبور چه باید کرد؟",
    options: [
      "رمز را ارسال کنیم",
      "درخواست را از مسیر رسمی بررسی و گزارش کنیم",
      "آن را برای دیگران بفرستیم",
      "بدون بررسی روی لینک بزنیم"
    ],
    answer: 1
  },
  {
    q: "MFA به چه معناست؟",
    options: [
      "تأیید هویت چندمرحله‌ای",
      "افزایش حافظه",
      "مدیریت فایل",
      "ساخت حساب کاربری"
    ],
    answer: 0
  },
  {
    q: "کدام مورد می‌تواند نشانه پیام مشکوک باشد؟",
    options: [
      "درخواست عادی و قابل بررسی",
      "فشار زمانی غیرعادی برای ارائه اطلاعات",
      "ارتباط از مسیر رسمی",
      "آموزش امنیتی"
    ],
    answer: 1
  },
  {
    q: "Deepfake به چه چیزی اشاره دارد؟",
    options: [
      "نسخه پشتیبان",
      "شبکه خصوصی",
      "محتوای صوتی یا تصویری مصنوعی یا دستکاری‌شده",
      "نرم‌افزار حسابداری"
    ],
    answer: 2
  },
  {
    q: "هدف آموزش آگاهی‌رسانی امنیتی چیست؟",
    options: [
      "سرزنش کارکنان",
      "افزایش آگاهی و توانایی تشخیص خطر",
      "حذف همه حساب‌ها",
      "انتشار اطلاعات محرمانه"
    ],
    answer: 1
  },
  {
    q: "تمرین شبیه‌سازی امنیتی باید چگونه انجام شود؟",
    options: [
      "بدون اطلاع و مجوز",
      "با جمع‌آوری رمزهای واقعی",
      "با مجوز، محدوده روشن و بدون آسیب واقعی",
      "با انتشار اطلاعات افراد"
    ],
    answer: 2
  }
];

function buildQuiz() {
  const container = document.getElementById("quizQuestions");
  container.innerHTML = "";

  questions.forEach((question, index) => {
    const section = document.createElement("section");
    section.className = "question";

    const heading = document.createElement("h3");
    heading.textContent = `${index + 1}. ${question.q}`;
    section.appendChild(heading);

    question.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question-${index}`;
      radio.value = optionIndex;

      label.appendChild(radio);
      label.appendChild(document.createTextNode(option));
      section.appendChild(label);
    });

    container.appendChild(section);
  });
}

buildQuiz();

document.getElementById("submitExam").addEventListener("click", () => {
  let score = 0;
  let answered = 0;

  questions.forEach((question, index) => {
    const selected = document.querySelector(
      `input[name="question-${index}"]:checked`
    );

    if (selected) {
      answered++;
      if (Number(selected.value) === question.answer) score++;
    }
  });

  const result = document.getElementById("examResult");

  if (answered < questions.length) {
    result.textContent =
      `هنوز به ${questions.length - answered} سؤال پاسخ نداده‌ای. همه سؤال‌ها را تکمیل کن.`;
    return;
  }

  const percent = Math.round((score / questions.length) * 100);
  result.textContent =
    `نتیجه آزمون: ${score} از ${questions.length} پاسخ درست — ${percent}٪`;

  result.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("resetExam").addEventListener("click", () => {
  buildQuiz();
  document.getElementById("examResult").textContent = "";
  document.getElementById("writtenAnswer").value = "";
});
