import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';

const STORAGE_KEYS = {
  products: 'iboqand_products_v1',
  favorites: 'iboqand_favorites_v1',
  cart: 'iboqand_cart_v1',
  theme: 'iboqand_theme_v1',
  lang: 'iboqand_lang_v1',
  admin: 'iboqand_admin_v1',
};

const VALID_PAGES = ['home', 'catalog', 'favorites', 'atelier', 'admin'];

const INITIAL_PRODUCTS = [
  {
    id: 'iq-01',
    category: 'cakes',
    price: 265000,
    weight: '1 200 g',
    origin: 'Chilonzor Atelye',
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'Valrhona Qora Shokolad Torti',
      ru: 'Торт с тёмным шоколадом Valrhona',
      en: 'Valrhona Dark Chocolate Torte',
      it: 'Torta al Cioccolato Fondente Valrhona',
    },
    description: {
      uz: "70% belgiya shokoladi, qovurilgan funduk pralini va mayin maskarpone kremli mualliflik torti.",
      ru: 'Авторский торт с 70% бельгийским шоколадом, пралине из фундука и нежным кремом маскарпоне.',
      en: 'Signature layered torte crafted with 70% Belgian dark cocoa, roasted hazelnut praline, and silky mascarpone.',
      it: 'Torta d’autore con cioccolato fondente al 70%, pralinato alla nocciola tostata e crema al mascarpone.',
    },
  },
  {
    id: 'iq-02',
    category: 'cakes',
    price: 240000,
    weight: '1 100 g',
    origin: 'Amir Temur Atelye',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'Qulupnayli Milfey Napaleon',
      ru: 'Клубничный Мильфей Наполеон',
      en: 'Wild Strawberry Mille-Feuille',
      it: 'Millefoglie alle Fragole',
    },
    description: {
      uz: "Qarsildoq karamelizatsiyalangan qatlamlar, Madagaskar vanili kremi va yangi qulupnaylar uyg'unligi.",
      ru: 'Хрустящие карамелизованные слои, заварной крем с мадагаскарской ванилью и свежая клубника.',
      en: 'Crisp caramelized puff pastry layered with Madagascar vanilla bean diplomat cream and fresh strawberries.',
      it: 'Sfoglia caramellata croccante con crema diplomatica alla vaniglia del Madagascar e fragole fresche.',
    },
  },
  {
    id: 'iq-03',
    category: 'pastries',
    price: 42000,
    weight: '140 g',
    origin: 'Yunusobod Pech',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'Pista va Malinali Ekler',
      ru: 'Эклер Фисташка-Малина',
      en: 'Pistachio & Raspberry Eclair',
      it: 'Eclair al Pistacchio e Lampone',
    },
    description: {
      uz: "Sitsiliya pista pastasi bilan to'ldirilgan choux xamiri va nordon malina glazuri.",
      ru: 'Заварное тесто с кремом из сицилийской фисташки и яркой малиновой глазурью.',
      en: 'Choux pastry filled with Sicilian pistachio mousseline and finished with tart raspberry glaze.',
      it: 'Pasta choux farcita con crema al pistacchio siciliano e glassa al lampone.',
    },
  },
  {
    id: 'iq-04',
    category: 'pastries',
    price: 54000,
    weight: '180 g',
    origin: 'Amir Temur Atelye',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'Limonli Merenga Tarti',
      ru: 'Лимонный тарт с меренгой',
      en: 'Yuzu & Lemon Meringue Tart',
      it: 'Crostata al Limone e Meringa',
    },
    description: {
      uz: "Bodomli sablé asosi, yangi limon kurdi va yengil kuydirilgan italyan merengasi.",
      ru: 'Миндальное сабле, шелковистый лимонный курд и обожжённая итальянская меренга.',
      en: 'Almond sablé shell filled with bright citrus curd and torched Italian meringue peaks.',
      it: 'Frolla alle mandorle con crema al limone e meringa italiana fiammeggiata.',
    },
  },
  {
    id: 'iq-05',
    category: 'chocolate',
    price: 135000,
    weight: '280 g',
    origin: 'Chilonzor Atelye',
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'Tuzli Karamel Tryufel To‘plami',
      ru: 'Трюфели с солёной карамелью',
      en: 'Salted Caramel Truffle Box',
      it: 'Tartufi al Caramello Salato',
    },
    description: {
      uz: "Qo'lda tayyorlangan 12 dona shokolad tryufeli: dengiz tuzi, qovurilgan bodom va espresso ganashi.",
      ru: '12 конфет ручной работы: морская соль, жареный миндаль и ганаш с эспрессо.',
      en: 'Twelve hand-rolled Belgian chocolate truffles infused with sea-salt caramel and espresso ganache.',
      it: 'Dodici tartufi artigianali con caramello al sale marino e ganache all’espresso.',
    },
  },
  {
    id: 'iq-06',
    category: 'pastries',
    price: 78000,
    weight: '220 g',
    origin: 'Yunusobod Pech',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'Parij Makaronlari Assorti (6 dona)',
      ru: 'Ассорти макаронс (6 шт)',
      en: 'Parisian Macaron Quartet (6 pcs)',
      it: 'Macaron Parigini Assortiti (6 pz)',
    },
    description: {
      uz: "Bodom unidan pishirilgan vanil, pista, qora smorodina va atirgul ta'mli makaronlar.",
      ru: 'На миндальной муке: ваниль, фисташка, чёрная смородина и дамасская роза.',
      en: 'Almond-flour shells paired with vanilla bean, pistachio, blackcurrant, and rose ganaches.',
      it: 'Gusci di mandorla con ganache alla vaniglia, pistacchio, ribes nero e rosa.',
    },
  },
  {
    id: 'iq-07',
    category: 'gifts',
    price: 320000,
    weight: '850 g',
    origin: 'Amir Temur Atelye',
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'IboQand Grand Sovg‘a Qutisi',
      ru: 'Подарочный набор IboQand Grand',
      en: 'IboQand Grand Atelier Gift Box',
      it: 'Cofanetto Regalo IboQand Grand',
    },
    description: {
      uz: "Bayram va mehmonlar uchun maxsus qadoq: makaronlar, asal pryaniklar, tryufellar va bodomli florentin.",
      ru: 'Праздничная коробка: макаронс, медовые пряники, трюфели и миндальные флорентины.',
      en: 'Curated celebration box featuring macarons, spiced honey biscuits, truffles, and almond florentines.',
      it: 'Elegante cofanetto con macaron, biscotti al miele, tartufi e fiorentini alle mandorle.',
    },
  },
  {
    id: 'iq-08',
    category: 'cakes',
    price: 215000,
    weight: '950 g',
    origin: 'Chilonzor Atelye',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'San Sebastian Kuygan Chizkeyk',
      ru: 'Баскский чизкейк Сан-Себастьян',
      en: 'San Sebastián Basque Cheesecake',
      it: 'Cheesecake Basca San Sebastián',
    },
    description: {
      uz: "Yuqori haroratda karamelizatsiyalangan qobiq va ichida erib turuvchi qaymoqli pishloq markazi.",
      ru: 'Карамелизованная корочка и нежная кремовая середина из сливочного сыра.',
      en: 'Deeply caramelized crust embracing a custard-soft cream cheese center.',
      it: 'Crosta caramellata fuori e cuore cremoso di formaggio fresco all’interno.',
    },
  },
  {
    id: 'iq-09',
    category: 'gifts',
    price: 185000,
    weight: '480 g',
    origin: 'Yunusobod Pech',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80',
    name: {
      uz: 'Asal va Yong‘oqli Kapkeyk To‘plami',
      ru: 'Набор медово-ореховых капкейков',
      en: 'Honey & Pecan Cupcake Collection',
      it: 'Collezione Cupcake Miele e Pecan',
    },
    description: {
      uz: "Tog' asali biskviti, qovurilgan pekan yong'og'i va yengil krem-chiz shapkasi bilan 6 ta kapkeyk.",
      ru: '6 капкейков на горном меду с жареным пеканом и воздушным крем-чизом.',
      en: 'Six mountain-honey sponge cupcakes crowned with toasted pecan praline and whipped cream cheese.',
      it: 'Sei cupcake al miele di montagna con noci pecan tostate e frosting leggero.',
    },
  },
];

