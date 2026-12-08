/**
 * Авторы фото с Wikimedia Commons (лицензии CC0 / CC BY / CC BY-SA) и Unsplash (Unsplash License — свободное использование).
 * Лицензия CC BY требует указывать автора — список выводится на странице /credits.
 * Когда фото заменят на свои, запись можно удалить.
 */
export type PhotoCredit = {
  file: string;
  title: string;
  author: string;
  license: string;
  url: string;
};

export const PHOTO_CREDITS: PhotoCredit[] = [
  {
    file: "facade-glass",
    title: "Curved modern apartment building with glass stairwell tower.jpg",
    author: "Wiki.cullin",
    license: "CC0",
    url: "https://commons.wikimedia.org/wiki/File:Curved_modern_apartment_building_with_glass_stairwell_tower.jpg",
  },
  {
    file: "facade-modern",
    title: "Black and white facade (Unsplash bL-IWrEV-Zk).jpg",
    author: "chuttersnap chuttersnap",
    license: "CC0",
    url: "https://commons.wikimedia.org/wiki/File:Black_and_white_facade_(Unsplash_bL-IWrEV-Zk).jpg",
  },
  {
    file: "facade-gold",
    title:
      "Exterior view of the illuminated facade of Maison Hermès, Ginza, Tokyo, Japan.jpg",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Exterior_view_of_the_illuminated_facade_of_Maison_Herm%C3%A8s,_Ginza,_Tokyo,_Japan.jpg",
  },
  {
    file: "facade-night",
    title:
      "Exterior view of the illuminated facade of Maison Hermès made of glass blocks, Ginza, Tokyo, Japan.jpg",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Exterior_view_of_the_illuminated_facade_of_Maison_Herm%C3%A8s_made_of_glass_blocks,_Ginza,_Tokyo,_Japan.jpg",
  },
  {
    file: "living",
    title: "Unsplash photo-1600607687939-ce8a6c25118c",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
  {
    file: "kitchen",
    title: "Unsplash photo-1556911220-bff31c812dba",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1556911220-bff31c812dba",
  },
  {
    file: "lounge",
    title: "Unsplash photo-1503174971373-b1f69850bded",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1503174971373-b1f69850bded",
  },
  {
    file: "lounge-fire",
    title: "Unsplash photo-1600210492486-724fe5c67fb0",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
  },
  {
    file: "lobby",
    title:
      "Interior of the lobby coffee and drinks at The Fullerton Bay Hotel Singapore.jpg",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Interior_of_the_lobby_coffee_and_drinks_at_The_Fullerton_Bay_Hotel_Singapore.jpg",
  },
  {
    file: "hall",
    title:
      "Entrance lobby of Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Entrance_lobby_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg",
  },
  {
    file: "yard-1",
    title: "Unsplash photo-1585320806297-9794b3e4eeae",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae",
  },
  {
    file: "yard-2",
    title: "Unsplash photo-1600607688969-a5bfcd646154",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154",
  },
  {
    file: "yard-3",
    title: "Bartók Béla Straße 124-126, Hof, W. 2026 Kelenföld.jpg",
    author: "Globetrotter19",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Bart%C3%B3k_B%C3%A9la_Stra%C3%9Fe_124-126,_Hof,_W._2026_Kelenf%C3%B6ld.jpg",
  },
  {
    file: "playground-1",
    title: "Unsplash photo-1596997000103-e597b3ca50df",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1596997000103-e597b3ca50df",
  },
  {
    file: "playground-2",
    title: "Murray Playground td (2019-06-10) 061.jpg",
    author: "Tdorante10",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Murray_Playground_td_(2019-06-10)_061.jpg",
  },
  {
    file: "playground-3",
    title: "Modern playgrounds, Bororen State School, 2020.jpg",
    author: "Unknown authorUnknown author",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Modern_playgrounds,_Bororen_State_School,_2020.jpg",
  },
  {
    file: "gym-1",
    title:
      "Fitness & Wellness Center of Mandarin Oriental, Taipei 02 20260206.jpg",
    author: "阿道",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Fitness_%26_Wellness_Center_of_Mandarin_Oriental,_Taipei_02_20260206.jpg",
  },
  {
    file: "gym-2",
    title: "Unsplash photo-1540497077202-7c8a3999166f",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f",
  },
  {
    file: "bedroom-1",
    title: "Unsplash photo-1578683010236-d716f9a3f461",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
  },
  {
    file: "bedroom-2",
    title: "Unsplash photo-1505693416388-ac5ce068fe85",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },
  {
    file: "parking-1",
    title:
      "Crosswalk at the Ohio Statehouse entrance from underground parking garage, Columbus, OH 2024-04-12.jpg",
    author: "Xnatedawgx",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Crosswalk_at_the_Ohio_Statehouse_entrance_from_underground_parking_garage,_Columbus,_OH_2024-04-12.jpg",
  },
  {
    file: "parking-2",
    title: "Unsplash photo-1590674899484-d5640e854abe",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1590674899484-d5640e854abe",
  },
  {
    file: "bishkek-mountains",
    title: "Bishkek.jpg",
    author: "Almutamid",
    license: "Public domain",
    url: "https://commons.wikimedia.org/wiki/File:Bishkek.jpg",
  },
  {
    file: "bishkek-aerial",
    title: "Бишкек, Аламедин, сферопанорама.jpg",
    author: "Nikolai Bulykin",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA,_%D0%90%D0%BB%D0%B0%D0%BC%D0%B5%D0%B4%D0%B8%D0%BD,_%D1%81%D1%84%D0%B5%D1%80%D0%BE%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D0%B0.jpg",
  },
  {
    file: "issyk-kul-1",
    title: "Issyk-Kul, Kyrgyzstan (43713946455).jpg",
    author: "Ninara from Helsinki, Finland",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Issyk-Kul,_Kyrgyzstan_(43713946455).jpg",
  },
  {
    file: "issyk-kul-2",
    title: "Bosteri, Issyk-Kul Lake, June 2022.jpg",
    author: "Arthur Dolchenko",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Bosteri,_Issyk-Kul_Lake,_June_2022.jpg",
  },
  {
    file: "rooftop-1",
    title: "Unsplash photo-1582719508461-905c673771fd",
    author: "Фотограф Unsplash",
    license: "Unsplash License",
    url: "https://images.unsplash.com/photo-1582719508461-905c673771fd",
  },
  {
    file: "rooftop-2",
    title: "Culture Forum Kasugai rooftop terrace ac (4).jpg",
    author: "Asturio Cantabrio",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Culture_Forum_Kasugai_rooftop_terrace_ac_(4).jpg",
  },
  {
    file: "construction-1",
    title:
      "HollywoodHUB under construction with tower crane at Hollywood Transit Center, Portland, Oregon (January 2026).jpg",
    author: "PortlandAppraisalBlog",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:HollywoodHUB_under_construction_with_tower_crane_at_Hollywood_Transit_Center,_Portland,_Oregon_(January_2026).jpg",
  },
  {
    file: "construction-2",
    title: "Liebherr tower crane at reconstruction of the GES-2 in Moscow.jpg",
    author: "Dmitry Ivanov.",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Liebherr_tower_crane_at_reconstruction_of_the_GES-2_in_Moscow.jpg",
  },
  {
    file: "construction-3",
    title: "20230107 Construction Site Nuremberg.jpg",
    author: "Flocci Nivis",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:20230107_Construction_Site_Nuremberg.jpg",
  },
];
