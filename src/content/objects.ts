export type ObjectCard = {
  id: string;
  title: string;
  type: string;
  region: string;
  status: "существует" | "утрачен" | "требует реставрации";
  summary: string;
  image: string; // path from /public
  modelSeed: number;
  attribution: {
    title: string;
    author: string;
    license: string;
    source: string;
  };
};

// Демо-набор объектов (можно заменить на ваш реестр/БД). Картинки взяты из Wikimedia Commons.
export const objects: ObjectCard[] = [
  {
    id: "kazan-cathedral",
    title: "Казанский собор",
    type: "Храм",
    region: "Санкт‑Петербург",
    status: "существует",
    summary:
      "Идеальный ‘эталон’ для демонстрации карточки: охранный статус, источники, версия 3D‑модели и связка с архивными материалами.",
    image: "/images/okn/kazan.jpg",
    modelSeed: 11,
    attribution: {
      title: "SP KazanskyCathedral 2370.jpg",
      author: "Wikimedia Commons (файл: SP KazanskyCathedral 2370.jpg)",
      license: "CC BY-SA (см. страницу файла)",
      source: "https://commons.wikimedia.org/wiki/File:SP_KazanskyCathedral_2370.jpg",
    },
  },
  {
    id: "smolny-cathedral",
    title: "Смольный собор",
    type: "Храм",
    region: "Санкт‑Петербург",
    status: "существует",
    summary:
      "Хорошо показывает пользу цифрового двойника для фасадов и сложных деталей (купола, лепнина, декор).",
    image: "/images/okn/smolny.jpg",
    modelSeed: 22,
    attribution: {
      title: "Smolny Cathedral SPB 02.jpg",
      author: "Wikimedia Commons (файл: Smolny Cathedral SPB 02.jpg)",
      license: "См. лицензию на странице файла",
      source: "https://commons.wikimedia.org/wiki/File:Smolny_Cathedral_SPB_02.jpg",
    },
  },
  {
    id: "savior-spilled-blood",
    title: "Храм Спаса-на-Крови",
    type: "Храм",
    region: "Санкт‑Петербург",
    status: "существует",
    summary:
      "Показательный кейс для фотограмметрии: сложная геометрия, мозаики, насыщенные поверхности — отлично ложатся в облако точек и mesh.",
    image: "/images/okn/savior.jpg",
    modelSeed: 33,
    attribution: {
      title: "Church of the Savior on Spilled Blood 2005.jpg",
      author: "Mark Fischer / Wikimedia Commons",
      license: "CC BY-SA 2.0",
      source: "https://commons.wikimedia.org/wiki/File:Church_of_the_Savior_on_Spilled_Blood_2005.jpg",
    },
  },
  {
    id: "peter-and-paul-fortress",
    title: "Петропавловская крепость",
    type: "Крепость",
    region: "Санкт‑Петербург",
    status: "существует",
    summary:
      "Крупный ансамбль: удобно показывать уровни детализации (LOD) и привязку нескольких объектов к одной территории.",
    image: "/images/okn/peterpaul.jpg",
    modelSeed: 44,
    attribution: {
      title: "RUS-2016-Aerial-SPB-Peter and Paul Fortress.jpg",
      author: "Andrew Shiva (Godot13) / Wikimedia Commons",
      license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:RUS-2016-Aerial-SPB-Peter_and_Paul_Fortress.jpg",
    },
  },
  {
    id: "staraya-ladoga-fortress",
    title: "Староладожская крепость",
    type: "Крепость",
    region: "Ленинградская область",
    status: "существует",
    summary:
      "Региональный объект для пилотирования процесса: выезды, съемка/сканирование, сбор источников, выпуск карточки и публикация модели.",
    image: "/images/okn/ladoga.jpg",
    modelSeed: 55,
    attribution: {
      title: "Крепость Старая Ладога Вид.jpg",
      author: "Dionisius1976 / Wikimedia Commons",
      license: "CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:%D0%9A%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D1%8C_%D0%A1%D1%82%D0%B0%D1%80%D0%B0%D1%8F_%D0%9B%D0%B0%D0%B4%D0%BE%D0%B3%D0%B0_%D0%92%D0%B8%D0%B4.jpg",
    },
  },
  {
    id: "lost-object",
    title: "Утраченный объект (пример)",
    type: "Утраченное наследие",
    region: "Россия",
    status: "утрачен",
    summary:
      "Формат для реконструкции: источник(и), степень достоверности, версия модели, что является гипотезой — что подтверждено документами.",
    image: "/images/okn/peterpaul.jpg",
    modelSeed: 66,
    attribution: {
      title: "RUS-2016-Aerial-SPB-Peter and Paul Fortress.jpg",
      author: "Andrew Shiva (Godot13) / Wikimedia Commons",
      license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:RUS-2016-Aerial-SPB-Peter_and_Paul_Fortress.jpg",
    },
  },
];

export function getObjectById(id: string) {
  return objects.find((o) => o.id === id);
}