const TRANSLATIONS = {
  uz: {
    brandTag: 'Qandolat Atelyesi · 2018',
    nav: {
      home: 'Bosh sahifa',
      catalog: 'Katalog',
      favorites: 'Sevimlilar',
      atelier: 'Atelye & Aloqa',
      admin: 'Admin panel',
    },
    ticker: {
      one: 'Har tong soat 07:30 da yangi pishiriqlar',
      two: "Toshkent bo'ylab 60 daqiqada yetkazib berish",
      three: '100% tabiiy sariyog‘ va belgiya shokoladi',
      four: "Maxsus bayram tortlari 24 soat oldin buyurtma bilan",
    },
    theme: {
      toDark: "Tungi rejimga o'tish",
      toLight: "Kunduzgi rejimga o'tish",
    },
    auth: {
      loginBtn: 'Kirish',
      adminActive: 'Admin · Faol',
      logout: 'Chiqish',
      modalTitle: 'Admin tizimiga kirish',
      loginLabel: 'Login',
      passwordLabel: 'Parol',
      submitBtn: 'Tizimga kirish',
      error: "Login yoki parol noto'g'ri. Qayta tekshiring.",
      hint: 'Admin kirish: login "salom", parol "0000"',
    },
    hero: {
      eyebrow: 'Toshkent · Mualliflik Qandolatxonasi',
      titleStart: 'Har bir qatlamda',
      titleAccent: 'haqiqiy ta’m',
      titleEnd: 'va hunarmandchilik',
      desc: "IboQand atelyesida sun'iy qo'shimchalarsiz, faqat tabiiy sariyog', Sitsiliya pistasi va 70% belgiya shokoladidan har kuni yangi tortlar va desertlar tayyorlanadi.",
      primaryCta: 'Katalogni ko‘rish',
      secondaryCta: 'Atelye & Buyurtma',
      spec1Val: '48+',
      spec1Lbl: 'Kunlik yangi desert turlari',
      spec2Val: '60 daq',
      spec2Lbl: 'Sovutkichli ekspress yetkazish',
      spec3Val: '4.9 / 5',
      spec3Lbl: '12 000+ mamnun mijozlar',
      noteTitle: 'Bugungi shef tanlovi',
      noteSub: 'Valrhona 70% Tort & Pista Ekler — soat 08:00 partiyasi tayyor',
      noteBtn: 'Tez ko‘rish',
    },
    home: {
      featuredEyebrow: 'Sara Kolleksiya',
      featuredTitle: 'Mehmonlar eng ko‘p tanlaydigan desertlar',
      featuredSub: "Har bir mahsulot cheklangan partiyada pishiriladi va harorat nazorati ostida yetkaziladi.",
      viewAll: 'Barcha mahsulotlar',
      storyEyebrow: 'Atelye Falsafasi',
      storyTitle: 'Kichik partiyalar, aniq harorat va sabrli retseptlar',
      storyDesc: "Biz ommaviy konveyerdan voz kechganmiz. Xamir 24 soat davomida sovuq fermentatsiyadan o'tadi, krem esa faqat buyurtma kuni ko'pirtiriladi.",
      scheduleTitle: 'Kundalik pech jadvali',
      t1Time: '07:30',
      t1Text: 'Kruassan, sablé tartlar va yangi choux eklerlar pechdan chiqadi.',
      t2Time: '10:30',
      t2Text: 'Mualliflik tortlari va San Sebastian chizkeyklari bezatiladi.',
      t3Time: '15:00',
      t3Text: "Kechki sovg'a qutilari va shokolad tryufellar to'planadi.",
      reviewsEyebrow: 'Mijozlar Fikri',
      reviewsTitle: 'Toshkentlik shirinlik ixlosmandlari nima deydi?',
      r1Quote: "“IboQandning pista ekleri — shahardagi eng muvozanatli desert. Shirinligi me'yorida, xamiri esa juda mayin.”",
      r1Author: 'Madina Karimova · Arxitektor',
      r2Quote: "“Tug'ilgan kun uchun Valrhona tortini oldik. Qadoqlanishi ham, ta'mi ham haqiqiy restoran darajasida.”",
      r2Author: 'Sardor Alimov · Kofe-bar asoschisi',
      r3Quote: "“Grand sovg'a qutisini hamkorlarga yubordik. Har bir konfet va makaron alohida mehr bilan tayyorlangan.”",
      r3Author: 'Nilufar Rustamova · Brend menejer',
    },
    catalog: {
      eyebrow: 'To‘liq Menyu',
      title: 'IboQand Katalogi',
      sub: "Kategoriya, qidiruv yoki narx bo'yicha saralang va sevimlilaringizga saqlang.",
      searchPlaceholder: 'Desert nomini qidiring...',
      sortFeatured: 'Tavsiya etilgan',
      sortAsc: 'Arzonroqdan qimmatga',
      sortDesc: 'Qimmatdan arzonroqqa',
      emptyTitle: 'Mos mahsulot topilmadi',
      emptyDesc: "Qidiruv so'zini o'zgartirib ko'ring yoki barcha kategoriyalarni tanlang.",
      resetFilter: 'Filtrni tozalash',
    },
    favorites: {
      eyebrow: 'Izbranniy · Sevimlilar',
      title: 'Saqlangan shirinliklar',
      sub: 'Yoqtirgan tort va desertlaringiz shu yerda saqlanadi.',
      addAll: 'Hammasini savatga qo‘shish',
      clearAll: 'Ro‘yxatni tozalash',
      emptyTitle: 'Sevimlilar ro‘yxati hozircha bo‘sh',
      emptyDesc: 'Katalogdagi istalgan mahsulotning yurakcha belgisini bosing va bu yerda saqlang.',
      browseBtn: 'Katalogga o‘tish',
    },
    atelier: {
      eyebrow: 'Filiallar & Buyurtma',
      title: 'Bizning Atelyelar va Maxsus Buyurtma',
      sub: "Toshkentdagi uchta manzilimizda yangi qahva bilan desertlardan tatib ko'ring yoki to'y va tadbirlar uchun buyurtma bering.",
      branches: [
        {
          city: 'Markaz · Amir Temur 48',
          hours: 'Har kuni: 08:00 – 22:30',
          phone: '+998 71 200 45 00',
          note: 'Degustatsiya zali va qahva bar',
        },
        {
          city: 'Chilonzor · Bunyodkor 12',
          hours: 'Har kuni: 08:30 – 22:00',
          phone: '+998 71 200 45 01',
          note: 'Asosiy shokolad laboratoriya',
        },
        {
          city: "Yunusobod · Bog'ishamol 9",
          hours: 'Har kuni: 09:00 – 22:00',
          phone: '+998 71 200 45 02',
          note: 'Tezkor olib ketish punkti',
        },
      ],
      formTitle: 'Maxsus tort yoki tadbir buyurtmasi',
      formName: 'Ismingiz',
      formPhone: 'Telefon raqam',
      formDate: 'Tadbir sanasi',
      formNotes: "Ta'm va bezak bo'yicha istaklaringiz",
      formSubmit: "So'rov yuborish",
      formSuccess: "Buyurtma so'rovingiz qabul qilindi! Menejerimiz 15 daqiqada bog'lanadi.",
    },
    admin: {
      eyebrow: 'Boshqaruv Markazi',
      title: 'IboQand Admin Panel',
      sub: "Yangi mahsulot qo'shing, mavjudlarini tahrirlang yoki katalogdan o'chiring.",
      resetDemo: 'Demo mahsulotlarni tiklash',
      statProducts: 'Jami mahsulotlar',
      statAvgPrice: "O'rtacha narx",
      statCats: 'Kategoriyalar',
      statFavs: 'Sevimlilarda',
      formAddTitle: 'Yangi mahsulot qo‘shish',
      formEditTitle: 'Mahsulotni tahrirlash',
      nameLbl: 'Mahsulot nomi',
      priceLbl: "Narxi (so'm)",
      weightLbl: 'Og‘irligi / Hajmi',
      catLbl: 'Kategoriya',
      imageLbl: 'Rasm URL manzili',
      uploadLbl: 'Yoki kompyuterdan rasm yuklash',
      descLbl: 'Mahsulot tavsifi (opisaniya)',
      addBtn: 'Mahsulot qo‘shish',
      saveBtn: 'O‘zgarishlarni saqlash',
      cancelEdit: 'Bekor qilish',
      tableTitle: 'Mahsulotlar ro‘yxati',
      searchTable: 'Jadvaldan qidirish...',
      colProduct: 'Mahsulot',
      colCategory: 'Kategoriya',
      colPrice: 'Narxi',
      colActions: 'Amallar',
      editBtn: 'Tahrirlash',
      deleteBtn: 'O‘chirish',
      noImage: 'Rasm ko‘rinishi',
    },
    categories: {
      all: 'Barchasi',
      cakes: 'Tortlar',
      pastries: 'Ekler & Tart',
      chocolate: 'Shokolad',
      gifts: 'Sovg‘a quti',
    },
    actions: {
      addToCart: 'Savatga',
      details: 'Batafsil',
      addFav: 'Sevimlilarga',
      removeFav: 'Olib tashlash',
    },
    cart: {
      title: 'Buyurtma savati',
      empty: 'Savatingiz hozircha bo‘sh.',
      subtotal: 'Jami summa',
      checkout: 'Buyurtmani rasmiylashtirish',
      clear: 'Tozalash',
      ordered: 'Buyurtmangiz qabul qilindi! Tez orada yetkazib beramiz.',
    },
    footer: {
      about: "2018-yildan beri Toshkentda mualliflik tortlari, shokolad tryufellari va fransuzcha pishiriqlar tayyorlovchi oilaviy qandolat atelyesi.",
      hours: 'Har kuni 08:00 dan 22:30 gacha ochiq',
      pagesTitle: 'Sahifalar',
      branchesTitle: 'Filiallar va Aloqa',
      newsletterTitle: 'Mavsumiy yangiliklar',
      newsletterDesc: "Yangi kolleksiyalar va yopiq degustatsiyalar haqida birinchi bo'lib biling.",
      subscribeBtn: "Qo'shilish",
      rights: 'Barcha huquqlar himoyalangan.',
    },
    toasts: {
      addedCart: 'savatga qo‘shildi',
      addedFav: 'sevimlilarga saqlandi',
      removedFav: 'sevimlilardan olib tashlandi',
      loginOk: 'Admin panelga muvaffaqiyatli kirdingiz',
      logoutOk: 'Admin sessiyasidan chiqildi',
      created: 'Yangi mahsulot qo‘shildi',
      updated: 'Mahsulot yangilandi',
      deleted: 'Mahsulot o‘chirildi',
      subscribed: 'Obuna uchun rahmat!',
      demoReset: 'Katalog boshlang‘ich holatga qaytarildi',
    },
  },
  ru: {
    brandTag: 'Кондитерское ателье · 2018',
    nav: {
      home: 'Главная',
      catalog: 'Каталог',
      favorites: 'Избранное',
      atelier: 'Ателье и Контакты',
      admin: 'Админ-панель',
    },
    ticker: {
      one: 'Свежая выпечка каждое утро в 07:30',
      two: 'Доставка по Ташкенту за 60 минут',
      three: '100% натуральное масло и бельгийский шоколад',
      four: 'Праздничные торты на заказ за 24 часа',
    },
    theme: {
      toDark: 'Включить тёмную тему',
      toLight: 'Включить светлую тему',
    },
    auth: {
      loginBtn: 'Войти',
      adminActive: 'Админ · Активен',
      logout: 'Выйти',
      modalTitle: 'Вход в админ-панель',
      loginLabel: 'Логин',
      passwordLabel: 'Пароль',
      submitBtn: 'Войти в панель',
      error: 'Неверный логин или пароль. Проверьте данные.',
      hint: 'Доступ администратора: логин "salom", пароль "0000"',
    },
    hero: {
      eyebrow: 'Ташкент · Авторская кондитерская',
      titleStart: 'В каждом слое',
      titleAccent: 'живой вкус',
      titleEnd: 'и ремесло',
      desc: 'В ателье IboQand мы готовим торты и десерты без искусственных добавок — только сливочное масло, сицилийская фисташка и 70% бельгийский шоколад.',
      primaryCta: 'Открыть каталог',
      secondaryCta: 'Ателье и заказ',
      spec1Val: '48+',
      spec1Lbl: 'Свежих десертов ежедневно',
      spec2Val: '60 мин',
      spec2Lbl: 'Бережная доставка по городу',
      spec3Val: '4.9 / 5',
      spec3Lbl: '12 000+ довольных гостей',
      noteTitle: 'Выбор шефа сегодня',
      noteSub: 'Торт Valrhona 70% и фисташковый эклер — утренняя партия 08:00',
      noteBtn: 'Подробнее',
    },
    home: {
      featuredEyebrow: 'Избранная коллекция',
      featuredTitle: 'Бестселлеры нашего ателье',
      featuredSub: 'Каждая позиция выпекается малыми партиями и доставляется с контролем температуры.',
      viewAll: 'Весь каталог',
      storyEyebrow: 'Философия вкуса',
      storyTitle: 'Малые партии, точная температура и честные рецепты',
      storyDesc: 'Мы отказались от массового производства. Тесто выдерживается 24 часа на холодной ферментации, а кремы взбиваются в день заказа.',
      scheduleTitle: 'Расписание печи на день',
      t1Time: '07:30',
      t1Text: 'Из печи выходят круассаны, миндальные тарты и свежие эклеры.',
      t2Time: '10:30',
      t2Text: 'Сборка авторских тортов и выпечка чизкейка Сан-Себастьян.',
      t3Time: '15:00',
      t3Text: 'Комплектация подарочных наборов и шоколадных трюфелей.',
      reviewsEyebrow: 'Отзывы гостей',
      reviewsTitle: 'Что говорят ценители сладкого в Ташкенте',
      r1Quote: '«Фисташковый эклер в IboQand — самый сбалансированный десерт в городе. Не приторно и невероятно нежно.»',
      r1Author: 'Мадина Каримова · Архитектор',
      r2Quote: '«Заказывали торт Valrhona на юбилей. И подача, и вкус — уровень высокой гастрономии.»',
      r2Author: 'Сардор Алимов · Основатель кофейни',
      r3Quote: '«Подарочная коробка Grand произвела восторг на партнёров. Каждый трюфель сделан с душой.»',
      r3Author: 'Нилуфар Рустамова · Бренд-менеджер',
    },
    catalog: {
      eyebrow: 'Полное меню',
      title: 'Каталог IboQand',
      sub: 'Фильтруйте по категориям, ищите любимые вкусы и сохраняйте в Избранное.',
      searchPlaceholder: 'Поиск по названию...',
      sortFeatured: 'По умолчанию',
      sortAsc: 'Сначала дешевле',
      sortDesc: 'Сначала дороже',
      emptyTitle: 'Ничего не найдено',
      emptyDesc: 'Попробуйте изменить запрос или сбросить фильтр категорий.',
      resetFilter: 'Сбросить фильтр',
    },
    favorites: {
      eyebrow: 'Избранное',
      title: 'Ваши сохранённые десерты',
      sub: 'Отложенные торты, эклеры и наборы всегда под рукой.',
      addAll: 'Добавить всё в корзину',
      clearAll: 'Очистить список',
      emptyTitle: 'В избранном пока пусто',
      emptyDesc: 'Нажмите на сердечко у любого десерта в каталоге, чтобы сохранить его сюда.',
      browseBtn: 'Перейти в каталог',
    },
    atelier: {
      eyebrow: 'Филиалы и предзаказ',
      title: 'Наши ателье и индивидуальные торты',
      sub: 'Ждём вас в трёх точках Ташкента на свежую выпечку с кофе или принимаем заявки на свадебные и корпоративные торты.',
      branches: [
        {
          city: 'Центр · Амир Темур 48',
          hours: 'Ежедневно: 08:00 – 22:30',
          phone: '+998 71 200 45 00',
          note: 'Дегустационный зал и кофе-бар',
        },
        {
          city: 'Чиланзар · Бунёдкор 12',
          hours: 'Ежедневно: 08:30 – 22:00',
          phone: '+998 71 200 45 01',
          note: 'Главная шоколадная лаборатория',
        },
        {
          city: 'Юнусабад · Богишамол 9',
          hours: 'Ежедневно: 09:00 – 22:00',
          phone: '+998 71 200 45 02',
          note: 'Пункт быстрого самовывоза',
        },
      ],
      formTitle: 'Заявка на индивидуальный торт',
      formName: 'Ваше имя',
      formPhone: 'Телефон',
      formDate: 'Дата мероприятия',
      formNotes: 'Пожелания по вкусу и декору',
      formSubmit: 'Отправить заявку',
      formSuccess: 'Заявка принята! Наш менеджер свяжется с вами в течение 15 минут.',
    },
    admin: {
      eyebrow: 'Центр управления',
      title: 'Админ-панель IboQand',
      sub: 'Добавляйте новые позиции, редактируйте цены и фото или удаляйте товары.',
      resetDemo: 'Сбросить демо-каталог',
      statProducts: 'Всего позиций',
      statAvgPrice: 'Средняя цена',
      statCats: 'Категории',
      statFavs: 'В избранном',
      formAddTitle: 'Добавить товар',
      formEditTitle: 'Редактировать товар',
      nameLbl: 'Название товара',
      priceLbl: 'Цена (сум)',
      weightLbl: 'Вес / объём',
      catLbl: 'Категория',
      imageLbl: 'URL изображения',
      uploadLbl: 'Или загрузить фото с устройства',
      descLbl: 'Описание товара',
      addBtn: 'Добавить товар',
      saveBtn: 'Сохранить изменения',
      cancelEdit: 'Отмена',
      tableTitle: 'Список товаров',
      searchTable: 'Поиск в таблице...',
      colProduct: 'Товар',
      colCategory: 'Категория',
      colPrice: 'Цена',
      colActions: 'Действия',
      editBtn: 'Изменить',
      deleteBtn: 'Удалить',
      noImage: 'Предпросмотр фото',
    },
    categories: {
      all: 'Все',
      cakes: 'Торты',
      pastries: 'Эклеры и тарты',
      chocolate: 'Шоколад',
      gifts: 'Подарки',
    },
    actions: {
      addToCart: 'В корзину',
      details: 'Детали',
      addFav: 'В избранное',
      removeFav: 'Убрать',
    },
    cart: {
      title: 'Корзина заказа',
      empty: 'Ваша корзина пока пуста.',
      subtotal: 'Итого',
      checkout: 'Оформить заказ',
      clear: 'Очистить',
      ordered: 'Заказ оформлен! Скоро доставим свежим.',
    },
    footer: {
      about: 'Семейное кондитерское ателье в Ташкенте с 2018 года: авторские торты, шоколадные трюфели и французская выпечка.',
      hours: 'Открыто ежедневно с 08:00 до 22:30',
      pagesTitle: 'Страницы',
      branchesTitle: 'Филиалы и контакты',
      newsletterTitle: 'Сезонные новинки',
      newsletterDesc: 'Узнавайте первыми о новых коллекциях и закрытых дегустациях.',
      subscribeBtn: 'Подписаться',
      rights: 'Все права защищены.',
    },
    toasts: {
      addedCart: 'добавлен в корзину',
      addedFav: 'сохранено в избранное',
      removedFav: 'удалено из избранного',
      loginOk: 'Вход в админ-панель выполнен',
      logoutOk: 'Вы вышли из админ-панели',
      created: 'Новый товар добавлен',
      updated: 'Товар обновлён',
      deleted: 'Товар удалён',
      subscribed: 'Спасибо за подписку!',
      demoReset: 'Каталог восстановлен до исходного',
    },
  },
  en: {
    brandTag: 'Patisserie Atelier · 2018',
    nav: {
      home: 'Home',
      catalog: 'Catalog',
      favorites: 'Favorites',
      atelier: 'Atelier & Contact',
      admin: 'Admin Panel',
    },
    ticker: {
      one: 'Freshly baked every morning at 07:30',
      two: 'Chilled courier delivery in 60 minutes',
      three: '100% cultured butter & Belgian chocolate',
      four: 'Bespoke celebration cakes with 24h notice',
    },
    theme: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    auth: {
      loginBtn: 'Sign in',
      adminActive: 'Admin · Live',
      logout: 'Log out',
      modalTitle: 'Admin Console Sign In',
      loginLabel: 'Login',
      passwordLabel: 'Password',
      submitBtn: 'Enter Admin Panel',
      error: 'Invalid login or password. Please verify credentials.',
      hint: 'Admin credentials: login "salom", password "0000"',
    },
    hero: {
      eyebrow: 'Tashkent · Artisanal Confectionery',
      titleStart: 'Crafted layers,',
      titleAccent: 'honest flavor',
      titleEnd: 'in every bite',
      desc: 'At IboQand, every torte, eclair, and truffle is made daily without artificial stabilizers—featuring cultured butter, Sicilian pistachio, and 70% Belgian cocoa.',
      primaryCta: 'Explore Catalog',
      secondaryCta: 'Atelier & Bespoke',
      spec1Val: '48+',
      spec1Lbl: 'Daily handcrafted creations',
      spec2Val: '60 min',
      spec2Lbl: 'Chilled express delivery',
      spec3Val: '4.9 / 5',
      spec3Lbl: '12,000+ happy guests',
      noteTitle: "Chef's Morning Highlight",
      noteSub: 'Valrhona 70% Torte & Pistachio Eclair — 08:00 batch ready',
      noteBtn: 'Quick view',
    },
    home: {
      featuredEyebrow: 'Signature Selection',
      featuredTitle: 'Most requested pastries this week',
      featuredSub: 'Baked in small numbered batches and delivered under strict temperature control.',
      viewAll: 'View full catalog',
      storyEyebrow: 'Atelier Philosophy',
      storyTitle: 'Small batches, exact temperatures, patient fermentation',
      storyDesc: 'We never bake on an industrial line. Pastry dough rests 24 hours in cold fermentation and creams are whipped fresh each morning.',
      scheduleTitle: 'Daily oven rhythm',
      t1Time: '07:30',
      t1Text: 'Croissants, almond sablé tarts, and choux eclairs leave the stone deck.',
      t2Time: '10:30',
      t2Text: 'Signature tortes and San Sebastián cheesecakes are glazed and finished.',
      t3Time: '15:00',
      t3Text: 'Evening gift boxes and hand-rolled chocolate truffles are packed.',
      reviewsEyebrow: 'Guest Notes',
      reviewsTitle: 'Loved across Tashkent',
      r1Quote: '“The pistachio eclair at IboQand is pure balance—never overly sweet, with crisp choux and rich nut cream.”',
      r1Author: 'Madina Karimova · Architect',
      r2Quote: '“Ordered the Valrhona Torte for a family dinner. Presentation and texture rival top Parisian patisseries.”',
      r2Author: 'Sardor Alimov · Roastery Founder',
      r3Quote: '“We sent the Grand Gift Box to corporate partners. Every macaron and truffle felt thoughtfully curated.”',
      r3Author: 'Nilufar Rustamova · Brand Director',
    },
    catalog: {
      eyebrow: 'Complete Menu',
      title: 'IboQand Catalog',
      sub: 'Filter by category, search flavors, and save your favorites for later.',
      searchPlaceholder: 'Search pastries...',
      sortFeatured: 'Featured',
      sortAsc: 'Price: Low to High',
      sortDesc: 'Price: High to Low',
      emptyTitle: 'No matching pastries',
      emptyDesc: 'Try another keyword or reset the active category filter.',
      resetFilter: 'Reset filters',
    },
    favorites: {
      eyebrow: 'Saved Selection',
      title: 'Your Favorites',
      sub: 'Keep track of cakes and gift boxes you want to order next.',
      addAll: 'Add all to cart',
      clearAll: 'Clear favorites',
      emptyTitle: 'Your favorites list is empty',
      emptyDesc: 'Tap the heart icon on any item in the catalog to save it here.',
      browseBtn: 'Browse catalog',
    },
    atelier: {
      eyebrow: 'Boutiques & Orders',
      title: 'Visit Our Ateliers or Order Custom',
      sub: 'Stop by our three Tashkent boutiques for fresh coffee and pastry, or request a bespoke celebration cake.',
      branches: [
        {
          city: 'Center · Amir Temur 48',
          hours: 'Daily: 08:00 – 22:30',
          phone: '+998 71 200 45 00',
          note: 'Tasting lounge & specialty coffee',
        },
        {
          city: 'Chilonzor · Bunyodkor 12',
          hours: 'Daily: 08:30 – 22:00',
          phone: '+998 71 200 45 01',
          note: 'Primary chocolate laboratory',
        },
        {
          city: "Yunusobod · Bog'ishamol 9",
          hours: 'Daily: 09:00 – 22:00',
          phone: '+998 71 200 45 02',
          note: 'Express pickup boutique',
        },
      ],
      formTitle: 'Custom Cake & Event Inquiry',
      formName: 'Your name',
      formPhone: 'Phone number',
      formDate: 'Event date',
      formNotes: 'Flavor & styling notes',
      formSubmit: 'Send request',
      formSuccess: 'Request received! Our pastry concierge will call you within 15 minutes.',
    },
    admin: {
      eyebrow: 'Management Console',
      title: 'IboQand Admin Panel',
      sub: 'Create new pastries, edit images, prices and descriptions, or remove items from the storefront.',
      resetDemo: 'Restore demo catalog',
      statProducts: 'Total products',
      statAvgPrice: 'Average price',
      statCats: 'Categories',
      statFavs: 'Saved favorites',
      formAddTitle: 'Add new product',
      formEditTitle: 'Edit product',
      nameLbl: 'Product name',
      priceLbl: 'Price (UZS)',
      weightLbl: 'Weight / Size',
      catLbl: 'Category',
      imageLbl: 'Image URL',
      uploadLbl: 'Or upload image from device',
      descLbl: 'Product description',
      addBtn: 'Add product',
      saveBtn: 'Save changes',
      cancelEdit: 'Cancel',
      tableTitle: 'Catalog inventory',
      searchTable: 'Filter inventory...',
      colProduct: 'Product',
      colCategory: 'Category',
      colPrice: 'Price',
      colActions: 'Actions',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      noImage: 'Image preview',
    },
    categories: {
      all: 'All',
      cakes: 'Cakes',
      pastries: 'Eclairs & Tarts',
      chocolate: 'Chocolate',
      gifts: 'Gift Boxes',
    },
    actions: {
      addToCart: 'Add',
      details: 'Details',
      addFav: 'Favorite',
      removeFav: 'Remove',
    },
    cart: {
      title: 'Order Bag',
      empty: 'Your bag is currently empty.',
      subtotal: 'Subtotal',
      checkout: 'Place order',
      clear: 'Clear',
      ordered: 'Order confirmed! Your fresh pastries are on the way.',
    },
    footer: {
      about: 'Family-run patisserie atelier in Tashkent since 2018—crafting layered tortes, truffles, and French-inspired pastries.',
      hours: 'Open daily from 08:00 to 22:30',
      pagesTitle: 'Pages',
      branchesTitle: 'Boutiques & Contact',
      newsletterTitle: 'Seasonal Dispatch',
      newsletterDesc: 'Receive early notes on limited seasonal releases and tasting evenings.',
      subscribeBtn: 'Join',
      rights: 'All rights reserved.',
    },
    toasts: {
      addedCart: 'added to bag',
      addedFav: 'saved to favorites',
      removedFav: 'removed from favorites',
      loginOk: 'Signed in to Admin Panel',
      logoutOk: 'Signed out of Admin session',
      created: 'Product added to catalog',
      updated: 'Product updated',
      deleted: 'Product removed',
      subscribed: 'Subscribed to seasonal notes!',
      demoReset: 'Demo catalog restored',
    },
  },
  it: {
    brandTag: 'Atelier Pasticceria · 2018',
    nav: {
      home: 'Home',
      catalog: 'Catalogo',
      favorites: 'Preferiti',
      atelier: 'Atelier e Contatti',
      admin: 'Pannello Admin',
    },
    ticker: {
      one: 'Dolci appena sfornati ogni mattina alle 07:30',
      two: 'Consegna refrigerata a Tashkent in 60 minuti',
      three: '100% burro naturale e cioccolato belga',
      four: 'Torte su misura con 24 ore di preavviso',
    },
    theme: {
      toDark: 'Passa al tema scuro',
      toLight: 'Passa al tema chiaro',
    },
    auth: {
      loginBtn: 'Accedi',
      adminActive: 'Admin · Attivo',
      logout: 'Esci',
      modalTitle: 'Accesso Pannello Admin',
      loginLabel: 'Login',
      passwordLabel: 'Password',
      submitBtn: 'Entra in Admin',
      error: 'Credenziali non valide. Controlla login e password.',
      hint: 'Credenziali admin: login "salom", password "0000"',
    },
    hero: {
      eyebrow: 'Tashkent · Pasticceria Artigianale',
      titleStart: 'Strati curati,',
      titleAccent: 'gusto autentico',
      titleEnd: 'in ogni morso',
      desc: 'Nell’atelier IboQand prepariamo torte, éclair e tartufi ogni giorno senza additivi artificiali, con burro di centrifuga, pistacchio siciliano e cacao belga al 70%.',
      primaryCta: 'Scopri il Catalogo',
      secondaryCta: 'Atelier e Ordini',
      spec1Val: '48+',
      spec1Lbl: 'Creazioni fresche ogni giorno',
      spec2Val: '60 min',
      spec2Lbl: 'Consegna espressa refrigerata',
      spec3Val: '4.9 / 5',
      spec3Lbl: '12.000+ clienti soddisfatti',
      noteTitle: 'Selezione dello Chef',
      noteSub: 'Torta Valrhona 70% & Eclair al Pistacchio — sfornata delle 08:00',
      noteBtn: 'Anteprima',
    },
    home: {
      featuredEyebrow: 'Collezione Firma',
      featuredTitle: 'I dolci più amati della settimana',
      featuredSub: 'Preparati in piccoli lotti numerati e consegnati a temperatura controllata.',
      viewAll: 'Tutto il catalogo',
      storyEyebrow: 'Filosofia dell’Atelier',
      storyTitle: 'Piccoli lotti, temperature precise e ricette lente',
      storyDesc: 'Rifiutiamo la produzione industriale. Gli impasti riposano 24 ore a freddo e le creme vengono montate il giorno stesso.',
      scheduleTitle: 'Ritmo quotidiano del forno',
      t1Time: '07:30',
      t1Text: 'Croissant, crostate alle mandorle ed éclair appena sfornati.',
      t2Time: '10:30',
      t2Text: 'Decorazione delle torte d’autore e cheesecake San Sebastián.',
      t3Time: '15:00',
      t3Text: 'Confezionamento dei cofanetti regalo e dei tartufi al cioccolato.',
      reviewsEyebrow: 'Recensioni',
      reviewsTitle: 'Cosa dicono i nostri ospiti',
      r1Quote: '«L’éclair al pistacchio di IboQand è equilibrio puro: dolcezza delicata e crema ricchissima.»',
      r1Author: 'Madina Karimova · Architetto',
      r2Quote: '«Abbiamo ordinato la torta Valrhona per una cena in famiglia. Qualità da alta pasticceria.»',
      r2Author: 'Sardor Alimov · Torrefattore',
      r3Quote: '«Il cofanetto Grand è stato un successo con i nostri partner. Cura impeccabile.»',
      r3Author: 'Nilufar Rustamova · Brand Manager',
    },
    catalog: {
      eyebrow: 'Menu Completo',
      title: 'Catalogo IboQand',
      sub: 'Filtra per categoria, cerca il tuo dolce preferito e salvalo nei Preferiti.',
      searchPlaceholder: 'Cerca un dolce...',
      sortFeatured: 'In evidenza',
      sortAsc: 'Prezzo crescente',
      sortDesc: 'Prezzo decrescente',
      emptyTitle: 'Nessun prodotto trovato',
      emptyDesc: 'Prova un’altra parola chiave o reimposta la categoria.',
      resetFilter: 'Reimposta filtri',
    },
    favorites: {
      eyebrow: 'Preferiti',
      title: 'I tuoi dolci salvati',
      sub: 'Tieni a portata di mano le torte e i cofanetti che desideri ordinare.',
      addAll: 'Aggiungi tutto al carrello',
      clearAll: 'Svuota preferiti',
      emptyTitle: 'La lista dei preferiti è vuota',
      emptyDesc: 'Tocca il cuore su qualsiasi prodotto nel catalogo per salvarlo qui.',
      browseBtn: 'Vai al catalogo',
    },
    atelier: {
      eyebrow: 'Boutique e Ordini',
      title: 'I Nostri Atelier e Torte Su Misura',
      sub: 'Passa nei nostri tre punti vendita a Tashkent o richiedi una torta personalizzata per il tuo evento.',
      branches: [
        {
          city: 'Centro · Amir Temur 48',
          hours: 'Tutti i giorni: 08:00 – 22:30',
          phone: '+998 71 200 45 00',
          note: 'Sala degustazione e caffetteria',
        },
        {
          city: 'Chilonzor · Bunyodkor 12',
          hours: 'Tutti i giorni: 08:30 – 22:00',
          phone: '+998 71 200 45 01',
          note: 'Laboratorio principale di cioccolato',
        },
        {
          city: "Yunusobod · Bog'ishamol 9",
          hours: 'Tutti i giorni: 09:00 – 22:00',
          phone: '+998 71 200 45 02',
          note: 'Punto ritiro rapido',
        },
      ],
      formTitle: 'Richiesta Torta Personalizzata',
      formName: 'Il tuo nome',
      formPhone: 'Numero di telefono',
      formDate: 'Data evento',
      formNotes: 'Note su gusto e decorazione',
      formSubmit: 'Invia richiesta',
      formSuccess: 'Richiesta ricevuta! Ti contatteremo entro 15 minuti.',
    },
    admin: {
      eyebrow: 'Console Gestione',
      title: 'Pannello Admin IboQand',
      sub: 'Aggiungi nuovi prodotti, modifica prezzi, immagini e descrizioni o elimina articoli.',
      resetDemo: 'Ripristina catalogo demo',
      statProducts: 'Prodotti totali',
      statAvgPrice: 'Prezzo medio',
      statCats: 'Categorie',
      statFavs: 'Nei preferiti',
      formAddTitle: 'Aggiungi prodotto',
      formEditTitle: 'Modifica prodotto',
      nameLbl: 'Nome prodotto',
      priceLbl: 'Prezzo (UZS)',
      weightLbl: 'Peso / Formato',
      catLbl: 'Categoria',
      imageLbl: 'URL immagine',
      uploadLbl: 'Oppure carica immagine dal dispositivo',
      descLbl: 'Descrizione prodotto',
      addBtn: 'Aggiungi prodotto',
      saveBtn: 'Salva modifiche',
      cancelEdit: 'Annulla',
      tableTitle: 'Inventario catalogo',
      searchTable: 'Filtra inventario...',
      colProduct: 'Prodotto',
      colCategory: 'Categoria',
      colPrice: 'Prezzo',
      colActions: 'Azioni',
      editBtn: 'Modifica',
      deleteBtn: 'Elimina',
      noImage: 'Anteprima foto',
    },
    categories: {
      all: 'Tutti',
      cakes: 'Torte',
      pastries: 'Eclair e Crostate',
      chocolate: 'Cioccolato',
      gifts: 'Cofanetti',
    },
    actions: {
      addToCart: 'Aggiungi',
      details: 'Dettagli',
      addFav: 'Preferito',
      removeFav: 'Rimuovi',
    },
    cart: {
      title: 'Carrello',
      empty: 'Il carrello è attualmente vuoto.',
      subtotal: 'Totale',
      checkout: 'Conferma ordine',
      clear: 'Svuota',
      ordered: 'Ordine confermato! I tuoi dolci stanno arrivando.',
    },
    footer: {
      about: 'Pasticceria artigianale a Tashkent dal 2018: torte d’autore, tartufi al cioccolato e viennoiserie.',
      hours: 'Aperto tutti i giorni dalle 08:00 alle 22:30',
      pagesTitle: 'Pagine',
      branchesTitle: 'Sedi e Contatti',
      newsletterTitle: 'Novità Stagionali',
      newsletterDesc: 'Ricevi aggiornamenti sulle edizioni limitate e serate di degustazione.',
      subscribeBtn: 'Iscriviti',
      rights: 'Tutti i diritti riservati.',
    },
    toasts: {
      addedCart: 'aggiunto al carrello',
      addedFav: 'salvato nei preferiti',
      removedFav: 'rimosso dai preferiti',
      loginOk: 'Accesso Admin effettuato',
      logoutOk: 'Sessione Admin terminata',
      created: 'Prodotto aggiunto al catalogo',
      updated: 'Prodotto aggiornato',
      deleted: 'Prodotto eliminato',
      subscribed: 'Iscrizione completata!',
      demoReset: 'Catalogo demo ripristinato',
    },
  },
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getInitialHashPage() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function localizeField(field, lang) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.uz || field.en || '';
}

