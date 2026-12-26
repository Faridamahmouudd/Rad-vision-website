import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Wrench,
  Phone,
  MapPin,
  ExternalLink,
  Search,
} from "lucide-react";

import "./App.css";

import logo from "./assets/rad-vision-logo.png";
import heroRadiology from "./assets/hero-radiology-new.png";

import plasticFilm from "./assets/products/plastic-film.png";
import glossyPaper from "./assets/products/glossy-paper.png";
import blueRollStanding from "./assets/products/blue-plastic-roll-standing.png";
import blueRollHorizontal from "./assets/products/blue-plastic-roll-horizontal.png";
import rcGlossyRollStanding from "./assets/products/rc-glossy-roll-standing.png";
import rcGlossyRollHorizontal from "./assets/products/rc-glossy-roll-horizontal.png";
import fashionColorInkFront from "./assets/products/fashioncolor-black-ink-front.jpg";
const fashionColorInkBack = fashionColorInkFront; // Use existing front image until back image is added
import epson103Front from "./assets/products/epson-103-black-front.png";
import epson103Back from "./assets/products/epson-103-black-back.png";
import epson869 from "./assets/products/epson-869r.jpg";
import huqPrinter from "./assets/products/huq-printer.jpg";
import huqFilm from "./assets/products/huq-thermal-film.jpg";
import sonyUpp from "./assets/products/sony-upp110s.jpg";
import skydent from "./assets/products/skydent-dental.png";
import fujiLaser from "./assets/products/fuji-laser.jpg";
import fujiDiht from "./assets/products/fuji-diht.png";
import xeroxC60 from "./assets/products/xerox-c60-c70.png";
import xerox78 from "./assets/products/xerox-78.png";
import acmaDeveloper from "./assets/products/acma-developer.png";

/* Plastic Film Gallery */
import plasticSizes from "./assets/products/plastic-film-sizes.png";
import plasticBlueSheets from "./assets/products/plastic-film-blue-sheets.png";
import plasticBlueCloseup from "./assets/products/plastic-film-blue-closeup.jpg";
import plasticBlueWhiteReal from "./assets/products/plastic-film-blue-white-real.png";
import plasticBlueOpen from "./assets/products/plastic-film-blue-open-box.png";
import plasticWhiteOpen from "./assets/products/plastic-film-white-open-box.png";

/* Glossy Paper Gallery */
import glossyA3 from "./assets/products/glossy-paper-a3.png";
import glossyA4 from "./assets/products/glossy-paper-a4.png";
import glossySheet from "./assets/products/glossy-paper-sheet.jpg";

/* New Product Galleries */
import fujiLaserDetail from "./assets/products/fuji-laser-detail.png";
import fujiDihtDetail1 from "./assets/products/fuji-diht-detail-1.jpg";
import fujiDihtDetail2 from "./assets/products/fuji-diht-detail-2.jpg";
import huqFilmDetail1 from "./assets/products/huq-film-detail-1.jpg";
import huqFilmDetail2 from "./assets/products/huq-film-detail-2.jpg";
import sonyUppDetail1 from "./assets/products/sony-upp-detail-1.jpg";
import sonyUppDetail2 from "./assets/products/sony-upp-detail-2.jpg";
import sonyUppDetail3 from "./assets/products/sony-upp-detail-3.jpg";
import sonyUppDetail4 from "./assets/products/sony-upp-detail-4.jpg";
import sonyUppDetail5 from "./assets/products/sony-upp-detail-5.jpg";
import skydentFilmImage from "./assets/products/skydent-film-detail.jpg";
import skydentXrayImage from "./assets/products/skydent-xray-detail.jpg";
import acmaAutomaticFixer from "./assets/products/acma-automatic-fixer.png";
import acmaManualFixer from "./assets/products/acma-manual-fixer.png";
import acmaManualDeveloper from "./assets/products/acma-manual-developer.png";
import fujiGreenFilm from "./assets/products/fuji-green-xray-film.png";
import fujiBlueFilm from "./assets/products/fuji-blue-xray-film.png";
/* Printer Galleries */
import epson869Detail1 from "./assets/products/epson-869r-detail-1.jpg";
import epson869Detail2 from "./assets/products/epson-869r-detail-2.jpg";
import huqPrinterDetail1 from "./assets/products/huq-printer-detail-1.jpg";
import huqPrinterDetail2 from "./assets/products/huq-printer-detail-2.jpg";
import huqPrinterDetail3 from "./assets/products/huq-printer-detail-3.jpg";
import huqPrinterDetail4 from "./assets/products/huq-printer-detail-4.jpg";
import xerox78Detail1 from "./assets/products/xerox-78-detail-1.jpg";
import xerox78Detail2 from "./assets/products/xerox-78-detail-2.jpg";
import xerox78Detail3 from "./assets/products/xerox-78-detail-3.jpg";
import xerox78Detail4 from "./assets/products/xerox-78-detail-4.jpg";
import xerox78Detail5 from "./assets/products/xerox-78-detail-5.jpg";
import xerox78Detail6 from "./assets/products/xerox-78-detail-6.jpg";
import epsonM5299 from "./assets/products/epson-wf-m5299.png";
import epsonM5299Detail from "./assets/products/epson-wf-m5299-detail.png";

// غيّري true إلى false لأي منتج أو طابعة عايزة تظهريها غير متوفرة.
// true = متوفر | false = غير متوفر حاليًا
const PRODUCT_AVAILABILITY = {
  "plastic-film-blue": true,
  "plastic-film-white": true,
  "glossy-paper": true,
  "blue-plastic-roll": true,
  "rc-glossy-roll": true,
  "fashioncolor-black-ink": true,
  "epson-103-black": true,
  "fuji-laser": true,
  "fuji-diht": true,
  "huq-film": true,
  "sony-upp": true,
  "skydent": true,
  "acma": false,
  "acma-auto-fixer": true,
  "acma-manual-fixer": true,
  "acma-manual-developer": true,
  "fuji-green": false,
  "fuji-blue": false,
  "epson-869r": true,
  "epson-wf-m5299": true,
  "huq-thermal": true,
  "xerox-c60-c70": true,
  "xerox-78": true,
};

const isItemAvailable = (id) => PRODUCT_AVAILABILITY[id] !== false;

function StockNotice({ isArabic }) {
  return (
    <div className="stock-unavailable-notice" role="status">
      {isArabic ? "غير متوفر حاليًا" : "Currently Out of Stock"}
    </div>
  );
}

// Independent prices for blue and white plastic medical films (EGP / 100-sheet box).
const plasticFilmVariants = {
  Blue: [
    { size: "A3", dimensions: "29.7 × 42 cm", price: 950 },
    { size: "A4", dimensions: "21 × 29.7 cm", price: 475 },
    { size: "8×10", dimensions: "20.3 × 25.4 cm", price: 425 },
    { size: "11×14", dimensions: "27.9 × 35.6 cm", price: 1000 },
    { size: "A3+", dimensions: "33 × 45 cm", price: 1150 },
    { size: "B4", dimensions: "25.7 × 36.4 cm", price: 750 },
    { size: "10×12", dimensions: "25.4 × 30.5 cm", price: 650 },
  ],
  White: [
    { size: "A3", dimensions: "29.7 × 42 cm", price: 900 },
    { size: "A4", dimensions: "21 × 29.7 cm", price: 450 },
    { size: "8×10", dimensions: "20.3 × 25.4 cm", price: 400 },
    { size: "11×14", dimensions: "27.9 × 35.6 cm", price: 800 },
    { size: "A3+", dimensions: "33 × 45 cm", price: 1150 },
    { size: "B4", dimensions: "25.7 × 36.4 cm", price: 700 },
    { size: "10×12", dimensions: "25.4 × 30.5 cm", price: 650 },
  ],
};

const glossyPaperVariants = [
  { size: "A3", weight: "180 GSM", price: 350 },
  { size: "A3", weight: "200 GSM", price: 380 },
  { size: "A3", weight: "230 GSM", price: 410 },
  { size: "A4", weight: "180 GSM", price: 170 },
  { size: "A4", weight: "200 GSM", price: 185 },
  { size: "A4", weight: "230 GSM", price: 210 },
];

const fujiLaserVariants = [
  { size: "8×10", price: 4200 },
  { size: "10×14", price: 7100 },
  { size: "14×17", price: 7100 },
];

const fujiDihtVariants = [
  { size: "8×10", price: 2350 },
  { size: "10×14", price: 3800 },
  { size: "14×17", price: 6200 },
];

const huqFilmSizes = ["8×10", "11×14", "14×17"];

const fujiConventionalVariants = [
  { size: "8×10", price: 1750 },
  { size: "18×24", price: 1650 },
  { size: "24×30", price: 2550 },
  { size: "30×40", price: 4300 },
  { size: "14×17", price: 5100 },
  { size: "14×14", price: 4200 },
];



const phoneCountries = [
  { nameAr: "مصر", nameEn: "Egypt", code: "+20" },
  { nameAr: "السعودية", nameEn: "Saudi Arabia", code: "+966" },
  { nameAr: "الإمارات", nameEn: "United Arab Emirates", code: "+971" },
  { nameAr: "الكويت", nameEn: "Kuwait", code: "+965" },
  { nameAr: "قطر", nameEn: "Qatar", code: "+974" },
  { nameAr: "البحرين", nameEn: "Bahrain", code: "+973" },
  { nameAr: "عُمان", nameEn: "Oman", code: "+968" },
  { nameAr: "الأردن", nameEn: "Jordan", code: "+962" },
  { nameAr: "ليبيا", nameEn: "Libya", code: "+218" },
  { nameAr: "السودان", nameEn: "Sudan", code: "+249" },
  { nameAr: "العراق", nameEn: "Iraq", code: "+964" },
  { nameAr: "لبنان", nameEn: "Lebanon", code: "+961" },
  { nameAr: "فلسطين", nameEn: "Palestine", code: "+970" },
  { nameAr: "اليمن", nameEn: "Yemen", code: "+967" },
  { nameAr: "الجزائر", nameEn: "Algeria", code: "+213" },
  { nameAr: "المغرب", nameEn: "Morocco", code: "+212" },
  { nameAr: "تونس", nameEn: "Tunisia", code: "+216" },
  { nameAr: "الولايات المتحدة", nameEn: "United States", code: "+1" },
  { nameAr: "المملكة المتحدة", nameEn: "United Kingdom", code: "+44" },
];


const normalizeSearchText = (value = "") =>
  String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[×x*]/g, "x")
    .replace(/[^a-z0-9\u0600-\u06FF+]+/g, " ")
    .trim();

const searchAliases = {
  "plastic-film-blue":
    "افلام بلاستيك ازرق للاشعة فيلم ازرق اشعة افلام طبية inkjet plastic medical imaging film blue film a3 a4 8x10 11x14 b4",
  "plastic-film-white":
    "افلام بلاستيك ابيض للاشعة فيلم ابيض اشعة افلام طبية inkjet plastic medical imaging film white film a3 a4 8x10 11x14 b4",
  "fashioncolor-black-ink": "حبر اسود ايبسون فاشون كلر لتر 1000 مل ink black epson fashioncolor fashion color 1 liter 1000ml",
  "epson-103-black": "حبر ايبسون اصلي اسود 103 70 مل epson original genuine black ink 103 70ml ecotank",
  "blue-plastic-roll": "رول رولات بلاستيك ازرق اشعة blue plastic medical film roll 14 inch 50 meter 14x17 11x14",
  "rc-glossy-roll": "رول جلوسي ابيض ار سي rc glossy white paper roll 14 inch 30 meter 14x17 11x14",
  "glossy-paper":
    "ورق جلوسي ورق glossy photo paper nour a3 a4 180 gsm 200 gsm 230 gsm",
  "fuji-laser":
    "فوجي ليزر افلام اشعة fuji laser film di hl medical imaging",
  "fuji-diht":
    "فوجي ثيرمال افلام اشعة fuji thermal dry imaging di ht",
  "huq-film":
    "افلام huq ثيرمال thermal film dry imaging",
  "sony-upp":
    "سوني رول سونار sony upp 110s ultrasound thermal paper",
  skydent:
    "سكاي دنت افلام اسنان skydent dental xray film",
  acma:
    "اكما مظهر اوتوماتيك احماض developer automatic chemicals",
  "acma-auto-fixer":
    "اكما مثبت اوتوماتيك fixer automatic chemicals",
  "acma-manual-fixer":
    "اكما مثبت مانيوال manual fixer chemicals",
  "acma-manual-developer":
    "اكما مظهر مانيوال manual developer chemicals",
  "fuji-green":
    "فوجي جرين افلام اشعة fuji green xray film",
  "fuji-blue":
    "فوجي بلو افلام اشعة fuji blue xray film",
  "epson-869r":
    "ابسون epson 869r برنتر طابعة افلام بلاستيك glossy paper target تقسيط",
  "epson-wf-m5299":
    "ابسون epson wf m5299 wf-m5299 m5299 برنتر طابعة ابيض واسود black white monochrome افلام بلاستيك plastic film ورق جلوسي glossy paper a4 8x10 كاش cash",
  "huq-thermal":
    "huq thermal printer برنتر طابعة ثيرمال افلام اشعة target تقسيط",
  "xerox-c60-c70":
    "زيروكس xerox c60 c70 برنتر طابعة glossy paper color black target",
  "xerox-78":
    "زيروكس xerox 7835 7845 7855 برنتر طابعة glossy paper color black target",
};

const detailHref = (type, id) =>
  `/${type === "printer" ? "t" : "p"}/${encodeURIComponent(id)}`;

const readDetailLocation = () => {
  const url = new URL(window.location.href);
  const match = url.pathname.match(/^\/(p|t)\/([^/]+?)\/?$/);
  if (match) {
    return {
      productId: match[1] === "p" ? match[2] : null,
      printerId: match[1] === "t" ? match[2] : null,
    };
  }
  return {
    productId: url.searchParams.get("product"),
    printerId: url.searchParams.get("printer"),
  };
};

const followDetailLink = (event, open) => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  open();
};

