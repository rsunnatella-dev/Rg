const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require("/root/.claude/skills/synced/e4cc53ff-db88-48ea-904f-a738964750fe_34a85e79-83cb-4d0e-8f8b-977c852762a6/pptx/scripts/apply_theme.js");

const THEME = {
  name: "Восточная мысль",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "10302A", lt1: "FFFFFF", dk2: "0B4F43", lt2: "EEF3EF",
    accent1: "C8A12B", accent2: "0B4F43", accent3: "2E8B7A",
    accent4: "8C2F39", accent5: "5B7C99", accent6: "E8DDB5",
    hlink: "0B4F43", folHlink: "5B7C99",
  },
};
const HEX = { dark: "0B3A31", emerald: "0B4F43", gold: "C8A12B", mint: "2E8B7A", wine: "8C2F39", pale: "EEF3EF", ink: "10302A", sand: "E8DDB5" };

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Восточные мыслители об исламе; Религия и мораль (аль-Газали, «Тавба»)";
const C = pres.SchemeColor;

pres.defineSlideMaster({
  title: "DARK",
  background: { color: HEX.dark },
  objects: [],
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: "FFFFFF" },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.3, w: 8.9, h: 0.85, fontFace: "Cambria", fontSize: 28, bold: true, color: C.text2, valign: "middle", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: "6B7F78", align: "right" },
});

async function icon(Comp, color = "#FFFFFF", size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontFace: "Calibri", margin: 0, color: HEX.ink }, o));
function content(title, notes, section) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  if (notes) s.addNotes(notes);
  return s;
}
function dark(notes, section) {
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: section });
  if (notes) s.addNotes(notes);
  return s;
}
const shadow = () => ({ type: "outer", color: "000000", blur: 8, offset: 2, angle: 90, opacity: 0.12 });
function card(s, x, y, w, h, name, fill = C.background2) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill, width: 0 }, shadow: shadow(), objectName: name });
}
function circleNum(s, x, y, n, d = 0.5, fill = HEX.gold, fc = HEX.dark) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: "Номер " + n });
  T(s, String(n), { x, y, w: d, h: d, align: "center", valign: "middle", bold: true, fontSize: 16, color: fc, fontFace: "Cambria" });
}
function bullets(items, size = 16, color = HEX.ink) {
  return items.map((t, i) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: i < items.length - 1, paraSpaceAfter: 8, fontSize: size, color } }));
}

