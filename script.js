const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const themeToggle = document.getElementById("themeToggle");
const languageSelect = document.getElementById("languageSelect");
const cartCount = document.getElementById("cartCount");

const THEME_KEY = "pro_mirror_theme";
const LANGUAGE_KEY = "pro_mirror_language";
const CART_KEY = "pro_mirror_cart_count";

const translations = {
  zh: {
    nav_home: "首页",
    nav_product: "产品",
    nav_support: "支持",
    cat_bathroom: "浴室镜",
    cat_fullbody: "全身镜",
    cat_decorative: "装饰镜",
    cat_smart: "LED 智能镜",
    language_label: "语言",
    cart: "购物车",
    home_title: "高端镜面解决方案，打造质感空间",
    home_desc: "适配网页与手机浏览，帮助你快速筛选镜类产品并体验简易加入购物车流程。",
    home_cta: "浏览产品",
    product_categories: "产品分类",
    home_cat_desc_1: "注重日常梳妆、桌面摆放与防潮设计。",
    home_cat_desc_2: "满足穿搭检查与空间放大视觉效果。",
    home_cat_desc_3: "兼具墙面装饰美感和实用反射功能。",
    home_cat_desc_4: "科技体验与高级家居风格结合。",
    view_details: "查看详情",
    support_desc: "如需产品资料、报价或售后协助，请联系 Eric Foo。",
    contact_support: "联系支持",
    company_details: "公司信息",
    owner_line: "负责人：Eric Foo",
    social_media: "社交媒体",
    back_to_products: "返回产品列表",
    add_to_cart: "加入购物车",
    added_to_cart: "已加入",
    dark_mode: "深色模式",
    light_mode: "浅色模式",
    bathroom_title: "浴室镜",
    bathroom_desc: "精选适合浴室、梳妆台和书桌区域的镜款，兼顾防潮、比例与风格。",
    bathroom_item_1: "雾面木框浴室镜 60cm",
    bathroom_item_2: "圆角梳妆镜 55cm",
    bathroom_item_3: "极简书桌镜 45cm",
    bathroom_item_4: "防潮镜柜一体款 70cm",
    fullbody_title: "全身镜",
    fullbody_desc: "面向卧室、衣帽间和展示空间的高比例镜款，兼顾稳固结构和空间延展感。",
    fullbody_item_1: "极简黑框全身镜 160cm",
    fullbody_item_2: "木色落地镜 170cm",
    fullbody_item_3: "纤边轻奢立镜 165cm",
    fullbody_item_4: "防倾倒支架落地镜 155cm",
    decorative_title: "装饰镜",
    decorative_desc: "提供多种造型与边框材质，适合打造客厅、玄关及展示空间视觉焦点。",
    decorative_item_1: "弧形木框墙镜 70cm",
    decorative_item_2: "艺术不规则镜 68cm",
    decorative_item_3: "现代圆形墙镜 80cm",
    decorative_item_4: "复古金属边框镜 75cm",
    smart_title: "LED 智能镜",
    smart_desc: "提供智能交互与舒适照明体验，适合强调科技感和功能性的卫浴空间。",
    smart_item_1: "环形补光智能镜 70cm",
    smart_item_2: "触控除雾方镜 75cm",
    smart_item_3: "双光温 LED 智能镜 80cm",
    smart_item_4: "语音辅助智能镜 90cm",
  },
  en: {
    nav_home: "Home",
    nav_product: "Product",
    nav_support: "Support",
    cat_bathroom: "Bathroom Mirrors",
    cat_fullbody: "Full-Length Mirrors",
    cat_decorative: "Decorative Mirrors",
    cat_smart: "LED Smart Mirrors",
    language_label: "Language",
    cart: "Cart",
    home_title: "Premium Mirror Solutions For Refined Interiors",
    home_desc: "Built for desktop and mobile browsing with a simple add-to-cart experience.",
    home_cta: "Explore Products",
    product_categories: "Product Categories",
    home_cat_desc_1: "Ideal for daily vanity use with moisture-resistant design.",
    home_cat_desc_2: "Great for outfit checks and creating a wider visual space.",
    home_cat_desc_3: "Combines wall decor aesthetics with practical reflection.",
    home_cat_desc_4: "Technology-driven mirrors with premium furniture style.",
    view_details: "View Details",
    support_desc: "For product details, quotation, or after-sales support, contact Eric Foo.",
    contact_support: "Contact Support",
    company_details: "Company Details",
    owner_line: "Owner: Eric Foo",
    social_media: "Social Media",
    back_to_products: "Back to Product List",
    add_to_cart: "Add to Cart",
    added_to_cart: "Added",
    dark_mode: "Dark Mode",
    light_mode: "Bright Mode",
    bathroom_title: "Bathroom Mirrors",
    bathroom_desc: "Curated mirrors for bathrooms, vanity areas, and desks with balanced style and utility.",
    bathroom_item_1: "Matte Wood Bathroom Mirror 60cm",
    bathroom_item_2: "Rounded Vanity Mirror 55cm",
    bathroom_item_3: "Minimal Desk Mirror 45cm",
    bathroom_item_4: "Moisture-Proof Mirror Cabinet 70cm",
    fullbody_title: "Full-Length Mirrors",
    fullbody_desc: "Large-format mirrors for bedrooms, dressing areas, and display spaces.",
    fullbody_item_1: "Minimal Black Frame Mirror 160cm",
    fullbody_item_2: "Wood Tone Floor Mirror 170cm",
    fullbody_item_3: "Slim Luxury Standing Mirror 165cm",
    fullbody_item_4: "Anti-tip Support Mirror 155cm",
    decorative_title: "Decorative Mirrors",
    decorative_desc: "Designed to create visual focus in living rooms, hallways, and gallery corners.",
    decorative_item_1: "Arched Wood Frame Wall Mirror 70cm",
    decorative_item_2: "Artistic Irregular Mirror 68cm",
    decorative_item_3: "Modern Round Wall Mirror 80cm",
    decorative_item_4: "Vintage Metal Frame Mirror 75cm",
    smart_title: "LED Smart Mirrors",
    smart_desc: "Smart interaction and comfort lighting for modern bath spaces.",
    smart_item_1: "Ring-Light Smart Mirror 70cm",
    smart_item_2: "Touch Anti-fog Square Mirror 75cm",
    smart_item_3: "Dual-Temperature LED Smart Mirror 80cm",
    smart_item_4: "Voice-Assisted Smart Mirror 90cm",
  },
};

