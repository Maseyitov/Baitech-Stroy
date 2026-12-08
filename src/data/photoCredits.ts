/**
 * Авторы фото с Wikimedia Commons (лицензии CC0 / CC BY / CC BY-SA).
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
    title:
      "A stylish living area features a modern kitchen, comfortable seating, and large windows allowing ample natural ligh.jpg",
    author: "Shixart1985",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:A_stylish_living_area_features_a_modern_kitchen,_comfortable_seating,_and_large_windows_allowing_ample_natural_ligh.jpg",
  },
  {
    file: "kitchen",
    title:
      "Creative individual working in a modern kitchen reviewing color samples and designs.jpg",
    author: "Shixart1985",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Creative_individual_working_in_a_modern_kitchen_reviewing_color_samples_and_designs.jpg",
  },
  {
    file: "lounge",
    title: "CX The Pier Lounge HK.jpg",
    author: "Okadiputera",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:CX_The_Pier_Lounge_HK.jpg",
  },
  {
    file: "lounge-fire",
    title: "Danshaku Lounge 2023 interior.jpg",
    author: "Morio",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Danshaku_Lounge_2023_interior.jpg",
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
    title: "2023 Amsterdam, KNSM-eiland, Barcelona (44).jpg",
    author: "Kleon3",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:2023_Amsterdam,_KNSM-eiland,_Barcelona_(44).jpg",
  },
  {
    file: "yard-2",
    title: "Bartók Béla Straße 124-126, Hof, N, 2026 Kelenföld.jpg",
    author: "Globetrotter19",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Bart%C3%B3k_B%C3%A9la_Stra%C3%9Fe_124-126,_Hof,_N,_2026_Kelenf%C3%B6ld.jpg",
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
    title: "Children playing on a modern playground.jpg",
    author: "Rusty Clark ~ 100K Photos",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Children_playing_on_a_modern_playground.jpg",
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
    title:
      "Fitness & Wellness Center of Mandarin Oriental, Taipei 04 20260206.jpg",
    author: "阿道",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Fitness_%26_Wellness_Center_of_Mandarin_Oriental,_Taipei_04_20260206.jpg",
  },
  {
    file: "bedroom-1",
    title: "Bedroom, Interior of apartment in Brisbane, 2025, 01.jpg",
    author: "Chris Olszewski",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Bedroom,_Interior_of_apartment_in_Brisbane,_2025,_01.jpg",
  },
  {
    file: "bedroom-2",
    title: "Bedroom, Interior of apartment in Brisbane, 2025, 02.jpg",
    author: "Chris Olszewski",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Bedroom,_Interior_of_apartment_in_Brisbane,_2025,_02.jpg",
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
    title:
      "Huntington Center access entrance sign at the (Ohio) Statehouse Underground Parking Garage, Columbus, OH 2024-04-12.jpg",
    author: "Xnatedawgx",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Huntington_Center_access_entrance_sign_at_the_(Ohio)_Statehouse_Underground_Parking_Garage,_Columbus,_OH_2024-04-12.jpg",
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
    title: "Culture Forum Kasugai rooftop terrace ac (3).jpg",
    author: "Asturio Cantabrio",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Culture_Forum_Kasugai_rooftop_terrace_ac_(3).jpg",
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