const EMPTY_FORM = {
  name: '',
  price: '',
  weight: '500 g',
  category: 'cakes',
  image: '',
  description: '',
};

export default function App() {
  const [products, setProducts] = useState(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [favorites, setFavorites] = useState(() =>
    readStorage(STORAGE_KEYS.favorites, ['iq-01', 'iq-03'])
  );
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [theme, setTheme] = useState(() =>
    readStorage(STORAGE_KEYS.theme, 'light')
  );
  const [lang, setLang] = useState(() => readStorage(STORAGE_KEYS.lang, 'uz'));
  const [isAdmin, setIsAdmin] = useState(() =>
    readStorage(STORAGE_KEYS.admin, false)
  );

  const [activePage, setActivePage] = useState(() => {
    const initial = getInitialHashPage();
    if (initial === 'admin' && !readStorage(STORAGE_KEYS.admin, false)) {
      return 'home';
    }
    return initial;
  });

  // Catalog filter states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Modals & Drawers
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Admin form states
  const [editingId, setEditingId] = useState(null);
  const [adminForm, setAdminForm] = useState(EMPTY_FORM);
  const [adminSearch, setAdminSearch] = useState('');

  // Atelier custom cake inquiry state
  const [inquiry, setInquiry] = useState({
    name: '',
    phone: '',
    date: '',
    notes: '',
  });

  // Toast stack
  const [toasts, setToasts] = useState([]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  const pushToast = (message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify(isAdmin));
    } catch {
      // Ignore storage errors
    }
  }, [isAdmin]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialHashPage();
      if (next === 'admin' && !isAdmin) {
        setLoginOpen(true);
        return;
      }
      setActivePage(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isAdmin]);

  const navigate = (page) => {
    if (page === 'admin' && !isAdmin) {
      setLoginOpen(true);
      return;
    }
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getLocalizedText = (field) => localizeField(field, lang);

  const formatPrice = (value) => {
    const num = Number(value) || 0;
    const formatted = new Intl.NumberFormat('ru-RU').format(num);
    const currency = lang === 'ru' ? 'сум' : lang === 'uz' ? "so'm" : 'UZS';
    return `${formatted} ${currency}`;
  };

  const toggleFavorite = (productId) => {
    const target = products.find((p) => p.id === productId);
    const title = target ? getLocalizedText(target.name) : '';
    const exists = favorites.includes(productId);
    setFavorites((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    pushToast(
      `${title} — ${exists ? t.toasts.removedFav : t.toasts.addedFav}`
    );
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id: product.id, qty: 1 }];
    });
    pushToast(`${getLocalizedText(product.name)} — ${t.toasts.addedCart}`);
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (loginInput.trim() === 'salom' && passwordInput === '0000') {
      setIsAdmin(true);
      setLoginOpen(false);
      setLoginInput('');
      setPasswordInput('');
      setLoginError('');
      setActivePage('admin');
      window.location.hash = 'admin';
      pushToast(t.toasts.loginOk);
      return;
    }
    setLoginError(t.auth.error);
  };

  const handleLogout = () => {
    setIsAdmin(false);
    if (activePage === 'admin') {
      setActivePage('home');
      window.location.hash = 'home';
    }
    pushToast(t.toasts.logoutOk);
  };

  const handleAdminImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAdminForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdminSubmit = (event) => {
    event.preventDefault();
    const numericPrice = Number(adminForm.price);
    if (!adminForm.name.trim() || !numericPrice || !adminForm.description.trim()) {
      return;
    }

    const fallbackImg =
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80';

    if (editingId) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: adminForm.name.trim(),
                price: numericPrice,
                weight: adminForm.weight.trim() || '500 g',
                category: adminForm.category,
                image: adminForm.image.trim() || item.image || fallbackImg,
                description: adminForm.description.trim(),
              }
            : item
        )
      );
      setEditingId(null);
      setAdminForm(EMPTY_FORM);
      pushToast(t.toasts.updated);
      return;
    }

    const newProduct = {
      id: `iq-${Date.now().toString(36)}`,
      name: adminForm.name.trim(),
      price: numericPrice,
      weight: adminForm.weight.trim() || '500 g',
      category: adminForm.category,
      origin: 'IboQand Atelye',
      rating: '5.0',
      image: adminForm.image.trim() || fallbackImg,
      description: adminForm.description.trim(),
    };

    setProducts((prev) => [newProduct, ...prev]);
    setAdminForm(EMPTY_FORM);
    pushToast(t.toasts.created);
  };

  const startEditProduct = (product) => {
    setEditingId(product.id);
    setAdminForm({
      name: getLocalizedText(product.name),
      price: String(product.price),
      weight: product.weight || '500 g',
      category: product.category || 'cakes',
      image: product.image || '',
      description: getLocalizedText(product.description),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    setFavorites((prev) => prev.filter((id) => id !== productId));
    setCart((prev) => prev.filter((item) => item.id !== productId));
    if (editingId === productId) {
      setEditingId(null);
      setAdminForm(EMPTY_FORM);
    }
    pushToast(t.toasts.deleted);
  };

  const resetDemoCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    setEditingId(null);
    setAdminForm(EMPTY_FORM);
    pushToast(t.toasts.demoReset);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const catMatch =
        selectedCategory === 'all' || item.category === selectedCategory;
      const titleMatch = localizeField(item.name, lang)
        .toLowerCase()
        .includes(query);
      const descMatch = localizeField(item.description, lang)
        .toLowerCase()
        .includes(query);
      return catMatch && (!query || titleMatch || descMatch);
    });

    if (sortBy === 'asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy, lang]);

  const favoriteProducts = useMemo(
    () => products.filter((item) => favorites.includes(item.id)),
    [products, favorites]
  );

  const adminFilteredProducts = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (item) =>
        localizeField(item.name, lang).toLowerCase().includes(q) ||
        localizeField(item.description, lang).toLowerCase().includes(q)
    );
  }, [products, adminSearch, lang]);

  const cartDetails = useMemo(() => {
    return cart
      .map((entry) => {
        const product = products.find((p) => p.id === entry.id);
        return product ? { ...product, qty: entry.qty } : null;
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.qty, 0),
    [cartDetails]
  );

  const cartSubtotal = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartDetails]
  );

  const avgPrice = useMemo(() => {
    if (!products.length) return 0;
    const total = products.reduce((sum, p) => sum + Number(p.price || 0), 0);
    return Math.round(total / products.length);
  }, [products]);

  const categoryKeys = ['all', 'cakes', 'pastries', 'chocolate', 'gifts'];

  return (
    <div className="ibo-app" data-theme={theme}>
      <Header
        activePage={activePage}
        onNavigate={navigate}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
        favoritesCount={favoriteProducts.length}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        isAdmin={isAdmin}
        onOpenLogin={() => {
          setLoginError('');
          setLoginOpen(true);
        }}
        onLogout={handleLogout}
        t={t}
      />

      <main className="ibo-main">
        {/* PAGE 1: HOME */}
        {activePage === 'home' && (
          <div className="ibo-page" key="page-home">
            <section className="ibo-hero">
              <div className="ibo-container ibo-hero-grid">
                <div>
                  <span className="ibo-eyebrow">
                    <span className="ibo-live-dot" />
                    {t.hero.eyebrow}
                  </span>
                  <h1 className="ibo-hero-title">
                    {t.hero.titleStart} <em>{t.hero.titleAccent}</em>{' '}
                    {t.hero.titleEnd}
                  </h1>
                  <p className="ibo-hero-desc">{t.hero.desc}</p>

                  <div className="ibo-hero-actions">
                    <button
                      type="button"
                      className="ibo-btn ibo-btn-primary"
                      onClick={() => navigate('catalog')}
                    >
                      {t.hero.primaryCta}
                    </button>
                    <button
                      type="button"
                      className="ibo-btn ibo-btn-secondary"
                      onClick={() => navigate('atelier')}
                    >
                      {t.hero.secondaryCta}
                    </button>
                  </div>

                  <div className="ibo-hero-specs">
                    <div>
                      <div className="ibo-spec-value">{t.hero.spec1Val}</div>
                      <div className="ibo-spec-label">{t.hero.spec1Lbl}</div>
                    </div>
                    <div>
                      <div className="ibo-spec-value">{t.hero.spec2Val}</div>
                      <div className="ibo-spec-label">{t.hero.spec2Lbl}</div>
                    </div>
                    <div>
                      <div className="ibo-spec-value">{t.hero.spec3Val}</div>
                      <div className="ibo-spec-label">{t.hero.spec3Lbl}</div>
                    </div>
                  </div>
                </div>

                <div className="ibo-hero-visual">
                  <div className="ibo-hero-frame">
                    <img
                      src={products[0]?.image || INITIAL_PRODUCTS[0].image}
                      alt="IboQand Signature Patisserie"
                    />
                  </div>
                  <div className="ibo-hero-note">
                    <div>
                      <strong>{t.hero.noteTitle}</strong>
                      <span>{t.hero.noteSub}</span>
                    </div>
                    {products[0] && (
                      <button
                        type="button"
                        className="ibo-btn ibo-btn-secondary ibo-btn-sm"
                        onClick={() => setQuickViewProduct(products[0])}
                      >
                        {t.hero.noteBtn}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="ibo-section">
              <div className="ibo-container">
                <div className="ibo-section-head">
                  <div>
                    <span className="ibo-eyebrow">{t.home.featuredEyebrow}</span>
                    <h2 className="ibo-section-title">{t.home.featuredTitle}</h2>
                  </div>
                  <div style={{ display: 'grid', gap: '12px', justifyItems: 'end' }}>
                    <p className="ibo-section-sub">{t.home.featuredSub}</p>
                    <button
                      type="button"
                      className="ibo-btn ibo-btn-ghost ibo-btn-sm"
                      onClick={() => navigate('catalog')}
                    >
                      {t.home.viewAll} →
                    </button>
                  </div>
                </div>

                <div className="ibo-grid">
                  {products.slice(0, 6).map((item) => (
                    <ProductCard
                      key={item.id}
                      product={item}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onAddToCart={addToCart}
                      onQuickView={setQuickViewProduct}
                      formatPrice={formatPrice}
                      getLocalizedText={getLocalizedText}
                      t={t}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="ibo-section">
              <div className="ibo-container ibo-split">
                <div className="ibo-story-box">
                  <div>
                    <span className="ibo-eyebrow">{t.home.storyEyebrow}</span>
                    <h2 className="ibo-section-title" style={{ marginTop: '14px' }}>
                      {t.home.storyTitle}
                    </h2>
                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        marginTop: '14px',
                        fontSize: '15px',
                      }}
                    >
                      {t.home.storyDesc}
                    </p>
                  </div>

                  <div>
                    <h4
                      style={{
                        margin: '26px 0 0',
                        fontSize: '13px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {t.home.scheduleTitle}
                    </h4>
                    <div className="ibo-timeline">
                      <div className="ibo-timeline-item">
                        <span className="ibo-timeline-time">{t.home.t1Time}</span>
                        <span>{t.home.t1Text}</span>
                      </div>
                      <div className="ibo-timeline-item">
                        <span className="ibo-timeline-time">{t.home.t2Time}</span>
                        <span>{t.home.t2Text}</span>
                      </div>
                      <div className="ibo-timeline-item">
                        <span className="ibo-timeline-time">{t.home.t3Time}</span>
                        <span>{t.home.t3Text}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ibo-story-image">
                  <img
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80"
                    alt="IboQand Baking Studio"
                  />
                </div>
              </div>
            </section>

            <section className="ibo-section">
              <div className="ibo-container">
                <div className="ibo-section-head">
                  <div>
                    <span className="ibo-eyebrow">{t.home.reviewsEyebrow}</span>
                    <h2 className="ibo-section-title">{t.home.reviewsTitle}</h2>
                  </div>
                </div>

                <div className="ibo-reviews-grid">
                  <div className="ibo-review-card">
                    <p className="ibo-review-quote">{t.home.r1Quote}</p>
                    <span className="ibo-review-author">{t.home.r1Author}</span>
                  </div>
                  <div className="ibo-review-card">
                    <p className="ibo-review-quote">{t.home.r2Quote}</p>
                    <span className="ibo-review-author">{t.home.r2Author}</span>
                  </div>
                  <div className="ibo-review-card">
                    <p className="ibo-review-quote">{t.home.r3Quote}</p>
                    <span className="ibo-review-author">{t.home.r3Author}</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PAGE 2: CATALOG */}
        {activePage === 'catalog' && (
          <section className="ibo-section ibo-page" key="page-catalog">
            <div className="ibo-container">
              <div className="ibo-section-head">
                <div>
                  <span className="ibo-eyebrow">{t.catalog.eyebrow}</span>
                  <h1 className="ibo-section-title">{t.catalog.title}</h1>
                </div>
                <p className="ibo-section-sub">{t.catalog.sub}</p>
              </div>

              <div className="ibo-toolbar">
                <div className="ibo-tabs" role="tablist">
                  {categoryKeys.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`ibo-tab ${
                        selectedCategory === cat ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {t.categories[cat]}
                    </button>
                  ))}
                </div>

                <div className="ibo-toolbar-controls">
                  <input
                    type="search"
                    className="ibo-input ibo-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.catalog.searchPlaceholder}
                  />
                  <select
                    className="ibo-select ibo-select-sm"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="featured">{t.catalog.sortFeatured}</option>
                    <option value="asc">{t.catalog.sortAsc}</option>
                    <option value="desc">{t.catalog.sortDesc}</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="ibo-grid">
                  {filteredProducts.map((item) => (
                    <ProductCard
                      key={item.id}
                      product={item}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onAddToCart={addToCart}
                      onQuickView={setQuickViewProduct}
                      formatPrice={formatPrice}
                      getLocalizedText={getLocalizedText}
                      t={t}
                    />
                  ))}
                </div>
              ) : (
                <div className="ibo-empty-state">
                  <h3>{t.catalog.emptyTitle}</h3>
                  <p>{t.catalog.emptyDesc}</p>
                  <button
                    type="button"
                    className="ibo-btn ibo-btn-primary"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                  >
                    {t.catalog.resetFilter}
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* PAGE 3: FAVORITES (IZBRANNIY) */}
        {activePage === 'favorites' && (
          <section className="ibo-section ibo-page" key="page-favorites">
            <div className="ibo-container">
              <div className="ibo-fav-banner">
                <div>
                  <span className="ibo-eyebrow">{t.favorites.eyebrow}</span>
                  <h1 className="ibo-section-title" style={{ marginTop: '8px' }}>
                    {t.favorites.title} ({favoriteProducts.length})
                  </h1>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      margin: '6px 0 0',
                    }}
                  >
                    {t.favorites.sub}
                  </p>
                </div>

                {favoriteProducts.length > 0 && (
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="ibo-btn ibo-btn-primary ibo-btn-sm"
                      onClick={() => {
                        favoriteProducts.forEach((item) => addToCart(item));
                        setCartOpen(true);
                      }}
                    >
                      {t.favorites.addAll}
                    </button>
                    <button
                      type="button"
                      className="ibo-btn ibo-btn-ghost ibo-btn-sm"
                      onClick={() => setFavorites([])}
                    >
                      {t.favorites.clearAll}
                    </button>
                  </div>
                )}
              </div>

              {favoriteProducts.length > 0 ? (
                <div className="ibo-grid">
                  {favoriteProducts.map((item) => (
                    <ProductCard
                      key={item.id}
                      product={item}
                      isFavorite
                      onToggleFavorite={toggleFavorite}
                      onAddToCart={addToCart}
                      onQuickView={setQuickViewProduct}
                      formatPrice={formatPrice}
                      getLocalizedText={getLocalizedText}
                      t={t}
                    />
                  ))}
                </div>
              ) : (
                <div className="ibo-empty-state">
                  <h3>{t.favorites.emptyTitle}</h3>
                  <p>{t.favorites.emptyDesc}</p>
                  <button
                    type="button"
                    className="ibo-btn ibo-btn-primary"
                    onClick={() => navigate('catalog')}
                  >
                    {t.favorites.browseBtn}
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* PAGE 4: ATELIER & CONTACT */}
        {activePage === 'atelier' && (
          <section className="ibo-section ibo-page" key="page-atelier">
            <div className="ibo-container">
              <div className="ibo-section-head">
                <div>
                  <span className="ibo-eyebrow">{t.atelier.eyebrow}</span>
                  <h1 className="ibo-section-title">{t.atelier.title}</h1>
                </div>
                <p className="ibo-section-sub">{t.atelier.sub}</p>
              </div>

              <div className="ibo-branches-grid">
                {t.atelier.branches.map((branch) => (
                  <div key={branch.city} className="ibo-branch-card">
                    <span className="ibo-pill-muted">{branch.note}</span>
                    <h3>{branch.city}</h3>
                    <div className="ibo-branch-meta">
                      <span>{branch.hours}</span>
                      <strong>{branch.phone}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ibo-contact-layout">
                <div className="ibo-story-image">
                  <img
                    src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1000&q=80"
                    alt="IboQand Boutique"
                  />
                </div>

                <div className="ibo-admin-panel">
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '32px',
                      margin: '0 0 18px',
                    }}
                  >
                    {t.atelier.formTitle}
                  </h2>
                  <form
                    className="ibo-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      pushToast(t.atelier.formSuccess);
                      setInquiry({ name: '', phone: '', date: '', notes: '' });
                    }}
                  >
                    <div className="ibo-field">
                      <label>{t.atelier.formName}</label>
                      <input
                        type="text"
                        className="ibo-input"
                        required
                        value={inquiry.name}
                        onChange={(e) =>
                          setInquiry((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="ibo-field">
                      <label>{t.atelier.formPhone}</label>
                      <input
                        type="tel"
                        className="ibo-input"
                        required
                        placeholder="+998 90 123 45 67"
                        value={inquiry.phone}
                        onChange={(e) =>
                          setInquiry((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="ibo-field">
                      <label>{t.atelier.formDate}</label>
                      <input
                        type="date"
                        className="ibo-input"
                        required
                        value={inquiry.date}
                        onChange={(e) =>
                          setInquiry((prev) => ({
                            ...prev,
                            date: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="ibo-field">
                      <label>{t.atelier.formNotes}</label>
                      <textarea
                        rows="3"
                        className="ibo-textarea"
                        value={inquiry.notes}
                        onChange={(e) =>
                          setInquiry((prev) => ({
                            ...prev,
                            notes: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <button type="submit" className="ibo-btn ibo-btn-primary">
                      {t.atelier.formSubmit}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* PAGE 5: ADMIN PANEL */}
        {activePage === 'admin' && isAdmin && (
          <section className="ibo-section ibo-page" key="page-admin">
            <div className="ibo-container">
              <div className="ibo-section-head">
                <div>
                  <span className="ibo-eyebrow">{t.admin.eyebrow}</span>
                  <h1 className="ibo-section-title">{t.admin.title}</h1>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="ibo-btn ibo-btn-secondary ibo-btn-sm"
                    onClick={resetDemoCatalog}
                  >
                    {t.admin.resetDemo}
                  </button>
                  <button
                    type="button"
                    className="ibo-btn ibo-btn-danger ibo-btn-sm"
                    onClick={handleLogout}
                  >
                    {t.auth.logout}
                  </button>
                </div>
              </div>

              <div className="ibo-admin-stats">
                <div className="ibo-stat-card">
                  <span>{t.admin.statProducts}</span>
                  <strong>{products.length}</strong>
                </div>
                <div className="ibo-stat-card">
                  <span>{t.admin.statAvgPrice}</span>
                  <strong>{formatPrice(avgPrice)}</strong>
                </div>
                <div className="ibo-stat-card">
                  <span>{t.admin.statCats}</span>
                  <strong>4</strong>
                </div>
                <div className="ibo-stat-card">
                  <span>{t.admin.statFavs}</span>
                  <strong>{favoriteProducts.length}</strong>
                </div>
              </div>

              <div className="ibo-admin-layout">
                <div className="ibo-admin-panel">
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '28px',
                      margin: '0 0 18px',
                    }}
                  >
                    {editingId ? t.admin.formEditTitle : t.admin.formAddTitle}
                  </h2>

                  <form className="ibo-form" onSubmit={handleAdminSubmit}>
                    <div className="ibo-preview-box">
                      {adminForm.image ? (
                        <img src={adminForm.image} alt="Preview" />
                      ) : (
                        <span>{t.admin.noImage}</span>
                      )}
                    </div>

                    <div className="ibo-field">
                      <label>{t.admin.imageLbl}</label>
                      <input
                        type="url"
                        className="ibo-input"
                        placeholder="https://images.unsplash.com/..."
                        value={adminForm.image}
                        onChange={(e) =>
                          setAdminForm((prev) => ({
                            ...prev,
                            image: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div className="ibo-field">
                      <label>{t.admin.uploadLbl}</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="ibo-input"
                        onChange={handleAdminImageUpload}
                      />
                    </div>

                    <div className="ibo-field">
                      <label>{t.admin.nameLbl}</label>
                      <input
                        type="text"
                        className="ibo-input"
                        required
                        value={adminForm.name}
                        onChange={(e) =>
                          setAdminForm((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '10px',
                      }}
                    >
                      <div className="ibo-field">
                        <label>{t.admin.priceLbl}</label>
                        <input
                          type="number"
                          min="1000"
                          step="500"
                          className="ibo-input"
                          required
                          value={adminForm.price}
                          onChange={(e) =>
                            setAdminForm((prev) => ({
                              ...prev,
                              price: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="ibo-field">
                        <label>{t.admin.weightLbl}</label>
                        <input
                          type="text"
                          className="ibo-input"
                          value={adminForm.weight}
                          onChange={(e) =>
                            setAdminForm((prev) => ({
                              ...prev,
                              weight: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="ibo-field">
                      <label>{t.admin.catLbl}</label>
                      <select
                        className="ibo-select"
                        value={adminForm.category}
                        onChange={(e) =>
                          setAdminForm((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                      >
                        <option value="cakes">{t.categories.cakes}</option>
                        <option value="pastries">{t.categories.pastries}</option>
                        <option value="chocolate">{t.categories.chocolate}</option>
                        <option value="gifts">{t.categories.gifts}</option>
                      </select>
                    </div>

                    <div className="ibo-field">
                      <label>{t.admin.descLbl}</label>
                      <textarea
                        rows="3"
                        className="ibo-textarea"
                        required
                        value={adminForm.description}
                        onChange={(e) =>
                          setAdminForm((prev) => ({
                            ...prev,
                            description: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        type="submit"
                        className="ibo-btn ibo-btn-primary"
                        style={{ flex: 1 }}
                      >
                        {editingId ? t.admin.saveBtn : t.admin.addBtn}
                      </button>
                      {editingId && (
                        <button
                          type="button"
                          className="ibo-btn ibo-btn-ghost"
                          onClick={() => {
                            setEditingId(null);
                            setAdminForm(EMPTY_FORM);
                          }}
                        >
                          {t.admin.cancelEdit}
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                <div className="ibo-admin-panel">
                  <div className="ibo-admin-toolbar">
                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '28px',
                        margin: 0,
                      }}
                    >
                      {t.admin.tableTitle}
                    </h2>
                    <input
                      type="search"
                      className="ibo-input ibo-search-input"
                      placeholder={t.admin.searchTable}
                      value={adminSearch}
                      onChange={(e) => setAdminSearch(e.target.value)}
                    />
                  </div>

                  <div className="ibo-table-wrap">
                    <table className="ibo-table">
                      <thead>
                        <tr>
                          <th>{t.admin.colProduct}</th>
                          <th>{t.admin.colCategory}</th>
                          <th>{t.admin.colPrice}</th>
                          <th>{t.admin.colActions}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {adminFilteredProducts.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '12px',
                                }}
                              >
                                <img
                                  src={item.image}
                                  alt={getLocalizedText(item.name)}
                                  className="ibo-table-thumb"
                                />
                                <div>
                                  <strong style={{ display: 'block' }}>
                                    {getLocalizedText(item.name)}
                                  </strong>
                                  <span
                                    style={{
                                      fontSize: '12px',
                                      color: 'var(--text-muted)',
                                    }}
                                  >
                                    {getLocalizedText(item.description).slice(0, 56)}
                                    ...
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="ibo-pill-muted">
                                {t.categories[item.category] || item.category}
                              </span>
                            </td>
                            <td style={{ fontVariantNumeric: 'tabular-nums' }}>
                              <strong>{formatPrice(item.price)}</strong>
                            </td>
                            <td>
                              <div className="ibo-row-actions">
                                <button
                                  type="button"
                                  className="ibo-btn ibo-btn-secondary ibo-btn-sm"
                                  onClick={() => startEditProduct(item)}
                                >
                                  {t.admin.editBtn}
                                </button>
                                <button
                                  type="button"
                                  className="ibo-btn ibo-btn-danger ibo-btn-sm"
                                  onClick={() => deleteProduct(item.id)}
                                >
                                  {t.admin.deleteBtn}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer
        onNavigate={navigate}
        isAdmin={isAdmin}
        onOpenLogin={() => {
          setLoginError('');
          setLoginOpen(true);
        }}
        onSubscribe={() => pushToast(t.toasts.subscribed)}
        t={t}
      />

      {/* LOGIN MODAL (salom / 0000) */}
      {loginOpen && (
        <div
          className="ibo-backdrop"
          onClick={() => setLoginOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="ibo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ibo-modal-head">
              <h3>{t.auth.modalTitle}</h3>
              <button
                type="button"
                className="ibo-modal-close"
                onClick={() => setLoginOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form className="ibo-form" onSubmit={handleLoginSubmit}>
              <div className="ibo-hint-box">{t.auth.hint}</div>

              {loginError && <div className="ibo-alert">{loginError}</div>}

              <div className="ibo-field">
                <label>{t.auth.loginLabel}</label>
                <input
                  type="text"
                  className="ibo-input"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="salom"
                  autoFocus
                  required
                />
              </div>

              <div className="ibo-field">
                <label>{t.auth.passwordLabel}</label>
                <input
                  type="password"
                  className="ibo-input"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="0000"
                  required
                />
              </div>

              <button type="submit" className="ibo-btn ibo-btn-primary">
                {t.auth.submitBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* QUICK VIEW MODAL */}
      {quickViewProduct && (
        <div
          className="ibo-backdrop"
          onClick={() => setQuickViewProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="ibo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ibo-modal-head">
              <h3>{getLocalizedText(quickViewProduct.name)}</h3>
              <button
                type="button"
                className="ibo-modal-close"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <img
              src={quickViewProduct.image}
              alt={getLocalizedText(quickViewProduct.name)}
              className="ibo-quick-img"
            />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '12px',
              }}
            >
              <span className="ibo-pill-muted">
                {t.categories[quickViewProduct.category] ||
                  quickViewProduct.category}{' '}
                · {quickViewProduct.weight || '500 g'}
              </span>
              <strong className="ibo-price">
                {formatPrice(quickViewProduct.price)}
              </strong>
            </div>

            <p
              style={{
                color: 'var(--text-secondary)',
                margin: '0 0 22px',
                fontSize: '15px',
              }}
            >
              {getLocalizedText(quickViewProduct.description)}
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="ibo-btn ibo-btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  addToCart(quickViewProduct);
                  setQuickViewProduct(null);
                }}
              >
                {t.actions.addToCart}
              </button>
              <button
                type="button"
                className="ibo-btn ibo-btn-secondary"
                onClick={() => toggleFavorite(quickViewProduct.id)}
              >
                {favorites.includes(quickViewProduct.id)
                  ? t.actions.removeFav
                  : t.actions.addFav}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="ibo-backdrop is-drawer"
          onClick={() => setCartOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <aside className="ibo-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="ibo-modal-head" style={{ marginBottom: '8px' }}>
              <h3>{t.cart.title}</h3>
              <button
                type="button"
                className="ibo-modal-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="ibo-cart-items">
              {cartDetails.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', padding: '24px 0' }}>
                  {t.cart.empty}
                </p>
              ) : (
                cartDetails.map((item) => (
                  <div key={item.id} className="ibo-cart-item">
                    <img
                      src={item.image}
                      alt={getLocalizedText(item.name)}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '14px' }}>
                        {getLocalizedText(item.name)}
                      </strong>
                      <span
                        style={{
                          fontSize: '13px',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {formatPrice(item.price)}
                      </span>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginTop: '8px',
                        }}
                      >
                        <div className="ibo-qty">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                        <strong style={{ fontSize: '13px' }}>
                          {formatPrice(item.price * item.qty)}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartDetails.length > 0 && (
              <div className="ibo-cart-foot">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                    fontSize: '16px',
                  }}
                >
                  <span>{t.cart.subtotal}</span>
                  <strong>{formatPrice(cartSubtotal)}</strong>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    className="ibo-btn ibo-btn-primary"
                    style={{ flex: 1 }}
                    onClick={() => {
                      setCart([]);
                      setCartOpen(false);
                      pushToast(t.cart.ordered);
                    }}
                  >
                    {t.cart.checkout}
                  </button>
                  <button
                    type="button"
                    className="ibo-btn ibo-btn-ghost"
                    onClick={() => setCart([])}
                  >
                    {t.cart.clear}
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* TOAST STACK */}
      <div className="ibo-toast-stack" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className="ibo-toast">
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}