const getCurrentLanguage = () => localStorage.getItem(LANGUAGE_KEY) || "zh";

const renderThemeButton = () => {
  if (!themeToggle) return;
  const lang = getCurrentLanguage();
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? translations[lang].light_mode : translations[lang].dark_mode;
};

const applyTheme = (mode) => {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark", isDark);
  renderThemeButton();
};

const applyLanguage = (language) => {
  const pack = translations[language] || translations.zh;
  document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (pack[key]) {
      element.textContent = pack[key];
    }
  });
  renderThemeButton();
};

const savedTheme = localStorage.getItem(THEME_KEY) || "light";
const savedLanguage = localStorage.getItem(LANGUAGE_KEY) || "zh";
let totalCartItems = Number(localStorage.getItem(CART_KEY) || 0);

applyTheme(savedTheme);
applyLanguage(savedLanguage);

if (languageSelect) {
  languageSelect.value = savedLanguage;
  languageSelect.addEventListener("change", (event) => {
    const nextLanguage = event.target.value;
    localStorage.setItem(LANGUAGE_KEY, nextLanguage);
    applyLanguage(nextLanguage);
  });
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const darkModeEnabled = document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, darkModeEnabled ? "dark" : "light");
    renderThemeButton();
  });
}

if (cartCount) {
  cartCount.textContent = String(totalCartItems);
}

document.querySelectorAll(".add-cart-btn").forEach((button) => {
  button.addEventListener("click", () => {
    totalCartItems += 1;
    localStorage.setItem(CART_KEY, String(totalCartItems));
    if (cartCount) {
      cartCount.textContent = String(totalCartItems);
    }
    button.classList.add("added");
    const lang = localStorage.getItem(LANGUAGE_KEY) || "zh";
    button.textContent = lang === "en" ? translations.en.added_to_cart : translations.zh.added_to_cart;
    setTimeout(() => {
      button.classList.remove("added");
      button.textContent = lang === "en" ? translations.en.add_to_cart : translations.zh.add_to_cart;
    }, 900);
  });
});
