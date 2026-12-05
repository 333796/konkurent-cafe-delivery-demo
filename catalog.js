"use strict";

const categories = [
  {id:"burgers", title:"Бургеры", icon:"burger", note:"По скриншоту клиента. Цены требуют подтверждения."},
  {id:"snacks", title:"Закуски", icon:"fries"},
  {id:"sandwiches", title:"Сэндвичи", icon:"toast", cover:"sandwiches"},
  {id:"streetfood", title:"Стритфуд", icon:"street", cover:"streetfood"},
  {id:"hotdogs", title:"Хот-доги", icon:"dog", cover:"hotdogs"},
  {id:"coffee", title:"Кофе", icon:"coffee", cover:"coffee"},
  {id:"signature-coffee", title:"Фирменное кофе", icon:"coffee", cover:"signature-coffee"},
  {id:"lemonades", title:"Лимонады", icon:"drink", cover:"lemonades"},
  {id:"teas", title:"Авторские чаи", icon:"tea", cover:"berry-tea"},
  {id:"shakes", title:"Молочные коктейли", icon:"drink"}
];

const options = (labels, prices) => labels.map((label, index) => [label, prices[index]]);
const pieces = ["3 шт.", "5 шт.", "8 шт."];
const sizes = (volumes, prices) => options(volumes.map(volume => volume + " мл"), prices);
const cup = price => [["Объём не указан", price]];
const serving = price => [["1 шт.", price]];
const specialty = () => sizes([300,400], [270,290]);
const lemonade = (small = 130, large = 160) => sizes([350,500], [small,large]);
const tea = (small = 150, large = 170) => sizes([300,400], [small,large]);
const shake = (price = 170) => sizes([350], [price]);

const menu = {
  burgers: [
    ["signature", "Фирменный бургер", serving(389)],
    ["egg-burger", "Бургер с яйцом", serving(379)]
  ],
  snacks: [
    ["cheese", "Сырные палочки", options(pieces,[100,150,250]), "cheese"],
    ["strips", "Стрипсы", options(pieces,[150,200,320])],
    ["nuggets", "Наггетсы", options(pieces,[100,150,200]), "nuggets"],
    ["rings", "Луковые кольца", options(pieces,[50,100,150]), "rings"],
    ["fries", "Картофель фри", options(["100 г","160 г"],[150,200])],
    ["wedges", "Картофель по-деревенски", options(["120 г","140 г"],[170,220])]
  ],
  sandwiches: [
    ["egg-toast", "Тост с яйцом", serving(200)],
    ["omelet-toast", "Тост в омлете", serving(220)],
    ["ham-toast", "Тост с беконом", serving(180)],
    ["chicken-toast", "Тост с курицей", serving(170)],
    ["peanut-toast", "Тост с арахисом", serving(140)]
  ],
  streetfood: [
    ["sausage-street", "Стритфуд с сосиской", serving(160)],
    ["ham-street", "Стритфуд с ветчиной", serving(180)],
    ["corn-street", "Стритфуд с кукурузой", serving(200)]
  ],
  hotdogs: [
    ["danish", "Датский хот-дог", serving(170)],
    ["corn-dog", "Хот-дог с кукурузой", serving(180)],
    ["bacon-dog", "Хот-дог с сыром и беконом", serving(180)]
  ],
  coffee: [
    ["espresso", "Эспрессо", cup(60)],
    ["americano", "Американо", sizes([200,300],[90,120])],
    ["cappuccino", "Капучино", sizes([200,300,400],[170,190,250])],
    ["latte", "Латте", sizes([200,300,400],[170,190,250])],
    ["flat", "Флэт", sizes([300,400],[200,260])],
    ["raf", "Раф", sizes([300,400],[200,260])]
  ],
  "signature-coffee": [
    ["banana-raf", "Банановый раф", specialty()],
    ["lavender-raf", "Лавандовый раф", specialty()],
    ["raspberry-cappuccino", "Малиновый капучино", specialty()],
    ["pomegranate-flat", "Гранатовый флэт", specialty()],
    ["irish-latte", "Ирландский латте", specialty()]
  ],
  lemonades: [
    ["mojito-boy", "Мохито-Бой", lemonade(190,250)],
    ["citrus-joy", "Цитрусовый-Радость", lemonade()],
    ["lemon-burst", "Лимонный-Взрыв", lemonade()],
    ["strawberry-delight", "Клубничное-Наслаждение", lemonade()],
    ["tropical-cocktail", "Тропический-Коктейль", lemonade()],
    ["watermelon-burst", "Арбузный-Взрыв", lemonade()],
    ["sunny-shirley", "Солнечный-Ширли", lemonade()],
    ["honeymoon", "Медовый месяц", lemonade()]
  ],
  teas: [
    ["sea-buckthorn-tea", "Облепиховый чай", tea(), "sea-buckthorn-tea"],
    ["strawberry-tea", "Клубничный чай", tea()],
    ["mulled-tea", "Глинтвейн", tea(130,170)],
    ["raspberry-ginger-tea", "Малина-Имбирь", tea()],
    ["irish-tea", "Ирландский чёрный листовой чай", cup(90)],
    ["melon-tea", "Медовая дыня · зелёный листовой чай", cup(90)],
    ["fruit-tea-bag", "Фруктовый чай в пакетике", cup(40)],
    ["classic-tea-bag", "Чай в пакетике", options(["Чёрный","Зелёный"],[40,40])]
  ],
  shakes: [
    ["classic-shake", "Классический молочный коктейль", shake(150)],
    ["strawberry-shake", "Клубничный молочный коктейль", shake()],
    ["chocolate-shake", "Шоколадный молочный коктейль", shake(), "chocolate-shake"],
    ["banana-shake", "Банановый молочный коктейль", shake(), "banana-shake"]
  ]
};

const products = categories.flatMap(({id:group, icon}) =>
  menu[group].map(([id, title, variants, image]) => ({id, group, icon, title, variants, image}))
);

const potatoNote = "Цены из листа меню. Вес порций указан по Яндекс Картам и требует подтверждения.";
const details = {
  "egg-burger": {composition:"Яйцо указано в названии. Остальные ингредиенты уточняются."},
  cheese: {composition:"Сыр. Состав панировки уточняется."},
  rings: {composition:"Лук. Полный состав уточняется."},
  fries: {note:potatoNote},
  wedges: {note:potatoNote},
  "ham-toast": {composition:"Бекон указан на новом листе меню. Остальные ингредиенты уточняются."},
  "corn-dog": {composition:"Кукуруза. Полный состав уточняется.", note:"180 ₽ по листу меню. Скидка, показанная на старом скриншоте, в демо не применяется."},
  "bacon-dog": {composition:"Сыр, бекон. Остальные ингредиенты уточняются.", extras:["сыр","бекон"]},
  "classic-tea-bag": {variantLabel:"Вид чая", note:"Чёрный и зелёный чай стоят по 40 ₽. Объём в меню не указан."},
  "mulled-tea": {composition:"Состав и наличие алкоголя в листе меню не указаны."}
};