function App() {
  const [language, setLanguage] = useState("ar");
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedPrinter, setSelectedPrinter] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  const [plasticSize, setPlasticSize] = useState("A3");
  const [plasticColor, setPlasticColor] = useState("Blue");

  const [glossySize, setGlossySize] = useState("A3");
  const [glossyWeight, setGlossyWeight] = useState("180 GSM");
  const [fujiLaserSize, setFujiLaserSize] = useState("8×10");
  const [fujiDihtSize, setFujiDihtSize] = useState("8×10");
  const [huqFilmSize, setHuqFilmSize] = useState("8×10");
  const [catalogSize, setCatalogSize] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [cartNotice, setCartNotice] = useState(null);
  const cartNoticeTimer = useRef(null);

  const mergeItemIntoCart = (newItem) => {
    if (!isItemAvailable(newItem.productId)) {
      alert(isArabic ? "هذا المنتج غير متوفر حاليًا." : "This item is currently out of stock.");
      return false;
    }
    setCart((current) => {
      const sameIndex = current.findIndex((item) =>
        item.productId === newItem.productId &&
        (item.size || "") === (newItem.size || "") &&
        (item.color || "") === (newItem.color || "") &&
        (item.weight || "") === (newItem.weight || "") &&
        (item.dimensions || "") === (newItem.dimensions || "")
      );

      if (sameIndex === -1) {
        return [...current, newItem];
      }

      return current.map((item, index) =>
        index === sameIndex
          ? { ...item, quantity: item.quantity + newItem.quantity }
          : item
      );
    });
  };

  const showCartNotice = (productName, type = "added") => {
    setCartNotice({ productName, type });
    if (cartNoticeTimer.current) clearTimeout(cartNoticeTimer.current);
    cartNoticeTimer.current = setTimeout(() => setCartNotice(null), 2400);
  };


  const isArabic = language === "ar";

  const products = [
    {
      id: "plastic-film-blue",
      inStock: isItemAvailable("plastic-film-blue"),
      image: plasticBlueOpen,
      category: isArabic ? "أفلام طبية" : "Medical Films",
      name: isArabic ? "أفلام بلاستيك أزرق للأشعة" : "Blue Plastic Medical Imaging Film",
      description: isArabic
        ? "أفلام طباعة طبية بالقاعدة الزرقاء، 100 ورقة في العبوة."
        : "Blue-base medical inkjet film, 100 sheets per box.",
      priceFrom: 425,
    },
    {
      id: "plastic-film-white",
      inStock: isItemAvailable("plastic-film-white"),
      image: plasticWhiteOpen,
      category: isArabic ? "أفلام طبية" : "Medical Films",
      name: isArabic ? "أفلام بلاستيك أبيض للأشعة" : "White Plastic Medical Imaging Film",
      description: isArabic
        ? "أفلام طباعة طبية بالقاعدة البيضاء، 100 ورقة في العبوة."
        : "White-base medical inkjet film, 100 sheets per box.",
      priceFrom: 400,
    },
    {
      id: "fashioncolor-black-ink",
      inStock: isItemAvailable("fashioncolor-black-ink"),
      image: fashionColorInkFront,
      category: isArabic ? "أحبار الطابعات" : "Printer Inks",
      name: isArabic ? "حبر فاشون كلر أسود لطابعات إبسون – 1 لتر" : "Fashion Color Black Ink for Epson – 1 Liter",
      description: isArabic ? "حبر Inkjet أسود لطابعات إبسون، عبوة 1000 مل." : "Black inkjet ink for Epson printers, 1000 ml bottle.",
      priceFrom: 700,
    },
    {
      id: "epson-103-black",
      inStock: isItemAvailable("epson-103-black"),
      image: epson103Front,
      category: isArabic ? "أحبار الطابعات" : "Printer Inks",
      name: isArabic ? "حبر إبسون 103 أصلي أسود – 70 مل" : "Epson 103 Original Black Ink – 70 ml",
      description: isArabic ? "حبر إبسون EcoTank أصلي، لون أسود، عبوة 70 مل." : "Genuine Epson EcoTank black ink, 70 ml bottle.",
      priceFrom: 500,
    },
    {
      id: "glossy-paper",
      inStock: isItemAvailable("glossy-paper"),
      image: glossyPaper,
      category: isArabic ? "ورق جلوسي" : "Glossy Paper",
      name: isArabic
        ? "NOUR ورق جلوسي"
        : "NOUR Glossy Photo Paper",
      description: isArabic
        ? "متوفر A3 وA4 بأوزان متعددة."
        : "Available in A3 & A4 with multiple paper weights.",
      priceFrom: 170,
    },
    {
      id: "blue-plastic-roll",
      inStock: isItemAvailable("blue-plastic-roll"),
      image: blueRollHorizontal,
      category: isArabic ? "رولات بلاستيك" : "Plastic Film Rolls",
      name: isArabic ? "رول بلاستيك أزرق للأشعة – 14 بوصة × 50 متر" : "Blue Plastic Medical Film Roll – 14 in × 50 m",
      description: isArabic ? "ينتج 124 فيلم مقاس 14×17 أو حوالي 191 فيلم مقاس 11×14." : "Yields 124 sheets at 14×17 or approximately 191 sheets at 11×14.",
      priceFrom: 2000,
    },
    {
      id: "rc-glossy-roll",
      inStock: isItemAvailable("rc-glossy-roll"),
      image: rcGlossyRollStanding,
      category: isArabic ? "رولات ورق جلوسي" : "Glossy Paper Rolls",
      name: isArabic ? "رول ورق جلوسي أبيض RC – 14 بوصة × 30 متر" : "RC White Glossy Paper Roll – 14 in × 30 m",
      description: isArabic
        ? "رول RC جلوسي أبيض، ينتج حوالي 71 فيلم 14×17 أو 100 فيلم 11×14."
        : "White RC glossy roll; yields approximately 71 sheets of 14×17 or 100 sheets of 11×14.",
      priceFrom: 500,
    },
    {
      id: "fuji-laser",
      inStock: isItemAvailable("fuji-laser"),
      image: fujiLaser,
      category: isArabic ? "أفلام فوجي" : "Fuji Films",
      name: "FUJIFILM DI-HL",
      description: isArabic
        ? "أفلام فوجي ليزر للطباعة الطبية."
        : "Professional Fuji laser medical imaging film.",
      priceFrom: 4200,
    },
    {
      id: "fuji-diht",
      inStock: isItemAvailable("fuji-diht"),
      image: fujiDiht,
      category: isArabic ? "أفلام فوجي" : "Fuji Films",
      name: "FUJIFILM DI-HT",
      description: isArabic
        ? "أفلام فوجي ثيرمال Dry Imaging."
        : "Fuji thermal dry medical imaging film.",
      priceFrom: 2350,
    },
    {
      id: "huq-film",
      inStock: isItemAvailable("huq-film"),
      image: huqFilm,
      category: isArabic ? "أفلام ثيرمال" : "Thermal Films",
      name: "HUQ Thermal Film",
      description: isArabic
        ? "أفلام ثيرمال لطابعات HUQ الطبية."
        : "Thermal medical films for HUQ imaging printers — price on request.",
      requestPrice: true,
    },
    {
      id: "sony-upp",
      inStock: isItemAvailable("sony-upp"),
      image: sonyUpp,
      category: isArabic ? "مستلزمات السونار" : "Ultrasound Media",
      name: "Sony UPP-110S",
      description: isArabic
        ? "رول طباعة حراري للسونار 110mm × 20m."
        : "Original Japanese Sony UPP-110S ultrasound thermal print media, 110mm × 20m.",
      priceFrom: 400,
    },
    {
      id: "skydent",
      inStock: isItemAvailable("skydent"),
      image: skydent,
      category: isArabic ? "أفلام أسنان" : "Dental Imaging",
      name: "SKYDENT Dental Film",
      description: isArabic
        ? "أفلام أشعة أسنان SKYDENT Speed D، مقاس Size 2."
        : "SKYDENT Speed D dental X-ray film, Size 2.",
      priceFrom: 1550,
    },
    {
      id: "acma",
      inStock: isItemAvailable("acma"),
      image: acmaDeveloper,
      category: isArabic ? "أحماض ومحاليل" : "Chemicals",
      name: "ACMA Automatic Developer",
      description: isArabic
        ? "أحماض أكما أوتوماتيك - مظهر. الكرتونة 2 جركن."
        : "ACMA automatic X-ray developer. Carton contains 2 jerrycans.",
      priceFrom: 2750,
    },
    {
      id: "acma-auto-fixer",
      inStock: isItemAvailable("acma-auto-fixer"),
      image: acmaAutomaticFixer,
      category: isArabic ? "أحماض ومحاليل" : "Chemicals",
      name: "ACMA Automatic Fixer",
      description: isArabic ? "مثبت أوتوماتيك أكما. الكرتونة 2 جركن." : "ACMA automatic fixer. Carton contains 2 jerrycans.",
      priceFrom: 1750,
    },
    {
      id: "acma-manual-fixer",
      inStock: isItemAvailable("acma-manual-fixer"),
      image: acmaManualFixer,
      category: isArabic ? "أحماض ومحاليل" : "Chemicals",
      name: "ACMA Manual Fixer",
      description: isArabic ? "مثبت أكما مانيوال. الكرتونة 2 جركن." : "ACMA manual fixer. Carton contains 2 jerrycans.",
      priceFrom: 1500,
    },
    {
      id: "acma-manual-developer",
      inStock: isItemAvailable("acma-manual-developer"),
      image: acmaManualDeveloper,
      category: isArabic ? "أحماض ومحاليل" : "Chemicals",
      name: "ACMA Manual Developer",
      description: isArabic ? "مظهر أكما مانيوال، جركن 4 لتر يعمل 20 لتر." : "ACMA manual developer, 4 L concentrate makes 20 L.",
      priceFrom: 2200,
    },
    {
      id: "fuji-green",
      inStock: isItemAvailable("fuji-green"),
      image: fujiGreenFilm,
      category: isArabic ? "أفلام أشعة" : "X-Ray Films",
      name: "FUJIFILM Green X-Ray Film",
      description: isArabic ? "أفلام أشعة فوجي جرين. 100 فيلم بالعلبة." : "FUJIFILM Green X-ray film. 100 films per box.",
      priceFrom: 1650,
    },
    {
      id: "fuji-blue",
      inStock: isItemAvailable("fuji-blue"),
      image: fujiBlueFilm,
      category: isArabic ? "أفلام أشعة" : "X-Ray Films",
      name: "FUJIFILM Blue X-Ray Film",
      description: isArabic ? "أفلام أشعة فوجي بلو. 100 فيلم بالعلبة." : "FUJIFILM Blue X-ray film. 100 films per box.",
      priceFrom: 1650,
    },
  ];

  const printers = [
    {
      id: "epson-869r",
      inStock: isItemAvailable("epson-869r"),
      image: epson869,
      gallery: [epson869, epson869Detail1, epson869Detail2],
      name: "Epson 869R",
      type: isArabic ? "طابعة طبية احترافية" : "Professional Medical Imaging Printer",
      availability: isArabic
        ? ["متاحة للبيع", "متاحة بنظام Target", "متاحة بالتقسيط"]
        : ["Available for sale", "Available with Target System", "Installment plans available"],
      features: isArabic
        ? [
            "استيراد خارج",
            "4 درج",
            "دقة طباعة تصل إلى 4800 × 1200 DPI",
            "تطبع أفلام الأشعة البلاستيك Blue Film & White Film",
            "تطبع على Glossy Paper",
            "نظام Target يشمل الأحبار والصيانة وجميع قطع الغيار",
          ]
        : [
            "Imported unit",
            "4 paper trays",
            "Print resolution up to 4800 × 1200 DPI",
            "Prints Blue Film & White Film",
            "Supports Glossy Paper",
            "Target System includes inks, maintenance and spare parts",
          ],
      sizes: ["8×10", "A4", "A3", "11×14", "A3+"],
      media: "Blue Film • White Film • Glossy Paper",
      systems: isArabic ? "بيع • Target • تقسيط" : "Sale • Target • Installments",
      quoteOptions: isArabic
        ? ["شراء مباشر", "نظام Target", "تقسيط"]
        : ["Direct Purchase", "Target System", "Installments"],
    },
    {
      id: "epson-wf-m5299",
      inStock: isItemAvailable("epson-wf-m5299"),
      image: epsonM5299,
      gallery: [epsonM5299, epsonM5299Detail],
      name: "Epson WF-M5299",
      type: isArabic
        ? "طابعة طبية أبيض وأسود"
        : "Monochrome Medical Imaging Printer",
      availability: isArabic
        ? ["متاحة للبيع"]
        : ["Available for cash purchase only"],
      features: isArabic
        ? [
            "طباعة أبيض وأسود فقط",
            "تطبع أفلام البلاستيك الطبية بجودة عالية جدًا",
            "تطبع على ورق Glossy بجودة عالية جدًا",
            "تطبع مقاس 8×10 و A4",
            "أقصى مقاس للطباعة A4",
          ]
        : [
            "Black & white printing only",
            "High-quality printing on plastic medical imaging film",
            "High-quality printing on glossy paper",
            "Supports 8×10 and A4",
            "Maximum print size: A4",
          ],
      sizes: ["8×10", "A4"],
      media: isArabic
        ? "أفلام بلاستيك طبية • ورق Glossy"
        : "Plastic Medical Imaging Film • Glossy Paper",
      systems: isArabic ? "شراء كاش فقط" : "Cash Purchase Only",
      quoteOptions: [],
      cashOnly: true,
      price: 10000
      ,
    },
    {
      id: "huq-thermal",
      inStock: isItemAvailable("huq-thermal"),
      image: huqPrinter,
      gallery: [huqPrinter, huqPrinterDetail1, huqPrinterDetail2, huqPrinterDetail3, huqPrinterDetail4],
      name: "HUQ Thermal Printer",
      type: isArabic ? "طابعة أفلام أشعة Thermal" : "Thermal Medical Film Printer",
      availability: isArabic
        ? ["متاحة جديدة", "متاحة مستعملة كسر زيرو", "متاحة للبيع", "متاحة بنظام Target", "تقسيط بدون مقدم"]
        : ["Available new", "Available nearly-new used", "Available for sale", "Available with Target System", "Installments with no down payment"],
      features: isArabic
        ? [
            "تكلفة أفلام أقل مقارنة بمعظم طابعات الأشعة Thermal في السوق",
            "جودة طباعة ثابتة وواضحة",
            "سرعة في الأداء واعتمادية عالية",
            "2 درج",
            "دقة 320 dpi",
            "ضمان سنة + صيانة ودعم فني",
            "الطابعة مجانًا مقابل Target أفلام شهري",
          ]
        : [
            "Lower film cost compared with many thermal imaging printers",
            "Consistent and clear print quality",
            "Fast performance and high reliability",
            "2 trays",
            "320 dpi resolution",
            "1-year warranty + maintenance and technical support",
            "Printer available free with an agreed monthly film target",
          ],
      sizes: ["8×10", "11×14", "14×17"],
      media: "HUQ Thermal Film",
      systems: isArabic ? "بيع • Target • تقسيط بدون مقدم" : "Sale • Target • No-down-payment installments",
      quoteOptions: isArabic
        ? ["شراء مباشر", "نظام Target", "تقسيط بدون مقدم"]
        : ["Direct Purchase", "Target System", "Installments with No Down Payment"],
    },
    {
      id: "xerox-c60-c70",
      inStock: isItemAvailable("xerox-c60-c70"),
      image: xeroxC60,
      gallery: [xeroxC60],
      name: "Xerox C60 / C70",
      type: isArabic ? "طابعة إنتاج احترافية" : "Professional Production Printer",
      availability: isArabic
        ? ["متاحة بنظام Target"]
        : ["Available with Target System"],
      features: isArabic
        ? [
            "طباعة أشعة Color & Black",
            "نوع الورق: Glossy Paper",
            "متاحة بنظام Target شامل الأحبار والصيانة وقطع الغيار طوال فترة التعاقد.",
          ]
        : [
            "Color & Black medical imaging printing",
            "Media: Glossy Paper",
            "Target System includes inks, maintenance and spare parts throughout the contract period.",
          ],
      sizes: ["A4", "A3", "A3+"],
      media: "Glossy Paper",
      systems: isArabic ? "نظام Target" : "Target System",
      quoteOptions: isArabic ? ["نظام Target"] : ["Target System"],
    },
    {
      id: "xerox-78",
      inStock: isItemAvailable("xerox-78"),
      image: xerox78,
      gallery: [xerox78, xerox78Detail1, xerox78Detail2, xerox78Detail3, xerox78Detail4, xerox78Detail5, xerox78Detail6],
      name: "Xerox 7835 / 7845 / 7855",
      type: isArabic ? "طابعة أشعة Color & Black" : "Color & Black Medical Imaging Printer",
      availability: isArabic
        ? ["متاحة بنظام Target"]
        : ["Available with Target System"],
      features: isArabic
        ? [
            "طباعة أشعة Color & Black",
            "نوع الورق: Glossy Paper",
            "متاحة بنظام Target شامل الأحبار والصيانة وقطع الغيار طوال فترة التعاقد.",
          ]
        : [
            "Color & Black medical imaging printing",
            "Media: Glossy Paper",
            "Target System includes inks, maintenance and spare parts throughout the contract period.",
          ],
      sizes: ["A4", "A3"],
      media: "Glossy Paper",
      systems: isArabic ? "نظام Target" : "Target System",
      quoteOptions: isArabic ? ["نظام Target"] : ["Target System"],
    },
  ];

  const plasticGallery = plasticColor === "Blue"
    ? [plasticBlueOpen, plasticBlueSheets, plasticBlueCloseup, plasticSizes, plasticBlueWhiteReal]
    : [plasticWhiteOpen, plasticSizes, plasticBlueWhiteReal];

  const glossyGallery = [glossyA3, glossyA4, glossySheet];
  const fujiLaserGallery = [fujiLaser, fujiLaserDetail];
  const fujiDihtGallery = [fujiDiht, fujiDihtDetail1, fujiDihtDetail2];
  const huqFilmGallery = [huqFilm, huqFilmDetail1, huqFilmDetail2];
  const sonyUppGallery = [sonyUpp, sonyUppDetail1, sonyUppDetail2, sonyUppDetail3, sonyUppDetail4, sonyUppDetail5];

  const catalogProducts = {
    "blue-plastic-roll": {
      name: isArabic ? "رول بلاستيك أزرق للأشعة" : "Blue Plastic Medical Film Roll",
      category: isArabic ? "رولات بلاستيك" : "PLASTIC FILM ROLLS",
      gallery: [blueRollHorizontal, blueRollStanding],
      variants: [{ size: isArabic ? "عرض 14 بوصة × طول 50 متر" : "14 in Width × 50 m Length", price: 2000 }],
      features: isArabic
        ? ["النوع: بلاستيك أزرق", "العرض: 14 بوصة", "الطول: 50 متر", "ينتج 124 فيلم مقاس 14×17", "ينتج حوالي 191 فيلم مقاس 11×14"]
        : ["Type: Blue Plastic Film", "Width: 14 inches", "Length: 50 meters", "124 sheets at 14×17", "Approximately 191 sheets at 11×14"],
      details: ["Blue Plastic Film", "14 in × 50 m", "124 × 14×17 / 191 × 11×14", "EGP 2000 / Roll"],
    },
    "rc-glossy-roll": {
      name: isArabic ? "رول ورق جلوسي أبيض RC" : "RC White Glossy Photo Paper Roll",
      category: isArabic ? "رولات ورق جلوسي" : "GLOSSY PAPER ROLLS",
      gallery: [rcGlossyRollStanding, rcGlossyRollHorizontal],
      variants: [{ size: isArabic ? "عرض 14 بوصة × طول 30 متر" : "14 in Width × 30 m Length", price: 500 }],
      features: isArabic
        ? ["النوع: RC جلوسي أبيض", "العرض: 14 بوصة", "الطول: 30 متر", "ينتج حوالي 71 فيلم مقاس 14×17", "ينتج حوالي 100 فيلم مقاس 11×14"]
        : ["Type: White RC Glossy", "Width: 14 inches", "Length: 30 meters", "Approximately 71 sheets at 14×17", "Approximately 100 sheets at 11×14"],
      details: ["White RC Glossy", "14 in × 30 m", "71 × 14×17 / 100 × 11×14", "EGP 500 / Roll"],
    },
    "epson-103-black": {
      name: isArabic ? "حبر إبسون 103 أصلي أسود" : "Epson 103 Original Black Ink",
      category: isArabic ? "أحبار الطابعات" : "PRINTER INK",
      gallery: [epson103Front, epson103Back],
      variants: [{ size: isArabic ? "عبوة 70 مل" : "70 ml Bottle", price: 500 }],
      features: isArabic ? ["العلامة التجارية: Epson", "حبر أصلي", "اللون: أسود", "السعة: 70 مل", "سلسلة 103 لطابعات EcoTank المتوافقة"] : ["Brand: Epson", "Genuine Epson ink", "Color: Black", "Volume: 70 ml", "103 series for compatible EcoTank printers"],
      details: ["Epson 103", "Original Black Ink", "70 ml", "EGP 500"],
    },
    "fashioncolor-black-ink": {
      name: isArabic ? "حبر فاشون كلر أسود لطابعات إبسون" : "Fashion Color Black Ink for Epson Printers",
      category: isArabic ? "أحبار الطابعات" : "PRINTER INK",
      gallery: [fashionColorInkFront, fashionColorInkBack],
      variants: [{ size: isArabic ? "عبوة 1000 مل (1 لتر)" : "1000 ml (1 Liter) Bottle", price: 700 }],
      features: isArabic ? ["العلامة التجارية: فاشون كلر", "اللون: أسود", "السعة: 1000 مل (1 لتر)", "لطابعات إبسون النافثة للحبر"] : ["Brand: Fashion Color", "Color: Black", "Volume: 1000 ml (1 Liter)", "For Epson inkjet printers"],
      details: ["Fashion Color", "Black Inkjet Ink", "1000 ml / 1 Liter", "EGP 700"],
    },
    skydent: {
      name: "SKYDENT Dental Film",
      category: isArabic ? "أفلام أسنان" : "DENTAL X-RAY FILM",
      gallery: [skydent, skydentFilmImage, skydentXrayImage],
      variants: [{ size: "Size 2 • 3 × 4 cm", price: 1550 }],
      features: isArabic ? ["Speed D", "100 فيلم في العلبة", "المقاس 3 × 4 cm (Size 2)"] : ["Speed D", "100 films per box", "3 × 4 cm (Size 2)"],
      details: ["Dental X-Ray Film", "100 Films / Box", "Speed D", "Size 2 • 3 × 4 cm"],
    },
    acma: {
      name: "ACMA Automatic Developer",
      category: isArabic ? "أحماض ومحاليل" : "X-RAY CHEMICALS",
      gallery: [acmaDeveloper],
      variants: [{ size: isArabic ? "كرتونة" : "Carton", price: 2750 }],
      features: isArabic ? ["مظهر أوتوماتيك", "الكرتونة 2 جركن"] : ["Automatic Developer", "Carton: 2 jerrycans"],
      details: ["Automatic X-Ray Developer", "2 Jerrycans / Carton", "2,200 EGP / Carton", "ACMA"],
    },
    "acma-auto-fixer": {
      name: "ACMA Automatic Fixer",
      category: isArabic ? "أحماض ومحاليل" : "X-RAY CHEMICALS",
      gallery: [acmaAutomaticFixer],
      variants: [{ size: isArabic ? "كرتونة" : "Carton", price: 1750 }],
      features: isArabic ? ["مثبت أوتوماتيك", "الكرتونة 2 جركن"] : ["Automatic Fixer", "Carton: 2 jerrycans"],
      details: ["Automatic Fixer", "2 Jerrycans / Carton", "1,500 EGP / Carton", "ACMA"],
    },
    "acma-manual-fixer": {
      name: "ACMA Manual Fixer",
      category: isArabic ? "أحماض ومحاليل" : "X-RAY CHEMICALS",
      gallery: [acmaManualFixer],
      variants: [{ size: isArabic ? "كرتونة" : "Carton", price: 1500 }],
      features: isArabic ? ["مثبت مانيوال", "الكرتونة 2 جركن"] : ["Manual Fixer", "Carton: 2 jerrycans"],
      details: ["Manual Fixer", "2 Jerrycans / Carton", "1,500 EGP / Carton", "ACMA"],
    },
    "acma-manual-developer": {
      name: "ACMA Manual Developer",
      category: isArabic ? "أحماض ومحاليل" : "X-RAY CHEMICALS",
      gallery: [acmaManualDeveloper],
      variants: [{ size: isArabic ? "جركن 4 لتر" : "4 L Jerrycan", price: 2200 }],
      features: isArabic ? ["مظهر مانيوال", "جركن 4 لتر", "يعمل 20 لتر"] : ["Manual Developer", "4 L Jerrycan", "Makes 20 L"],
      details: ["Manual X-Ray Developer", "4 Liters", "Makes 20 Liters", "2,200 EGP"],
    },
    "fuji-green": {
      name: "FUJIFILM Green X-Ray Film",
      category: isArabic ? "أفلام أشعة فوجي" : "FUJIFILM X-RAY FILM",
      gallery: [fujiGreenFilm],
      variants: fujiConventionalVariants,
      features: isArabic ? ["فوجي أخضر", "100 فيلم في العلبة", "الكرتونة 5 علب"] : ["Fuji Green", "100 films per box", "Carton: 5 boxes"],
      details: ["Fuji Green", "100 Films / Box", "5 Boxes / Carton", "6 Sizes"],
    },
    "fuji-blue": {
      name: "FUJIFILM Blue X-Ray Film",
      category: isArabic ? "أفلام أشعة فوجي" : "FUJIFILM X-RAY FILM",
      gallery: [fujiBlueFilm],
      variants: fujiConventionalVariants,
      features: isArabic ? ["فوجي أزرق", "100 فيلم في العلبة", "الكرتونة 5 علب"] : ["Fuji Blue", "100 films per box", "Carton: 5 boxes"],
      details: ["Fuji Blue", "100 Films / Box", "5 Boxes / Carton", "6 Sizes"],
    },
  };

  const currentPlasticVariants = plasticFilmVariants[plasticColor];
  const selectedPlasticVariant =
    currentPlasticVariants.find((item) => item.size === plasticSize) ||
    currentPlasticVariants[0];

  const selectedGlossyVariant =
    glossyPaperVariants.find(
      (item) =>
        item.size === glossySize &&
        item.weight === glossyWeight
    ) || glossyPaperVariants[0];

  const selectedFujiLaserVariant =
    fujiLaserVariants.find((item) => item.size === fujiLaserSize) || fujiLaserVariants[0];
  const selectedFujiDihtVariant =
    fujiDihtVariants.find((item) => item.size === fujiDihtSize) || fujiDihtVariants[0];

  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );


  const navigateToPage = (nextPage, extraState = {}) => {
    const path =
      nextPage === "product" ? detailHref("product", extraState.productId) :
      nextPage === "printer" ? detailHref("printer", extraState.printerId) :
      "/";
    window.history.pushState({ page: nextPage, ...extraState }, "", path);
    setPage(nextPage);
  };

  const detailData = useRef(null);
  detailData.current = { products, printers, catalogProducts };

  useEffect(() => {
    const restorePage = (event) => {
      const { productId, printerId } = readDetailLocation();
      const { products, printers, catalogProducts } = detailData.current;
      const product = products.find(item => item.id === productId);
      const printer = printers.find(item => item.id === printerId);
      const url = new URL(window.location.href);
      const canonical = product ? detailHref("product", product.id)
        : printer ? detailHref("printer", printer.id) : "/";
      const state = event?.state || window.history.state;
      if (product || printer) {
        window.history.replaceState({
          ...state,
          page: product ? "product" : "printer",
          ...(product ? { productId: product.id } : { printerId: printer.id }),
        }, "", canonical);
      } else {
        for (const key of [...url.searchParams.keys()]) {
          if (/^(fbclid|gclid|msclkid|igshid|utm_.*)$/i.test(key)) url.searchParams.delete(key);
        }
        if (url.href !== window.location.href) window.history.replaceState(state, "", url);
      }
      setSelectedImage(0);
      setQuantity(1);
      setSelectedProduct(product || null);
      setSelectedPrinter(printer || null);
      if (product) {
        setPlasticColor(product.id === "plastic-film-white" ? "White" : "Blue");
        setPlasticSize("A3");
        setGlossySize("A3");
        setGlossyWeight("180 GSM");
        setFujiLaserSize("8×10");
        setFujiDihtSize("8×10");
        setHuqFilmSize("8×10");
        setCatalogSize(catalogProducts[product.id]?.variants?.[0]?.size || "");
        setPage("product");
      } else if (printer) {
        setPage("printer");
      } else {
        const previous = event?.state?.page;
        setPage(previous && !["product", "printer"].includes(previous) ? previous : "home");
      }
      window.scrollTo(0, 0);
    };
    restorePage();
    window.addEventListener("popstate", restorePage);
    return () => window.removeEventListener("popstate", restorePage);
  }, []);

  useEffect(() => {
    const item = page === "product" ? selectedProduct
      : page === "printer" ? selectedPrinter : null;
    document.title = item ? `${item.name} | Rad Vision` : "Rad Vision";
  }, [page, selectedProduct, selectedPrinter]);

  const scrollTo = (id) => {
    if (page !== "home") navigateToPage("home");

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  };

  const goHome = () => {
    navigateToPage("home");
    setSelectedProduct(null);
    setSelectedPrinter(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openPrinter = (printer) => {
    setSelectedPrinter(printer);
    setSelectedImage(0);
    navigateToPage("printer", { printerId: printer.id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (product) => {
    if (["plastic-film-blue", "plastic-film-white"].includes(product.id)) {
      setSelectedProduct(product);
      setSelectedImage(0);
      setPlasticSize("A3");
      setPlasticColor(product.id === "plastic-film-blue" ? "Blue" : "White");
      setQuantity(1);
      navigateToPage("product", { productId: product.id });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (product.id === "glossy-paper") {
      setSelectedProduct(product);
      setSelectedImage(0);
      setGlossySize("A3");
      setGlossyWeight("180 GSM");
      setQuantity(1);
      navigateToPage("product", { productId: product.id });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (["fuji-laser", "fuji-diht", "huq-film", "sony-upp"].includes(product.id)) {
      setSelectedProduct(product);
      setSelectedImage(0);
      setQuantity(1);
      if (product.id === "fuji-laser") setFujiLaserSize("8×10");
      if (product.id === "fuji-diht") setFujiDihtSize("8×10");
      if (product.id === "huq-film") setHuqFilmSize("8×10");
      navigateToPage("product", { productId: product.id });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (["skydent", "acma", "acma-auto-fixer", "acma-manual-fixer", "acma-manual-developer", "fuji-green", "fuji-blue", "fashioncolor-black-ink", "epson-103-black", "rc-glossy-roll", "blue-plastic-roll"].includes(product.id)) {
      setSelectedProduct(product);
      setSelectedImage(0);
      setQuantity(1);
      const firstVariant = catalogProducts[product.id]?.variants?.[0];
      setCatalogSize(firstVariant?.size || "");
      navigateToPage("product", { productId: product.id });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    alert(isArabic ? "هنضيف تفاصيل وأسعار هذا المنتج بعدين." : "Product details and pricing will be added next.");
  };

  const addPlasticToCart = () => {
    const newItem = {
      id: `plastic-${plasticSize}-${plasticColor}-${Date.now()}`,
      productId: plasticColor === "Blue" ? "plastic-film-blue" : "plastic-film-white",
      name: isArabic
        ? `أفلام بلاستيك ${plasticColor === "Blue" ? "أزرق" : "أبيض"} للأشعة`
        : `${plasticColor} Plastic Medical Imaging Film`,
      image: plasticColor === "Blue" ? plasticBlueOpen : plasticWhiteOpen,
      size: plasticSize,
      dimensions: selectedPlasticVariant.dimensions,
      color: plasticColor,
      price: selectedPlasticVariant.price,
      quantity,
    };

    mergeItemIntoCart(newItem);
    showCartNotice(newItem.name);
  };

  const buyPlasticNow = () => {
    if (!isItemAvailable(plasticColor === "Blue" ? "plastic-film-blue" : "plastic-film-white")) return;
    addPlasticToCart();
    navigateToPage("cart");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addGlossyToCart = () => {
    const newItem = {
      id: `glossy-${glossySize}-${glossyWeight}-${Date.now()}`,
      productId: "glossy-paper",
      name: isArabic
        ? "NOUR ورق جلوسي"
        : "NOUR Glossy Photo Paper",
      image: glossySize === "A3" ? glossyA3 : glossyA4,
      size: glossySize,
      dimensions:
        glossySize === "A3"
          ? "29.7 × 42 cm"
          : "21 × 29.7 cm",
      weight: glossyWeight,
      price: selectedGlossyVariant.price,
      quantity,
    };

    mergeItemIntoCart(newItem);
    showCartNotice(newItem.name);
  };

  const buyGlossyNow = () => {
    if (!isItemAvailable("glossy-paper")) return;
    addGlossyToCart();
    navigateToPage("cart");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addSimpleProductToCart = ({ productId, name, image, size, price, details }) => {
    mergeItemIntoCart({
      id: `${productId}-${size || "standard"}-${Date.now()}`,
      productId,
      name,
      image,
      size: size || "Standard",
      dimensions: details || "",
      price,
      quantity,
    });
    showCartNotice(name);
  };

  const buySimpleProductNow = (item) => {
    if (!isItemAvailable(item.productId)) return;
    addSimpleProductToCart(item);
    navigateToPage("cart");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addCashPrinterToCart = (printer) => {
    const newItem = {
      id: `${printer.id}-${Date.now()}`,
      productId: printer.id,
      name: printer.name,
      image: printer.image,
      size: printer.sizes?.join(" / ") || "",
      dimensions: "",
      price: printer.price,
      quantity: 1,
    };

    mergeItemIntoCart(newItem);
    showCartNotice(newItem.name);
  };

  const buyCashPrinterNow = (printer) => {
    if (!isItemAvailable(printer.id)) return;
    addCashPrinterToCart(printer);
    navigateToPage("cart");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeCartQuantity = (id, amount) => {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + amount),
            }
          : item
      )
    );
  };

  const removeCartItem = (id) => {
    const removedItem = cart.find((item) => item.id === id);
    setCart((current) => current.filter((item) => item.id !== id));
    if (removedItem) showCartNotice(removedItem.name, "removed");
  };

  return (
    <div className="website" dir={isArabic ? "rtl" : "ltr"}>
      <style>{`
        .site-search-inline {
          position: relative;
          width: 280px;
          max-width: 32vw;
          z-index: 30;
        }
        .site-search-bar {
          height: 44px;
          display: flex;
          align-items: stretch;
          border: 1.8px solid #2d9fe3;
          background: #fff;
          border-radius: 999px;
          overflow: hidden;
          box-shadow: 0 4px 14px rgba(10, 82, 140, 0.08);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .site-search-bar:focus-within {
          border-color: #0b84d5;
          box-shadow: 0 0 0 3px rgba(11, 132, 213, 0.10);
        }
        .site-search-input {
          flex: 1;
          min-width: 0;
          border: 0;
          outline: 0;
          background: #fff;
          color: #0b3159;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          padding: 0 16px;
          direction: inherit;
        }
        .site-search-input::placeholder {
          color: #91a5b7;
          font-weight: 500;
        }
        .site-search-submit {
          width: 54px;
          min-width: 54px;
          border: 0;
          background: #2d9fe3;
          color: #fff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .site-search-submit:hover {
          background: #087fc9;
        }
        .site-search-results {
          position: absolute;
          top: calc(100% + 8px);
          inset-inline: 0;
          max-height: 430px;
          overflow-y: auto;
          padding: 8px;
          background: #fff;
          border: 1px solid #e2ebf3;
          border-radius: 14px;
          box-shadow: 0 18px 42px rgba(3, 37, 75, 0.18);
          z-index: 1000;
        }
        .site-search-result {
          width: 100%;
          border: 0;
          background: transparent;
          display: grid;
          grid-template-columns: 46px 1fr auto;
          align-items: center;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 10px;
          text-align: start;
          cursor: pointer;
          color: #0b3159;
        }
        .site-search-result:hover,
        .site-search-result:focus-visible {
          background: #f0f8ff;
          outline: none;
        }
        .site-search-result img {
          width: 46px;
          height: 46px;
          object-fit: contain;
          background: #f6f9fc;
          border-radius: 8px;
        }
        .site-search-result strong {
          display: block;
          font-size: 13px;
          margin-bottom: 3px;
        }
        .site-search-result small {
          color: #6b8297;
          font-size: 11px;
        }
        .site-search-result-type {
          background: #eaf6ff;
          color: #087bc8;
          border-radius: 999px;
          padding: 5px 8px;
          font-size: 10px;
          font-weight: 800;
          white-space: nowrap;
        }
        .site-search-empty {
          padding: 16px 12px;
          text-align: center;
          color: #6b8297;
          font-size: 13px;
        }
        .printer-card-price {
          margin: 10px 0 4px;
          font-weight: 800;
          color: #087bc8;
          font-size: 18px;
        }
        .cash-printer-price-box {
          margin-top: 18px;
          padding: 18px;
          border: 1px solid #d7e9f7;
          background: #f3faff;
          border-radius: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
        }
        .cash-printer-price-box span {
          color: #6b8297;
          font-size: 14px;
          font-weight: 700;
        }
        .cash-printer-price-box strong {
          color: #087bc8;
          font-size: 26px;
        }
        .cash-printer-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 16px;
        }
        @media (max-width: 720px) {
          .site-search-inline {
            width: 100%;
            max-width: none;
            order: 10;
          }
          .site-search-bar {
            height: 42px;
          }
          .site-search-input {
            font-size: 14px;
          }
          .site-search-submit {
            width: 50px;
            min-width: 50px;
          }
          .site-search-results {
            position: absolute;
            max-height: 360px;
          }
          .site-search-result {
            grid-template-columns: 44px 1fr;
          }
          .site-search-result img { width: 44px; height: 44px; }
          .site-search-result-type { display: none; }
          .cash-printer-actions { grid-template-columns: 1fr; }
        }
      `}</style>
      <Header
        logo={logo}
        isArabic={isArabic}
        language={language}
        setLanguage={setLanguage}
        goHome={goHome}
        scrollTo={scrollTo}
        setPage={navigateToPage}
        cartCount={cartCount}
        products={products}
        printers={printers}
        openProduct={openProduct}
        openPrinter={openPrinter}
      />

      {page === "home" && (
        <HomePage
          isArabic={isArabic}
          products={products}
          printers={printers}
          openProduct={openProduct}
          openPrinter={openPrinter}
          scrollTo={scrollTo}
          epson869={epson869}
          plasticFilm={plasticFilm}
          glossyPaper={glossyPaper}
          fujiDiht={fujiDiht}
          xeroxC60={xeroxC60}
          huqPrinter={huqPrinter}
        />
      )}

      {page === "product" &&
        ["plastic-film-blue", "plastic-film-white"].includes(selectedProduct?.id) && (
          <PlasticFilmPage
            isArabic={isArabic}
            gallery={plasticGallery}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            plasticSize={plasticSize}
            setPlasticSize={setPlasticSize}
            plasticColor={plasticColor}
            setPlasticColor={setPlasticColor}
            quantity={quantity}
            setQuantity={setQuantity}
            selectedVariant={selectedPlasticVariant}
            variants={currentPlasticVariants}
            addToCart={addPlasticToCart}
            buyNow={buyPlasticNow}
            goHome={goHome}
          />
        )}

      {page === "product" &&
        selectedProduct?.id === "glossy-paper" && (
          <GlossyPaperPage
            isArabic={isArabic}
            gallery={glossyGallery}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            glossySize={glossySize}
            setGlossySize={setGlossySize}
            glossyWeight={glossyWeight}
            setGlossyWeight={setGlossyWeight}
            quantity={quantity}
            setQuantity={setQuantity}
            selectedVariant={selectedGlossyVariant}
            addToCart={addGlossyToCart}
            buyNow={buyGlossyNow}
            goHome={goHome}
          />
        )}

      {page === "product" && ["fuji-laser", "fuji-diht", "sony-upp"].includes(selectedProduct?.id) && (
        <SimpleProductPage
          isArabic={isArabic}
          productId={selectedProduct.id}
          gallery={selectedProduct.id === "fuji-laser" ? fujiLaserGallery : selectedProduct.id === "fuji-diht" ? fujiDihtGallery : sonyUppGallery}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          quantity={quantity}
          setQuantity={setQuantity}
          size={selectedProduct.id === "fuji-laser" ? fujiLaserSize : selectedProduct.id === "fuji-diht" ? fujiDihtSize : "110mm × 20m"}
          setSize={selectedProduct.id === "fuji-laser" ? setFujiLaserSize : selectedProduct.id === "fuji-diht" ? setFujiDihtSize : null}
          variants={selectedProduct.id === "fuji-laser" ? fujiLaserVariants : selectedProduct.id === "fuji-diht" ? fujiDihtVariants : [{ size: "110mm × 20m", price: 400 }]}
          selectedVariant={selectedProduct.id === "fuji-laser" ? selectedFujiLaserVariant : selectedProduct.id === "fuji-diht" ? selectedFujiDihtVariant : { size: "110mm × 20m", price: 400 }}
          goHome={goHome}
          addSimpleProductToCart={addSimpleProductToCart}
          buySimpleProductNow={buySimpleProductNow}
        />
      )}

      {page === "product" && selectedProduct?.id === "huq-film" && (
        <HuqFilmPage isArabic={isArabic} gallery={huqFilmGallery} selectedImage={selectedImage}
          setSelectedImage={setSelectedImage} size={huqFilmSize} setSize={setHuqFilmSize} goHome={goHome} />
      )}

      {page === "product" && catalogProducts[selectedProduct?.id] && (
        <CatalogProductPage
          isArabic={isArabic}
          product={catalogProducts[selectedProduct.id]}
          productId={selectedProduct.id}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          selectedSize={catalogSize}
          setSelectedSize={setCatalogSize}
          quantity={quantity}
          setQuantity={setQuantity}
          goHome={goHome}
          addSimpleProductToCart={addSimpleProductToCart}
          buySimpleProductNow={buySimpleProductNow}
        />
      )}

      {page === "printer" && selectedPrinter && (
        <PrinterDetailPage
          isArabic={isArabic}
          printer={printers.find((item) => item.id === selectedPrinter.id) || selectedPrinter}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          goHome={goHome}
          addCashPrinterToCart={addCashPrinterToCart}
          buyCashPrinterNow={buyCashPrinterNow}
        />
      )}

      {page === "cart" && (
        <CartPage
          isArabic={isArabic}
          cart={cart}
          cartTotal={cartTotal}
          changeCartQuantity={changeCartQuantity}
          removeCartItem={removeCartItem}
          setPage={navigateToPage}
          goHome={goHome}
        />
      )}

      {page === "checkout" && (
        <CheckoutPage
          isArabic={isArabic}
          cart={cart}
          cartTotal={cartTotal}
          setPage={navigateToPage}
          navigateToPage={navigateToPage}
        />
      )}

      <Footer logo={logo} isArabic={isArabic} />

      {cartNotice && (
        <div
          className={`cart-toast ${cartNotice.type === "removed" ? "cart-toast-removed" : ""}`}
          role="status"
          aria-live="polite"
        >
          <span className="cart-toast-icon">
            {cartNotice.type === "removed" ? <Trash2 size={18} /> : <Check size={18} />}
          </span>
          <div>
            <strong>
              {cartNotice.type === "removed"
                ? (isArabic ? "تم حذف المنتج من السلة" : "Removed from cart")
                : (isArabic ? "تمت الإضافة للسلة" : "Added to cart")}
            </strong>
            <small>{cartNotice.productName}</small>
          </div>
          <button
            type="button"
            onClick={() => {
              navigateToPage("cart");
              setCartNotice(null);
              window.scrollTo(0, 0);
            }}
          >
            {isArabic ? "عرض السلة" : "View Cart"}
          </button>
        </div>
      )}

      <button
        className="floating-whatsapp"
        onClick={() => window.open("https://wa.me/201060004999", "_blank", "noopener,noreferrer")}
        aria-label={isArabic ? "تواصل معنا على واتساب" : "Contact Rad Vision on WhatsApp"}
      >
        <MessageCircle />
      </button>
    </div>
  );
}

function Header({
  logo,
  isArabic,
  language,
  setLanguage,
  goHome,
  scrollTo,
  setPage,
  cartCount,
  products,
  printers,
  openProduct,
  openPrinter,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef(null);

  const searchResults = useMemo(() => {
    const query = normalizeSearchText(searchQuery);
    if (!query) return [];

    const productItems = products.map((item) => ({
      ...item,
      resultType: "product",
      searchText: [
        item.name,
        item.category,
        item.description,
        searchAliases[item.id] || "",
      ].join(" "),
    }));

    const printerItems = printers.map((item) => ({
      ...item,
      resultType: "printer",
      searchText: [
        item.name,
        item.type,
        item.media,
        item.systems,
        ...(item.features || []),
        searchAliases[item.id] || "",
      ].join(" "),
    }));

    return [...productItems, ...printerItems]
      .filter((item) =>
        normalizeSearchText(item.searchText).includes(query)
      )
      .slice(0, 10);
  }, [searchQuery, products, printers]);

  const openSearchResult = (item) => {
    setSearchFocused(false);
    setSearchQuery("");

    if (item.resultType === "printer") {
      openPrinter(item);
    } else {
      openProduct(item);
    }
  };

  useEffect(() => {
    const handleOutsideSearch = (event) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target)
      ) {
        setSearchFocused(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideSearch);
    return () => document.removeEventListener("mousedown", handleOutsideSearch);
  }, []);

  const submitSearch = () => {
    if (searchResults[0]) {
      openSearchResult(searchResults[0]);
    }
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <button className="logo-button" onClick={goHome} aria-label="Home">
            <img src={logo} className="logo" alt="Rad Vision" />
          </button>

          <nav className="nav">
            <button onClick={goHome}>
              {isArabic ? "الرئيسية" : "Home"}
            </button>

            <button onClick={() => scrollTo("products")}>
              {isArabic ? "المنتجات" : "Products"}
            </button>

            <button onClick={() => scrollTo("printers")}>
              {isArabic ? "الطابعات" : "Printers"}
            </button>

            <button onClick={() => scrollTo("target")}>
              {isArabic ? "نظام التارجت" : "Target System"}
            </button>

            <button onClick={() => scrollTo("about")}>
              {isArabic ? "من نحن" : "About Us"}
            </button>
          </nav>

          <div className="header-actions">
            <div
              className="site-search-inline"
              ref={searchBoxRef}
              onFocus={() => setSearchFocused(true)}
            >
              <div className="site-search-bar">
                <input
                  className="site-search-input"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSearchFocused(false);
                    }
                    if (event.key === "Enter") {
                      submitSearch();
                    }
                  }}
                  placeholder={isArabic ? "ابحث..." : "Search..."}
                  aria-label={isArabic ? "بحث في الموقع" : "Search website"}
                />

                <button
                  type="button"
                  className="site-search-submit"
                  onClick={submitSearch}
                  aria-label={isArabic ? "بحث" : "Search"}
                >
                  <Search size={23} strokeWidth={2.2} />
                </button>
              </div>

              {searchFocused && searchQuery.trim() && (
                <div className="site-search-results">
                  {searchResults.length ? (
                    searchResults.map((item) => (
                      <a
                        href={detailHref(item.resultType, item.id)}
                        style={{ textDecoration: "none" }}
                        className="site-search-result"
                        key={`${item.resultType}-${item.id}`}
                        onClick={event => followDetailLink(event, () => openSearchResult(item))}
                      >
                        <img src={item.image} alt="" />
                        <span>
                          <strong>{item.name}</strong>
                          <small>
                            {item.resultType === "printer"
                              ? item.type
                              : item.category}
                          </small>
                        </span>
                        <span className="site-search-result-type">
                          {item.resultType === "printer"
                            ? isArabic
                              ? "طابعة"
                              : "Printer"
                            : isArabic
                            ? "منتج"
                            : "Product"}
                        </span>
                      </a>
                    ))
                  ) : (
                    <div className="site-search-empty">
                      {isArabic
                        ? "لا توجد نتائج مطابقة."
                        : "No matching results."}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              className="language-button"
              onClick={() =>
                setLanguage(language === "ar" ? "en" : "ar")
              }
            >
              {isArabic ? "EN" : "العربية"}
            </button>

            <button
              className="cart-header-button"
              onClick={() => {
                setPage("cart");
                window.scrollTo(0, 0);
              }}
            >
              <ShoppingBag size={19} />
              <span>{isArabic ? "السلة" : "Cart"}</span>
              {cartCount > 0 && <b>{cartCount}</b>}
            </button>

            <button
              className="header-quote"
              onClick={() => scrollTo("printers")}
            >
              {isArabic ? "عرض سعر للبرنترات" : "Printer Quote"}
            </button>
          </div>
        </div>
      </header>


    </>
  );
}

function HomePage({
  isArabic,
  products,
  printers,
  openProduct,
  openPrinter,
  scrollTo,
  epson869,
  plasticFilm,
  glossyPaper,
  fujiDiht,
  xeroxC60,
  huqPrinter,
}) {
  return (
    <main>
      <section
        className="hero hero-premium hero-background hero-full-overlay"
        id="home"
        style={{ "--hero-image": `url(${heroRadiology})` }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-inner hero-full-inner">
          <div className="hero-copy hero-on-image">
            <div className="hero-label">
              <span className="hero-label-dot"></span>
              {isArabic
                ? "RAD VISION • حلول التصوير الطبي"
                : "RAD VISION • MEDICAL IMAGING SOLUTIONS"}
            </div>

            <h1>
              {isArabic ? (
                <>
                  حلول متكاملة
                  <span>لمراكز الأشعة</span>
                </>
              ) : (
                <>
                  Complete Solutions
                  <span>for Radiology Centers</span>
                </>
              )}
            </h1>

            <p>
              {isArabic
                ? "أفلام أشعة ومستلزمات طباعة طبية، أنظمة طباعة متكاملة وحلول تعاقد مرنة، مع صيانة ودعم فني متخصص."
                : "Medical films and imaging consumables, integrated printer systems and flexible contract solutions, backed by specialized service and technical support."}
            </p>


            <div className="hero-actions">
              <button
                className="primary-button hero-primary"
                onClick={() => scrollTo("products")}
              >
                {isArabic ? "تصفح المنتجات" : "Explore Products"}
                <ArrowRight size={18} />
              </button>

              <button
                className="outline-button hero-outline"
                onClick={() => scrollTo("printers")}
              >
                {isArabic ? "الطابعات" : "Printers"}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-bar premium-trust-bar">
        <TrustItem
          icon={<ShieldCheck />}
          title={isArabic ? "جودة موثوقة" : "Trusted Quality"}
          text={isArabic ? "منتجات مختارة بعناية" : "Carefully selected products"}
        />

        <TrustItem
          icon={<Headphones />}
          title={isArabic ? "دعم فني" : "Technical Support"}
          text={isArabic ? "فريق متخصص لمساعدتك" : "Specialized support team"}
        />

        <TrustItem
          icon={<Wrench />}
          title={isArabic ? "Target Printers" : "Target Solutions"}
          text={isArabic ? "أنظمة حسب استهلاك المركز" : "Plans based on center usage"}
        />

        <TrustItem
          icon={<PackageCheck />}
          title={isArabic ? "توريد سريع" : "Fast Supply"}
          text={isArabic ? "توصيل داخل مصر" : "Delivery across Egypt"}
        />
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading">
          <span className="small-title">
            {isArabic ? "منتجات RAD VISION" : "RAD VISION PRODUCTS"}
          </span>

          <h2>
            {isArabic
              ? "تسوق منتجات الطباعة الطبية"
              : "Shop Medical Imaging Products"}
          </h2>

          <p>
            {isArabic
              ? "افتح المنتج لمشاهدة التفاصيل والأسعار والاختيارات المتاحة."
              : "Open a product to view specifications, prices and available options."}
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <article
              className={`product-card ${!product.inStock ? "is-out-of-stock" : ""}`}
              key={product.id}
              style={{ position: "relative", cursor: "pointer" }}
            >
              <div className="product-picture">
                <span className="category-badge">{product.category}</span>
                {!product.inStock && <span className="stock-unavailable-badge">{isArabic ? "غير متوفر حاليًا" : "Out of Stock"}</span>}
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-details">
                <h3>{product.name}</h3>
                {!product.inStock && <StockNotice isArabic={isArabic} />}
                <p>{product.description}</p>

                {product.priceFrom !== undefined && (
                  <div className="product-price">
                    <small>{isArabic ? "يبدأ من" : "From"}</small>
                    <strong>
                      {product.priceFrom.toLocaleString()} EGP
                    </strong>
                  </div>
                )}
                {product.requestPrice && (
                  <div className="product-price">
                    <small>{isArabic ? "السعر" : "Price"}</small>
                    <strong>{isArabic ? "عند الطلب" : "On Request"}</strong>
                  </div>
                )}

                <button tabIndex={-1} aria-hidden="true">
                  {isArabic ? "عرض المنتج" : "View Product"}
                  <ArrowRight size={17} />
                </button>
              </div>
              <a
                href={detailHref("product", product.id)}
                aria-label={product.name}
                onClick={event => followDetailLink(event, () => openProduct(product))}
                style={{ position: "absolute", inset: 0, zIndex: 10, borderRadius: "inherit" }}
              />
            </article>
          ))}
        </div>
      </section>

      <section className="printers-section" id="printers">
        <div className="section-heading">
          <span className="small-title">
            {isArabic ? "البرنترات" : "PROFESSIONAL PRINTERS"}
          </span>

          <h2>
            {isArabic
              ? "البرنترات المتاحة"
              : "Professional Medical Printers"}
          </h2>

          <p>
            {isArabic
              ? "تتوفر بعض الطابعات للشراء المباشر كاش، بينما تتوفر موديلات أخرى بعروض سعر أو نظام Target حسب احتياجات مركزك."
              : "Some printers are available for direct cash purchase, while other models are offered through quotations or Target System programs."}
          </p>
        </div>

        <div className="printers-grid">
          {printers.map((printer) => (
            <article
              className={`printer-card ${!printer.inStock ? "is-out-of-stock" : ""}`}
              key={printer.id}
              style={{ position: "relative", cursor: "pointer" }}
            >
              <div className="printer-image">
                {!printer.inStock && <span className="stock-unavailable-badge">{isArabic ? "غير متوفر حاليًا" : "Out of Stock"}</span>}
                <img src={printer.image} alt={printer.name} />
              </div>

              <div className="printer-content">
                <span>{printer.type}</span>
                <h3>{printer.name}</h3>
                {!printer.inStock && <StockNotice isArabic={isArabic} />}

                {printer.cashOnly && (
                  <div className="printer-card-price">
                    {printer.price.toLocaleString()} EGP
                  </div>
                )}

                <button
                  tabIndex={-1} aria-hidden="true"
                >
                  {printer.cashOnly
                    ? isArabic
                      ? "عرض التفاصيل والشراء"
                      : "View Details & Buy"
                    : isArabic
                      ? "عرض التفاصيل وطلب سعر"
                      : "View Details & Request Quote"}
                  <ArrowRight size={17} />
                </button>
              </div>
              <a
                href={detailHref("printer", printer.id)}
                aria-label={printer.name}
                onClick={event => followDetailLink(event, () => openPrinter(printer))}
                style={{ position: "absolute", inset: 0, zIndex: 10, borderRadius: "inherit" }}
              />
            </article>
          ))}
        </div>
      </section>

      <section className="target-section" id="target">
        <div className="target-inner">
          <div className="target-copy">
            <span className="target-label">
              RAD VISION TARGET SYSTEM
            </span>

            <h2>
              {isArabic
                ? "نظام التارجت للبرنترات"
                : "Printer Target System"}
            </h2>

            <p>
              {isArabic
                ? "احصل على البرنتر المناسب حسب استهلاكك من الأفلام أو الورق، مع دعم وصيانة حسب العرض المتفق عليه."
                : "Get the right printer based on your film or paper consumption with a customized target program."}
            </p>

            <div className="target-features">
              <span>
                <CheckCircle2 />
                {isArabic
                  ? "أنظمة حسب الاستهلاك"
                  : "Consumption-based plans"}
              </span>

              <span>
                <CheckCircle2 />
                {isArabic
                  ? "اختيارات برنترات متعددة"
                  : "Multiple printer options"}
              </span>

              <span>
                <CheckCircle2 />
                {isArabic
                  ? "صيانة ودعم فني"
                  : "Maintenance & support"}
              </span>
            </div>

            <button
              className="white-button"
              onClick={() => scrollTo("quote")}
            >
              {isArabic ? "اطلب عرض التارجت" : "Request Target Offer"}
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="target-printers">
            <TargetPrinter image={epson869} name="Epson 869R" />
            <TargetPrinter image={xeroxC60} name="Xerox C60 / C70" />
            <TargetPrinter image={huqPrinter} name="HUQ Thermal" />
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-inner">
          <div>
            <span className="small-title">
              {isArabic ? "عن الشركة" : "ABOUT RAD VISION"}
            </span>

            <h2>
              {isArabic
                ? "حلول متكاملة للطباعة الطبية"
                : "Medical Imaging Solutions for Your Center"}
            </h2>
          </div>

          <p>
            {isArabic
              ? "نوفر أفلام التصوير الطبي والورق الجلوسي والبرنترات والمستلزمات مع أنظمة شراء مباشرة للمنتجات وعروض مخصصة للبرنترات."
              : "Rad Vision provides imaging films, glossy paper, printers and consumables with direct online shopping for products and customized printer quotations."}
          </p>
        </div>
      </section>

      <PrinterQuoteSection isArabic={isArabic} />
    </main>
  );
}

function TrustItem({ icon, title, text }) {
  return (
    <div className="trust-item">
      {icon}
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </div>
  );
}

function TargetPrinter({ image, name }) {
  return (
    <div className="target-printer-card">
      <img src={image} alt={name} />
      <span>{name}</span>
    </div>
  );
}

function PlasticFilmPage({
  isArabic,
  gallery,
  selectedImage,
  setSelectedImage,
  plasticSize,
  setPlasticSize,
  plasticColor,
  setPlasticColor,
  quantity,
  setQuantity,
  selectedVariant,
  variants,
  addToCart,
  buyNow,
  goHome,
}) {
  const total = selectedVariant.price * quantity;

  return (
    <main className="product-page">
      <div className="product-page-container">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} />
          {isArabic ? "العودة للمنتجات" : "Back to Products"}
        </button>

        <div className="product-detail-grid">
          <ProductGallery
            gallery={gallery}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            alt="Plastic Film"
          />

          <section className="product-buy-panel">
            <span className="product-detail-category">
              {isArabic ? "أفلام طبية" : "MEDICAL IMAGING FILM"}
            </span>

            <h1>
              {isArabic
                ? `أفلام بلاستيك ${plasticColor === "Blue" ? "أزرق" : "أبيض"} للأشعة`
                : `${plasticColor} Plastic Medical Imaging Film`}
            </h1>

            <p className="product-detail-description">
              {isArabic
                ? `أفلام Inkjet للطباعة الطبية باللون ${plasticColor === "Blue" ? "الأزرق" : "الأبيض"} وبمقاسات متعددة.`
                : `Premium ${plasticColor.toLowerCase()} medical inkjet imaging film in multiple sizes.`}
            </p>

            <ProductFeature
              text={
                isArabic
                  ? "100 ورقة في العبوة"
                  : "100 sheets per box"
              }
            />

            <ProductFeature
              text={
                isArabic
                  ? "أفلام طبية عالية الجودة"
                  : "High-quality medical imaging film"
              }
            />

            <div className="selector-section">
              <div className="selector-title">
                <strong>
                  {isArabic ? "اختر المقاس" : "Choose Size"}
                </strong>
                <span>{selectedVariant.dimensions}</span>
              </div>

              <div className="size-grid">
                {variants.map((variant) => (
                  <button
                    key={variant.size}
                    className={
                      plasticSize === variant.size
                        ? "size-option active"
                        : "size-option"
                    }
                    onClick={() => setPlasticSize(variant.size)}
                  >
                    <strong>{variant.size}</strong>
                    <span>{variant.price.toLocaleString()} EGP</span>
                  </button>
                ))}
              </div>
            </div>

            <ProductFeature
              text={plasticColor === "Blue"
                ? (isArabic ? "اللون: أزرق" : "Color: Blue")
                : (isArabic ? "اللون: أبيض" : "Color: White")}
            />

            <PurchaseArea
              inStock={isItemAvailable(plasticColor === "Blue" ? "plastic-film-blue" : "plastic-film-white")}
              isArabic={isArabic}
              quantity={quantity}
              setQuantity={setQuantity}
              total={total}
              addToCart={addToCart}
              buyNow={buyNow}
            />

            <div className="product-note">
              {isArabic
                ? "سيتم حساب إجمالي الطلب والشحن في صفحة Checkout."
                : "Order total and delivery details will be confirmed during checkout."}
            </div>
          </section>
        </div>

        <section className="product-description-section">
          <h2>
            {isArabic ? "تفاصيل المنتج" : "Product Details"}
          </h2>

          <div className="product-specifications">
            <SpecCard
              label={isArabic ? "النوع" : "Type"}
              value="Inkjet Medical Imaging Film"
            />
            <SpecCard
              label={isArabic ? "عدد الأوراق" : "Sheets"}
              value="100 Sheets"
            />
            <SpecCard
              label={isArabic ? "الألوان" : "Colors"}
              value="Blue / White"
            />
            <SpecCard
              label={isArabic ? "المقاسات" : "Sizes"}
              value="A3, A4, 8×10, 11×14, A3+, B4, 10×12"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

function GlossyPaperPage({
  isArabic,
  gallery,
  selectedImage,
  setSelectedImage,
  glossySize,
  setGlossySize,
  glossyWeight,
  setGlossyWeight,
  quantity,
  setQuantity,
  selectedVariant,
  addToCart,
  buyNow,
  goHome,
}) {
  const total = selectedVariant.price * quantity;

  const dimensions =
    glossySize === "A3"
      ? "29.7 × 42 cm"
      : "21 × 29.7 cm";

  return (
    <main className="product-page">
      <div className="product-page-container">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} />
          {isArabic ? "العودة للمنتجات" : "Back to Products"}
        </button>

        <div className="product-detail-grid">
          <ProductGallery
            gallery={gallery}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            alt="NOUR Glossy Paper"
          />

          <section className="product-buy-panel">
            <span className="product-detail-category">
              {isArabic ? "ورق طباعة جلوسي" : "HIGH GLOSSY PHOTO PAPER"}
            </span>

            <h1>NOUR High Glossy Photo Paper</h1>

            <p className="product-detail-description">
              {isArabic
                ? "ورق جلوسي عالي الجودة للطباعة باستخدام Inkjet Printers، متوفر بمقاسات A3 وA4 وبأوزان 180 و200 و230 جرام."
                : "Premium high glossy photo paper for inkjet printers, available in A3 and A4 sizes with 180, 200 and 230 GSM options."}
            </p>

            <ProductFeature
              text={
                isArabic
                  ? "100 ورقة في الباكت"
                  : "100 sheets per pack"
              }
            />

            <ProductFeature
              text={
                isArabic
                  ? "متوفر A3 و A4"
                  : "Available in A3 & A4"
              }
            />

            <div className="selector-section">
              <div className="selector-title">
                <strong>
                  {isArabic ? "اختر المقاس" : "Choose Size"}
                </strong>
                <span>{dimensions}</span>
              </div>

              <div className="size-grid">
                <button
                  className={
                    glossySize === "A3"
                      ? "size-option active"
                      : "size-option"
                  }
                  onClick={() => {
                    setGlossySize("A3");
                    setSelectedImage(0);
                  }}
                >
                  <strong>A3</strong>
                  <span>29.7 × 42 cm</span>
                </button>

                <button
                  className={
                    glossySize === "A4"
                      ? "size-option active"
                      : "size-option"
                  }
                  onClick={() => {
                    setGlossySize("A4");
                    setSelectedImage(1);
                  }}
                >
                  <strong>A4</strong>
                  <span>21 × 29.7 cm</span>
                </button>
              </div>
            </div>

            <div className="selector-section">
              <strong className="selector-label">
                {isArabic ? "اختر الوزن" : "Choose Weight"}
              </strong>

              <div className="size-grid" style={{ marginTop: "12px" }}>
                {["180 GSM", "200 GSM", "230 GSM"].map((weight) => (
                  <button
                    key={weight}
                    className={
                      glossyWeight === weight
                        ? "size-option active"
                        : "size-option"
                    }
                    onClick={() => setGlossyWeight(weight)}
                  >
                    <strong>{weight}</strong>
                    <span>
                      {isArabic ? "100 ورقة" : "100 sheets"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <PurchaseArea
              inStock={isItemAvailable("glossy-paper")}
              isArabic={isArabic}
              quantity={quantity}
              setQuantity={setQuantity}
              total={total}
              addToCart={addToCart}
              buyNow={buyNow}
            />

            <div className="product-note">
              {isArabic
                ? "الأسعار الحالية مؤقتًا 0 جنيه وسيتم تحديثها لاحقًا."
                : "Prices are currently set to 0 EGP and will be updated later."}
            </div>
          </section>
        </div>

        <section className="product-description-section">
          <h2>
            {isArabic ? "تفاصيل المنتج" : "Product Details"}
          </h2>

          <div className="product-specifications">
            <SpecCard
              label={isArabic ? "المنتج" : "Product"}
              value="High Glossy Photo Paper"
            />
            <SpecCard
              label={isArabic ? "عدد الأوراق" : "Pack"}
              value="100 Sheets"
            />
            <SpecCard
              label={isArabic ? "المقاسات" : "Sizes"}
              value="A3 / A4"
            />
            <SpecCard
              label={isArabic ? "الأوزان" : "Weights"}
              value="180 / 200 / 230 GSM"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

function CatalogProductPage({
  isArabic, product, productId, selectedImage, setSelectedImage,
  selectedSize, setSelectedSize, quantity, setQuantity, goHome,
  addSimpleProductToCart, buySimpleProductNow,
}) {
  const variant = product.variants.find((v) => v.size === selectedSize) || product.variants[0];
  const cartItem = {
    productId,
    name: product.name,
    image: product.gallery[0],
    size: variant.size,
    price: variant.price,
    details: product.features.join(" • "),
  };

  return (
    <main className="product-page">
      <div className="product-page-container">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} />
          {isArabic ? "العودة للمنتجات" : "Back to Products"}
        </button>

        <div className="product-detail-grid">
          <ProductGallery gallery={product.gallery} selectedImage={selectedImage}
            setSelectedImage={setSelectedImage} alt={product.name} />

          <section className="product-buy-panel">
            <span className="product-detail-category">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="product-detail-description">
              {isArabic
                ? "منتج احترافي لمراكز الأشعة، متاح للشراء المباشر من RAD VISION."
                : "Professional product for radiology centers, available for direct purchase from RAD VISION."}
            </p>

            {product.features.map((feature) => <ProductFeature key={feature} text={feature} />)}

            {product.variants.length > 1 && (
              <div className="selector-section">
                <strong className="selector-label">{isArabic ? "اختر المقاس" : "Choose Size"}</strong>
                <div className="size-grid" style={{ marginTop: "12px" }}>
                  {product.variants.map((v) => (
                    <button key={v.size}
                      className={variant.size === v.size ? "size-option active" : "size-option"}
                      onClick={() => setSelectedSize(v.size)}>
                      <strong>{v.size}</strong>
                      <span>{v.price.toLocaleString()} EGP</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <PurchaseArea inStock={isItemAvailable(productId)} isArabic={isArabic} quantity={quantity} setQuantity={setQuantity}
              total={variant.price * quantity}
              addToCart={() => addSimpleProductToCart(cartItem)}
              buyNow={() => buySimpleProductNow(cartItem)} />
          </section>
        </div>

        <section className="product-description-section">
          <h2>{isArabic ? "تفاصيل المنتج" : "Product Details"}</h2>
          <div className="product-specifications">
            <SpecCard label={isArabic ? "المنتج" : "Product"} value={product.name} />
            <SpecCard label={isArabic ? "التفاصيل" : "Details"} value={product.details[0]} />
            <SpecCard label={isArabic ? "العبوة" : "Packaging"} value={product.details[1]} />
            <SpecCard label={isArabic ? "معلومات إضافية" : "Additional Info"} value={product.details.slice(2).join(" • ")} />
          </div>
        </section>
      </div>
    </main>
  );
}

function SimpleProductPage({ isArabic, productId, gallery, selectedImage, setSelectedImage, quantity, setQuantity, size, setSize, variants, selectedVariant, goHome, addSimpleProductToCart, buySimpleProductNow }) {
  const isLaser = productId === "fuji-laser";
  const isDiht = productId === "fuji-diht";
  const isSony = productId === "sony-upp";
  const name = isLaser ? "FUJIFILM DI-HL Laser Film" : isDiht ? "FUJIFILM DI-HT Thermal Film" : "Sony UPP-110S";
  const cartItem = { productId, name, image: gallery[0], size, price: selectedVariant.price,
    details: isSony ? "Type I (Normal) • Original Japanese" : "Medical Dry Imaging Film" };

  return <main className="product-page"><div className="product-page-container">
    <button className="back-button" onClick={goHome}><ArrowLeft size={18}/>{isArabic ? "العودة للمنتجات" : "Back to Products"}</button>
    <div className="product-detail-grid">
      <ProductGallery gallery={gallery} selectedImage={selectedImage} setSelectedImage={setSelectedImage} alt={name}/>
      <section className="product-buy-panel">
        <span className="product-detail-category">{isSony ? (isArabic ? "مستلزمات السونار" : "ULTRASOUND PRINT MEDIA") : (isArabic ? "أفلام فوجي الطبية" : "FUJIFILM MEDICAL IMAGING")}</span>
        <h1>{name}</h1>
        <p className="product-detail-description">{isLaser ? (isArabic ? "أفلام فوجي ليزر للتصوير والطباعة الطبية." : "FUJIFILM laser medical imaging film.") : isDiht ? (isArabic ? "أفلام FUJIFILM DI-HT Dry Imaging Film بقاعدة زرقاء." : "FUJIFILM DI-HT blue-base dry medical imaging film.") : (isArabic ? "بكر سونار Sony UPP-110S ياباني أصلي للطباعة الحرارية." : "Original Japanese Sony UPP-110S thermal ultrasound print media.")}</p>
        {isLaser && <><ProductFeature text={isArabic ? "150 فيلم في العلبة" : "150 films per box"}/><ProductFeature text={isArabic ? "الكرتونة 5 علب أفلام" : "Carton: 5 film boxes"}/></>}
        {isDiht && <><ProductFeature text={isArabic ? "100 فيلم في العلبة" : "100 films per box"}/><ProductFeature text={isArabic ? "الكرتونة 5 علب أفلام" : "Carton: 5 film boxes"}/></>}
        {isSony && <><ProductFeature text={isArabic ? "ياباني أصلي" : "Original Japanese Product"}/><ProductFeature text="110mm × 20m • Type I (Normal)"/></>}
        {!isSony && <div className="selector-section"><strong className="selector-label">{isArabic ? "اختر المقاس" : "Choose Size"}</strong><div className="size-grid" style={{marginTop:"12px"}}>
          {variants.map(v=><button key={v.size} className={size===v.size?"size-option active":"size-option"} onClick={()=>setSize(v.size)}><strong>{v.size}</strong><span>{v.price.toLocaleString()} EGP</span></button>)}
        </div></div>}
        <PurchaseArea inStock={isItemAvailable(productId)} isArabic={isArabic} quantity={quantity} setQuantity={setQuantity} total={selectedVariant.price*quantity}
          addToCart={()=>addSimpleProductToCart(cartItem)} buyNow={()=>buySimpleProductNow(cartItem)}/>
      </section>
    </div>
    <section className="product-description-section"><h2>{isArabic?"تفاصيل المنتج":"Product Details"}</h2><div className="product-specifications">
      <SpecCard label={isArabic?"المنتج":"Product"} value={name}/>
      <SpecCard label={isArabic?"المقاسات":"Sizes"} value={isSony?"110mm × 20m":variants.map(v=>v.size).join(" / ")}/>
      <SpecCard label={isArabic?"العبوة":"Box"} value={isLaser?"150 Films":isDiht?"100 Films":"1 Roll"}/>
      <SpecCard label={isArabic?"معلومة إضافية":"Extra"} value={isSony?"Original Japanese • Type I (Normal)":"Carton: 5 Boxes"}/>
    </div></section>
  </div></main>;
}

function HuqFilmPage({ isArabic, gallery, selectedImage, setSelectedImage, size, setSize, goHome }) {
  const [showForm,setShowForm]=useState(false), [centerName,setCenterName]=useState(""), [contactName,setContactName]=useState(""), [phone,setPhone]=useState("");
  const sendRequest=e=>{e.preventDefault(); if (!isItemAvailable("huq-film")) return; const m=isArabic?`طلب سعر HUQ Thermal Film\nالمقاس: ${size}\nاسم المركز: ${centerName}\nالاسم: ${contactName}\nرقم الهاتف: ${phone}`:`HUQ Thermal Film price request\nSize: ${size}\nCenter: ${centerName}\nName: ${contactName}\nPhone: ${phone}`; window.open(`https://wa.me/201060004999?text=${encodeURIComponent(m)}`,"_blank");};
  return <main className="product-page"><div className="product-page-container">
    <button className="back-button" onClick={goHome}><ArrowLeft size={18}/>{isArabic?"العودة للمنتجات":"Back to Products"}</button>
    <div className="product-detail-grid"><ProductGallery gallery={gallery} selectedImage={selectedImage} setSelectedImage={setSelectedImage} alt="HUQ Thermal Film"/>
    <section className="product-buy-panel"><span className="product-detail-category">{isArabic?"أفلام ثيرمال طبية":"THERMAL MEDICAL FILM"}</span><h1>HUQ Thermal Film</h1>
    <p className="product-detail-description">{isArabic?"السعر غير معروض على الموقع ويتم إرساله بعد تسجيل بيانات المركز.":"Pricing is provided after submitting your center details."}</p>
    <ProductFeature text={isArabic?"100 فيلم في العلبة":"100 films per box"}/><ProductFeature text={isArabic?"الكرتونة 5 علب أفلام":"Carton: 5 film boxes"}/>
    <div className="selector-section"><strong className="selector-label">{isArabic?"اختر المقاس":"Choose Size"}</strong><div className="size-grid" style={{marginTop:"12px"}}>{huqFilmSizes.map(x=><button key={x} className={size===x?"size-option active":"size-option"} onClick={()=>setSize(x)}><strong>{x}</strong><span>{isArabic?"اطلب السعر":"Get Price"}</span></button>)}</div></div>
    {!isItemAvailable("huq-film") && <StockNotice isArabic={isArabic} />}
    {!showForm?<button className="buy-now-button" disabled={!isItemAvailable("huq-film")} onClick={()=>setShowForm(true)}><MessageCircle size={19}/>{isArabic?"اطلب السعر":"Get Price"}</button>:
    <form className="checkout-form" onSubmit={sendRequest} style={{marginTop:"22px"}}>
      <div className="form-field"><label>{isArabic?"اسم المركز":"Center Name"}</label><input value={centerName} onChange={e=>setCenterName(e.target.value)} required/></div>
      <div className="form-field"><label>{isArabic?"الاسم":"Contact Name"}</label><input value={contactName} onChange={e=>setContactName(e.target.value)} required/></div>
      <div className="form-field"><label>{isArabic?"رقم التليفون":"Phone Number"}</label><input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} required/></div>
      <button className="place-order-button" type="submit"><MessageCircle size={19}/>{isArabic?"إرسال الطلب على واتساب":"Send Request on WhatsApp"}</button>
    </form>}</section></div>
    <section className="product-description-section"><h2>{isArabic?"تفاصيل المنتج":"Product Details"}</h2><div className="product-specifications">
      <SpecCard label={isArabic?"المقاسات":"Sizes"} value="8×10 / 11×14 / 14×17"/><SpecCard label={isArabic?"العلبة":"Box"} value="100 Films"/>
      <SpecCard label={isArabic?"الكرتونة":"Carton"} value="5 Boxes"/><SpecCard label={isArabic?"السعر":"Price"} value={isArabic?"عند الطلب":"On Request"}/>
    </div></section>
  </div></main>;
}

function PrinterDetailPage({
  isArabic,
  printer,
  selectedImage,
  setSelectedImage,
  goHome,
  addCashPrinterToCart,
  buyCashPrinterNow,
}) {
  const [selectedProgram, setSelectedProgram] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [centerName, setCenterName] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [address, setAddress] = useState("");

  const isTargetSelected =
    selectedProgram === "نظام Target" || selectedProgram === "Target System";

  const requestQuote = () => {
    if (!isItemAvailable(printer.id)) return;
    if (!selectedProgram) {
      alert(
        isArabic
          ? "من فضلك اختر نظام الحصول على البرنتر أولاً."
          : "Please choose how you would like to get the printer first."
      );
      return;
    }

    if (isTargetSelected) {
      if (!targetAmount || !centerName || !phone || !governorate || !address) {
        alert(
          isArabic
            ? "من فضلك أكمل بيانات نظام التارجت بالكامل قبل إرسال الطلب."
            : "Please complete all Target System details before sending the request."
        );
        return;
      }
    }

    const message = isTargetSelected
      ? (
          isArabic
            ? `مرحباً RAD VISION، أريد عرض سعر بنظام Target للبرنتر: ${printer.name}

اسم المركز: ${centerName}
رقم الهاتف: ${phone}
المحافظة: ${governorate}
العنوان: ${address}
التارجت الشهري المطلوب: ${targetAmount}`
            : `Hello RAD VISION, I would like a Target System quotation for: ${printer.name}

Center Name: ${centerName}
Phone: ${phone}
Governorate: ${governorate}
Address: ${address}
Requested Monthly Target: ${targetAmount}`
        )
      : (
          isArabic
            ? `مرحباً RAD VISION، أريد عرض سعر للبرنتر: ${printer.name}
النظام المطلوب: ${selectedProgram}`
            : `Hello RAD VISION, I would like a quotation for: ${printer.name}
Requested option: ${selectedProgram}`
        );

    window.open(
      `https://wa.me/201060004999?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main className="product-page">
      <div className="product-page-container">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} />
          {isArabic ? "العودة للبرنترات" : "Back to Printers"}
        </button>

        <div className="product-detail-grid">
          <ProductGallery
            gallery={printer.gallery}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            alt={printer.name}
          />

          <section className="product-buy-panel">
            <span className="product-detail-category">
              {isArabic ? "RAD VISION • طابعات الأشعة" : "RAD VISION • MEDICAL PRINTERS"}
            </span>

            <h1>{printer.name}</h1>
            {!printer.inStock && <StockNotice isArabic={isArabic} />}

            <p className="product-detail-description">
              {printer.type}
            </p>

            <div className="selector-section">
              <strong className="selector-label">
                {isArabic ? "المتاح حاليًا" : "Currently Available"}
              </strong>

              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "14px",
                marginBottom: "6px"
              }}>
                {printer.inStock && printer.availability.map((item) => (
                  <span
                    key={item}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "999px",
                      background: "#eef8f2",
                      color: "#079447",
                      fontWeight: "700",
                      fontSize: "14px",
                      border: "1px solid #ccebd9"
                    }}
                  >
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="selector-section">
              <strong className="selector-label">
                {isArabic ? "المواصفات والمميزات" : "Specifications & Features"}
              </strong>

              <div style={{ marginTop: "14px" }}>
                {printer.features.map((feature) => (
                  <ProductFeature key={feature} text={feature} />
                ))}
              </div>
            </div>

            {printer.cashOnly ? (
              <>
                <div className="cash-printer-price-box">
                  <span>{isArabic ? "السعر كاش" : "Cash Price"}</span>
                  <strong>{printer.price.toLocaleString()} EGP</strong>
                </div>

                <div className="cash-printer-actions">
                  <button
                    type="button"
                    className="add-cart-button"
                    disabled={!printer.inStock}
                    onClick={() => addCashPrinterToCart(printer)}
                  >
                    <ShoppingCart size={19} />
                    {isArabic ? "إضافة للسلة" : "Add to Cart"}
                  </button>

                  <button
                    type="button"
                    className="buy-now-button"
                    disabled={!printer.inStock}
                    onClick={() => buyCashPrinterNow(printer)}
                  >
                    {isArabic ? "شراء الآن" : "Buy Now"}
                  </button>
                </div>

                <div className="product-note">
                  {isArabic
                    ? "هذه الطابعة متاحة للبيع كاش فقط بالسعر الموضح، ولا تتوفر بنظام التارجت أو التقسيط."
                    : "This printer is available for cash purchase only at the displayed price. Target System and installment plans are not available."}
                </div>
              </>
            ) : (
              <>
                <div className="selector-section">
                  <strong className="selector-label">
                    {isArabic
                      ? "اختر طريقة الحصول على البرنتر"
                      : "Choose how you would like to get the printer"}
                  </strong>

                  <div className="size-grid" style={{ marginTop: "12px" }}>
                    {printer.quoteOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={
                          selectedProgram === option
                            ? "size-option active"
                            : "size-option"
                        }
                        onClick={() => {
                          setSelectedProgram(option);
                          if (option !== "نظام Target" && option !== "Target System") {
                            setTargetAmount("");
                          }
                        }}
                      >
                        <strong>{option}</strong>
                        <span>
                          {isArabic ? "اختر هذا النظام" : "Select this option"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {isTargetSelected && (
                  <div className="selector-section">
                    <strong className="selector-label">
                      {isArabic ? "بيانات طلب نظام التارجت" : "Target System Request Details"}
                    </strong>

                    <form
                      className="checkout-form"
                      onSubmit={(event) => {
                        event.preventDefault();
                        requestQuote();
                      }}
                      style={{ marginTop: "16px" }}
                    >
                      <div className="form-field">
                        <label>
                          {isArabic ? "التارجت الشهري المطلوب" : "Requested Monthly Target"}
                        </label>
                        <input
                          type="text"
                          value={targetAmount}
                          onChange={(event) => setTargetAmount(event.target.value)}
                          placeholder={
                            isArabic
                              ? "مثال: 2000 ورقة شهريًا أو 500 فيلم شهريًا"
                              : "Example: 2,000 sheets/month or 500 films/month"
                          }
                          required
                        />
                      </div>

                      <div className="form-field">
                        <label>{isArabic ? "اسم المركز" : "Center Name"}</label>
                        <input
                          type="text"
                          value={centerName}
                          onChange={(event) => setCenterName(event.target.value)}
                          required
                        />
                      </div>

                      <div className="form-field">
                        <label>{isArabic ? "رقم التليفون" : "Phone Number"}</label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          required
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label>{isArabic ? "المحافظة" : "Governorate"}</label>
                          <input
                            type="text"
                            value={governorate}
                            onChange={(event) => setGovernorate(event.target.value)}
                            required
                          />
                        </div>

                        <div className="form-field">
                          <label>{isArabic ? "العنوان" : "Address"}</label>
                          <input
                            type="text"
                            value={address}
                            onChange={(event) => setAddress(event.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </form>
                  </div>
                )}

                <button
                  className="buy-now-button"
                  disabled={!printer.inStock}
                  onClick={requestQuote}
                  style={{
                    width: "100%",
                    marginTop: "22px",
                    opacity: selectedProgram ? 1 : 0.65,
                  }}
                >
                  <MessageCircle size={20} />
                  {isArabic ? "إرسال طلب عرض السعر على واتساب" : "Send Quote Request on WhatsApp"}
                </button>

                <div className="product-note">
                  {isArabic
                    ? isTargetSelected
                      ? "بعد إدخال التارجت وبيانات المركز سيتم إرسال كل التفاصيل مع اسم البرنتر مباشرة على واتساب."
                      : selectedProgram
                        ? `سيتم إرسال طلب عرض السعر على واتساب بالنظام المختار: ${selectedProgram}.`
                        : "اختر أولاً النظام المناسب حسب الخيارات المتاحة لهذا البرنتر."
                    : isTargetSelected
                      ? "Your printer, monthly target and center details will be included in the WhatsApp request."
                      : selectedProgram
                        ? `Your WhatsApp quotation request will include: ${selectedProgram}.`
                        : "Choose one of the available options first."}
                </div>
              </>
            )}
          </section>
        </div>

        <section className="product-description-section">
          <h2>
            {isArabic ? "تفاصيل البرنتر" : "Printer Details"}
          </h2>

          <div className="product-specifications">
            <SpecCard
              label={isArabic ? "الموديل" : "Model"}
              value={printer.name}
            />
            <SpecCard
              label={isArabic ? "المقاسات" : "Sizes"}
              value={printer.sizes.join(" • ")}
            />
            <SpecCard
              label={isArabic ? "الخامة / نوع الطباعة" : "Media"}
              value={printer.media}
            />
            <SpecCard
              label={isArabic ? "أنظمة الإتاحة" : "Available Programs"}
              value={printer.systems}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

function ProductGallery({
  gallery,
  selectedImage,
  setSelectedImage,
  alt,
}) {
  return (
    <section className="product-gallery">
      <div className="main-gallery-image">
        <img src={gallery[selectedImage]} alt={alt} />

        <button
          className="gallery-arrow gallery-left"
          onClick={() =>
            setSelectedImage(
              selectedImage === 0
                ? gallery.length - 1
                : selectedImage - 1
            )
          }
        >
          <ChevronLeft />
        </button>

        <button
          className="gallery-arrow gallery-right"
          onClick={() =>
            setSelectedImage(
              selectedImage === gallery.length - 1
                ? 0
                : selectedImage + 1
            )
          }
        >
          <ChevronRight />
        </button>
      </div>

      <div className="gallery-thumbnails">
        {gallery.map((image, index) => (
          <button
            key={index}
            className={
              selectedImage === index
                ? "gallery-thumb active"
                : "gallery-thumb"
            }
            onClick={() => setSelectedImage(index)}
          >
            <img src={image} alt={`${alt} ${index + 1}`} />
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductFeature({ text }) {
  return (
    <div className="product-feature-line">
      <Check />
      <span>{text}</span>
    </div>
  );
}

function PurchaseArea({
  isArabic,
  quantity,
  setQuantity,
  total,
  addToCart,
  buyNow,
  inStock = true,
}) {
  return (
    <>
      {!inStock && <StockNotice isArabic={isArabic} />}
      <div className="purchase-row">
        <div className="quantity-picker">
          <button
            onClick={() =>
              setQuantity(Math.max(1, quantity - 1))
            }
          >
            <Minus size={17} />
          </button>

          <strong>{quantity}</strong>

          <button onClick={() => setQuantity(quantity + 1)}>
            <Plus size={17} />
          </button>
        </div>

        <div className="current-price">
          <small>{isArabic ? "الإجمالي" : "Total"}</small>
          <strong>{total.toLocaleString()} EGP</strong>
        </div>
      </div>

      <div className="product-action-buttons">
        <button className="add-cart-button" onClick={addToCart} disabled={!inStock}>
          <ShoppingCart size={19} />
          {isArabic ? "إضافة للسلة" : "Add to Cart"}
        </button>

        <button className="buy-now-button" onClick={buyNow} disabled={!inStock}>
          {isArabic ? "شراء الآن" : "Buy Now"}
        </button>
      </div>
    </>
  );
}

function SpecCard({ label, value }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function CartPage({
  isArabic,
  cart,
  cartTotal,
  changeCartQuantity,
  removeCartItem,
  setPage,
  goHome,
}) {
  return (
    <main className="cart-page">
      <div className="cart-container">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft />
          {isArabic ? "متابعة التسوق" : "Continue Shopping"}
        </button>

        <div className="cart-heading">
          <div>
            <span className="small-title">RAD VISION CART</span>
            <h1>
              {isArabic ? "سلة المشتريات" : "Shopping Cart"}
            </h1>
          </div>

          <ShoppingBag size={34} />
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingCart size={60} />

            <h2>
              {isArabic ? "السلة فارغة" : "Your cart is empty"}
            </h2>

            <button onClick={goHome}>
              {isArabic ? "تصفح المنتجات" : "Browse Products"}
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>

                    <span>
                      {item.size}{item.dimensions ? ` • ${item.dimensions}` : ""}
                    </span>

                    {item.color && (
                      <span>
                        {isArabic ? "اللون:" : "Color:"}{" "}
                        {item.color}
                      </span>
                    )}

                    {item.weight && (
                      <span>
                        {isArabic ? "الوزن:" : "Weight:"}{" "}
                        {item.weight}
                      </span>
                    )}

                    <strong>
                      {item.price.toLocaleString()} EGP
                    </strong>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-picker small">
                      <button
                        onClick={() =>
                          changeCartQuantity(item.id, -1)
                        }
                      >
                        <Minus />
                      </button>

                      <strong>{item.quantity}</strong>

                      <button
                        onClick={() =>
                          changeCartQuantity(item.id, 1)
                        }
                      >
                        <Plus />
                      </button>
                    </div>

                    <button
                      className="remove-item"
                      onClick={() => removeCartItem(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>
                {isArabic ? "ملخص الطلب" : "Order Summary"}
              </h2>

              <div>
                <span>
                  {isArabic ? "المنتجات" : "Products"}
                </span>
                <strong>
                  {cartTotal.toLocaleString()} EGP
                </strong>
              </div>

              <div>
                <span>{isArabic ? "الشحن" : "Delivery"}</span>
                <strong>
                  {isArabic ? "يحدد لاحقًا" : "Calculated later"}
                </strong>
              </div>

              <div className="cart-total">
                <span>{isArabic ? "الإجمالي" : "Total"}</span>
                <strong>
                  {cartTotal.toLocaleString()} EGP
                </strong>
              </div>

              <button
                className="checkout-button"
                onClick={() => {
                  setPage("checkout");
                  window.scrollTo(0, 0);
                }}
              >
                {isArabic ? "إتمام الطلب" : "Proceed to Checkout"}
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

function CheckoutPage({
  isArabic,
  cart,
  cartTotal,
  setPage,
  navigateToPage,
}) {
  const [centerName, setCenterName] = useState("");
  const [contactName, setContactName] = useState("");
  const [countryCode, setCountryCode] = useState("+20");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const selectedCountry =
    phoneCountries.find((country) => country.code === countryCode) ||
    phoneCountries[0];

  const sendOrderToWhatsApp = (e) => {
    e.preventDefault();
    if (cart.some((item) => !isItemAvailable(item.productId))) {
      alert(isArabic ? "يوجد منتج غير متوفر في السلة. احذفه قبل تأكيد الطلب." : "Your cart contains an unavailable item. Please remove it before checkout.");
      return;
    }

    if (!cart.length) {
      alert(isArabic ? "السلة فارغة." : "Your cart is empty.");
      return;
    }

    const orderLines = cart
      .map((item, index) => {
        const extras = [item.size, item.color, item.weight]
          .filter(Boolean)
          .join(" • ");
        const lineTotal = (item.price * item.quantity).toLocaleString();

        return isArabic
          ? `${index + 1}) ${item.name}\n${extras ? `المواصفات: ${extras}\n` : ""}الكمية: ${item.quantity}\nالسعر: ${lineTotal} EGP`
          : `${index + 1}) ${item.name}\n${extras ? `Specifications: ${extras}\n` : ""}Qty: ${item.quantity}\nTotal: ${lineTotal} EGP`;
      })
      .join("\n\n");

    const fullPhone = `${countryCode}${phone.replace(/^0+/, "")}`;

    const message = isArabic
      ? `مرحباً RAD VISION 👋

أريد تأكيد الطلب التالي:

📦 تفاصيل الطلب:
${orderLines}

💰 إجمالي الطلب: ${cartTotal.toLocaleString()} EGP

👤 بيانات العميل:
اسم المركز / المستشفى: ${centerName}
اسم المسؤول: ${contactName}
الدولة: ${selectedCountry.nameAr}
رقم الهاتف: ${fullPhone}
المحافظة: ${governorate}
المنطقة: ${area}
العنوان: ${address}${notes ? `\nملاحظات: ${notes}` : ""}`
      : `Hello RAD VISION 👋

I would like to confirm the following order:

📦 Order Details:
${orderLines}

💰 Order Total: ${cartTotal.toLocaleString()} EGP

👤 Customer Details:
Center / Hospital Name: ${centerName}
Contact Name: ${contactName}
Country: ${selectedCountry.nameEn}
Phone: ${fullPhone}
Governorate: ${governorate}
Area: ${area}
Address: ${address}${notes ? `\nNotes: ${notes}` : ""}`;

    window.open(
      `https://wa.me/201060004999?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <button className="back-button" onClick={() => navigateToPage("cart")}>
          <ArrowLeft />
          {isArabic ? "العودة للسلة" : "Back to Cart"}
        </button>

        <div className="checkout-grid">
          <section>
            <span className="small-title">CHECKOUT</span>
            <h1>{isArabic ? "بيانات الطلب" : "Checkout"}</h1>

            <form className="checkout-form" onSubmit={sendOrderToWhatsApp}>
              <div className="form-row">
                <div className="form-field">
                  <label>
                    {isArabic
                      ? "اسم المركز / المستشفى"
                      : "Center / Hospital Name"}
                  </label>
                  <input
                    value={centerName}
                    onChange={(e) => setCenterName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>{isArabic ? "اسم المسؤول" : "Contact Name"}</label>
                  <input
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label>
                    {isArabic
                      ? "الدولة / كود الاتصال"
                      : "Country / Dial Code"}
                  </label>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    required
                  >
                    {phoneCountries.map((country) => (
                      <option key={country.code} value={country.code}>
                        {isArabic ? country.nameAr : country.nameEn} (
                        {country.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>{isArabic ? "رقم الهاتف" : "Phone Number"}</label>
                  <input
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label>{isArabic ? "المحافظة" : "Governorate"}</label>
                  <input
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>{isArabic ? "المنطقة" : "Area"}</label>
                  <input
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label>
                  {isArabic ? "العنوان بالتفصيل" : "Detailed Address"}
                </label>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label>{isArabic ? "ملاحظات" : "Notes"}</label>
                <textarea
                  rows="4"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isArabic ? "أي ملاحظات على الطلب..." : "Any order notes..."
                  }
                />
              </div>

              <button className="place-order-button" type="submit">
                <MessageCircle />
                {isArabic
                  ? "تأكيد الطلب على واتساب"
                  : "Confirm Order on WhatsApp"}
              </button>
            </form>
          </section>

          <aside className="checkout-summary">
            <h2>{isArabic ? "طلبك" : "Your Order"}</h2>

            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <strong>{item.name}</strong>
                  <span>
                    {item.size}
                    {item.color ? ` • ${item.color}` : ""}
                    {item.weight ? ` • ${item.weight}` : ""}
                    {" × "}
                    {item.quantity}
                  </span>
                </div>

                <b>{(item.price * item.quantity).toLocaleString()} EGP</b>
              </div>
            ))}

            <div className="checkout-total">
              <span>{isArabic ? "الإجمالي" : "Total"}</span>
              <strong>{cartTotal.toLocaleString()} EGP</strong>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function PrinterQuoteSection({ isArabic }) {
  const [facilityName, setFacilityName] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [countryCode, setCountryCode] = useState("+20");
  const [phone, setPhone] = useState("");
  const [printer, setPrinter] = useState("");
  const [targetAmount, setTargetAmount] = useState("");

  const selectedCountry =
    phoneCountries.find((country) => country.code === countryCode) ||
    phoneCountries[0];

  const sendPrinterQuoteToWhatsApp = (event) => {
    event.preventDefault();

    const fullPhone = `${countryCode}${phone.replace(/^0+/, "")}`;

    const message = isArabic
      ? `مرحباً RAD VISION 👋

أريد طلب عرض سعر للطابعة.

🏥 بيانات المركز / المستشفى:
اسم المركز / المستشفى: ${facilityName}
الدولة: ${selectedCountry.nameAr}
رقم الهاتف: ${fullPhone}
المحافظة: ${governorate}
المنطقة: ${area}
العنوان: ${address}

🖨️ تفاصيل الطلب:
الطابعة المطلوبة: ${printer}
التارجت الشهري المطلوب: ${targetAmount}`
      : `Hello RAD VISION 👋

I would like to request a printer quotation.

🏥 Center / Hospital Details:
Center / Hospital Name: ${facilityName}
Country: ${selectedCountry.nameEn}
Phone: ${fullPhone}
Governorate: ${governorate}
Area: ${area}
Address: ${address}

🖨️ Request Details:
Requested Printer: ${printer}
Required Monthly Target: ${targetAmount}`;

    window.open(
      `https://wa.me/201060004999?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="quote-section" id="quote">
      <div className="quote-container">
        <div className="quote-intro">
          <span className="small-title">
            {isArabic ? "عروض الطابعات" : "PRINTER QUOTATION"}
          </span>

          <h2>
            {isArabic ? "اطلب عرض سعر للطابعة" : "Request a Printer Quote"}
          </h2>

          <p>
            {isArabic
              ? "أدخل بيانات المركز أو المستشفى وحدد الطابعة والتارجت الشهري المطلوب، وسيتم إرسال الطلب مباشرة إلى فريق RAD VISION على واتساب."
              : "Enter your center or hospital details, select the printer and required monthly target, and send the request directly to RAD VISION on WhatsApp."}
          </p>
        </div>

        <form className="quote-form" onSubmit={sendPrinterQuoteToWhatsApp}>
          <div className="form-field">
            <label>
              {isArabic
                ? "اسم المركز / المستشفى"
                : "Center / Hospital Name"}
            </label>
            <input
              type="text"
              value={facilityName}
              onChange={(e) => setFacilityName(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>{isArabic ? "المحافظة" : "Governorate"}</label>
              <input
                type="text"
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>{isArabic ? "المنطقة" : "Area"}</label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label>{isArabic ? "العنوان بالتفصيل" : "Detailed Address"}</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>
                {isArabic
                  ? "الدولة / كود الاتصال"
                  : "Country / Dial Code"}
              </label>

              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                required
              >
                {phoneCountries.map((country) => (
                  <option key={country.code} value={country.code}>
                    {isArabic ? country.nameAr : country.nameEn} (
                    {country.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>{isArabic ? "رقم الهاتف" : "Phone Number"}</label>
              <input
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>{isArabic ? "الطابعة المطلوبة" : "Requested Printer"}</label>

              <select
                value={printer}
                onChange={(e) => setPrinter(e.target.value)}
                required
              >
                <option value="" disabled>
                  {isArabic ? "اختر الطابعة" : "Select Printer"}
                </option>

                <option>Epson 869R</option>
                <option>HUQ Thermal Printer</option>
                <option>Xerox C60 / C70</option>
                <option>Xerox 7835 / 7845 / 7855</option>
              </select>
            </div>

            <div className="form-field">
              <label>
                {isArabic
                  ? "التارجت الشهري المطلوب"
                  : "Required Monthly Target"}
              </label>

              <input
                type="number"
                min="1"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder={
                  isArabic
                    ? "اكتب الكمية المطلوبة شهرياً"
                    : "Enter monthly quantity"
                }
                required
              />
            </div>
          </div>

          <button className="submit-button" type="submit">
            <MessageCircle size={20} />
            {isArabic
              ? "إرسال طلب عرض السعر على واتساب"
              : "Send Quote Request on WhatsApp"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer({ logo, isArabic }) {
  return (
    <footer className="footer modern-footer footer-clean">
      <div className="footer-clean-grid">
        <div className="footer-brand footer-brand-clean">
          <img src={logo} alt="Rad Vision" />

          <p>
            {isArabic
              ? "حلول متكاملة للطباعة والتصوير الطبي وتجهيز مراكز الأشعة والمستشفيات."
              : "Complete medical imaging, printing and radiology-center solutions for hospitals and imaging centers."}
          </p>

          <div className="footer-social-row footer-social-clean">
            <a
              href="https://www.facebook.com/profile.php?id=61585514651931"
              target="_blank"
              rel="noreferrer"
              aria-label="Rad Vision Facebook"
            >
              <span className="facebook-letter" aria-hidden="true">
                f
              </span>
              <span>
                <small>{isArabic ? "تابعنا على فيسبوك" : "Follow us on Facebook"}</small>
                <strong>Rad Vision</strong>
              </span>
            </a>

            <a
              href="https://wa.me/201060004999"
              target="_blank"
              rel="noreferrer"
              aria-label="Rad Vision WhatsApp"
            >
              <span className="whatsapp-footer-icon" aria-hidden="true">
                <MessageCircle size={18} />
              </span>
              <span>
                <small>{isArabic ? "تواصل معنا على واتساب" : "Contact us on WhatsApp"}</small>
                <strong>01060004999</strong>
              </span>
            </a>
          </div>
        </div>

        <div className="footer-contact footer-contact-clean">
          <h3>{isArabic ? "معلومات التواصل" : "Contact Information"}</h3>

          <a href="tel:+201060004999">
            <span className="footer-contact-icon">
              <Phone size={19} />
            </span>
            <span>01060004999</span>
          </a>

          <a
            href="https://wa.me/201060004999"
            target="_blank"
            rel="noreferrer"
          >
            <span className="footer-contact-icon">
              <MessageCircle size={19} />
            </span>
            <span>01060004999</span>
          </a>

          <div>
            <span className="footer-contact-icon">
              <MapPin size={19} />
            </span>
            <span>Alexandria, Miami, Galal Hamad St</span>
          </div>

          <a
            href="https://www.facebook.com/profile.php?id=61585514651931"
            target="_blank"
            rel="noreferrer"
          >
            <span className="facebook-letter" aria-hidden="true">
              f
            </span>
            <span>Rad Vision</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <div className="footer-bottom footer-bottom-clean">
        <span>
          {isArabic
            ? "© 2026 RAD VISION. جميع الحقوق محفوظة."
            : "© 2026 RAD VISION. All rights reserved."}
        </span>

        <span>
          {isArabic
            ? "حلول متكاملة للطباعة والتصوير الطبي"
            : "Medical Imaging & Printing Solutions"}
        </span>
      </div>
    </footer>
  );
}

export default App;