(async () => {
  const ic = {
    book: await icon(fa.FaBook), heart: await icon(fa.FaHeartbeat), calc: await icon(fa.FaCalculator),
    star: await icon(fa.FaStar), scale: await icon(fa.FaBalanceScale), mosque: await icon(fa.FaMosque),
    globe: await icon(fa.FaGlobeAsia), hand: await icon(fa.FaHandHoldingHeart), bulb: await icon(fa.FaLightbulb),
    pen: await icon(fa.FaFeatherAlt), school: await icon(fa.FaUniversity),
  };

  // ---------- 1. Титул ----------
  pres.addSection({ title: "Введение" });
  let s = dark("Презентация содержит два эссе: о влиянии ислама на развитие человечества глазами восточных мыслителей и о соотношении религии и морали по трактату аль-Газали «Тавба».", "Введение");
  s.addShape(pres.shapes.OVAL, { x: 6.6, y: -1.2, w: 5.2, h: 5.2, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Круг-мотив" });
  s.addShape(pres.shapes.OVAL, { x: 7.9, y: 2.9, w: 3.4, h: 3.4, fill: { color: HEX.gold, transparency: 15 }, line: { color: HEX.gold, width: 0 }, objectName: "Круг-акцент" });
  s.addImage({ data: ic.mosque, x: 8.15, y: 0.9, w: 1.3, h: 1.3, altText: "Значок мечети" });
  T(s, "ЭССЕ  ·  ДВЕ ТЕМЫ", { x: 0.7, y: 0.8, w: 6, h: 0.35, fontSize: 14, bold: true, color: HEX.gold, charSpacing: 4 });
  T(s, "Ислам, разум и нравственность", { x: 0.7, y: 1.4, w: 6.6, h: 1.5, fontFace: "Cambria", fontSize: 40, bold: true, color: "FFFFFF", valign: "top" });
  T(s, [
    { text: "1. Восточные мыслители о влиянии исламской религии на развитие человечества", options: { breakLine: true, paraSpaceAfter: 6 } },
    { text: "2. Религия и мораль: по произведению аль-Газали «Тавба» (Покаяние)" },
  ], { x: 0.7, y: 3.3, w: 6.3, h: 1.3, fontSize: 16, color: HEX.sand, valign: "top" });

  // ---------- 2. План ----------
  s = content("План презентации", "20 слайдов: часть I — слайды 3–13, часть II — слайды 14–20.", "Введение");
  const colsPlan = [
    ["I", "Влияние ислама на развитие человечества", ["Золотой век науки", "Фараби, Ибн Сина, Бируни", "Ибн Рушд и Ибн Хальдун", "Вклад в мировую культуру и этику"], "Слайды 3–13"],
    ["II", "Религия и мораль: аль-Газали «Тавба»", ["Личность и наследие Газали", "Суть и условия покаяния", "Религия как основа морали", "Современное значение"], "Слайды 14–20"],
  ];
  colsPlan.forEach((c, i) => {
    const x = 0.55 + i * 4.55;
    card(s, x, 1.4, 4.3, 3.5, "Карточка части " + c[0]);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 1.65, w: 0.7, h: 0.7, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Круг " + c[0] });
    T(s, c[0], { x: x + 0.3, y: 1.65, w: 0.7, h: 0.7, align: "center", valign: "middle", bold: true, fontSize: 22, color: "FFFFFF", fontFace: "Cambria" });
    T(s, c[1], { x: x + 1.2, y: 1.6, w: 2.9, h: 0.85, fontSize: 18, bold: true, color: HEX.emerald, valign: "middle", fontFace: "Cambria" });
    T(s, bullets(c[2], 16), { x: x + 0.35, y: 2.7, w: 3.7, h: 1.7, valign: "top" });
    T(s, c[4], { x: x + 0.35, y: 4.4, w: 3.7, h: 0.35, fontSize: 12, color: "5E716A", italic: true });
  });

  // ---------- 3. Разделитель I ----------
  pres.addSection({ title: "Часть I. Влияние ислама" });
  s = dark("Первое эссе.", "Часть I. Влияние ислама");
  s.addShape(pres.shapes.OVAL, { x: -1.5, y: 2.5, w: 5, h: 5, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Круг-мотив" });
  T(s, "ЧАСТЬ I", { x: 4.2, y: 1.5, w: 5, h: 0.4, fontSize: 16, bold: true, color: HEX.gold, charSpacing: 4 });
  T(s, "Восточные мыслители о влиянии исламской религии на развитие человечества", { x: 4.2, y: 2.0, w: 5.3, h: 2.2, fontFace: "Cambria", fontSize: 30, bold: true, color: "FFFFFF", valign: "top" });
  s.addImage({ data: ic.globe, x: 1.0, y: 3.6, w: 1.6, h: 1.6, altText: "Значок земного шара" });

  // ---------- 4. Введение эссе 1 ----------
  s = content("Тезис: вера как двигатель знания", "Главная мысль эссе: в исламской цивилизации религиозный призыв к познанию стал движущей силой науки, образования и нравственного развития, а мыслители Востока передали это наследие всему миру.", "Часть I. Влияние ислама");
  card(s, 0.55, 1.4, 5.1, 3.5, "Тезис");
  T(s, "Главная идея", { x: 0.85, y: 1.6, w: 4.5, h: 0.4, fontSize: 14, bold: true, color: HEX.gold });
  T(s, "Ислам не противопоставлял веру и знание: первое слово Откровения — «Читай!», а поиск знания считался долгом верующего. Из этого выросла цивилизация библиотек, обсерваторий, медресе и больниц, давшая миру Фараби, Ибн Сину, Бируни и других мыслителей.", { x: 0.85, y: 2.05, w: 4.5, h: 2.7, fontSize: 17, valign: "top" });
  const qs = ["Что дал ислам науке и образованию?", "Как мыслители Востока соединяли веру и разум?", "Что это наследие значит для человечества?"];
  qs.forEach((q, i) => {
    const y = 1.4 + i * 1.2;
    card(s, 5.95, y, 3.5, 1.05, "Вопрос " + (i + 1));
    circleNum(s, 6.15, y + 0.28, i + 1, 0.5, HEX.emerald, "FFFFFF");
    T(s, q, { x: 6.85, y: y + 0.08, w: 2.45, h: 0.9, fontSize: 14, valign: "middle", bold: true });
  });

  // ---------- 5. Хронология ----------
  s = content("Хронология восточной мысли", "Шесть мыслителей охватывают период от IX до XIV века — от расцвета Багдада до Северной Африки и Андалусии.", "Часть I. Влияние ислама");
  const tl = [
    ["780–850", "аль-Хорезми", "алгебра, алгоритм"],
    ["870–950", "аль-Фараби", "философия, «Второй учитель»"],
    ["973–1048", "аль-Бируни", "астрономия, география"],
    ["980–1037", "Ибн Сина", "«Канон врачебной науки»"],
    ["1126–1198", "Ибн Рушд", "комментарии к Аристотелю"],
    ["1332–1406", "Ибн Хальдун", "«Мукаддима», социология"],
  ];
  s.addShape(pres.shapes.LINE, { x: 0.8, y: 2.45, w: 8.4, h: 0, line: { color: HEX.mint, width: 3 }, objectName: "Линия времени" });
  tl.forEach((t, i) => {
    const w = 1.45, x = 0.55 + i * 1.5;
    T(s, t[0], { x, y: 1.5, w, h: 0.4, align: "center", fontSize: 14, bold: true, color: HEX.mint });
    s.addShape(pres.shapes.OVAL, { x: x + w / 2 - 0.17, y: 2.28, w: 0.34, h: 0.34, fill: { color: HEX.gold }, line: { color: "FFFFFF", width: 2 }, objectName: "Точка " + (i + 1) });
    card(s, x, 2.95, w, 1.9, "Карточка " + t[1]);
    T(s, t[1], { x: x + 0.1, y: 3.05, w: w - 0.2, h: 0.7, align: "center", valign: "middle", fontSize: 15, bold: true, color: HEX.emerald, fontFace: "Cambria" });
    T(s, t[2], { x: x + 0.1, y: 3.8, w: w - 0.2, h: 0.95, align: "center", valign: "top", fontSize: 13 });
  });

  // ---------- 6. Дом мудрости ----------
  s = content("Дом мудрости: знание как общее дело", "Багдад при халифе аль-Мамуне стал центром перевода: греческие, индийские и персидские сочинения были осмыслены на арабском языке и стали основой новой науки.", "Часть I. Влияние ислама");
  s.addShape(pres.shapes.OVAL, { x: 0.55, y: 1.45, w: 1.3, h: 1.3, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Фон значка" });
  s.addImage({ data: ic.school, x: 0.9, y: 1.8, w: 0.6, h: 0.6, altText: "Значок учебного заведения" });
  T(s, "Багдад, IX век", { x: 2.1, y: 1.5, w: 4, h: 0.5, fontSize: 22, bold: true, color: HEX.emerald, fontFace: "Cambria" });
  T(s, "Байт аль-Хикма при халифе аль-Мамуне — библиотека, школа переводчиков и научный центр.", { x: 2.1, y: 2.0, w: 7.3, h: 0.8, fontSize: 16, valign: "top" });
  const dm = [["Переводы", "Труды Греции, Индии и Персии на арабском"], ["Бумага", "Дешёвая книга, сотни библиотек и скрипториев"], ["Язык науки", "Арабский стал общим языком учёных"]];
  dm.forEach((d, i) => {
    const x = 0.55 + i * 3.05;
    card(s, x, 3.1, 2.85, 1.75, "Карточка " + d[0]);
    T(s, d[0], { x: x + 0.25, y: 3.25, w: 2.4, h: 0.45, fontSize: 18, bold: true, color: HEX.emerald, fontFace: "Cambria" });
    T(s, d[1], { x: x + 0.25, y: 3.75, w: 2.4, h: 1.0, fontSize: 14, valign: "top" });
  });

  // ---------- 7. Хорезми и Бируни ----------
  s = content("Центральная Азия: аль-Хорезми и аль-Бируни", "Хорезм дал миру алгебру и алгоритм, а Бируни — образец энциклопедиста: астроном, географ, историк, исследователь культур.", "Часть I. Влияние ислама");
  [["Мухаммад аль-Хорезми", "ок. 780–850", ["«Китаб аль-джебр»: от него — слово «алгебра»", "Имя Хорезми дало слово «алгоритм»", "Распространил индийскую десятичную систему счёта"], ic.calc, HEX.emerald],
   ["Абу Райхан аль-Бируни", "973–1048", ["Измерил радиус Земли, обсуждал её вращение", "«Индия»: беспристрастное изучение чужой культуры", "Идея: истину ищут, а не навязывают"], ic.globe, HEX.mint]].forEach((p, i) => {
    const x = 0.55 + i * 4.55;
    card(s, x, 1.4, 4.3, 3.5, p[0]);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 1.6, w: 0.8, h: 0.8, fill: { color: p[4] }, line: { color: p[4], width: 0 }, objectName: "Фон значка" });
    s.addImage({ data: p[3], x: x + 0.5, y: 1.8, w: 0.4, h: 0.4, altText: "Значок" });
    T(s, p[0], { x: x + 1.3, y: 1.6, w: 2.8, h: 0.5, fontSize: 18, bold: true, color: HEX.emerald, fontFace: "Cambria", valign: "middle" });
    T(s, p[1], { x: x + 1.3, y: 2.05, w: 2.8, h: 0.35, fontSize: 13, color: "5E716A", italic: true });
    T(s, bullets(p[2], 15), { x: x + 0.3, y: 2.75, w: 3.7, h: 2.0, valign: "top" });
  });

  // ---------- 8. Аль-Фараби ----------
  s = content("Аль-Фараби: «Второй учитель»", "Фараби получил почётное прозвание «Второй учитель» (после Аристотеля). В «Трактате о взглядах жителей добродетельного города» он описал общество, где цель — счастье, достигаемое знанием и добродетелью.", "Часть I. Влияние ислама");
  T(s, "ок. 870–950 · родом из Фараба (Отрар)", { x: 0.55, y: 1.25, w: 6, h: 0.35, fontSize: 14, italic: true, color: "5E716A" });
  const ff = [["Классификация наук", "Логика, математика, физика, метафизика, этика и политика в единой системе", ic.book],
              ["Добродетельный город", "Идеальное общество: правитель-мудрец, справедливость, взаимопомощь", ic.scale],
              ["Счастье как цель", "Высшее благо достигается знанием и нравственным совершенствованием", ic.star]];
  ff.forEach((f, i) => {
    const y = 1.8 + i * 1.05;
    card(s, 0.55, y, 6.0, 0.9, "Строка " + f[0]);
    s.addShape(pres.shapes.OVAL, { x: 0.75, y: y + 0.17, w: 0.56, h: 0.56, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Фон значка" });
    s.addImage({ data: f[2], x: 0.9, y: y + 0.32, w: 0.26, h: 0.26, altText: "Значок" });
    T(s, f[0], { x: 1.55, y: y + 0.07, w: 4.8, h: 0.35, fontSize: 16, bold: true, color: HEX.emerald });
    T(s, f[1], { x: 1.55, y: y + 0.42, w: 4.8, h: 0.45, fontSize: 13, valign: "top" });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.85, y: 1.8, w: 2.6, h: 3.0, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, shadow: shadow(), objectName: "Цитата-карточка" });
  T(s, "Знание и добродетель — два крыла одного человека и одного общества.", { x: 7.05, y: 2.0, w: 2.2, h: 2.6, fontSize: 17, italic: true, color: "FFFFFF", fontFace: "Cambria", valign: "middle" });

  // ---------- 9. Ибн Сина ----------
  s = content("Ибн Сина: медицина и философия", "«Канон врачебной науки» был переведён на латынь в XII веке и в Европе служил базовым учебником медицины на протяжении нескольких столетий.", "Часть I. Влияние ислама");
  card(s, 0.55, 1.4, 3.1, 3.5, "Блок Канон");
  s.addShape(pres.shapes.OVAL, { x: 1.55, y: 1.45, w: 1.1, h: 1.1, fill: { color: HEX.wine }, line: { color: HEX.wine, width: 0 }, objectName: "Фон" });
  s.addImage({ data: ic.heart, x: 1.85, y: 1.75, w: 0.5, h: 0.5, altText: "Значок сердцебиения" });
  T(s, "«Канон врачебной науки»", { x: 0.75, y: 2.75, w: 2.7, h: 0.8, fontSize: 18, bold: true, color: HEX.emerald, fontFace: "Cambria", align: "center", valign: "middle" });
  T(s, "980–1037", { x: 0.75, y: 3.6, w: 2.7, h: 0.4, fontSize: 16, align: "center", color: HEX.gold, bold: true });
  T(s, "Бухара · Хорезм · Исфахан", { x: 0.75, y: 4.0, w: 2.7, h: 0.5, fontSize: 13, align: "center", color: "5E716A" });
  T(s, bullets([
    "Система диагностики, гигиены и лечения; описание заразных болезней",
    "Латинский перевод XII века; учебник европейских университетов",
    "«Книга исцеления»: философия, логика, естествознание",
    "Идея единства тела и души, пути познания разумом",
  ], 16), { x: 4.0, y: 1.5, w: 5.4, h: 3.3, valign: "top" });

  // ---------- 10. Ибн Рушд и Ибн Хальдун ----------
  s = content("Мост между мирами: Ибн Рушд и Ибн Хальдун", "Ибн Рушд (Аверроэс) — Андалусия; его комментарии к Аристотелю повлияли на европейскую схоластику. Ибн Хальдун в «Мукаддиме» заложил основы науки об обществе.", "Часть I. Влияние ислама");
  [["Ибн Рушд (Аверроэс)", "1126–1198 · Кордова", ["Комментарии к Аристотелю", "Согласие религии и философии", "Влияние на европейских схоластов"], HEX.emerald],
   ["Ибн Хальдун", "1332–1406 · Тунис, Каир", ["«Мукаддима» — введение в историю", "Законы развития и упадка государств", "Сплочённость (асабийя) и роль образования"], HEX.mint]].forEach((p, i) => {
    const x = 0.55 + i * 4.55;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.4, w: 4.3, h: 1.1, fill: { color: p[3] }, line: { color: p[3], width: 0 }, objectName: "Шапка " + p[0] });
    T(s, p[0], { x: x + 0.3, y: 1.48, w: 3.8, h: 0.55, fontSize: 20, bold: true, color: "FFFFFF", fontFace: "Cambria", valign: "middle" });
    T(s, p[1], { x: x + 0.3, y: 2.02, w: 3.8, h: 0.35, fontSize: 13, color: HEX.sand });
    card(s, x, 2.5, 4.3, 2.4, "Содержание " + p[0]);
    T(s, bullets(p[2], 16), { x: x + 0.3, y: 2.7, w: 3.7, h: 2.0, valign: "top" });
  });

  // ---------- 11. Вклад в человечество ----------
  s = content("Вклад в развитие человечества", "Эти достижения составили часть фундамента современной науки и образования.", "Часть I. Влияние ислама");
  const grid = [
    [ic.calc, "Математика", "Алгебра, десятичная система, тригонометрия"],
    [ic.star, "Астрономия", "Обсерватории: Мараге, Самарканд Улугбека"],
    [ic.heart, "Медицина", "Больницы, клиническое описание, фармакология"],
    [ic.book, "Книга и библиотека", "Бумага, переводы, энциклопедии"],
    [ic.globe, "География и история", "Путешествия, карты, наука об обществе"],
    [ic.school, "Образование", "Медресе, ученые степени, идея доступа к знанию"],
  ];
  grid.forEach((g, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.55 + col * 3.05, y = 1.4 + row * 1.75;
    card(s, x, y, 2.85, 1.55, "Карточка " + g[1]);
    s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: y + 0.2, w: 0.55, h: 0.55, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Фон значка" });
    s.addImage({ data: g[0], x: x + 0.34, y: y + 0.34, w: 0.27, h: 0.27, altText: "Значок" });
    T(s, g[1], { x: x + 0.9, y: y + 0.2, w: 1.85, h: 0.55, fontSize: 15, bold: true, color: HEX.emerald, valign: "middle" });
    T(s, g[2], { x: x + 0.2, y: y + 0.85, w: 2.5, h: 0.65, fontSize: 13, valign: "top" });
  });

  // ---------- 12. Этика и общество ----------
  s = content("Нравственный вклад: справедливость и забота", "Влияние ислама не ограничивается наукой: нормы справедливости, благотворительность и вакфы сформировали социальную ткань обществ Востока.", "Часть I. Влияние ислама");
  const eth = [["Справедливость (адль)", "Равенство перед законом, ответственность власти", ic.scale], ["Закят и вакф", "Помощь нуждающимся; вакфы финансировали школы и больницы", ic.hand], ["Знание как долг", "Образование — обязанность, а не привилегия", ic.bulb]];
  eth.forEach((e, i) => {
    const x = 0.55 + i * 3.05;
    card(s, x, 1.4, 2.85, 3.5, "Карточка " + e[0]);
    s.addShape(pres.shapes.OVAL, { x: x + 0.9, y: 1.65, w: 1.05, h: 1.05, fill: { color: HEX.gold }, line: { color: HEX.gold, width: 0 }, objectName: "Фон значка" });
    s.addImage({ data: e[2], x: x + 1.2, y: 1.95, w: 0.45, h: 0.45, altText: "Значок" });
    T(s, e[0], { x: x + 0.2, y: 2.95, w: 2.45, h: 0.5, fontSize: 18, bold: true, color: HEX.emerald, fontFace: "Cambria", align: "center", valign: "middle" });
    T(s, e[1], { x: x + 0.25, y: 3.55, w: 2.35, h: 1.2, fontSize: 14, align: "center", valign: "top" });
  });

  // ---------- 13. Вывод эссе 1 ----------
  s = dark("Итог первого эссе: исламская религия стала для мыслителей Востока источником стремления к знанию и справедливости, а их труды — общим достоянием человечества.", "Часть I. Влияние ислама");
  s.addShape(pres.shapes.OVAL, { x: 7.2, y: 2.8, w: 4.4, h: 4.4, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Круг-мотив" });
  T(s, "ВЫВОД · ЭССЕ 1", { x: 0.7, y: 0.7, w: 6, h: 0.35, fontSize: 14, bold: true, color: HEX.gold, charSpacing: 4 });
  T(s, "Вера открыла путь знанию", { x: 0.7, y: 1.15, w: 8, h: 0.8, fontFace: "Cambria", fontSize: 32, bold: true, color: "FFFFFF" });
  T(s, bullets([
    "Мыслители Востока видели в вере стимул, а не преграду для науки",
    "Их труды переданы Европе и стали частью мирового наследия",
    "Идеи справедливости, образования и милосердия живы и сегодня",
  ], 18, "FFFFFF"), { x: 0.7, y: 2.3, w: 6.6, h: 2.6, valign: "top" });

  // ---------- 14. Разделитель II ----------
  pres.addSection({ title: "Часть II. Религия и мораль" });
  s = dark("Второе эссе.", "Часть II. Религия и мораль");
  s.addShape(pres.shapes.OVAL, { x: -1.5, y: 2.5, w: 5, h: 5, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Круг-мотив" });
  T(s, "ЧАСТЬ II", { x: 4.2, y: 1.5, w: 5, h: 0.4, fontSize: 16, bold: true, color: HEX.gold, charSpacing: 4 });
  T(s, "Религия и мораль: по произведению аль-Газали «Тавба» (Покаяние)", { x: 4.2, y: 2.0, w: 5.3, h: 2.2, fontFace: "Cambria", fontSize: 30, bold: true, color: "FFFFFF", valign: "top" });
  s.addImage({ data: ic.pen, x: 1.0, y: 3.6, w: 1.6, h: 1.6, altText: "Значок пера" });

  // ---------- 15. Газали ----------
  s = content("Аль-Газали: путь от учёного к искателю", "Газали (1058–1111) — богослов, юрист и философ. Пережив духовный кризис в 1095 году, он оставил Багдад и написал «Ихья улум ад-дин» — «Воскрешение религиозных наук», где «Китаб ат-тавба» — 31-я книга.", "Часть II. Религия и мораль");
  const gz = [["1058", "Родился в Тусе (Хорасан)"], ["1091", "Преподаёт в медресе Низамийя, Багдад"], ["1095", "Духовный кризис, уход в странствие"], ["1111", "Умер в Тусе; оставил «Ихья»"]];
  s.addShape(pres.shapes.LINE, { x: 1.0, y: 1.95, w: 7.8, h: 0, line: { color: HEX.mint, width: 3 }, objectName: "Линия времени" });
  gz.forEach((g, i) => {
    const x = 0.55 + i * 2.3;
    T(s, g[0], { x, y: 1.35, w: 2.1, h: 0.4, fontSize: 18, bold: true, color: HEX.gold, align: "center", fontFace: "Cambria" });
    s.addShape(pres.shapes.OVAL, { x: x + 0.93, y: 1.78, w: 0.34, h: 0.34, fill: { color: HEX.emerald }, line: { color: "FFFFFF", width: 2 }, objectName: "Точка " + g[0] });
    T(s, g[1], { x: x + 0.05, y: 2.25, w: 2.0, h: 0.75, fontSize: 13, align: "center", valign: "top" });
  });
  card(s, 0.55, 3.2, 8.9, 1.7, "Ихья улум ад-дин");
  T(s, "«Ихья улум ад-дин» — 40 книг в четырёх частях:", { x: 0.85, y: 3.35, w: 8.3, h: 0.4, fontSize: 16, bold: true, color: HEX.emerald });
  T(s, "обряды · обычаи · губительные пороки · спасительные добродетели. «Тавба» открывает часть «Спасительное».", { x: 0.85, y: 3.8, w: 8.3, h: 0.9, fontSize: 15, valign: "top" });

  // ---------- 16. Суть тавбы ----------
  s = content("Тавба: три составляющие покаяния", "По Газали, тавба — это не только слова, а целостный процесс: знание, состояние сердца и действие.", "Часть II. Религия и мораль");
  const tp = [["Знание", "Осознание вреда греха и того, что он отдаляет от Бога"], ["Состояние", "Скорбь и сожаление сердца о совершённом"], ["Действие", "Решимость оставить грех и исправить содеянное"]];
  tp.forEach((p, i) => {
    const x = 0.55 + i * 3.05;
    card(s, x, 1.5, 2.85, 3.3, "Карточка " + p[0]);
    circleNum(s, x + 1.17, 1.7, i + 1, 0.55, HEX.emerald, "FFFFFF");
    T(s, p[0], { x: x + 0.2, y: 2.45, w: 2.45, h: 0.55, fontSize: 22, bold: true, color: HEX.emerald, fontFace: "Cambria", align: "center", valign: "middle" });
    T(s, p[1], { x: x + 0.3, y: 3.15, w: 2.25, h: 1.5, fontSize: 15, align: "center", valign: "top" });
  });

  // ---------- 17. Условия ----------
  s = content("Условия искреннего покаяния", "Газали подчёркивает: если грех связан с правами людей, одного раскаяния недостаточно — необходимо возместить ущерб и просить прощения.", "Часть II. Религия и мораль");
  const cond = [["Немедленно оставить грех", "Покаяние невозможно при продолжении проступка"], ["Искреннее сожаление", "Боль в сердце, а не формальная фраза"], ["Решимость не повторять", "Твёрдое намерение исправить жизнь"], ["Возместить права людей", "Вернуть долг, загладить обиду, просить прощения"]];
  cond.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.55 + col * 4.55, y = 1.4 + row * 1.8;
    card(s, x, y, 4.3, 1.6, "Условие " + (i + 1));
    circleNum(s, x + 0.25, y + 0.5, i + 1, 0.6, HEX.gold, HEX.dark);
    T(s, c[0], { x: x + 1.1, y: y + 0.2, w: 3.0, h: 0.55, fontSize: 17, bold: true, color: HEX.emerald, fontFace: "Cambria", valign: "middle" });
    T(s, c[1], { x: x + 1.1, y: y + 0.8, w: 3.0, h: 0.7, fontSize: 14, valign: "top" });
  });

  // ---------- 18. Религия и мораль ----------
  s = content("Религия и мораль: нравственность начинается в сердце", "Для Газали религия — не набор внешних запретов, а воспитание сердца: добрые поступки вырастают из очищенной души. Поэтому тавба — основа морального совершенствования.", "Часть II. Религия и мораль");
  card(s, 0.55, 1.4, 4.3, 3.5, "Религия");
  T(s, "РЕЛИГИЯ ДАЁТ", { x: 0.85, y: 1.6, w: 3.7, h: 0.35, fontSize: 14, bold: true, color: HEX.gold, charSpacing: 3 });
  T(s, bullets(["Высшую цель и меру добра и зла", "Ответственность перед Богом", "Надежду на прощение"], 16), { x: 0.85, y: 2.1, w: 3.7, h: 2.6, valign: "top" });
  card(s, 5.15, 1.4, 4.3, 3.5, "Мораль");
  T(s, "МОРАЛЬ ВЫРАСТАЕТ", { x: 5.45, y: 1.6, w: 3.7, h: 0.35, fontSize: 14, bold: true, color: HEX.gold, charSpacing: 3 });
  T(s, bullets(["Из очищенного сердца и совести", "Из привычки к добродетели", "Из справедливых отношений с людьми"], 16), { x: 5.45, y: 2.1, w: 3.7, h: 2.6, valign: "top" });
  s.addShape(pres.shapes.OVAL, { x: 4.5, y: 2.75, w: 0.8, h: 0.8, fill: { color: HEX.emerald }, line: { color: "FFFFFF", width: 3 }, objectName: "Связка" });
  T(s, "+", { x: 4.5, y: 2.75, w: 0.8, h: 0.8, align: "center", valign: "middle", fontSize: 28, bold: true, color: "FFFFFF" });

  // ---------- 19. Цикл ----------
  s = content("Тавба как путь морального обновления", "Покаяние — повторяющийся цикл: человек может обновляться на протяжении всей жизни. В этом гуманизм этики Газали: никто не потерян для добра.", "Часть II. Религия и мораль");
  const cyc = ["Осознание", "Сожаление", "Решимость", "Исправление"];
  cyc.forEach((c, i) => {
    const x = 0.55 + i * 2.3;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.5, w: 2.0, h: 1.0, rectRadius: 0.15, fill: { color: i % 2 ? HEX.mint : HEX.emerald }, line: { color: "FFFFFF", width: 0 }, shadow: shadow(), objectName: "Шаг " + c });
    T(s, c, { x, y: 1.5, w: 2.0, h: 1.0, align: "center", valign: "middle", fontSize: 17, bold: true, color: "FFFFFF", fontFace: "Cambria" });
    if (i < 3) T(s, "→", { x: x + 2.0, y: 1.75, w: 0.3, h: 0.5, align: "center", valign: "middle", fontSize: 22, bold: true, color: HEX.gold });
  });
  card(s, 0.55, 2.9, 4.3, 2.0, "Значение");
  T(s, "Для личности", { x: 0.85, y: 3.05, w: 3.7, h: 0.4, fontSize: 17, bold: true, color: HEX.emerald, fontFace: "Cambria" });
  T(s, "Честность перед собой, освобождение от вины, воля к изменению.", { x: 0.85, y: 3.5, w: 3.7, h: 1.2, fontSize: 15, valign: "top" });
  card(s, 5.15, 2.9, 4.3, 2.0, "Значение общество");
  T(s, "Для общества", { x: 5.45, y: 3.05, w: 3.7, h: 0.4, fontSize: 17, bold: true, color: HEX.emerald, fontFace: "Cambria" });
  T(s, "Ответственность, возмещение вреда, прощение и доверие между людьми.", { x: 5.45, y: 3.5, w: 3.7, h: 1.2, fontSize: 15, valign: "top" });

  // ---------- 20. Итоги и литература ----------
  pres.addSection({ title: "Заключение" });
  s = dark("Общий вывод: интеллектуальное и нравственное наследие ислама — это сочетание знания, справедливости и личной ответственности.", "Заключение");
  s.addShape(pres.shapes.OVAL, { x: 7.8, y: -1.4, w: 4, h: 4, fill: { color: HEX.emerald }, line: { color: HEX.emerald, width: 0 }, objectName: "Круг-мотив" });
  T(s, "ОБЩИЕ ВЫВОДЫ", { x: 0.7, y: 0.5, w: 6, h: 0.35, fontSize: 14, bold: true, color: HEX.gold, charSpacing: 4 });
  T(s, bullets([
    "Ислам дал импульс науке, образованию и справедливому обществу",
    "По Газали, мораль — это очищение сердца, а религия — путь к нему",
    "Покаяние — не слабость, а сила нравственного обновления",
  ], 16, "FFFFFF"), { x: 0.7, y: 1.0, w: 8.2, h: 2.1, valign: "top" });
  T(s, "ЛИТЕРАТУРА", { x: 0.7, y: 3.2, w: 6, h: 0.3, fontSize: 12, bold: true, color: HEX.gold, charSpacing: 3 });
  T(s, bullets([
    "Аль-Газали. Ихья улум ад-дин («Воскрешение религиозных наук»), кн. 31 «Тавба»",
    "Аль-Фараби. Трактат о взглядах жителей добродетельного города",
    "Ибн Сина. Канон врачебной науки · Ибн Хальдун. Мукаддима",
    "Аль-Бируни. Индия · Бартольд В. В. Культура мусульманского мира",
  ], 12, HEX.sand), { x: 0.7, y: 3.55, w: 8.4, h: 1.6, valign: "top" });

  await pres.writeFile({ fileName: "Восточные_мыслители_и_Тавба_аль-Газали.pptx" });
  await applyTheme("Восточные_мыслители_и_Тавба_аль-Газали.pptx", THEME);
  console.log("done");
})();
