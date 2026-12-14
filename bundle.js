(function() {
'use strict';
const __MODS__ = {};

__MODS__.teams = (() => {
// 2026-27 Trendyol Süper Lig (Adnan Süvari Sezonu) — 18 Takım & Güncel Kadrolar

const p = (name, pos, ovr, age = 26, valueM = null) => {
  const estVal =
    valueM ??
    Math.max(
      0.5,
      Number(
        (ovr >= 85
          ? (ovr - 75) * 4.2
          : ovr >= 80
          ? (ovr - 73) * 2.1
          : ovr >= 75
          ? (ovr - 70) * 0.9
          : 0.7 + (ovr - 68) * 0.25
        ).toFixed(1)
      )
    );
  return {
    id: `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}_${pos}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    pos, // KL | DF | OS | FV
    ovr,
    age,
    valueM: estVal,
    goals: 0,
    assists: 0,
    yellowCards: 0,
    redCards: 0,
  };
};

const INITIAL_TEAMS = [
  {
    id: 'galatasaray',
    name: 'Galatasaray',
    shortName: 'GS',
    colors: ['#a90432', '#fdb912'],
    logo: './assets/logos/galatasaray.png',
    manager: 'Okan Buruk',
    stadium: 'RAMS Park',
    budgetM: 42.0,
    authority: 88,
    players: [
      p('Uğurcan Çakır', 'KL', 81, 30),
      p('Günay Güvenç', 'KL', 74, 35),
      p('Davinson Sánchez', 'DF', 83, 30),
      p('Abdülkerim Bardakcı', 'DF', 79, 32),
      p('Wilfried Singo', 'DF', 81, 25),
      p('Ismail Jakobs', 'DF', 77, 27),
      p('Eren Elmalı', 'DF', 76, 26),
      p('Kaan Ayhan', 'DF', 76, 31),
      p('Lucas Torreira', 'OS', 83, 30),
      p('Gabriel Sara', 'OS', 81, 27),
      p('İlkay Gündoğan', 'OS', 82, 35),
      p('Mario Lemina', 'OS', 79, 33),
      p('Victor Osimhen', 'FV', 87, 27, 75.0),
      p('Rafael Leão', 'FV', 85, 27, 62.0),
      p('Leroy Sané', 'FV', 84, 30, 40.0),
      p('Barış Alper Yılmaz', 'FV', 80, 26),
      p('Yunus Akgün', 'FV', 78, 26),
    ],
  },
  {
    id: 'fenerbahce',
    name: 'Fenerbahçe',
    shortName: 'FB',
    colors: ['#002d72', '#ffed00'],
    logo: './assets/logos/fenerbahce.png',
    manager: 'Dirk Kuyt',
    stadium: 'Chobani Stadyumu',
    budgetM: 40.0,
    authority: 84,
    players: [
      p('Ederson', 'KL', 85, 33),
      p('İrfan Can Eğribayat', 'KL', 75, 28),
      p('Nathan Aké', 'DF', 83, 31),
      p('Milan Škriniar', 'DF', 82, 31),
      p('Jayden Oosterwolde', 'DF', 79, 25),
      p('Nélson Semedo', 'DF', 80, 32),
      p('Archie Brown', 'DF', 77, 24),
      p("N'Golo Kanté", 'OS', 84, 35),
      p('Mattéo Guendouzi', 'OS', 81, 27),
      p('Fred', 'OS', 80, 33),
      p('İsmail Yüksek', 'OS', 78, 27),
      p('Marco Asensio', 'OS', 82, 30),
      p('Sebastian Szymański', 'OS', 80, 27),
      p('Mason Greenwood', 'FV', 84, 25, 48.0),
      p('Romelu Lukaku', 'FV', 83, 33),
      p('Kerem Aktürkoğlu', 'FV', 80, 28),
      p('Vedat Muriqi', 'FV', 79, 32),
    ],
  },
  {
    id: 'besiktas',
    name: 'Beşiktaş',
    shortName: 'BJK',
    colors: ['#111111', '#e5e7eb'],
    logo: './assets/logos/besiktas.png',
    manager: 'Vincenzo Italiano',
    stadium: 'Tüpraş Stadyumu',
    budgetM: 34.0,
    authority: 83,
    players: [
      p('Alexander Nübel', 'KL', 82, 30),
      p('Doğan Alemdar', 'KL', 75, 24),
      p('Emmanuel Agbadou', 'DF', 79, 29),
      p('Tiago Djaló', 'DF', 79, 26),
      p('Emirhan Topçu', 'DF', 76, 26),
      p('Rıdvan Yılmaz', 'DF', 77, 25),
      p('Amir Murillo', 'DF', 77, 30),
      p('Orkun Kökçü', 'OS', 83, 25, 32.0),
      p('Wilfred Ndidi', 'OS', 80, 29),
      p('Fabio Miretti', 'OS', 78, 23),
      p('Salih Özcan', 'OS', 77, 28),
      p('Leandro Trossard', 'OS', 82, 31),
      p('Milot Rashica', 'OS', 78, 30),
      p('Dušan Vlahović', 'FV', 85, 26, 55.0),
      p('Semih Kılıçsoy', 'FV', 78, 21),
      p('Václav Černý', 'FV', 78, 29),
    ],
  },
  {
    id: 'trabzonspor',
    name: 'Trabzonspor',
    shortName: 'TS',
    colors: ['#7d1128', '#38bdf8'],
    logo: './assets/logos/trabzonspor.png',
    manager: 'Thomas Reis',
    stadium: 'Papara Park',
    budgetM: 28.0,
    authority: 85,
    players: [
      p('Ahmet Doğan Yıldırım', 'KL', 75, 21),
      p('Onuralp Çevikkan', 'KL', 73, 20),
      p('Serdar Saatçı', 'DF', 76, 23),
      p('Arseniy Batagov', 'DF', 77, 24),
      p('Arif Boşluk', 'DF', 74, 23),
      p('Pedro Malheiro', 'DF', 77, 25),
      p('Batista Mendy', 'OS', 79, 26),
      p('John Lundstram', 'OS', 76, 32),
      p('Muhammed Cham', 'OS', 78, 26),
      p('Ernest Muçi', 'OS', 78, 25),
      p('Cihan Çanak', 'OS', 75, 21),
      p('Mohamed Salah', 'FV', 86, 34, 42.0),
      p('Franculino Dju', 'FV', 79, 22),
      p('Denis Drăguș', 'FV', 77, 27),
      p('Simon Banza', 'FV', 79, 30),
    ],
  },
  {
    id: 'amed',
    name: 'Amed SF',
    shortName: 'AMD',
    colors: ['#0c7c3b', '#dc2626'],
    logo: './assets/logos/amed.png',
    manager: 'Servet Çetin',
    stadium: 'Diyarbakır Stadyumu',
    budgetM: 18.0,
    authority: 81,
    players: [
      p('Alban Lafont', 'KL', 79, 27),
      p('Mustafa Burak Bozan', 'KL', 72, 26),
      p('Lumbardh Dellova', 'DF', 76, 27),
      p('David Bates', 'DF', 74, 29),
      p('Cengiz Umut Meraş', 'DF', 73, 30),
      p('Ali Turap Bülbül', 'DF', 73, 21),
      p('Mehmed Yeşil', 'DF', 72, 28),
      p('Rayan Raveloson', 'OS', 77, 29),
      p('Dia Saba', 'OS', 77, 34),
      p('Furkan Soyalp', 'OS', 73, 31),
      p('Cem Üstundağ', 'OS', 74, 25),
      p('Gift Orban', 'FV', 80, 24, 18.0),
      p('Samuel Ballet', 'FV', 76, 25),
      p('Yira Sor', 'FV', 75, 26),
      p('Mbaye Diagne', 'FV', 75, 35),
      p('Ermal Krasniqi', 'FV', 75, 28),
    ],
  },
  {
    id: 'basaksehir',
    name: 'Başakşehir',
    shortName: 'İBFK',
    colors: ['#16336e', '#f97316'],
    logo: './assets/logos/basaksehir.png',
    manager: 'Nuri Şahin',
    stadium: 'Başakşehir Fatih Terim',
    budgetM: 21.0,
    authority: 78,
    players: [
      p('Muhammed Şengezer', 'KL', 76, 29),
      p('Volkan Babacan', 'KL', 73, 38),
      p('Jerome Opoku', 'DF', 77, 28),
      p('Ousseynou Ba', 'DF', 76, 30),
      p('Emin Bayram', 'DF', 76, 23),
      p('Onur Bulut', 'DF', 74, 32),
      p('Christopher Operi', 'DF', 76, 29),
      p('Olivier Kemen', 'OS', 76, 30),
      p('Jakub Kałuziński', 'OS', 76, 23),
      p('Berkay Özcan', 'OS', 75, 28),
      p('Abbosbek Fayzullaev', 'OS', 78, 23),
      p('Andreas Skov Olsen', 'OS', 79, 26),
      p('Yusuf Sarı', 'OS', 76, 27),
      p('Edin Višća', 'FV', 77, 36),
      p('Eldor Shomurodov', 'FV', 78, 31),
      p('Bertuğ Yıldırım', 'FV', 75, 24),
    ],
  },
  {
    id: 'kasimpasa',
    name: 'Kasımpaşa',
    shortName: 'KAS',
    colors: ['#1d3b8b', '#e2e8f0'],
    logo: './assets/logos/kasimpasa.png',
    manager: 'Alfred Schreuder',
    stadium: 'Recep Tayyip Erdoğan',
    budgetM: 15.5,
    authority: 79,
    players: [
      p('Andreas Gianniotis', 'KL', 76, 33),
      p('Ali Emre Yanar', 'KL', 71, 28),
      p('Claudio Winck', 'DF', 75, 32),
      p('Matei Ilie', 'DF', 74, 23),
      p('Kevin Mouanga', 'DF', 74, 26),
      p('Ömer Bayram', 'DF', 72, 35),
      p('Haris Hajradinović', 'OS', 77, 32),
      p('Mortadha Ben Ouanes', 'OS', 75, 32),
      p('Kerem Demirbay', 'OS', 76, 33),
      p('Andri Baldursson', 'OS', 73, 24),
      p('Jesurun Rak-Sakyi', 'FV', 76, 24),
      p('Thiemoko Diarra', 'FV', 75, 23),
      p('Güven Yalçın', 'FV', 75, 27),
      p('Fousseni Diabaté', 'FV', 75, 31),
      p('Adrian Benedyczak', 'FV', 75, 25),
    ],
  },
  {
    id: 'kocaelispor',
    name: 'Kocaelispor',
    shortName: 'KOC',
    colors: ['#0b6623', '#18181b'],
    logo: './assets/logos/kocaelispor.png',
    manager: 'Selçuk İnan',
    stadium: 'Yıldız Entegre Kocaeli',
    budgetM: 16.0,
    authority: 79,
    players: [
      p('Aleksandar Jovanović', 'KL', 76, 33),
      p('Onurcan Piri', 'KL', 71, 32),
      p('Anfernee Dijksteel', 'DF', 75, 30),
      p('Matej Maglica', 'DF', 74, 28),
      p('Emir Ortakaya', 'DF', 73, 22),
      p('Massadio Haïdara', 'DF', 74, 33),
      p('Tanguy Zoukrou', 'DF', 74, 23),
      p('Berkan Kutlu', 'OS', 76, 28),
      p('Tobias Gulliksen', 'OS', 76, 23),
      p('Manuel Cafumana', 'OS', 75, 27),
      p('Tayfur Bingöl', 'OS', 73, 33),
      p('Bruno Petković', 'FV', 79, 32),
      p('Dan Agyei', 'FV', 74, 29),
      p('Florian Ayé', 'FV', 75, 29),
      p('Makana Baku', 'FV', 74, 28),
    ],
  },
  {
    id: 'rizespor',
    name: 'Çaykur Rizespor',
    shortName: 'RİZ',
    colors: ['#0f4c81', '#16a34a'],
    logo: './assets/logos/rizespor.png',
    manager: 'İlhan Palut',
    stadium: 'Çaykur Didi Stadyumu',
    budgetM: 15.0,
    authority: 76,
    players: [
      p('Yahia Fofana', 'KL', 77, 26),
      p('Erdem Canpolat', 'KL', 71, 25),
      p('Modibo Sagnan', 'DF', 75, 27),
      p('Attila Mocsi', 'DF', 75, 26),
      p('Khusniddin Alikulov', 'DF', 75, 27),
      p('Muhammet Taha Şahin', 'DF', 74, 26),
      p('Casper Højer', 'DF', 74, 31),
      p('Qazim Laçi', 'OS', 76, 30),
      p('İbrahim Olawoyin', 'OS', 76, 28),
      p('Can Bozdoğan', 'OS', 74, 25),
      p('Taylan Antalyalı', 'OS', 73, 31),
      p('Ali Sowe', 'FV', 76, 32),
      p('Václav Jurečka', 'FV', 75, 32),
      p('Gennaro Borrelli', 'FV', 75, 26),
      p('Ahmed Kutucu', 'FV', 76, 26),
      p('Halil Dervişoğlu', 'FV', 74, 26),
    ],
  },
  {
    id: 'goztepe',
    name: 'Göztepe',
    shortName: 'GÖZ',
    colors: ['#d91e2a', '#fbbf24'],
    logo: './assets/logos/goztepe.png',
    manager: 'Stanimir Stoilov',
    stadium: 'Gürsel Aksel Stadyumu',
    budgetM: 16.5,
    authority: 78,
    players: [
      p('Mateusz Lis', 'KL', 76, 29),
      p('Luka Gugeshashvili', 'KL', 74, 27),
      p('Taha Altıkardeş', 'DF', 76, 23),
      p('Malcom Bokele', 'DF', 75, 26),
      p('Noah Sonko Sundberg', 'DF', 74, 30),
      p('Allan Godói', 'DF', 74, 33),
      p('Arda Okan Kurtulan', 'DF', 73, 24),
      p('Rhaldney', 'OS', 75, 28),
      p('Tino Anjorin', 'OS', 76, 25),
      p('Alex Matos', 'OS', 74, 22),
      p('Efkan Bekiroğlu', 'OS', 75, 31),
      p('Novatus Miroshi', 'OS', 74, 24),
      p('Juan', 'FV', 76, 24),
      p('André Henrique', 'FV', 75, 24),
      p('Sinclair Armstrong', 'FV', 74, 23),
      p('Gökdeniz Bayrakdar', 'FV', 73, 25),
    ],
  },
  {
    id: 'corum',
    name: 'Arca Çorum FK',
    shortName: 'ÇOR',
    colors: ['#b91c1c', '#1e293b'],
    logo: './assets/logos/corum.png',
    manager: 'Serkan Özbalta',
    stadium: 'Çorum Şehir Stadyumu',
    budgetM: 14.0,
    authority: 74,
    players: [
      p('Marcos Felipe', 'KL', 75, 30),
      p('Erhan Erentürk', 'KL', 71, 31),
      p('Çağlar Söyüncü', 'DF', 78, 30),
      p('Hrvoje Smolčić', 'DF', 75, 26),
      p('Alexandre Penetra', 'DF', 75, 25),
      p('Gökhan Sazdağı', 'DF', 73, 32),
      p('Cemali Sertel', 'DF', 72, 26),
      p('Ylber Ramadani', 'OS', 75, 30),
      p('Mohamed Diomandé', 'OS', 76, 25),
      p('Berat Özdemir', 'OS', 74, 28),
      p('Göktan Gürpüz', 'OS', 73, 23),
      p('Youssoufa Moukoko', 'FV', 78, 22, 16.0),
      p('Cengiz Ünder', 'FV', 77, 29),
      p('Mame Baba Thiam', 'FV', 75, 34),
      p('Jesús Ramírez', 'FV', 73, 28),
    ],
  },
  {
    id: 'genclerbirligi',
    name: 'Gençlerbirliği',
    shortName: 'GB',
    colors: ['#b91c1c', '#18181b'],
    logo: './assets/logos/genclerbirligi.png',
    manager: 'Bernd Storck',
    stadium: 'Eryaman Stadyumu',
    budgetM: 12.5,
    authority: 73,
    players: [
      p('Ricardo Velho', 'KL', 76, 28),
      p('Gökhan Akkan', 'KL', 73, 31),
      p('Dimitrios Goutas', 'DF', 75, 32),
      p('Thalisson Kelven', 'DF', 73, 28),
      p('Žan Zaletel', 'DF', 73, 27),
      p('Pedro Pereira', 'DF', 74, 28),
      p('Matej Hanousek', 'DF', 72, 33),
      p('Tom Dele-Bashiru', 'OS', 74, 27),
      p('Peter Etebo', 'OS', 73, 31),
      p('Dal Varešanović', 'OS', 74, 25),
      p('Franco Tongya', 'OS', 74, 24),
      p('Henry Onyekuru', 'FV', 75, 29),
      p('Sékou Koïta', 'FV', 75, 27),
      p("M'Baye Niang", 'FV', 74, 31),
      p('Kevin Csoboth', 'FV', 73, 26),
    ],
  },
  {
    id: 'erzurumspor',
    name: 'Erzurumspor FK',
    shortName: 'ERZ',
    colors: ['#0284c7', '#1e293b'],
    logo: './assets/logos/erzurumspor.png',
    manager: 'Hakan Kutlu',
    stadium: 'Kazım Karabekir Stadyumu',
    budgetM: 11.5,
    authority: 73,
    players: [
      p('Ertuğrul Taşkıran', 'KL', 74, 37),
      p('Matija Orbanić', 'KL', 71, 26),
      p('Festy Ebosele', 'DF', 75, 24),
      p('Nihad Mujakić', 'DF', 74, 28),
      p('Guram Giorbelidze', 'DF', 72, 30),
      p('Mustafa Yumlu', 'DF', 71, 39),
      p('Yakup Kırtay', 'DF', 71, 24),
      p('Elisha Owusu', 'OS', 75, 29),
      p('Brandon Baiye', 'OS', 73, 25),
      p('Lawrence Agyekum', 'OS', 73, 22),
      p('Sefa Akgün', 'OS', 71, 26),
      p('Gyrano Kerk', 'FV', 75, 31),
      p('Miguel Cardoso', 'FV', 74, 32),
      p('İbrahim Diabate', 'FV', 73, 27),
      p('Eren Tozlu', 'FV', 72, 35),
    ],
  },
  {
    id: 'konyaspor',
    name: 'Konyaspor',
    shortName: 'KON',
    colors: ['#15803d', '#f8fafc'],
    logo: './assets/logos/konyaspor.png',
    manager: 'Recep Uçar',
    stadium: 'Medaş Konya Büyükşehir',
    budgetM: 13.0,
    authority: 73,
    players: [
      p('Deniz Ertaş', 'KL', 74, 21),
      p('Bahadır Güngördü', 'KL', 72, 30),
      p('Adil Demirbağ', 'DF', 74, 28),
      p('Chidozie Awaziem', 'DF', 75, 29),
      p('Arthur Masuaku', 'DF', 75, 33),
      p('Rayyan Baniya', 'DF', 73, 27),
      p('Ahmet Oğuz', 'DF', 72, 33),
      p('Enis Bardhi', 'OS', 76, 31),
      p('Marko Jevtović', 'OS', 74, 33),
      p('Pedrinho', 'OS', 74, 28),
      p('Deniz Türüç', 'OS', 74, 33),
      p('Mostafa Mohamed', 'FV', 77, 29),
      p('Jackson Muleka', 'FV', 75, 27),
      p('Enis Destan', 'FV', 73, 24),
      p('Alassane Ndao', 'FV', 73, 29),
    ],
  },
  {
    id: 'alanyaspor',
    name: 'Alanyaspor',
    shortName: 'ALN',
    colors: ['#ea580c', '#16a34a'],
    logo: './assets/logos/alanyaspor.png',
    manager: 'Sami Uğurlu',
    stadium: 'GAİN Park Stadyumu',
    budgetM: 13.5,
    authority: 72,
    players: [
      p('Paulo Victor', 'KL', 74, 39),
      p('Mert Bayram', 'KL', 70, 21),
      p('Nuno Lima', 'DF', 74, 25),
      p('Fidan Aliti', 'DF', 73, 33),
      p('Florent Hadergjonaj', 'DF', 74, 32),
      p('Yusuf Özdemir', 'DF', 73, 25),
      p('Fatih Aksoy', 'DF', 72, 29),
      p('Maestro', 'OS', 75, 23),
      p('Gaius Makouta', 'OS', 74, 29),
      p('Ianis Hagi', 'OS', 76, 28),
      p('Nicolas Janvier', 'OS', 73, 28),
      p('Efecan Karaca', 'OS', 72, 37),
      p('Steve Mounié', 'FV', 75, 32),
      p('Meschack Elia', 'FV', 75, 29),
      p('Güven Yalçın', 'FV', 74, 27),
      p('Hwang Ui-jo', 'FV', 74, 34),
    ],
  },
  {
    id: 'samsunspor',
    name: 'Samsunspor',
    shortName: 'SAM',
    colors: ['#dc2626', '#f8fafc'],
    logo: './assets/logos/samsunspor.png',
    manager: 'Thorsten Fink',
    stadium: 'Samsun Yeni 19 Mayıs',
    budgetM: 14.5,
    authority: 74,
    players: [
      p('Okan Kocuk', 'KL', 75, 31),
      p('Bilal Bayazıt', 'KL', 73, 27),
      p('Strahinja Eraković', 'DF', 77, 25),
      p('Gabriele Guarino', 'DF', 74, 22),
      p('Logi Tómasson', 'DF', 73, 26),
      p('Joe Mendes', 'DF', 74, 23),
      p('Yunus Emre Çift', 'DF', 72, 23),
      p('Afonso Sousa', 'OS', 76, 26),
      p('Tanguy Coulibaly', 'OS', 74, 25),
      p('Emre Kılınç', 'OS', 74, 32),
      p('Celil Yüksel', 'OS', 72, 28),
      p('Elayis Tavşan', 'OS', 73, 25),
      p('Mohamed Bayo', 'FV', 76, 28),
      p('Fatih Kaya', 'FV', 73, 27),
      p('Saikuba Jarju', 'FV', 72, 21),
    ],
  },
  {
    id: 'gaziantep',
    name: 'Gaziantep FK',
    shortName: 'GFK',
    colors: ['#be123c', '#18181b'],
    logo: './assets/logos/gaziantep.png',
    manager: 'Burak Yılmaz',
    stadium: 'Gaziantep Stadyumu',
    budgetM: 11.5,
    authority: 70,
    players: [
      p('Kacper Tobiasz', 'KL', 74, 24),
      p('Zafer Görgen', 'KL', 72, 26),
      p('Abakar Sylla', 'DF', 75, 23),
      p('Arda Kızıldağ', 'DF', 73, 28),
      p('Tayyip Talha Sanuç', 'DF', 74, 26),
      p('Luis Pérez', 'DF', 73, 31),
      p('Nazım Sangaré', 'DF', 72, 32),
      p('Kacper Kozłowski', 'OS', 76, 23),
      p('Juninho Bacuna', 'OS', 74, 29),
      p('Badou Ndiaye', 'OS', 73, 36),
      p('Alexandru Maxim', 'OS', 75, 36),
      p('Deian Sorescu', 'OS', 74, 29),
      p('Emmanuel Boateng', 'FV', 74, 30),
      p('Yusuf Kabadayı', 'FV', 73, 22),
      p('Serdar Dursun', 'FV', 73, 35),
    ],
  },
  {
    id: 'eyupspor',
    name: 'Eyüpspor',
    shortName: 'EYP',
    colors: ['#6b21a8', '#eab308'],
    logo: './assets/logos/eyupspor.png',
    manager: 'Mustafa Dalcı',
    stadium: 'Kasımpaşa / Eyüp Stadyumu',
    budgetM: 10.5,
    authority: 68,
    players: [
      p('Jankat Yılmaz', 'KL', 72, 22),
      p('Emre Bilgin', 'KL', 71, 22),
      p('Jawad El Yamiq', 'DF', 75, 34),
      p('Luccas Claro', 'DF', 73, 35),
      p('Robin Yalçın', 'DF', 72, 32),
      p('Lucas Calegari', 'DF', 73, 24),
      p('Umut Meraş', 'DF', 72, 30),
      p('Mateusz Łęgowski', 'OS', 74, 23),
      p('Emre Akbaba', 'OS', 74, 34),
      p('Abdellah Sabiri', 'OS', 74, 30),
      p('Taras Stepanenko', 'OS', 73, 37),
      p('Prince Ampem', 'OS', 73, 28),
      p('Umut Bozok', 'FV', 74, 30),
      p('Yusuf Barası', 'FV', 72, 23),
      p('Metehan Altunbaş', 'FV', 71, 23),
    ],
  },
];

const FREE_AGENT_POOL = [
  p('Mauro Icardi', 'FV', 82, 33, 12.0),
  p('Ciro Immobile', 'FV', 80, 36, 6.5),
  p('Yusuf Yazıcı', 'OS', 78, 29, 8.5),
  p('Dries Mertens', 'OS', 78, 39, 3.0),
  p('Gedson Fernandes', 'OS', 80, 27, 17.5),
  p('Ferdi Kadıoğlu', 'DF', 81, 27, 24.0),
  p('Arda Güler', 'OS', 83, 21, 45.0),
  p('Kenan Yıldız', 'FV', 83, 21, 48.0),
  p('Hakan Çalhanoğlu', 'OS', 85, 32, 34.0),
  p('Merih Demiral', 'DF', 80, 28, 16.0),
  p('Enes Ünal', 'FV', 78, 29, 12.0),
  p('Zeki Çelik', 'DF', 77, 29, 9.0),
  p('Salih Uçan', 'OS', 75, 32, 4.0),
  p('Deniz Gül', 'FV', 75, 22, 7.5),
  p('Ahmetcan Kaplan', 'DF', 76, 23, 8.0),
  p('Can Uzun', 'OS', 78, 21, 22.0),
  p('Timo Werner', 'FV', 78, 30, 11.0),
  p('Ansu Fati', 'FV', 78, 24, 14.0),
  p('Giovani Lo Celso', 'OS', 80, 30, 16.5),
  p('Renato Sanches', 'OS', 76, 29, 6.0),
  p('Eric Bailly', 'DF', 76, 32, 4.5),
  p('Luka Jović', 'FV', 77, 28, 8.0),
  p('Nemanja Matić', 'OS', 76, 38, 2.5),
  p('Hakim Ziyech', 'OS', 79, 33, 7.5),
  p('Alex Telles', 'DF', 77, 33, 5.0),
  p('Krzysztof Piątek', 'FV', 78, 31, 9.5),
  p('Nicolò Zaniolo', 'OS', 79, 27, 15.0),
  p('Tanguy Ndombele', 'OS', 76, 29, 6.5),
  p('David de Gea', 'KL', 81, 36, 5.5),
  p('Keylor Navas', 'KL', 79, 39, 2.5),
  p('Matteo Politano', 'FV', 79, 33, 9.0),
  p('Lucas Moura', 'OS', 78, 34, 5.0),
];

return { INITIAL_TEAMS, FREE_AGENT_POOL };
})();

__MODS__.lowerLeaguesData = (() => {
// 2026-27 Trendyol 1. Lig (20 Takım) ve TFF 2. Lig Beyaz & Kırmızı Grup (18+18 Takım)

const lt = (id, name, shortName, c1, c2, ovr) => ({
  id,
  name,
  shortName,
  colors: [c1, c2],
  ovr,
});

const LIG1_TEAMS = [
  lt('bursaspor', 'Bursaspor', 'BUR', '#16a34a', '#ffffff', 73),
  lt('kayserispor', 'Kayserispor', 'KAY', '#dc2626', '#facc15', 73),
  lt('igdir', 'Iğdır FK', 'IĞD', '#15803d', '#ffffff', 71),
  lt('batman', 'Batman Petrolspor', 'BAT', '#dc2626', '#18181b', 71),
  lt('bodrum', 'Bodrum FK', 'BOD', '#16a34a', '#ffffff', 72),
  lt('keciorengucu', 'Keçiörengücü', 'KEÇ', '#7c3aed', '#ffffff', 70),
  lt('erokspor', 'Esenler Erokspor', 'ERO', '#15803d', '#facc15', 70),
  lt('antalyaspor', 'Antalyaspor', 'ANT', '#dc2626', '#ffffff', 72),
  lt('karagumruk', 'Fatih Karagümrük', 'FKG', '#b91c1c', '#18181b', 71),
  lt('umraniyespor', 'Ümraniyespor', 'ÜMR', '#dc2626', '#ffffff', 69),
  lt('mardin1969', 'Mardin 1969 Spor', 'MAR', '#991b1b', '#1e3a8a', 69),
  lt('muglaspor', 'Muğlaspor', 'MUĞ', '#15803d', '#ffffff', 69),
  lt('sariyer', 'Sarıyer', 'SAR', '#1d4ed8', '#ffffff', 69),
  lt('manisa', 'Manisa FK', 'MAN', '#18181b', '#ffffff', 69),
  lt('bandirmaspor', 'Bandırmaspor', 'BAN', '#7f1d1d', '#ffffff', 69),
  lt('vanspor', 'Vanspor FK', 'VAN', '#dc2626', '#18181b', 68),
  lt('pendikspor', 'Pendikspor', 'PEN', '#dc2626', '#ffffff', 69),
  lt('istanbulspor', 'İstanbulspor', 'İST', '#facc15', '#18181b', 68),
  lt('sivasspor', 'Sivasspor', 'SİV', '#dc2626', '#ffffff', 70),
  lt('boluspor', 'Boluspor', 'BOL', '#dc2626', '#ffffff', 67),
];

const LIG2_BEYAZ_TEAMS = [
  lt('aksaray', '68 Aksaray Bld', 'AKS', '#18181b', '#ffffff', 65),
  lt('adanademir', 'Adana Demirspor', 'ADS', '#2563eb', '#93c5fd', 67),
  lt('aliaga', 'Aliağa FK', 'ALİ', '#facc15', '#18181b', 65),
  lt('ankaraspor', 'Ankaraspor', 'ANK', '#1d4ed8', '#ffffff', 65),
  lt('arnavutkoy', 'Arnavutköy Bld', 'ARN', '#16a34a', '#1d4ed8', 64),
  lt('corluspor', 'Çorluspor 1947', 'ÇOR47', '#dc2626', '#facc15', 64),
  lt('elazigspor', 'Elazığspor', 'ELA', '#7f1d1d', '#ffffff', 66),
  lt('kastamonu', 'GMG Kastamonu', 'KAS', '#dc2626', '#18181b', 66),
  lt('gebze', 'Güzide Gebze SK', 'GEB', '#7c3aed', '#ffffff', 64),
  lt('hatayspor', 'Hatayspor', 'HAT', '#7f1d1d', '#ffffff', 67),
  lt('isparta32', 'Isparta 32 SK', 'ISP', '#db2777', '#16a34a', 64),
  lt('inegolkafkas', 'İnegöl Kafkas SK', 'KAF', '#15803d', '#18181b', 63),
  lt('sanliurfa', 'Şanlıurfaspor', 'URF', '#16a34a', '#facc15', 66),
  lt('menemen', 'Menemen FK', 'MEN', '#facc15', '#1d4ed8', 65),
  lt('erbaaspor', 'Erbaaspor', 'ERB', '#1d4ed8', '#ffffff', 64),
  lt('musspor', 'Muşspor', 'MUŞ', '#facc15', '#18181b', 64),
  lt('sebat', 'Sebat Gençlikspor', 'SEB', '#dc2626', '#ffffff', 65),
  lt('somaspor', 'Somaspor', 'SOM', '#18181b', '#ffffff', 64),
];

const LIG2_KIRMIZI_TEAMS = [
  lt('bingol12', '12 Bingölspor', 'BİN', '#16a34a', '#ffffff', 64),
  lt('trabzon1461', '1461 Trabzon FK', '1461', '#7f1d1d', '#38bdf8', 66),
  lt('orduspor52', '52 Orduspor FK', 'ORD', '#7c3aed', '#ffffff', 65),
  lt('adana01', 'Adana 01 FK', 'A01', '#facc15', '#18181b', 65),
  lt('altinordu', 'Altınordu', 'ALT', '#dc2626', '#1e3a8a', 66),
  lt('erzincan24', '24Erzincanspor', 'ERZ24', '#dc2626', '#18181b', 65),
  lt('ankarademir', 'Ankara Demirspor', 'AND', '#1d4ed8', '#38bdf8', 65),
  lt('beyoglu', 'Beyoğlu Yeni Çarşı', 'BYÇ', '#1d4ed8', '#ffffff', 65),
  lt('fethiyespor', 'Fethiyespor', 'FET', '#1d4ed8', '#ffffff', 64),
  lt('iskenderun', 'İskenderunspor', 'İSK', '#f97316', '#1d4ed8', 66),
  lt('istiklal', 'K.Maraş İstiklal', 'İST', '#dc2626', '#ffffff', 65),
  lt('karacabey', 'Karacabey Bld', 'KAR', '#1d4ed8', '#18181b', 64),
  lt('kirklareli', 'Kırklarelispor', 'KIR', '#16a34a', '#ffffff', 64),
  lt('kutahyaspor', 'Kütahyaspor', 'KÜT', '#1d4ed8', '#ffffff', 64),
  lt('ankaragucu', 'MKE Ankaragücü', 'AGÜ', '#facc15', '#1e3a8a', 67),
  lt('sakaryaspor', 'Sakaryaspor', 'SAK', '#16a34a', '#18181b', 67),
  lt('serikspor', 'Serik Spor', 'SER', '#16a34a', '#ffffff', 65),
  lt('inegolspor', 'İnegölspor', 'İNE', '#7f1d1d', '#ffffff', 64),
];

return { LIG1_TEAMS, LIG2_BEYAZ_TEAMS, LIG2_KIRMIZI_TEAMS };
})();

__MODS__.scheduler = (() => {
// 18 Takımlı Trendyol Süper Lig 34 Haftalık Çift Devreli Fikstür & Puan Durumu

function generateSchedule(teams) {
  const ids = teams.map((t) => t.id);
  // Shuffle deterministically-ish on new league creation for fresh fixture order
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }

  const n = ids.length; // 18
  const half = n / 2; // 9 matches per week
  const rounds = n - 1; // 17 weeks first half
  const arr = [...ids];
  const firstHalf = [];

  for (let r = 0; r < rounds; r++) {
    const weekMatches = [];
    for (let i = 0; i < half; i++) {
      const t1 = arr[i];
      const t2 = arr[n - 1 - i];
      const swap = (r + i) % 2 === 1;
      const homeId = swap ? t2 : t1;
      const awayId = swap ? t1 : t2;
      weekMatches.push({
        id: `w${r + 1}_${homeId}_${awayId}`,
        week: r + 1,
        homeId,
        awayId,
        played: false,
        homeGoals: null,
        awayGoals: null,
        simulatedBy: null, // 'manual' | 'ai'
        events: [],
        stats: null,
        motm: null,
      });
    }
    firstHalf.push(...weekMatches);
    // Berger rotation keeping index 0 fixed
    const last = arr.pop();
    arr.splice(1, 0, last);
  }

  const secondHalf = firstHalf.map((m) => ({
    id: `w${m.week + rounds}_${m.awayId}_${m.homeId}`,
    week: m.week + rounds,
    homeId: m.awayId,
    awayId: m.homeId,
    played: false,
    homeGoals: null,
    awayGoals: null,
    simulatedBy: null,
    events: [],
    stats: null,
    motm: null,
  }));

  return [...firstHalf, ...secondHalf];
}

function computeStandings(teams, matches) {
  const table = {};
  teams.forEach((t) => {
    table[t.id] = {
      teamId: t.id,
      team: t,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      pts: 0,
      form: [], // last 5: 'W' | 'D' | 'L'
    };
  });

  const playedMatches = matches
    .filter((m) => m.played)
    .sort((a, b) => a.week - b.week);

  for (const m of playedMatches) {
    const h = table[m.homeId];
    const a = table[m.awayId];
    if (!h || !a) continue;

    h.played += 1;
    a.played += 1;
    h.gf += m.homeGoals;
    h.ga += m.awayGoals;
    a.gf += m.awayGoals;
    a.ga += m.homeGoals;

    if (m.homeGoals > m.awayGoals) {
      h.won += 1;
      h.pts += 3;
      a.lost += 1;
      h.form.push('W');
      a.form.push('L');
    } else if (m.homeGoals < m.awayGoals) {
      a.won += 1;
      a.pts += 3;
      h.lost += 1;
      h.form.push('L');
      a.form.push('W');
    } else {
      h.drawn += 1;
      a.drawn += 1;
      h.pts += 1;
      a.pts += 1;
      h.form.push('D');
      a.form.push('D');
    }
  }

  const list = Object.values(table).map((row) => ({
    ...row,
    gd: row.gf - row.ga,
    form: row.form.slice(-5),
  }));

  list.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.gd !== a.gd) return b.gd - a.gd;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return a.team.name.localeCompare(b.team.name, 'tr');
  });

  list.forEach((row, idx) => {
    row.rank = idx + 1;
  });

  return list;
}

return { generateSchedule, computeStandings };
})();

__MODS__.simulator = (() => {
// Akıllı AI Maç Simülasyon Motoru (Kadro + Gidişat + Ev/Deplasman + Otorite + Sürpriz Faktörü)

function calcTeamRatings(team) {
  const players = team.players || [];
  if (players.length === 0) {
    return { ovr: 70, att: 70, mid: 70, def: 70, gk: 70 };
  }

  const avgTop = (pos, count, fallback) => {
    const list = players
      .filter((p) => p.pos === pos)
      .sort((a, b) => b.ovr - a.ovr)
      .slice(0, count);
    if (list.length === 0) return fallback;
    return Math.round(list.reduce((s, x) => s + x.ovr, 0) / list.length);
  };

  const top11 = [...players].sort((a, b) => b.ovr - a.ovr).slice(0, 11);
  const ovr = Math.round(top11.reduce((s, x) => s + x.ovr, 0) / top11.length);
  const gk = avgTop('KL', 1, ovr - 1);
  const def = avgTop('DF', 4, ovr - 1);
  const mid = avgTop('OS', 4, ovr);
  const att = avgTop('FV', 3, ovr);

  return { ovr, att, mid, def, gk };
}

function formScore(formArr = []) {
  if (!formArr.length) return 0;
  return formArr.reduce((acc, res) => {
    if (res === 'W') return acc + 0.55;
    if (res === 'L') return acc - 0.55;
    return acc;
  }, 0);
}

function samplePoisson(lambda) {
  const L = Math.exp(-Math.max(0.12, Math.min(4.2, lambda)));
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k < 9);
  return k - 1;
}

function pickWeightedPlayer(players, weightsByPos) {
  if (!players.length) return null;
  const weighted = players.map((pl) => {
    const posW = weightsByPos[pl.pos] || 1;
    const ovrBoost = Math.pow(Math.max(1, pl.ovr - 64), 1.35);
    return { pl, w: posW * ovrBoost };
  });
  const total = weighted.reduce((s, x) => s + x.w, 0);
  let r = Math.random() * total;
  for (const item of weighted) {
    r -= item.w;
    if (r <= 0) return item.pl;
  }
  return weighted[0].pl;
}

function simulateMatch(homeTeam, awayTeam, standingsMap, difficultyBias = 1.0) {
  const hRat = calcTeamRatings(homeTeam);
  const aRat = calcTeamRatings(awayTeam);

  const hStanding = standingsMap[homeTeam.id];
  const aStanding = standingsMap[awayTeam.id];

  const hForm = formScore(hStanding?.form);
  const aForm = formScore(aStanding?.form);

  const hAuth = ((homeTeam.authority ?? 75) - 75) * 0.14;
  const aAuth = ((awayTeam.authority ?? 75) - 75) * 0.14;

  // Home field advantage + tactical variance ("her zaman güçlü kazanmaz")
  const homeAdvantage = 3.1;
  const hChaos = (Math.random() - 0.5) * 6.5 * difficultyBias;
  const aChaos = (Math.random() - 0.5) * 6.5 * difficultyBias;

  // Underdog grit boost when rating gap >= 5
  const rawDiff = hRat.ovr - aRat.ovr;
  const hUnderdogGrit = rawDiff <= -5 ? Math.random() * 2.8 : 0;
  const aUnderdogGrit = rawDiff >= 5 ? Math.random() * 2.6 : 0;

  const hEffective = hRat.ovr + homeAdvantage + hForm + hAuth + hChaos + hUnderdogGrit;
  const aEffective = aRat.ovr + aForm + aAuth + aChaos + aUnderdogGrit;

  // Expected goals (xG) influenced by Attack vs Opponent Defense+GK
  const hAttackEdge = (hRat.att * 0.65 + hRat.mid * 0.35 - (aRat.def * 0.65 + aRat.gk * 0.35)) * 0.045;
  const aAttackEdge = (aRat.att * 0.65 + aRat.mid * 0.35 - (hRat.def * 0.65 + hRat.gk * 0.35)) * 0.045;

  const overallEdge = (hEffective - aEffective) * 0.055;

  let hLambda = Math.max(0.32, Math.min(3.4, 1.32 + overallEdge + hAttackEdge));
  let aLambda = Math.max(0.28, Math.min(3.2, 1.12 - overallEdge + aAttackEdge));

  // Occasional red card simulation (affects match flow)
  const events = [];
  let hRed = Math.random() < 0.075;
  let aRed = Math.random() < 0.085;
  if (hRed) {
    const redMin = 22 + Math.floor(Math.random() * 62);
    const offender = pickWeightedPlayer(homeTeam.players, { KL: 0.1, DF: 3.5, OS: 2.5, FV: 1.0 });
    if (offender) {
      events.push({ type: 'red', minute: redMin, teamId: homeTeam.id, playerId: offender.id, playerName: offender.name });
      aLambda += 0.42;
      hLambda *= 0.78;
    }
  }
  if (aRed) {
    const redMin = 22 + Math.floor(Math.random() * 62);
    const offender = pickWeightedPlayer(awayTeam.players, { KL: 0.1, DF: 3.5, OS: 2.5, FV: 1.0 });
    if (offender) {
      events.push({ type: 'red', minute: redMin, teamId: awayTeam.id, playerId: offender.id, playerName: offender.name });
      hLambda += 0.42;
      aLambda *= 0.78;
    }
  }

  const homeGoals = samplePoisson(hLambda);
  const awayGoals = samplePoisson(aLambda);

  const generateGoals = (count, team) => {
    const goalList = [];
    for (let i = 0; i < count; i++) {
      const minute = 2 + Math.floor(Math.random() * 91);
      const scorer = pickWeightedPlayer(team.players, { KL: 0.01, DF: 0.9, OS: 2.6, FV: 5.5 });
      const candidates = team.players.filter((x) => x.id !== scorer?.id);
      const assister =
        Math.random() < 0.74 && candidates.length
          ? pickWeightedPlayer(candidates, { KL: 0.05, DF: 1.4, OS: 4.5, FV: 2.5 })
          : null;
      const isPenalty = Math.random() < 0.13;
      if (scorer) {
        goalList.push({
          type: 'goal',
          minute,
          teamId: team.id,
          playerId: scorer.id,
          playerName: scorer.name,
          assistId: isPenalty ? null : assister?.id || null,
          assistName: isPenalty ? null : assister?.name || null,
          isPenalty,
        });
      }
    }
    return goalList;
  };

  events.push(...generateGoals(homeGoals, homeTeam));
  events.push(...generateGoals(awayGoals, awayTeam));

  // Yellow cards (1-3 per side)
  const addYellows = (team, cnt) => {
    for (let i = 0; i < cnt; i++) {
      const pl = pickWeightedPlayer(team.players, { KL: 0.2, DF: 3.4, OS: 3.0, FV: 1.4 });
      if (pl) {
        events.push({
          type: 'yellow',
          minute: 10 + Math.floor(Math.random() * 82),
          teamId: team.id,
          playerId: pl.id,
          playerName: pl.name,
        });
      }
    }
  };
  addYellows(homeTeam, 1 + Math.floor(Math.random() * 3));
  addYellows(awayTeam, 1 + Math.floor(Math.random() * 3));

  events.sort((a, b) => a.minute - b.minute);

  // Match Stats
  const midDiff = hRat.mid - aRat.mid + (homeAdvantage * 0.8) + (Math.random() - 0.5) * 8;
  const homePoss = Math.max(32, Math.min(68, Math.round(50 + midDiff * 1.4)));
  const awayPoss = 100 - homePoss;
  const homeShots = Math.max(homeGoals + 2, Math.round(hLambda * 6.5 + Math.random() * 5));
  const awayShots = Math.max(awayGoals + 2, Math.round(aLambda * 6.5 + Math.random() * 5));
  const homeSot = Math.max(homeGoals, Math.min(homeShots, Math.round(homeShots * 0.42 + homeGoals * 0.4)));
  const awaySot = Math.max(awayGoals, Math.min(awayShots, Math.round(awayShots * 0.42 + awayGoals * 0.4)));

  // Pick MOTM
  const winTeam = homeGoals > awayGoals ? homeTeam : awayGoals > homeGoals ? awayTeam : homeTeam;
  const winGoals = events.filter((e) => e.type === 'goal' && e.teamId === winTeam.id);
  const motm =
    winGoals.length > 0
      ? winGoals[0].playerName
      : pickWeightedPlayer(winTeam.players, { KL: 1.5, DF: 1.5, OS: 3.0, FV: 2.0 })?.name || winTeam.name;

  return {
    homeGoals,
    awayGoals,
    simulatedBy: 'ai',
    events,
    stats: {
      homePoss,
      awayPoss,
      homeShots,
      awayShots,
      homeSot,
      awaySot,
      homeXg: Number(Math.max(homeGoals * 0.45, hLambda + (Math.random() - 0.4) * 0.45).toFixed(2)),
      awayXg: Number(Math.max(awayGoals * 0.45, aLambda + (Math.random() - 0.4) * 0.45).toFixed(2)),
    },
    motm,
    upset:
      (homeGoals > awayGoals && aRat.ovr - hRat.ovr >= 4) ||
      (awayGoals > homeGoals && hRat.ovr - aRat.ovr >= 4),
  };
}

function applyMatchStatsAndAuthority(teams, match) {
  const home = teams.find((t) => t.id === match.homeId);
  const away = teams.find((t) => t.id === match.awayId);
  if (!home || !away) return;

  const playerMap = {};
  [...home.players, ...away.players].forEach((pl) => {
    playerMap[pl.id] = pl;
  });

  for (const ev of match.events || []) {
    if (ev.type === 'goal') {
      if (ev.playerId && playerMap[ev.playerId]) playerMap[ev.playerId].goals += 1;
      if (ev.assistId && playerMap[ev.assistId]) playerMap[ev.assistId].assists += 1;
    } else if (ev.type === 'yellow') {
      if (ev.playerId && playerMap[ev.playerId]) playerMap[ev.playerId].yellowCards += 1;
    } else if (ev.type === 'red') {
      if (ev.playerId && playerMap[ev.playerId]) playerMap[ev.playerId].redCards += 1;
    }
  }

  // Update manager authority/morale
  const hOvr = calcTeamRatings(home).ovr;
  const aOvr = calcTeamRatings(away).ovr;
  const clampAuth = (v) => Math.max(52, Math.min(98, Math.round(v)));

  if (match.homeGoals > match.awayGoals) {
    const bonus = aOvr - hOvr >= 4 ? 4 : 2;
    home.authority = clampAuth((home.authority ?? 75) + bonus);
    away.authority = clampAuth((away.authority ?? 75) - (hOvr - aOvr <= -4 ? 4 : 2));
  } else if (match.awayGoals > match.homeGoals) {
    const bonus = hOvr - aOvr >= 4 ? 5 : 2;
    away.authority = clampAuth((away.authority ?? 75) + bonus);
    home.authority = clampAuth((home.authority ?? 75) - (aOvr - hOvr <= -4 ? 4 : 2));
  } else {
    if (hOvr - aOvr <= -5) home.authority = clampAuth((home.authority ?? 75) + 1);
    if (aOvr - hOvr <= -5) away.authority = clampAuth((away.authority ?? 75) + 1);
  }
}

return { calcTeamRatings, simulateMatch, applyMatchStatsAndAuthority };
})();

__MODS__.cup = (() => {
// Ziraat Türkiye Kupası — Süper Lig (18) + TFF 1. Lig (20) + TFF 2. Lig (8) Eleme & Son 32 Ağacı

const CUP_ROUNDS = [
  { idx: 0, name: 'Eleme Turu', matchCount: 14 },
  { idx: 1, name: 'Son 32', matchCount: 16 },
  { idx: 2, name: 'Son 16', matchCount: 8 },
  { idx: 3, name: 'Çeyrek Final', matchCount: 4 },
  { idx: 4, name: 'Yarı Final', matchCount: 2 },
  { idx: 5, name: 'Final', matchCount: 1 },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createInitialCup(superLigTeams, lowerLeagues) {
  const superLigIds = shuffle(superLigTeams.map((t) => t.id));
  const lig1Ids = (lowerLeagues?.lig1?.teams || []).map((t) => t.id);
  const lig2Pool = [
    ...(lowerLeagues?.lig2b?.teams || []).slice(0, 4),
    ...(lowerLeagues?.lig2k?.teams || []).slice(0, 4),
  ].map((t) => t.id);

  // 20 (1. Lig) + 8 (2. Lig) = 28 clubs -> 14 Preliminary matches -> 14 winners + 18 Süper Lig = 32!
  const prelimPool = shuffle([...lig1Ids, ...lig2Pool]).slice(0, 28);
  const matches = [];
  for (let i = 0; i < prelimPool.length; i += 2) {
    matches.push({
      id: `cup_r0_${i / 2 + 1}`,
      competition: 'cup',
      roundIdx: 0,
      roundName: 'Eleme Turu',
      homeId: prelimPool[i],
      awayId: prelimPool[i + 1],
      played: false,
      homeGoals: null,
      awayGoals: null,
      penalties: null,
      winnerId: null,
      simulatedBy: null,
      events: [],
      stats: null,
      motm: null,
    });
  }

  return {
    currentRoundIdx: 0,
    superLigSeedIds: superLigIds,
    championId: null,
    matches,
  };
}

function generatePenaltyResult(homeId, awayId) {
  const homeWins = Math.random() < 0.52;
  const loserScore = 2 + Math.floor(Math.random() * 3);
  const winnerScore = loserScore + 1;
  return {
    homePen: homeWins ? winnerScore : loserScore,
    awayPen: homeWins ? loserScore : winnerScore,
    winnerId: homeWins ? homeId : awayId,
  };
}

function advanceCupIfRoundComplete(cup, roundIdx) {
  const roundMatches = cup.matches.filter((m) => m.roundIdx === roundIdx);
  if (roundMatches.length === 0 || !roundMatches.every((m) => m.played)) {
    return false;
  }

  const winners = roundMatches.map((m) => m.winnerId).filter(Boolean);

  if (roundIdx === 5) {
    cup.championId = winners[0] || null;
    return true;
  }

  const nextRoundIdx = roundIdx + 1;
  const alreadyExists = cup.matches.some((m) => m.roundIdx === nextRoundIdx);
  if (alreadyExists) return false;

  const nextRound = CUP_ROUNDS[nextRoundIdx];
  let pool = [...winners];
  if (roundIdx === 0 && Array.isArray(cup.superLigSeedIds)) {
    pool = [...pool, ...cup.superLigSeedIds];
  }
  pool = shuffle(pool);

  for (let i = 0; i < pool.length; i += 2) {
    const homeId = pool[i];
    const awayId = pool[i + 1];
    if (!homeId || !awayId) continue;
    cup.matches.push({
      id: `cup_r${nextRoundIdx}_${i / 2 + 1}`,
      competition: 'cup',
      roundIdx: nextRoundIdx,
      roundName: nextRound.name,
      homeId,
      awayId,
      played: false,
      homeGoals: null,
      awayGoals: null,
      penalties: null,
      winnerId: null,
      simulatedBy: null,
      events: [],
      stats: null,
      motm: null,
    });
  }

  cup.currentRoundIdx = nextRoundIdx;
  return true;
}

return { createInitialCup, generatePenaltyResult, advanceCupIfRoundComplete, CUP_ROUNDS };
})();

__MODS__.teamOfWeek = (() => {
// Haftanın 11'i (FC 27 Tarzı 4-3-3 Saha Dizilişi)

function computeTeamOfWeek(weekMatches, teamsMap, weekNum) {
  const played = (weekMatches || []).filter((m) => m.played);
  if (played.length === 0) return null;

  const candidates = [];

  for (const m of played) {
    const home = teamsMap[m.homeId];
    const away = teamsMap[m.awayId];
    if (!home || !away) continue;

    const events = m.events || [];
    const sides = [
      { team: home, gf: m.homeGoals, ga: m.awayGoals },
      { team: away, gf: m.awayGoals, ga: m.homeGoals },
    ];

    for (const side of sides) {
      const won = side.gf > side.ga;
      const draw = side.gf === side.ga;
      const cleanSheet = side.ga === 0;

      // Pick top 11 active-like players per club by OVR as match participants
      const matchSquad = [...side.team.players]
        .sort((a, b) => b.ovr - a.ovr)
        .slice(0, 12);

      for (const pl of matchSquad) {
        const goals = events.filter((e) => e.type === 'goal' && e.playerId === pl.id).length;
        const assists = events.filter((e) => e.type === 'goal' && e.assistId === pl.id).length;
        const yellows = events.filter((e) => e.type === 'yellow' && e.playerId === pl.id).length;
        const reds = events.filter((e) => e.type === 'red' && e.playerId === pl.id).length;
        const isMotm = m.motm === pl.name;

        let pts = (pl.ovr - 70) * 0.25;
        pts += goals * 9.5;
        pts += assists * 5.5;
        pts += won ? 3.2 : draw ? 1.0 : -1.0;
        if (cleanSheet && (pl.pos === 'KL' || pl.pos === 'DF')) {
          pts += pl.pos === 'KL' ? 7.5 : 5.5;
        }
        if (isMotm) pts += 6.0;
        pts -= yellows * 1.5;
        pts -= reds * 7.0;
        pts += Math.random() * 0.8;

        const statTags = [];
        if (goals > 0) statTags.push(`${goals}G`);
        if (assists > 0) statTags.push(`${assists}A`);
        if (statTags.length === 0 && cleanSheet && (pl.pos === 'KL' || pl.pos === 'DF')) {
          statTags.push('Gol Yemedi');
        }
        if (statTags.length === 0 && isMotm) statTags.push('Yıldız');

        candidates.push({
          id: pl.id,
          name: pl.name,
          shortName: pl.name.split(' ').slice(-1)[0],
          pos: pl.pos,
          teamId: side.team.id,
          teamName: side.team.name,
          logo: side.team.logo,
          pts,
          statTag: statTags.join(' '),
        });
      }
    }
  }

  const pickByPos = (pos, count) => {
    const usedTeams = {};
    const list = candidates
      .filter((c) => c.pos === pos)
      .sort((a, b) => b.pts - a.pts);

    const chosen = [];
    for (const item of list) {
      if (chosen.length >= count) break;
      // Soft cap max 2 players from the same club per line for realism
      if ((usedTeams[item.teamId] || 0) >= 2) continue;
      usedTeams[item.teamId] = (usedTeams[item.teamId] || 0) + 1;
      chosen.push(item);
    }
    return chosen;
  };

  const gk = pickByPos('KL', 1);
  const def = pickByPos('DF', 4);
  const mid = pickByPos('OS', 3);
  const fwd = pickByPos('FV', 3);

  if (!gk.length || def.length < 4 || mid.length < 3 || fwd.length < 3) {
    return null;
  }

  return {
    week: weekNum,
    gk,
    def,
    mid,
    fwd,
  };
}

return { computeTeamOfWeek };
})();

__MODS__.lowerEngine = (() => {
// Hafif Alt Lig (TFF 1. Lig & TFF 2. Lig) Otomatik Fikstür ve Simülasyon Motoru
const { LIG1_TEAMS, LIG2_BEYAZ_TEAMS, LIG2_KIRMIZI_TEAMS } = __MODS__.lowerLeaguesData;

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function generateCompactSchedule(teams) {
  const ids = teams.map((t) => t.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }

  const n = ids.length;
  const half = n / 2;
  const rounds = n - 1;
  const arr = [...ids];
  const firstHalf = [];

  for (let r = 0; r < rounds; r++) {
    for (let i = 0; i < half; i++) {
      const t1 = arr[i];
      const t2 = arr[n - 1 - i];
      const swap = (r + i) % 2 === 1;
      firstHalf.push({
        w: r + 1,
        h: swap ? t2 : t1,
        a: swap ? t1 : t2,
        hg: null,
        ag: null,
      });
    }
    const last = arr.pop();
    arr.splice(1, 0, last);
  }

  const secondHalf = firstHalf.map((m) => ({
    w: m.w + rounds,
    h: m.a,
    a: m.h,
    hg: null,
    ag: null,
  }));

  return {
    totalWeeks: rounds * 2,
    matches: [...firstHalf, ...secondHalf],
  };
}

function createInitialLowerLeagues() {
  const lig1Teams = clone(LIG1_TEAMS);
  const lig2bTeams = clone(LIG2_BEYAZ_TEAMS);
  const lig2kTeams = clone(LIG2_KIRMIZI_TEAMS);

  const s1 = generateCompactSchedule(lig1Teams);
  const s2b = generateCompactSchedule(lig2bTeams);
  const s2k = generateCompactSchedule(lig2kTeams);

  return {
    lig1: {
      name: 'Trendyol 1. Lig',
      teams: lig1Teams,
      totalWeeks: s1.totalWeeks,
      playedWeeks: 0,
      matches: s1.matches,
    },
    lig2b: {
      name: 'TFF 2. Lig Beyaz Grup',
      teams: lig2bTeams,
      totalWeeks: s2b.totalWeeks,
      playedWeeks: 0,
      matches: s2b.matches,
    },
    lig2k: {
      name: 'TFF 2. Lig Kırmızı Grup',
      teams: lig2kTeams,
      totalWeeks: s2k.totalWeeks,
      playedWeeks: 0,
      matches: s2k.matches,
    },
  };
}

function sampleGoals(lambda) {
  const L = Math.exp(-Math.max(0.2, Math.min(3.5, lambda)));
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k < 7);
  return k - 1;
}

function simulateLeagueRound(league, weekNum) {
  if (!league || weekNum > league.totalWeeks) return;
  const teamsMap = Object.fromEntries(league.teams.map((t) => [t.id, t]));
  const roundMatches = league.matches.filter((m) => m.w === weekNum && m.hg === null);

  for (const m of roundMatches) {
    const h = teamsMap[m.h];
    const a = teamsMap[m.a];
    if (!h || !a) continue;

    const diff = (h.ovr - a.ovr + 2.4 + (Math.random() - 0.5) * 6.0) * 0.06;
    const hLam = Math.max(0.35, Math.min(3.0, 1.3 + diff));
    const aLam = Math.max(0.3, Math.min(2.8, 1.1 - diff));
    m.hg = sampleGoals(hLam);
    m.ag = sampleGoals(aLam);
  }
  league.playedWeeks = Math.max(league.playedWeeks || 0, weekNum);
}

// Süper Lig'de bir hafta tamamlandığında alt ligleri otomatik ilerletir
function syncLowerLeaguesToWeek(lowerLeagues, superLigWeek) {
  if (!lowerLeagues) return;

  // 2. Lig Beyaz & Kırmızı (34 hafta): Süper Lig ile birebir ilerler
  for (let w = (lowerLeagues.lig2b.playedWeeks || 0) + 1; w <= Math.min(34, superLigWeek); w++) {
    simulateLeagueRound(lowerLeagues.lig2b, w);
  }
  for (let w = (lowerLeagues.lig2k.playedWeeks || 0) + 1; w <= Math.min(34, superLigWeek); w++) {
    simulateLeagueRound(lowerLeagues.lig2k, w);
  }

  // 1. Lig (38 hafta): 34 haftalık Süper Lig bitimine kadar 38 haftaya tamamlanır
  const targetLig1Week = Math.min(38, Math.round((superLigWeek / 34) * 38));
  for (let w = (lowerLeagues.lig1.playedWeeks || 0) + 1; w <= targetLig1Week; w++) {
    simulateLeagueRound(lowerLeagues.lig1, w);
  }
}

function computeLowerStandings(league) {
  if (!league) return [];
  const table = {};
  league.teams.forEach((t) => {
    table[t.id] = {
      teamId: t.id,
      team: t,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      pts: 0,
      form: [],
    };
  });

  const played = league.matches
    .filter((m) => m.hg !== null)
    .sort((a, b) => a.w - b.w);

  for (const m of played) {
    const h = table[m.h];
    const a = table[m.a];
    if (!h || !a) continue;
    h.played++;
    a.played++;
    h.gf += m.hg;
    h.ga += m.ag;
    a.gf += m.ag;
    a.ga += m.hg;
    if (m.hg > m.ag) {
      h.won++;
      h.pts += 3;
      a.lost++;
      h.form.push('W');
      a.form.push('L');
    } else if (m.hg < m.ag) {
      a.won++;
      a.pts += 3;
      h.lost++;
      h.form.push('L');
      a.form.push('W');
    } else {
      h.drawn++;
      a.drawn++;
      h.pts += 1;
      a.pts += 1;
      h.form.push('D');
      a.form.push('D');
    }
  }

  const list = Object.values(table).map((r) => ({
    ...r,
    gd: r.gf - r.ga,
    form: r.form.slice(-5),
  }));

  list.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.gd !== a.gd) return b.gd - a.gd;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return a.team.name.localeCompare(b.team.name, 'tr');
  });

  list.forEach((r, idx) => {
    r.rank = idx + 1;
  });

  return list;
}

return { createInitialLowerLeagues, syncLowerLeaguesToWeek, computeLowerStandings };
})();

__MODS__.newsEngine = (() => {
// Gerçekçi Süper Lig Spor Basını & Önemli Maç Filtresi
const { calcTeamRatings } = __MODS__.simulator;

function scoreMatchImportance(match, homeTeam, awayTeam, standingsMap, humanTeamIds) {
  let score = 0;
  const reasons = [];
  const isHomeHuman = humanTeamIds.includes(homeTeam.id);
  const isAwayHuman = humanTeamIds.includes(awayTeam.id);

  if (isHomeHuman && isAwayHuman) {
    score += 110;
    reasons.push('Kritik Randevu');
  } else if (isHomeHuman || isAwayHuman) {
    score += 32;
  }

  const hOvr = calcTeamRatings(homeTeam).ovr;
  const aOvr = calcTeamRatings(awayTeam).ovr;
  const margin = Math.abs(match.homeGoals - match.awayGoals);
  const totalGoals = match.homeGoals + match.awayGoals;

  const homeWon = match.homeGoals > match.awayGoals;
  const awayWon = match.awayGoals > match.homeGoals;
  const isUpset =
    (homeWon && aOvr - hOvr >= 4) ||
    (awayWon && hOvr - aOvr >= 4);

  if (isUpset) {
    score += 70;
    reasons.push('Sürpriz');
  }

  const hRank = standingsMap[homeTeam.id]?.rank || 9;
  const aRank = standingsMap[awayTeam.id]?.rank || 9;
  if (hRank <= 4 && aRank <= 4) {
    score += 55;
    reasons.push('Zirve Yarışı');
  }

  const big4 = ['galatasaray', 'fenerbahce', 'besiktas', 'trabzonspor'];
  if (big4.includes(homeTeam.id) && big4.includes(awayTeam.id)) {
    score += 65;
    reasons.push('Derbi');
  }

  if (margin >= 3) {
    score += 40;
    reasons.push('Farklı Skor');
  }

  if (totalGoals >= 5) {
    score += 35;
    reasons.push('Gollü Düello');
  }

  const lateGoal = (match.events || []).some((e) => e.type === 'goal' && e.minute >= 86);
  if (lateGoal && margin <= 1) {
    score += 25;
    reasons.push('Son Dakika');
  }

  return { score, reasons, isUpset, isBigDerby: isHomeHuman && isAwayHuman };
}

function buildProceduralMatchNews(match, homeTeam, awayTeam, info, humanNicks) {
  const homeWon = match.homeGoals > match.awayGoals;
  const awayWon = match.awayGoals > match.homeGoals;
  const winner = homeWon ? homeTeam : awayWon ? awayTeam : null;
  const loser = homeWon ? awayTeam : awayWon ? homeTeam : null;

  const goals = (match.events || []).filter((e) => e.type === 'goal');
  const topScorer = goals.find((g) => g.teamId === winner?.id) || goals[0];
  const scorerText = topScorer ? `${topScorer.playerName} (${topScorer.minute}')` : null;
  const scoreStr = `${match.homeGoals}-${match.awayGoals}`;

  let badge = 'MAÇ SONUCU';
  let badgeType = 'normal';
  let headline = '';
  let summary = '';
  let quote = '';
  let quoteAuthor = '';

  if (info.isUpset && winner) {
    badge = 'SÜRPRİZ';
    badgeType = 'upset';
    headline = `${winner.name} devirdi geçti: ${loser.name} deplasmanında ${scoreStr}`;
    if (homeWon) {
      headline = `${homeTeam.stadium}'da şok! ${winner.name}, ${loser.name}'ı ${scoreStr} ile geçti`;
    }
    summary = `Haftanın en çok konuşulan sonucu ${homeTeam.stadium} çimlerinde çıktı. Favori gösterilen ${loser.name} karşısında disiplinli oynayan ${winner.name}, ${scorerText ? `${scorerText} ile` : 'etkili oyunuyla'} sahadan 3 puanla ayrıldı.`;
    quote = `"Sahada isimler değil, oyun disiplini ve mücadele kazanır. Oyuncularımla gurur duyuyorum."`;
    quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
  } else if (info.reasons.includes('Derbi')) {
    badge = 'DERBİ';
    badgeType = 'breaking';
    if (winner) {
      headline = `Derbi ${winner.name}'ın! ${loser.name} karşısında ${scoreStr}`;
      summary = `Nefeslerin tutulduğu dev randevuda gülen taraf ${winner.name} oldu. ${scorerText ? `${scorerText} maçın kırılma anını yazarken,` : ''} alınan galibiyet zirve yarışını doğrudan etkiledi.`;
      quote = `"Böyle atmosferlerde hata payı yoktur. Oyuncularım planımıza sadık kaldı ve haklı bir galibiyet aldık."`;
      quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
    } else {
      headline = `Dev derbide kazanan yok: ${homeTeam.name} ${scoreStr} ${awayTeam.name}`;
      summary = `Yüksek tempoda geçen derbide iki taraf da önemli fırsatlar yakaladı ancak mücadele beraberlikle sonuçlandı.`;
      quote = `"Kazanmak için her şeyi denedik, zirve yarışı son haftaya kadar sürecek."`;
      quoteAuthor = `${humanNicks[homeTeam.id] || homeTeam.manager} • ${homeTeam.name} TD`;
    }
  } else if (Math.abs(match.homeGoals - match.awayGoals) >= 3 && winner) {
    badge = 'FARKLI GALİBİYET';
    badgeType = 'breaking';
    headline = `${winner.name}'dan net mesaj: ${loser.name} önünde ${scoreStr}`;
    summary = `Maç boyunca oyunu kontrol eden ${winner.name}, rakibine şans tanımadı. ${match.motm ? `Karşılaşmanın öne çıkan ismi ${match.motm} oldu.` : ''}`;
    quote = `"Hücumdaki keskinliğimiz skora yansıdı. Aynı ciddiyetle yolumuza devam edeceğiz."`;
    quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
  } else if (winner) {
    badge = info.reasons[0]?.toUpperCase() || 'MAÇ SONUCU';
    headline = `${winner.name} kritik maçta hata yapmadı (${scoreStr})`;
    summary = `${homeTeam.name} ile ${awayTeam.name} arasındaki çekişmeli mücadelede ${winner.name} sahadan 3 puanla ayrıldı. ${scorerText ? `${scorerText} galibiyette başrol oynadı.` : ''}`;
    quote = `"Zor bir deplasman ve yoğun fikstürde alınan 3 puan moralimizi yukarı çekti."`;
    quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
  } else {
    badge = 'MAÇ SONUCU';
    headline = `${homeTeam.name} - ${awayTeam.name} mücadelesi ${scoreStr} bitti`;
    summary = `İki ekibin de tempolu futbol ortaya koyduğu karşılaşmada puanlar paylaşıldı.`;
    quote = `"Değerli bir puan aldık, eksiklerimizi analiz edip önümüzdeki haftaya bakacağız."`;
    quoteAuthor = `${humanNicks[homeTeam.id] || homeTeam.manager} • ${homeTeam.name} TD`;
  }

  return {
    id: `news_m_${match.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    type: 'match',
    week: match.week,
    badge,
    badgeType,
    headline,
    summary,
    quote,
    quoteAuthor,
    homeId: homeTeam.id,
    awayId: awayTeam.id,
    homeGoals: match.homeGoals,
    awayGoals: match.awayGoals,
    motm: match.motm,
    createdAt: new Date().toISOString(),
  };
}

function buildTransferNews(transfer, toTeam, fromTeam, humanNicks) {
  const badge = transfer.feeM >= 15 ? 'SON DAKİKA' : 'TRANSFER';
  const badgeType = transfer.feeM >= 15 ? 'breaking' : 'normal';
  const fromLabel = fromTeam ? fromTeam.name : 'Serbest / Yurt Dışı';
  const feeText = transfer.feeM > 0 ? `${transfer.feeM.toFixed(1)}M € bonservisle` : 'bedelsiz olarak';

  const headline = `${toTeam.name}, ${transfer.playerName} transferini açıkladı`;
  const summary = `${toTeam.name}, kadro planlaması doğrultusunda ${fromLabel} ekibinden ${transfer.pos} oyuncusu ${transfer.playerName}'i ${feeText} renklerine bağladı.`;
  const quote = `"Oyun yapımıza uyum sağlayacak önemli bir takviye yaptık. Camiamıza hayırlı olsun."`;
  const quoteAuthor = `${humanNicks[toTeam.id] || toTeam.manager} • ${toTeam.name} TD`;

  return {
    id: `news_tr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    type: 'transfer',
    week: transfer.week,
    badge,
    badgeType,
    headline,
    summary,
    quote,
    quoteAuthor,
    toTeamId: toTeam.id,
    fromTeamId: fromTeam?.id || null,
    playerName: transfer.playerName,
    playerPos: transfer.pos,
    feeM: transfer.feeM,
    createdAt: new Date().toISOString(),
  };
}

async function enhanceWithGemini(apiKey, prompt) {
  if (!apiKey || !apiKey.trim()) return null;
  const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.85,
              responseMimeType: 'application/json',
            },
          }),
        }
      );
      if (!res.ok) continue;
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return JSON.parse(text);
    } catch {
      // Fallback cleanly
    }
  }
  return null;
}

async function generateImportantWeekNews({
  weekMatches,
  teamsMap,
  standingsMap,
  humanTeamIds,
  humanNicks,
  geminiApiKey,
}) {
  const scored = weekMatches
    .map((m) => {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) return null;
      const info = scoreMatchImportance(m, home, away, standingsMap, humanTeamIds);
      return { match: m, home, away, info };
    })
    .filter(Boolean)
    .sort((a, b) => b.info.score - a.info.score);

  // Strict cap: max 2 genuinely high-impact stories per week
  let selected = scored.filter((x) => x.info.score >= 60).slice(0, 2);
  if (selected.length === 0 && scored.length > 0 && scored[0].info.score >= 40) {
    selected = [scored[0]];
  }

  const draftItems = selected.map((x) =>
    buildProceduralMatchNews(x.match, x.home, x.away, x.info, humanNicks)
  );

  if (geminiApiKey && draftItems.length > 0) {
    const brief = selected.map((x, idx) => ({
      idx,
      hafta: x.match.week,
      ev: x.home.name,
      deplasman: x.away.name,
      skor: `${x.match.homeGoals}-${x.match.awayGoals}`,
      goller: (x.match.events || [])
        .filter((e) => e.type === 'goal')
        .map((g) => `${g.playerName} (${g.minute}')`)
        .join(', '),
      macinAdami: x.match.motm,
      evTD: humanNicks[x.home.id] || x.home.manager,
      depTD: humanNicks[x.away.id] || x.away.manager,
    }));

    const prompt = `Sen Türkiye Süper Lig spor editörüsün. Gerçekçi bir futbol gazetesi diliyle aşağıdaki önemli maçlar için kısa Türkçe manşet, 2 cümlelik haber özeti ve teknik direktörden 1-2 cümlelik basın açıklaması yaz. Asla oyun/simülasyon/yapay zeka kelimeleri kullanma.
JSON dizisi döndür: [{"idx":0,"headline":"...","summary":"...","quote":"..."}]
Maçlar: ${JSON.stringify(brief)}`;

    const aiList = await enhanceWithGemini(geminiApiKey, prompt);
    if (Array.isArray(aiList)) {
      aiList.forEach((ai) => {
        const target = draftItems[ai.idx];
        if (target && ai.headline && ai.summary && ai.quote) {
          target.headline = ai.headline;
          target.summary = ai.summary;
          target.quote = ai.quote.startsWith('"') ? ai.quote : `"${ai.quote}"`;
        }
      });
    }
  }

  return draftItems;
}

async function generateTransferNewsWithAI(transfer, toTeam, fromTeam, humanNicks, geminiApiKey) {
  const item = buildTransferNews(transfer, toTeam, fromTeam, humanNicks);
  if (geminiApiKey) {
    const prompt = `Sen Süper Lig transfer muhabirisin. Reyting/puan gibi oyun terimleri kullanmadan, ${toTeam.name} kulübünün ${fromTeam ? fromTeam.name : 'yurt dışından'} ${transfer.pos} oyuncusu ${transfer.playerName}'i ${transfer.feeM}M Euro bedelle transfer etmesi için gerçekçi haber JSON döndür:
{"headline":"...","summary":"...","quote":"..."}`;
    const ai = await enhanceWithGemini(geminiApiKey, prompt);
    if (ai && ai.headline && ai.summary && ai.quote) {
      item.headline = ai.headline;
      item.summary = ai.summary;
      item.quote = ai.quote.startsWith('"') ? ai.quote : `"${ai.quote}"`;
    }
  }
  return item;
}

function generateCupNews(cupMatches, roundName, teamsMap, humanNicks) {
  const scored = (cupMatches || [])
    .filter((m) => m.played)
    .map((m) => {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) return null;
      const winner = m.winnerId === home.id ? home : away;
      const loser = winner.id === home.id ? away : home;
      const wOvr = calcTeamRatings(winner).ovr;
      const lOvr = calcTeamRatings(loser).ovr;
      const isUpset = lOvr - wOvr >= 4;
      let priority = m.roundIdx >= 3 ? 100 : isUpset ? 80 : 30;
      return { m, home, away, winner, loser, isUpset, priority };
    })
    .filter(Boolean)
    .sort((a, b) => b.priority - a.priority);

  const pick = scored.filter((x) => x.priority >= 75).slice(0, 1);
  if (pick.length === 0 && scored.length > 0 && scored[0].m.roundIdx >= 2) {
    pick.push(scored[0]);
  }

  return pick.map(({ m, home, away, winner, loser, isUpset }) => {
    const scoreStr = `${m.homeGoals}-${m.awayGoals}${m.penalties ? ` (${m.penalties.homePen}-${m.penalties.awayPen} P)` : ''}`;
    const isFinal = m.roundIdx === 4;
    const badge = isFinal ? 'KUPA ŞAMPİYONU' : isUpset ? 'KUPADA SÜRPRİZ' : `ZİRAAT • ${roundName.toUpperCase()}`;
    const headline = isFinal
      ? `Ziraat Türkiye Kupası ${winner.name}'ın! (${scoreStr})`
      : isUpset
      ? `Kupada büyük sürpriz! ${winner.name}, ${loser.name}'ı eledi (${scoreStr})`
      : `${winner.name} kupada turladı: ${loser.name} karşısında ${scoreStr}`;
    const summary = isFinal
      ? `Nefes kesen finalde ${loser.name}'ı ${scoreStr} mağlup eden ${winner.name}, Ziraat Türkiye Kupası'nı müzesine götürdü.`
      : `Ziraat Türkiye Kupası ${roundName} mücadelesinde ${winner.name}, rakibi ${loser.name}'ı ${scoreStr} ile saf dışı bırakarak bir üst tura yükseldi.`;
    const quote = isFinal
      ? `"Bu kupa tüm camiamıza ve taraftarımıza armağan olsun. Sezonun en büyük hedeflerinden birine ulaştık."`
      : `"Kupa maçlarının telafisi yoktur. Sahada iyi mücadele ettik ve turu geçmeyi hak ettik."`;

    return {
      id: `news_cup_${m.id}_${Date.now()}`,
      type: 'match',
      week: m.roundName,
      isCup: true,
      badge,
      badgeType: isFinal || isUpset ? 'breaking' : 'normal',
      headline,
      summary,
      quote,
      quoteAuthor: `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`,
      homeId: home.id,
      awayId: away.id,
      homeGoals: m.homeGoals,
      awayGoals: m.awayGoals,
      penalties: m.penalties,
      motm: m.motm,
      createdAt: new Date().toISOString(),
    };
  });
}

return { scoreMatchImportance, buildTransferNews, generateImportantWeekNews, generateTransferNewsWithAI, generateCupNews };
})();

__MODS__.storage = (() => {
const { INITIAL_TEAMS, FREE_AGENT_POOL } = __MODS__.teams;
const { generateSchedule } = __MODS__.scheduler;
const { createInitialCup } = __MODS__.cup;
const { createInitialLowerLeagues } = __MODS__.lowerEngine;

const STATE_KEY = 'superlig_canli_state_v6';
const CLOUD_CFG_KEY = 'superlig_canli_cloud_v1';
const ADMIN_AUTH_KEY = 'superlig_canli_admin_v6';

const SUPABASE_SETUP_SQL = `create table if not exists league_states (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

alter table league_states enable row level security;

create policy "Public read league" on league_states
  for select using (true);

create policy "Public write league" on league_states
  for insert with check (true);

create policy "Public update league" on league_states
  for update using (true);`;

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function createInitialState(customConfig = {}) {
  const teams = clone(INITIAL_TEAMS);
  const freeAgents = clone(FREE_AGENT_POOL);
  const matches = generateSchedule(teams);
  const lowerLeagues = createInitialLowerLeagues();
  const cup = createInitialCup(teams, lowerLeagues);

  const humanTeamIds = customConfig.humanTeamIds || [
    'gaziantep',
    'kasimpasa',
    'eyupspor',
    'rizespor',
  ];
  const humanNicks = customConfig.humanNicks || {
    gaziantep: 'Batuhan Keskin',
    kasimpasa: 'Hamza Ayvaz',
    eyupspor: 'Alper İbrahim Karakuş',
    rizespor: 'Yasin Akkaya',
  };

  // Sync technical director names on those 4 clubs cleanly
  teams.forEach((t) => {
    if (humanNicks[t.id]) {
      t.manager = humanNicks[t.id];
    }
  });

  return {
    version: 2,
    season: 1,
    leagueName: 'Trendyol Süper Lig 2026-27',
    currentWeek: 1,
    adminPin: customConfig.adminPin || 'QWER',
    difficultyBias: 1.0,
    humanTeamIds,
    humanNicks,
    teams,
    freeAgents,
    matches,
    lowerLeagues,
    cup,
    teamOfWeek: null,
    transfers: [],
    news: [
      {
        id: 'news_kickoff_s1',
        type: 'match',
        week: 1,
        badge: 'SEZON AÇILIŞI',
        badgeType: 'normal',
        headline: 'Trendyol Süper Lig 2026-27 sezonu başlıyor',
        summary:
          '34 haftalık maraton öncesi tüm kulüpler hazırlıklarını tamamladı. Gözler ilk hafta mücadelelerinde ve yeni teknik direktörlerin sahaya yansıtacağı oyunda.',
        quote:
          '"Uzun bir sezon bizi bekliyor. Sahada disiplinli kalan ve istikrarını koruyan ekipler sezon sonunda gülecek."',
        quoteAuthor: 'Süper Lig Basın Bülteni',
        homeId: 'gaziantep',
        awayId: 'kasimpasa',
        homeGoals: 0,
        awayGoals: 0,
        isPreview: true,
        createdAt: new Date().toISOString(),
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

function loadCloudConfig() {
  try {
    const params = new URLSearchParams(window.location.search);
    const sbParam = params.get('sb');
    if (sbParam) {
      const decoded = JSON.parse(atob(sbParam));
      if (decoded.supabaseUrl && decoded.supabaseAnonKey) {
        saveCloudConfig(decoded);
        const url = new URL(window.location.href);
        url.searchParams.delete('sb');
        window.history.replaceState({}, '', url.toString());
        return decoded;
      }
    }
  } catch {
    // ignore invalid query
  }

  try {
    const raw = localStorage.getItem(CLOUD_CFG_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    supabaseUrl: '',
    supabaseAnonKey: '',
    roomId: 'superlig-canli-main',
    geminiApiKey: '',
  };
}

function saveCloudConfig(cfg) {
  localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cfg));
}

function buildFriendShareUrl(cfg) {
  const base = window.location.origin + window.location.pathname;
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return base;
  const payload = btoa(
    JSON.stringify({
      supabaseUrl: cfg.supabaseUrl,
      supabaseAnonKey: cfg.supabaseAnonKey,
      roomId: cfg.roomId || 'superlig-canli-main',
    })
  );
  return `${base}?sb=${encodeURIComponent(payload)}`;
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.teams) && Array.isArray(parsed.matches)) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  const fresh = createInitialState();
  saveLocalState(fresh);
  return fresh;
}

function saveLocalState(state) {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function isAdminUnlocked() {
  return localStorage.getItem(ADMIN_AUTH_KEY) === '1';
}

function setAdminUnlocked(val) {
  if (val) localStorage.setItem(ADMIN_AUTH_KEY, '1');
  else localStorage.removeItem(ADMIN_AUTH_KEY);
}

let supabaseClient = null;
let supabaseLoadedKey = '';

async function getSupabaseClient(cfg) {
  if (!cfg?.supabaseUrl || !cfg?.supabaseAnonKey) return null;
  const key = `${cfg.supabaseUrl}|${cfg.supabaseAnonKey}`;
  if (supabaseClient && supabaseLoadedKey === key) return supabaseClient;

  try {
    const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
    supabaseClient = createClient(cfg.supabaseUrl.trim(), cfg.supabaseAnonKey.trim());
    supabaseLoadedKey = key;
    return supabaseClient;
  } catch {
    return null;
  }
}

async function pullCloudState(cfg) {
  const client = await getSupabaseClient(cfg);
  if (!client) return { ok: false, reason: 'no-client' };
  const roomId = cfg.roomId || 'superlig-canli-main';

  const { data, error } = await client
    .from('league_states')
    .select('data, updated_at')
    .eq('id', roomId)
    .maybeSingle();

  if (error) return { ok: false, reason: error.message };
  if (!data?.data) return { ok: true, empty: true };
  return { ok: true, state: data.data };
}

async function pushCloudState(cfg, state) {
  const client = await getSupabaseClient(cfg);
  if (!client) return { ok: false, reason: 'no-client' };
  const roomId = cfg.roomId || 'superlig-canli-main';

  const { error } = await client.from('league_states').upsert(
    {
      id: roomId,
      data: state,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );

  if (error) return { ok: false, reason: error.message };
  return { ok: true };
}

async function subscribeCloudState(cfg, onUpdate) {
  const client = await getSupabaseClient(cfg);
  if (!client) return null;
  const roomId = cfg.roomId || 'superlig-canli-main';

  const channel = client
    .channel(`league_${roomId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'league_states',
        filter: `id=eq.${roomId}`,
      },
      (payload) => {
        if (payload?.new?.data) {
          onUpdate(payload.new.data);
        }
      }
    )
    .subscribe();

  return () => {
    client.removeChannel(channel);
  };
}

return { createInitialState, loadCloudConfig, saveCloudConfig, buildFriendShareUrl, loadLocalState, saveLocalState, isAdminUnlocked, setAdminUnlocked, pullCloudState, pushCloudState, subscribeCloudState, SUPABASE_SETUP_SQL };
})();

__MODS__.icons = (() => {
const ICONS = {
  news: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`,
  matches: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m12 6 3.5 2.5-1.3 4.2H9.8L8.5 8.5Z"/><path d="m12 2 .1 4"/><path d="m21.5 9-6-.5"/><path d="m18 20-3.8-7.3"/><path d="m6 20 3.8-7.3"/><path d="m2.5 9 6-.5"/></svg>`,
  standings: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  squads: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  admin: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  lock: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  unlock: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`,
  refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
};

return { ICONS };
})();

__MODS__.screens = (() => {
const { ICONS } = __MODS__.icons;
const { SUPABASE_SETUP_SQL } = __MODS__.storage;
const { CUP_ROUNDS } = __MODS__.cup;
const { computeLowerStandings } = __MODS__.lowerEngine;

function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function teamLogo(team, cls = 'club-logo') {
  if (!team) return '';
  if (team.logo) {
    return `<img src="${esc(team.logo)}" alt="${esc(team.shortName)}" class="${cls}" loading="lazy" />`;
  }
  const c1 = team.colors?.[0] || '#1e293b';
  const c2 = team.colors?.[1] || '#94a3b8';
  const label = (team.shortName || team.name?.slice(0, 3) || 'FC').slice(0, 4);
  const size = cls.includes('lg') ? 40 : cls.includes('md') ? 30 : 24;
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="${cls}" aria-label="${esc(team.name)}">
      <path d="M16 2 L28 6 V15 C28 22.5 22.5 27.5 16 30 C9.5 27.5 4 22.5 4 15 V6 Z" fill="${esc(c1)}" stroke="${esc(c2)}" stroke-width="1.8"/>
      <text x="16" y="19" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="800" font-size="${label.length >= 4 ? 7.5 : 9}">${esc(label)}</text>
    </svg>
  `;
}

function renderHeader(state, adminUnlocked) {
  return `
    <header class="top-header">
      <div class="brand">
        <div class="brand-badge">SL</div>
        <div class="brand-text">
          <div class="brand-title">Trendyol Süper Lig</div>
          <div class="brand-sub">Sezon ${state.season} • ${state.currentWeek}. Hafta</div>
        </div>
      </div>
      <div class="header-actions">
        <button class="icon-btn ${adminUnlocked ? 'admin-active' : ''}" data-action="toggle-admin-auth" title="${adminUnlocked ? 'Yönetim Açık' : 'Yönetici Girişi'}">
          ${adminUnlocked ? ICONS.unlock : ICONS.lock}
        </button>
      </div>
    </header>
  `;
}

function renderBottomNav(activeTab, adminUnlocked) {
  const tabs = [
    { id: 'news', label: 'Haberler', icon: ICONS.news },
    { id: 'matches', label: 'Maçlar', icon: ICONS.matches },
    { id: 'standings', label: 'Puan', icon: ICONS.standings },
    { id: 'squads', label: 'Kadrolar', icon: ICONS.squads },
  ];
  if (adminUnlocked) {
    tabs.push({ id: 'admin', label: 'Yönetim', icon: ICONS.admin, isAdmin: true });
  }
  return `
    <nav class="bottom-nav ${adminUnlocked ? 'has-admin' : ''}">
      ${tabs
        .map(
          (t) => `
        <button class="nav-item ${activeTab === t.id ? 'active' : ''} ${t.isAdmin ? 'admin-tab' : ''}" data-action="switch-tab" data-tab="${t.id}">
          <span class="nav-icon">${t.icon}</span>
          <span>${t.label}</span>
        </button>
      `
        )
        .join('')}
    </nav>
  `;
}

function renderNewsScreen(state, teamsMap) {
  const newsItems = state.news || [];
  const totw = state.teamOfWeek;

  return `
    ${
      newsItems.length === 0
        ? `<div class="card empty-state">Bu hafta için henüz öne çıkan haber bulunmuyor.</div>`
        : newsItems.map((n) => renderNewsCard(n, teamsMap)).join('')
    }
    ${totw ? renderTeamOfWeekCard(totw) : ''}
  `;
}

function renderTeamOfWeekCard(totw) {
  const renderLine = (players) => `
    <div class="totw-row">
      ${players
        .map(
          (pl) => `
        <div class="totw-player">
          <div class="totw-avatar">
            <img src="${esc(pl.logo)}" alt="${esc(pl.teamName)}" />
          </div>
          <div class="totw-name">${esc(pl.shortName)}</div>
          ${pl.statTag ? `<div class="totw-stat">${esc(pl.statTag)}</div>` : ''}
        </div>
      `
        )
        .join('')}
    </div>
  `;

  return `
    <section class="totw-card">
      <div class="totw-head">
        <span class="totw-title">HAFTANIN 11'İ</span>
        <span class="totw-sub">${totw.week}. Hafta • 4-3-3</span>
      </div>
      <div class="totw-pitch">
        ${renderLine(totw.fwd)}
        ${renderLine(totw.mid)}
        ${renderLine(totw.def)}
        ${renderLine(totw.gk)}
      </div>
    </section>
  `;
}

function renderNewsCard(n, teamsMap) {
  if (n.type === 'transfer') {
    const toTeam = teamsMap[n.toTeamId];
    const fromTeam = n.fromTeamId ? teamsMap[n.fromTeamId] : null;
    const c1 = toTeam?.colors?.[0] || '#1e293b';
    const c2 = toTeam?.colors?.[1] || '#0f172a';
    return `
      <article class="news-card" data-action="open-news" data-id="${esc(n.id)}">
        <div class="news-banner" style="background: linear-gradient(135deg, ${esc(c1)}cc 0%, #0d121c 65%, ${esc(c2)}55 100%);">
          <div class="news-banner-top">
            <span class="news-tag ${esc(n.badgeType || 'breaking')}">${esc(n.badge)}</span>
            <span class="news-week-badge">${n.week}. Hafta</span>
          </div>
          <div class="news-visual-transfer">
            <div class="transfer-clubs">
              ${fromTeam ? teamLogo(fromTeam, 'club-logo-md') : ''}
              ${fromTeam ? `<span class="transfer-arrow">→</span>` : ''}
              ${teamLogo(toTeam, 'club-logo-lg')}
              <div>
                <div style="font-weight:700;font-size:14.5px;color:#fff;">${esc(n.playerName)}</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.78);">${esc(n.playerPos)}${n.feeM > 0 ? ` • ${n.feeM}M €` : ''}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="news-body">
          <h3 class="news-headline">${esc(n.headline)}</h3>
          <p class="news-summary">${esc(n.summary)}</p>
          ${
            n.quote
              ? `<div class="news-quote">${esc(n.quote)}<span class="news-quote-author">${esc(n.quoteAuthor)}</span></div>`
              : ''
          }
        </div>
      </article>
    `;
  }

  const home = teamsMap[n.homeId];
  const away = teamsMap[n.awayId];
  const c1 = home?.colors?.[0] || '#1e293b';
  const c2 = away?.colors?.[0] || '#0f172a';
  const scoreDisplay = n.isPreview
    ? 'VS'
    : `${n.homeGoals} - ${n.awayGoals}`;

  const weekLabel = n.isCup ? String(n.week) : `${n.week}. Hafta`;

  return `
    <article class="news-card" data-action="open-news" data-id="${esc(n.id)}">
      <div class="news-banner" style="background: linear-gradient(125deg, ${esc(c1)}bb 0%, #0b0f17 50%, ${esc(c2)}bb 100%);">
        <div class="news-banner-top">
          <span class="news-tag ${esc(n.badgeType || 'normal')}">${esc(n.badge)}</span>
          <span class="news-week-badge">${esc(weekLabel)}</span>
        </div>
        <div class="news-visual-match">
          <div class="news-visual-team">
            ${teamLogo(home, 'club-logo-lg')}
            <span>${esc(home?.name || '')}</span>
          </div>
          <div class="news-score-pill">${scoreDisplay}</div>
          <div class="news-visual-team">
            ${teamLogo(away, 'club-logo-lg')}
            <span>${esc(away?.name || '')}</span>
          </div>
        </div>
      </div>
      <div class="news-body">
        <h3 class="news-headline">${esc(n.headline)}</h3>
        <p class="news-summary">${esc(n.summary)}</p>
        ${
          n.quote
            ? `<div class="news-quote">${esc(n.quote)}<span class="news-quote-author">${esc(n.quoteAuthor)}</span></div>`
            : ''
        }
        ${n.motm ? `<div class="news-footer"><span>Maçın Yıldızı: <strong>${esc(n.motm)}</strong></span><span>Maç Detayı →</span></div>` : ''}
      </div>
    </article>
  `;
}

function renderMatchesScreen(state, teamsMap, ui, adminUnlocked) {
  const comp = ui.matchComp || 'league';
  const compSwitcher = `
    <div class="seg-tabs">
      <button class="seg-tab ${comp === 'league' ? 'active' : ''}" data-action="set-match-comp" data-val="league">Süper Lig</button>
      <button class="seg-tab ${comp === 'cup' ? 'active' : ''}" data-action="set-match-comp" data-val="cup">Ziraat Kupası</button>
    </div>
  `;

  if (comp === 'cup') {
    const cup = state.cup || { currentRoundIdx: 0, matches: [], championId: null };
    const roundIdx = ui.selectedCupRound ?? cup.currentRoundIdx ?? 0;
    const roundInfo = CUP_ROUNDS[roundIdx] || CUP_ROUNDS[0];
    const roundMatches = (cup.matches || []).filter((m) => m.roundIdx === roundIdx);
    const unplayedAiCount = roundMatches.filter((m) => {
      const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
      return !m.played && !isPvp;
    }).length;
    const champion = cup.championId ? teamsMap[cup.championId] : null;

    return `
      ${compSwitcher}

      ${
        champion
          ? `<div class="cup-champion-banner">
              ${teamLogo(champion, 'club-logo-lg')}
              <div>
                <div style="font-size:10.5px;font-weight:800;color:var(--gold);letter-spacing:0.06em;">ZİRAAT TÜRKİYE KUPASI ŞAMPİYONU</div>
                <strong style="font-family:'Outfit',sans-serif;font-size:16px;">${esc(champion.name)}</strong>
              </div>
            </div>`
          : ''
      }

      <div class="week-bar">
        <button class="week-arrow" data-action="change-cup-round" data-dir="-1" ${roundIdx <= 0 ? 'disabled' : ''}>‹</button>
        <div class="week-label">
          <strong>${esc(roundInfo.name)}</strong>
          <span>${roundIdx === cup.currentRoundIdx ? 'Aktif Tur' : roundIdx < cup.currentRoundIdx ? 'Tamamlandı' : 'Sonraki Tur'}</span>
        </div>
        <button class="week-arrow" data-action="change-cup-round" data-dir="1" ${roundIdx >= 5 ? 'disabled' : ''}>›</button>
      </div>

      ${
        adminUnlocked && unplayedAiCount > 0
          ? `<button class="btn btn-primary btn-full" data-action="simulate-cup-round" data-round="${roundIdx}">Turu Oynat (${unplayedAiCount} Maç)</button>`
          : ''
      }

      ${
        roundMatches.length === 0
          ? `<div class="card empty-state">Bu tur eşleşmeleri önceki tur tamamlandığında otomatik çekilecek.</div>`
          : `<div class="match-list">
              ${roundMatches
                .map((m) => renderSingleMatchRow(m, state, teamsMap, adminUnlocked, true))
                .join('')}
            </div>`
      }
    `;
  }

  const week = ui.selectedWeek || state.currentWeek;
  const weekMatches = state.matches.filter((m) => m.week === week);

  const unplayedAiCount = weekMatches.filter((m) => {
    const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
    return !m.played && !isPvp;
  }).length;

  return `
    ${compSwitcher}

    <div class="week-bar">
      <button class="week-arrow" data-action="change-week" data-dir="-1" ${week <= 1 ? 'disabled' : ''}>‹</button>
      <div class="week-label">
        <strong>${week}. Hafta</strong>
        <span>${week === state.currentWeek ? 'Güncel Hafta' : week < state.currentWeek ? 'Tamamlandı' : 'Fikstür'}</span>
      </div>
      <button class="week-arrow" data-action="change-week" data-dir="1" ${week >= 34 ? 'disabled' : ''}>›</button>
    </div>

    ${
      adminUnlocked && unplayedAiCount > 0
        ? `<button class="btn btn-primary btn-full" data-action="simulate-week" data-week="${week}">Haftanın Maçlarını Oynat (${unplayedAiCount} Maç)</button>`
        : ''
    }
    ${
      adminUnlocked
        ? `<button class="btn btn-gold btn-full" data-action="save-publish-all">Kaydet ve Herkeste Güncelle</button>`
        : ''
    }

    <div class="match-list">
      ${weekMatches
        .map((m) => renderSingleMatchRow(m, state, teamsMap, adminUnlocked, false))
        .join('')}
    </div>
  `;
}

function renderSingleMatchRow(m, state, teamsMap, adminUnlocked, isCup) {
  const home = teamsMap[m.homeId];
  const away = teamsMap[m.awayId];
  const isH = state.humanTeamIds.includes(m.homeId);
  const isA = state.humanTeamIds.includes(m.awayId);
  const isPvp = isH && isA;
  const hWin = m.played && (m.winnerId ? m.winnerId === home.id : m.homeGoals > m.awayGoals);
  const aWin = m.played && (m.winnerId ? m.winnerId === away.id : m.awayGoals > m.homeGoals);

  const scoreHtml = m.played
    ? `${m.homeGoals} - ${m.awayGoals}${m.penalties ? `<span style="font-size:9px;display:block;line-height:1;color:var(--gold);">${m.penalties.homePen}-${m.penalties.awayPen} P</span>` : ''}`
    : 'v';

  return `
    <div class="match-row" data-action="open-match" data-id="${esc(m.id)}">
      <div class="match-status-col">
        <span class="badge-status ${m.played ? 'ms' : ''}">${m.played ? (m.penalties ? 'PEN' : 'MS') : '—'}</span>
      </div>

      <div class="match-team home">
        <span class="match-team-name ${hWin ? 'winner' : ''}">${esc(home?.name)}</span>
        ${teamLogo(home, 'club-logo')}
      </div>

      <div class="match-score-box ${m.played ? '' : 'pending'}" style="${m.penalties ? 'height:auto;padding:3px 2px;flex-direction:column;' : ''}">
        ${scoreHtml}
      </div>

      <div class="match-team away">
        ${teamLogo(away, 'club-logo')}
        <span class="match-team-name ${aWin ? 'winner' : ''}">${esc(away?.name)}</span>
      </div>

      ${
        adminUnlocked && !m.played && isPvp
          ? `<div class="match-action-bar">
              <button class="btn btn-primary btn-sm" data-action="open-score-entry" data-id="${esc(m.id)}">Skor Gir</button>
            </div>`
          : adminUnlocked && !m.played && !isPvp
          ? `<div class="match-action-bar">
              <button class="btn btn-secondary btn-sm" data-action="open-score-entry" data-id="${esc(m.id)}">Skor Gir</button>
              <button class="btn btn-secondary btn-sm" data-action="${isCup ? 'sim-single-cup-match' : 'sim-single-match'}" data-id="${esc(m.id)}">Maçı Oynat</button>
            </div>`
          : ''
      }
    </div>
  `;
}

function renderStandingsScreen(state, standings, ui) {
  const leagueKey = ui.standingsLeague || 'superlig';
  const sub = ui.standingsSub || 'table';

  const leaguePills = `
    <div class="chip-row">
      <button class="chip ${leagueKey === 'superlig' ? 'active' : ''}" data-action="set-standings-league" data-val="superlig">Süper Lig</button>
      <button class="chip ${leagueKey === 'lig1' ? 'active' : ''}" data-action="set-standings-league" data-val="lig1">1. Lig</button>
      <button class="chip ${leagueKey === 'lig2b' ? 'active' : ''}" data-action="set-standings-league" data-val="lig2b">2. Lig Beyaz</button>
      <button class="chip ${leagueKey === 'lig2k' ? 'active' : ''}" data-action="set-standings-league" data-val="lig2k">2. Lig Kırmızı</button>
    </div>
  `;

  if (leagueKey !== 'superlig') {
    const lower = state.lowerLeagues?.[leagueKey];
    const rows = computeLowerStandings(lower);
    const isLig1 = leagueKey === 'lig1';

    return `
      ${leaguePills}
      <div class="standings-wrap">
        <table class="standings-table">
          <thead>
            <tr>
              <th>#</th>
              <th class="col-team">Takım</th>
              <th>O</th>
              <th>G</th>
              <th>B</th>
              <th>M</th>
              <th>AV</th>
              <th>P</th>
              <th>Form</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map((r) => {
                const zoneClass = isLig1
                  ? r.rank <= 2
                    ? 'zone-cl'
                    : r.rank <= 7
                    ? 'zone-el'
                    : r.rank >= 17
                    ? 'zone-rel'
                    : ''
                  : r.rank === 1
                  ? 'zone-cl'
                  : r.rank <= 5
                  ? 'zone-el'
                  : '';
                return `
                  <tr>
                    <td class="rank-cell">
                      ${zoneClass ? `<span class="rank-bar ${zoneClass}"></span>` : ''}
                      ${r.rank}
                    </td>
                    <td>
                      <div class="team-cell">
                        ${teamLogo(r.team, 'club-logo')}
                        <span class="team-cell-name">${esc(r.team.name)}</span>
                      </div>
                    </td>
                    <td>${r.played}</td>
                    <td>${r.won}</td>
                    <td>${r.drawn}</td>
                    <td>${r.lost}</td>
                    <td>${r.gd > 0 ? `+${r.gd}` : r.gd}</td>
                    <td class="pts-cell">${r.pts}</td>
                    <td>
                      <div class="form-dots">
                        ${r.form.map((f) => `<span class="fdot ${f}"></span>`).join('')}
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
        <div class="legend-row">
          <div class="legend-item"><span class="legend-swatch zone-cl"></span> ${isLig1 ? 'Süper Lig' : '1. Lig'}</div>
          <div class="legend-item"><span class="legend-swatch zone-el"></span> Play-Off</div>
          ${isLig1 ? `<div class="legend-item"><span class="legend-swatch zone-rel"></span> Küme Düşme</div>` : ''}
        </div>
      </div>
    `;
  }

  const allPlayers = state.teams.flatMap((t) =>
    t.players.map((pl) => ({ ...pl, team: t }))
  );

  const renderTable = () => `
    <div class="standings-wrap">
      <table class="standings-table">
        <thead>
          <tr>
            <th>#</th>
            <th class="col-team">Takım</th>
            <th>O</th>
            <th>G</th>
            <th>B</th>
            <th>M</th>
            <th>AV</th>
            <th>P</th>
            <th>Form</th>
          </tr>
        </thead>
        <tbody>
          ${standings
            .map((r) => {
              const zoneClass =
                r.rank <= 2 ? 'zone-cl' : r.rank <= 4 ? 'zone-el' : r.rank >= 16 ? 'zone-rel' : '';
              return `
                <tr data-action="jump-team" data-team="${esc(r.teamId)}">
                  <td class="rank-cell">
                    ${zoneClass ? `<span class="rank-bar ${zoneClass}"></span>` : ''}
                    ${r.rank}
                  </td>
                  <td>
                    <div class="team-cell">
                      ${teamLogo(r.team, 'club-logo')}
                      <span class="team-cell-name">${esc(r.team.name)}</span>
                    </div>
                  </td>
                  <td>${r.played}</td>
                  <td>${r.won}</td>
                  <td>${r.drawn}</td>
                  <td>${r.lost}</td>
                  <td>${r.gd > 0 ? `+${r.gd}` : r.gd}</td>
                  <td class="pts-cell">${r.pts}</td>
                  <td>
                    <div class="form-dots">
                      ${r.form.map((f) => `<span class="fdot ${f}"></span>`).join('')}
                    </div>
                  </td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
      <div class="legend-row">
        <div class="legend-item"><span class="legend-swatch zone-cl"></span> Şampiyonlar Ligi</div>
        <div class="legend-item"><span class="legend-swatch zone-el"></span> Avrupa</div>
        <div class="legend-item"><span class="legend-swatch zone-rel"></span> Küme Düşme</div>
      </div>
    </div>
  `;

  const renderTopScorers = () => {
    const top = [...allPlayers]
      .filter((p) => p.goals > 0)
      .sort((a, b) => b.goals - a.goals || b.ovr - a.ovr)
      .slice(0, 5);

    if (top.length === 0) {
      return `<div class="card empty-state">Henüz gol krallığı verisi oluşmadı. Maçlar oynandıkça ilk 5 burada listelenecek.</div>`;
    }
    return `
      <div class="card" style="padding:0;overflow:hidden;">
        ${top
          .map(
            (pl, i) => `
          <div class="leader-row">
            <div class="leader-left">
              <span class="leader-rank ${i === 0 ? 'top1' : ''}">${i + 1}</span>
              ${teamLogo(pl.team, 'club-logo')}
              <div>
                <div style="font-weight:700;font-size:13px;">${esc(pl.name)}</div>
                <div style="font-size:11px;color:var(--text-muted);">${esc(pl.team.name)} • ${esc(pl.pos)}</div>
              </div>
            </div>
            <div class="leader-val">${pl.goals} Gol</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  };

  return `
    ${leaguePills}

    <div class="seg-tabs">
      <button class="seg-tab ${sub === 'table' ? 'active' : ''}" data-action="set-standings-sub" data-val="table">Puan Durumu</button>
      <button class="seg-tab ${sub === 'goals' ? 'active' : ''}" data-action="set-standings-sub" data-val="goals">Gol Krallığı</button>
    </div>

    ${sub === 'table' ? renderTable() : renderTopScorers()}
  `;
}

function renderSquadsScreen(state, teamsMap, ui) {
  const selectedId = ui.selectedTeamId || state.humanTeamIds[0] || state.teams[0].id;
  const team = teamsMap[selectedId] || state.teams[0];
  const isHuman = state.humanTeamIds.includes(team.id);
  const posOrder = { KL: 1, DF: 2, OS: 3, FV: 4 };
  const sortedPlayers = [...team.players].sort(
    (a, b) => (posOrder[a.pos] || 9) - (posOrder[b.pos] || 9) || b.ovr - a.ovr
  );

  return `
    <div class="chip-row">
      ${state.teams
        .map((t) => `<button class="chip ${t.id === team.id ? 'active' : ''}" data-action="select-team" data-team="${esc(t.id)}">${esc(t.name)}</button>`)
        .join('')}
    </div>

    <div class="club-header-card" style="background: linear-gradient(135deg, ${esc(team.colors[0])}48 0%, #121824 75%);">
      ${teamLogo(team, 'club-logo-lg')}
      <div style="flex:1;min-width:0;">
        <h3 style="font-size:17px;">${esc(team.name)}</h3>
        <div class="small-note">TD: ${esc(isHuman ? state.humanNicks[team.id] : team.manager)} • ${esc(team.stadium)}</div>
      </div>
    </div>

    <div class="card" style="padding:0;overflow:hidden;">
      ${sortedPlayers
        .map(
          (pl) => `
        <div class="player-row">
          <span class="pos-tag pos-${pl.pos}">${pl.pos}</span>
          <div style="min-width:0;">
            <div style="font-weight:600;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(pl.name)}</div>
            <div style="font-size:10.5px;color:var(--text-muted);">${pl.age} yaş</div>
          </div>
          <span style="font-size:11.5px;font-weight:600;color:var(--text-muted);text-align:right;">${pl.goals > 0 ? `${pl.goals} Gol` : '—'}</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderAdminScreen(state, cloudCfg, teamsMap, ui) {
  const sub = ui.adminSub || 'transfer';
  const targetTeamId = ui.adminTransferTeam || state.humanTeamIds[0] || state.teams[0].id;
  const sourceTeamId = ui.adminSourceTeam || 'custom';

  const sourcePlayers =
    sourceTeamId === 'free'
      ? state.freeAgents
      : sourceTeamId !== 'custom'
      ? teamsMap[sourceTeamId]?.players || []
      : [];

  return `
    <div class="card" style="border-color:rgba(245,158,11,0.35);background:linear-gradient(135deg,rgba(245,158,11,0.08),var(--bg-card));">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <div>
          <strong style="color:var(--gold);font-family:'Outfit',sans-serif;">Yönetim Paneli</strong>
          <div class="small-note">Değişiklik yaptıktan sonra alttaki butona basarak herkesi güncelle</div>
        </div>
        <button class="btn btn-danger btn-sm" data-action="lock-admin">Kilitle</button>
      </div>
      <button class="btn btn-primary btn-full" data-action="save-publish-all">Kaydet ve Herkeste Güncelle</button>
    </div>

    <div class="seg-tabs cols-3">
      <button class="seg-tab ${sub === 'transfer' ? 'active' : ''}" data-action="set-admin-sub" data-val="transfer">Transfer</button>
      <button class="seg-tab ${sub === 'teams' ? 'active' : ''}" data-action="set-admin-sub" data-val="teams">4 Takım & Lig</button>
      <button class="seg-tab ${sub === 'cloud' ? 'active' : ''}" data-action="set-admin-sub" data-val="cloud">Telefon Senkronu</button>
    </div>

    ${
      sub === 'transfer'
        ? `
      <div class="card">
        <div class="section-head">
          <div class="section-title">Transfer Ekle</div>
        </div>
        <form id="transfer-form">
          <div class="field">
            <label>Hedef Kulüp</label>
            <select class="select" name="toTeamId" id="tr-to-team">
              ${state.teams
                .map(
                  (t) =>
                    `<option value="${esc(t.id)}" ${t.id === targetTeamId ? 'selected' : ''}>${esc(t.name)}</option>`
                )
                .join('')}
            </select>
          </div>

          <div class="field">
            <label>Kaynak</label>
            <select class="select" name="sourceType" id="tr-source-type">
              <option value="custom" ${sourceTeamId === 'custom' ? 'selected' : ''}>Yeni Oyuncu Ekle</option>
              <option value="free" ${sourceTeamId === 'free' ? 'selected' : ''}>Serbest / Dış Lig Havuzu</option>
              ${state.teams
                .filter((t) => t.id !== targetTeamId)
                .map((t) => `<option value="${esc(t.id)}" ${sourceTeamId === t.id ? 'selected' : ''}>${esc(t.name)} Kadrosundan</option>`)
                .join('')}
            </select>
          </div>

          ${
            sourceTeamId === 'custom'
              ? `
            <div class="field">
              <label>Oyuncu Adı</label>
              <input class="input" name="playerName" placeholder="Örn: Talisca" required />
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Mevki</label>
                <select class="select" name="pos">
                  <option value="FV">FV (Forvet)</option>
                  <option value="OS" selected>OS (Orta Saha)</option>
                  <option value="DF">DF (Defans)</option>
                  <option value="KL">KL (Kaleci)</option>
                </select>
              </div>
              <div class="field">
                <label>Gizli Güç (AI için)</label>
                <input class="input" type="number" name="ovr" min="60" max="99" value="78" required />
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Yaş</label>
                <input class="input" type="number" name="age" min="16" max="42" value="25" />
              </div>
              <div class="field">
                <label>Bonservis (M €)</label>
                <input class="input" type="number" step="0.5" min="0" name="feeM" value="5.0" />
              </div>
            </div>
          `
              : `
            <div class="field">
              <label>Oyuncu Seç</label>
              <select class="select" name="existingPlayerId" required>
                ${sourcePlayers
                  .map(
                    (pl) =>
                      `<option value="${esc(pl.id)}">${esc(pl.name)} (${pl.pos})</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="field">
              <label>Bonservis (M €)</label>
              <input class="input" type="number" step="0.5" min="0" name="feeM" value="5.0" />
            </div>
          `
          }

          <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;margin-bottom:12px;cursor:pointer;">
            <input type="checkbox" name="forceHeadline" checked />
            <span>Haberlerde manşet olarak yayınla</span>
          </label>

          <button type="submit" class="btn btn-gold btn-full">Transferi Kaydet</button>
        </form>
      </div>

      <div class="card">
        <div class="section-head">
          <div class="section-title">Diğer Kulüpler Transfer Pazarı</div>
        </div>
        <p class="small-note" style="margin:0 0 10px;">Devre arasında (18-21. haftalar) diğer 14 takım dünya pazarından veya kendi aralarından transfer yapar. 4 oyuncu kulübüne asla dokunulmaz.</p>
        <button class="btn btn-secondary btn-full" data-action="run-ai-transfers">Diğer Kulüpler Transfer Yapsın</button>
      </div>
    `
        : sub === 'teams'
        ? renderAdminTeamsTab(state)
        : renderAdminCloudTab(cloudCfg)
    }
  `;
}

function renderAdminTeamsTab(state) {
  return `
    <div class="card">
      <div class="section-head">
        <div class="section-title">4 Oyuncu Takımı & Şifre</div>
      </div>
      <form id="human-teams-form">
        ${[0, 1, 2, 3]
          .map((idx) => {
            const curId = state.humanTeamIds[idx];
            const curNick = state.humanNicks[curId] || `Oyuncu ${idx + 1}`;
            return `
              <div class="grid-2" style="margin-bottom:8px;">
                <div class="field" style="margin:0;">
                  <label>${idx + 1}. Takım</label>
                  <select class="select" name="team_${idx}">
                    ${state.teams
                      .map((t) => `<option value="${esc(t.id)}" ${t.id === curId ? 'selected' : ''}>${esc(t.name)}</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="field" style="margin:0;">
                  <label>Teknik Direktör</label>
                  <input class="input" name="nick_${idx}" value="${esc(curNick)}" />
                </div>
              </div>
            `;
          })
          .join('')}
        <div class="field" style="margin-top:8px;">
          <label>Lig Dengesi</label>
          <select class="select" name="difficultyBias">
            <option value="0.7" ${state.difficultyBias === 0.7 ? 'selected' : ''}>Klasik (Favoriler daha sık kazanır)</option>
            <option value="1" ${state.difficultyBias === 1 ? 'selected' : ''}>Dengeli Süper Lig (Sürprizler olur)</option>
            <option value="1.35" ${state.difficultyBias === 1.35 ? 'selected' : ''}>Yüksek Rekabet (Bol sürpriz)</option>
          </select>
        </div>
        <div class="field">
          <label>Yönetici Şifresi</label>
          <input class="input" name="adminPin" value="${esc(state.adminPin || 'QWER')}" maxlength="16" />
        </div>
        <button type="submit" class="btn btn-primary btn-full">Ayarları Kaydet</button>
      </form>
    </div>

    <div class="card">
      <div class="section-head">
        <div class="section-title">Sezon Sıfırlama</div>
      </div>
      <p class="small-note" style="margin:0 0 10px;">Tüm maçları, puan durumunu ve haberleri sıfırlayıp 1. haftadan yeni sezon başlatır.</p>
      <button class="btn btn-danger btn-full" data-action="reset-season">Ligi Sıfırla (1. Hafta)</button>
    </div>
  `;
}

function renderAdminCloudTab(cloudCfg) {
  const hasCloud = Boolean(cloudCfg.supabaseUrl && cloudCfg.supabaseAnonKey);
  return `
    <div class="card">
      <div class="section-head">
        <div class="section-title">Telefonlarda Senkronizasyon Nasıl Çalışır?</div>
      </div>
      <p class="small-note" style="margin:0 0 8px;line-height:1.55;">
        Normalde yaptığın değişiklik sadece kendi telefonunda kalır. Arkadaşlarının telefonunda da güncellenmesi için tek seferlik ücretsiz bir <strong>Supabase</strong> kutusu bağlaman gerekir.
      </p>
      <p class="small-note" style="margin:0 0 10px;line-height:1.55;color:#cbd5e1;">
        Bağladıktan sonra sen <strong>"Kaydet ve Herkeste Güncelle"</strong> butonuna bastığın anda arkadaşların sayfayı yenileyince güncel puan durumunu ve skorları görür.
      </p>
      <div style="padding:8px 10px;border-radius:8px;font-size:12px;font-weight:700;margin-bottom:10px;${hasCloud ? 'background:var(--accent-dim);color:var(--accent);' : 'background:var(--bg-card-2);color:var(--text-muted);'}">
        Durum: ${hasCloud ? 'Bulut Bağlı — Kaydet butonuna basınca herkeste güncellenir' : 'Henüz Bulut Bağlı Değil (Sadece bu cihazda kayıtlı)'}
      </div>
      <form id="cloud-form">
        <div class="field">
          <label>Supabase Project URL</label>
          <input class="input" name="supabaseUrl" placeholder="https://xxxx.supabase.co" value="${esc(cloudCfg.supabaseUrl || '')}" />
        </div>
        <div class="field">
          <label>Supabase Anon Key</label>
          <input class="input" name="supabaseAnonKey" placeholder="eyJ..." value="${esc(cloudCfg.supabaseAnonKey || '')}" />
        </div>
        <div class="field">
          <label>Oda Adı (Room ID)</label>
          <input class="input" name="roomId" value="${esc(cloudCfg.roomId || 'superlig-canli-main')}" />
        </div>
        <div class="divider"></div>
        <div class="field">
          <label>Google Gemini API Key (İsteğe Bağlı AI Muhabir)</label>
          <input class="input" name="geminiApiKey" placeholder="AIza..." value="${esc(cloudCfg.geminiApiKey || '')}" />
        </div>
        <button type="submit" class="btn btn-primary btn-full">Bağlantıyı Kaydet</button>
      </form>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <button class="btn btn-secondary btn-sm" style="flex:1;" data-action="copy-friend-link">Arkadaşlara Atılacak Link</button>
        <button class="btn btn-secondary btn-sm" style="flex:1;" data-action="save-publish-all">Herkeste Güncelle</button>
      </div>
    </div>

    <div class="card">
      <div class="section-head">
        <div class="section-title">1 Seferlik Supabase Tablo Kodu</div>
        <button class="btn btn-secondary btn-sm" data-action="copy-sql">Kopyala</button>
      </div>
      <p class="small-note" style="margin:0 0 8px;">supabase.com → SQL Editor bölümüne yapıştırıp Run'a bas:</p>
      <div class="code-box">${esc(SUPABASE_SETUP_SQL)}</div>
    </div>
  `;
}

function findAnyMatch(state, matchId) {
  return (
    state.matches.find((m) => m.id === matchId) ||
    (state.cup?.matches || []).find((m) => m.id === matchId)
  );
}

function renderModal(modal, state, teamsMap) {
  if (!modal) return '';

  if (modal.type === 'a2hs') {
    return `
      <div class="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>Ana Ekrana Ekle</h3>
          </div>
          <p class="small-note" style="margin:0 0 14px;line-height:1.55;font-size:13px;color:#cbd5e1;">
            Trendyol Süper Lig canlı takip sayfasını telefonunun ana ekranına ekleyerek uygulama gibi tek dokunuşla açabilirsin.
          </p>
          ${
            modal.iosGuide
              ? `<div class="card" style="margin-bottom:12px;background:var(--bg-card-2);font-size:12.5px;line-height:1.5;">
                  Tarayıcının menüsünden (Paylaş / ⋮) <strong>"Ana Ekrana Ekle"</strong> seçeneğine dokunabilirsin.
                </div>
                <button type="button" class="btn btn-primary btn-full" data-action="a2hs-done">Tamam</button>`
              : `<div class="grid-2">
                  <button type="button" class="btn btn-secondary" data-action="a2hs-decline">Hayır</button>
                  <button type="button" class="btn btn-primary" data-action="a2hs-accept">Ekle</button>
                </div>`
          }
        </div>
      </div>
    `;
  }

  if (modal.type === 'pin') {
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>Yönetici Girişi</h3>
            <button type="button" class="icon-btn" data-action="close-modal">${ICONS.close}</button>
          </div>
          <p class="small-note" style="margin:0 0 12px;">Skor girmek ve ligi ilerletmek için şifreni gir.</p>
          <form id="pin-form">
            <div class="field">
              <label>Şifre</label>
              <input class="input" type="password" name="pin" placeholder="Şifreyi yaz" autofocus required />
            </div>
            <button type="submit" class="btn btn-gold btn-full">Giriş Yap</button>
          </form>
        </div>
      </div>
    `;
  }

  if (modal.type === 'score-entry') {
    const match = findAnyMatch(state, modal.matchId);
    if (!match) return '';
    const isCup = match.competition === 'cup';
    const home = teamsMap[match.homeId];
    const away = teamsMap[match.awayId];
    const hg = modal.homeGoals ?? 0;
    const ag = modal.awayGoals ?? 0;

    const renderScorerPickers = (team, count, side) => {
      if (count <= 0 || !team.players || team.players.length === 0) return '';
      const sorted = [...team.players].sort((a, b) => {
        const w = { FV: 4, OS: 3, DF: 2, KL: 1 };
        return (w[b.pos] || 0) - (w[a.pos] || 0) || b.ovr - a.ovr;
      });
      return `
        <div class="card" style="margin-bottom:10px;padding:10px;">
          <strong style="font-size:12px;display:block;margin-bottom:6px;">${esc(team.name)} Golleri (${count})</strong>
          ${Array.from({ length: count })
            .map(
              (_, i) => `
            <div class="grid-2" style="margin-bottom:6px;">
              <select class="select" name="${side}_scorer_${i}">
                ${sorted.map((pl) => `<option value="${esc(pl.id)}">${esc(pl.name)} (${pl.pos})</option>`).join('')}
              </select>
              <select class="select" name="${side}_assist_${i}">
                <option value="">Asist Yok</option>
                ${sorted.map((pl) => `<option value="${esc(pl.id)}">${esc(pl.name)}</option>`).join('')}
              </select>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    };

    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>Maç Skoru Gir</h3>
            <button type="button" class="icon-btn" data-action="close-modal">${ICONS.close}</button>
          </div>
          <form id="score-entry-form" data-match-id="${esc(match.id)}">
            <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin-bottom:14px;">
              <div style="text-align:center;">
                <div style="display:flex;justify-content:center;">${teamLogo(home, 'club-logo-lg')}</div>
                <div style="font-weight:700;font-size:13px;margin:6px 0;">${esc(home.name)}</div>
                <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
                  <button type="button" class="week-arrow" data-action="step-score" data-side="home" data-delta="-1">-</button>
                  <strong style="font-family:'Outfit',sans-serif;font-size:24px;min-width:24px;">${hg}</strong>
                  <button type="button" class="week-arrow" data-action="step-score" data-side="home" data-delta="1">+</button>
                </div>
              </div>
              <div style="font-weight:800;color:var(--text-dim);">VS</div>
              <div style="text-align:center;">
                <div style="display:flex;justify-content:center;">${teamLogo(away, 'club-logo-lg')}</div>
                <div style="font-weight:700;font-size:13px;margin:6px 0;">${esc(away.name)}</div>
                <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
                  <button type="button" class="week-arrow" data-action="step-score" data-side="away" data-delta="-1">-</button>
                  <strong style="font-family:'Outfit',sans-serif;font-size:24px;min-width:24px;">${ag}</strong>
                  <button type="button" class="week-arrow" data-action="step-score" data-side="away" data-delta="1">+</button>
                </div>
              </div>
            </div>

            ${renderScorerPickers(home, hg, 'home')}
            ${renderScorerPickers(away, ag, 'away')}

            ${
              isCup && hg === ag
                ? `<div class="field">
                    <label>Beraberlik Halinde Penaltı Kazananı (Ziraat Kupası)</label>
                    <select class="select" name="cupPenWinner">
                      <option value="${esc(home.id)}">${esc(home.name)} (Penaltılarla)</option>
                      <option value="${esc(away.id)}">${esc(away.name)} (Penaltılarla)</option>
                    </select>
                  </div>`
                : ''
            }

            <button type="submit" class="btn btn-primary btn-full">Skoru Kaydet</button>
          </form>
        </div>
      </div>
    `;
  }

  if (modal.type === 'match-detail') {
    const match = findAnyMatch(state, modal.matchId);
    if (!match) return '';
    const home = teamsMap[match.homeId];
    const away = teamsMap[match.awayId];
    const goals = (match.events || []).filter((e) => e.type === 'goal');
    const cards = (match.events || []).filter((e) => e.type === 'yellow' || e.type === 'red');
    const st = match.stats;
    const titlePrefix = match.competition === 'cup' ? `Ziraat • ${match.roundName}` : `${match.week}. Hafta`;

    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>${esc(titlePrefix)} • Maç Detayı</h3>
            <button type="button" class="icon-btn" data-action="close-modal">${ICONS.close}</button>
          </div>

          <div class="news-banner" style="border-radius:12px;margin-bottom:12px;background: linear-gradient(125deg, ${esc(home.colors[0])}aa 0%, #0b0f17 50%, ${esc(away.colors[0])}aa 100%);">
            <div class="news-visual-match" style="margin-top:0;">
              <div class="news-visual-team">
                ${teamLogo(home, 'club-logo-lg')}
                <span>${esc(home.name)}</span>
              </div>
              <div class="news-score-pill">
                ${match.played ? `${match.homeGoals} - ${match.awayGoals}` : 'VS'}
                ${match.penalties ? `<div style="font-size:11px;color:var(--gold);text-align:center;">(${match.penalties.homePen}-${match.penalties.awayPen} P)</div>` : ''}
              </div>
              <div class="news-visual-team">
                ${teamLogo(away, 'club-logo-lg')}
                <span>${esc(away.name)}</span>
              </div>
            </div>
          </div>

          ${
            !match.played
              ? `<div class="card empty-state">Bu maç henüz oynanmadı.${home.stadium ? ` Stadyum: <strong>${esc(home.stadium)}</strong>` : ''}</div>`
              : `
            ${
              goals.length > 0
                ? `<div class="card" style="margin-bottom:10px;">
                    <div class="section-title" style="margin-bottom:8px;">Goller</div>
                    ${goals
                      .map((g) => {
                        const isH = g.teamId === home.id;
                        return `
                          <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;font-size:12.5px;">
                            <span style="flex:1;text-align:left;${isH ? 'font-weight:700;' : 'opacity:0.2;'}">${isH ? `${esc(g.playerName)} ${g.minute}'${g.assistName ? ` (${esc(g.assistName)})` : ''}` : ''}</span>
                            <span style="flex:1;text-align:right;${!isH ? 'font-weight:700;' : 'opacity:0.2;'}">${!isH ? `${g.assistName ? `(${esc(g.assistName)}) ` : ''}${g.minute}' ${esc(g.playerName)}` : ''}</span>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>`
                : ''
            }

            ${
              st
                ? `<div class="card" style="margin-bottom:10px;">
                    <div class="section-title" style="margin-bottom:10px;">Maç İstatistikleri</div>
                    ${renderStatBar('Topla Oynama (%)', st.homePoss, st.awayPoss)}
                    ${renderStatBar('Toplam Şut', st.homeShots, st.awayShots)}
                    ${renderStatBar('İsabetli Şut', st.homeSot, st.awaySot)}
                    ${renderStatBar('Gol Beklentisi (xG)', st.homeXg, st.awayXg)}
                  </div>`
                : ''
            }

            ${
              cards.length > 0
                ? `<div class="card">
                    <div class="section-title" style="margin-bottom:6px;">Kartlar</div>
                    ${cards
                      .map(
                        (c) =>
                          `<div style="font-size:12px;padding:3px 0;color:var(--text-muted);">${c.type === 'red' ? '[Kırmızı]' : '[Sarı]'} ${c.minute}' <strong>${esc(c.playerName)}</strong> (${esc(teamsMap[c.teamId]?.shortName)})</div>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          `
          }
        </div>
      </div>
    `;
  }

  return '';
}

function renderStatBar(label, hv, av) {
  const sum = Number(hv) + Number(av) || 1;
  const hp = Math.round((Number(hv) / sum) * 100);
  const ap = 100 - hp;
  return `
    <div class="stat-bar-row">
      <div class="stat-bar-labels">
        <span>${hv}</span>
        <span style="color:var(--text-muted);font-weight:600;">${label}</span>
        <span>${av}</span>
      </div>
      <div class="stat-bar-track">
        <div class="stat-bar-home" style="width:${hp}%"></div>
        <div class="stat-bar-away" style="width:${ap}%"></div>
      </div>
    </div>
  `;
}

return { esc, renderHeader, renderBottomNav, renderNewsScreen, renderMatchesScreen, renderStandingsScreen, renderSquadsScreen, renderAdminScreen, renderModal };
})();

__MODS__.app = (() => {
const { computeStandings } = __MODS__.scheduler;
const { simulateMatch, applyMatchStatsAndAuthority, calcTeamRatings } = __MODS__.simulator;
const { generateImportantWeekNews, generateTransferNewsWithAI, generateCupNews } = __MODS__.newsEngine;
const { CUP_ROUNDS, createInitialCup, generatePenaltyResult, advanceCupIfRoundComplete } = __MODS__.cup;
const { computeTeamOfWeek } = __MODS__.teamOfWeek;
const { createInitialLowerLeagues, syncLowerLeaguesToWeek } = __MODS__.lowerEngine;
const { loadLocalState, saveLocalState, createInitialState, loadCloudConfig, saveCloudConfig, buildFriendShareUrl, isAdminUnlocked, setAdminUnlocked, pullCloudState, pushCloudState, subscribeCloudState, SUPABASE_SETUP_SQL } = __MODS__.storage;
const { renderHeader, renderBottomNav, renderNewsScreen, renderMatchesScreen, renderStandingsScreen, renderSquadsScreen, renderAdminScreen, renderModal } = __MODS__.screens;

let state = loadLocalState();
let cloudCfg = loadCloudConfig();
let adminUnlocked = isAdminUnlocked();
let cloudStatus = { connected: false };
let unsubCloud = null;
let deferredInstallPrompt = null;
const A2HS_KEY = 'superlig_a2hs_dismissed_v1';

window.addEventListener('beforeinstallprompt', (ev) => {
  ev.preventDefault();
  deferredInstallPrompt = ev;
});

const ui = {
  activeTab: 'news',
  newsFilter: 'all',
  matchComp: 'league',
  selectedWeek: state.currentWeek,
  selectedCupRound: state.cup?.currentRoundIdx ?? 0,
  standingsLeague: 'superlig',
  standingsSub: 'table',
  selectedTeamId: state.humanTeamIds[0],
  adminSub: 'transfer',
  adminTransferTeam: state.humanTeamIds[0],
  adminSourceTeam: 'custom',
  modal: null,
  toast: null,
  busy: false,
};

let toastTimer = null;
function showToast(msg, isError = false) {
  ui.toast = { msg, isError };
  render();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    ui.toast = null;
    render();
  }, 3000);
}

async function persistAndSync(syncCloud = true) {
  saveLocalState(state);
  if (syncCloud && cloudCfg.supabaseUrl && cloudCfg.supabaseAnonKey) {
    const res = await pushCloudState(cloudCfg, state);
    if (res.ok) {
      cloudStatus.connected = true;
    } else {
      showToast(`Bulut hatası: ${res.reason}`, true);
    }
  }
}

async function initCloudSync() {
  if (!cloudCfg.supabaseUrl || !cloudCfg.supabaseAnonKey) {
    cloudStatus.connected = false;
    return;
  }
  const pulled = await pullCloudState(cloudCfg);
  if (pulled.ok) {
    cloudStatus.connected = true;
    if (pulled.state && Array.isArray(pulled.state.teams)) {
      state = pulled.state;
      ui.selectedWeek = state.currentWeek;
      saveLocalState(state);
      render();
    } else if (pulled.empty && adminUnlocked) {
      await pushCloudState(cloudCfg, state);
    }
    if (unsubCloud) unsubCloud();
    unsubCloud = await subscribeCloudState(cloudCfg, (newData) => {
      if (newData && Array.isArray(newData.teams)) {
        state = newData;
        saveLocalState(state);
        render();
      }
    });
  } else {
    cloudStatus.connected = false;
  }
  render();
}

function getTeamsMap() {
  return Object.fromEntries(state.teams.map((t) => [t.id, t]));
}

function getAllTeamsMap() {
  const map = getTeamsMap();
  const ll = state.lowerLeagues;
  if (!ll) return map;
  const groups = [ll.lig1?.teams || [], ll.lig2b?.teams || [], ll.lig2k?.teams || []];
  for (const list of groups) {
    for (const t of list) {
      map[t.id] = {
        ...t,
        manager: `${t.name} TD`,
        authority: 72,
        players: [
          { id: `${t.id}_gk`, name: `${t.shortName} Kaleci`, pos: 'KL', ovr: t.ovr },
          { id: `${t.id}_df`, name: `${t.shortName} Savunma`, pos: 'DF', ovr: t.ovr },
          { id: `${t.id}_os`, name: `${t.shortName} Orta Saha`, pos: 'OS', ovr: t.ovr },
          { id: `${t.id}_fv`, name: `${t.shortName} Forvet`, pos: 'FV', ovr: t.ovr + 1 },
        ],
      };
    }
  }
  return map;
}

function advanceWeekIfComplete(week) {
  const weekMatches = state.matches.filter((m) => m.week === week);
  if (weekMatches.length > 0 && weekMatches.every((m) => m.played)) {
    if (!state.lowerLeagues) state.lowerLeagues = createInitialLowerLeagues();
    syncLowerLeaguesToWeek(state.lowerLeagues, week);
    if (state.currentWeek === week && week < 34) {
      state.currentWeek = week + 1;
      ui.selectedWeek = state.currentWeek;
    }
  }
}

async function handleSimulateMatches(targetMatches, weekNum) {
  if (ui.busy || targetMatches.length === 0) return;
  ui.busy = true;
  render();

  try {
    const teamsMap = getAllTeamsMap();
    const standings = computeStandings(state.teams, state.matches);
    const standingsMap = Object.fromEntries(standings.map((r) => [r.teamId, r]));

    for (const m of targetMatches) {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) continue;

      const sim = simulateMatch(home, away, standingsMap, state.difficultyBias || 1.0);
      m.played = true;
      m.homeGoals = sim.homeGoals;
      m.awayGoals = sim.awayGoals;
      m.simulatedBy = 'ai';
      m.events = sim.events;
      m.stats = sim.stats;
      m.motm = sim.motm;

      applyMatchStatsAndAuthority(state.teams, m);
    }

    advanceWeekIfComplete(weekNum);

    const updatedStandings = computeStandings(state.teams, state.matches);
    const updatedMap = Object.fromEntries(updatedStandings.map((r) => [r.teamId, r]));

    const newNews = await generateImportantWeekNews({
      weekMatches: targetMatches,
      teamsMap,
      standingsMap: updatedMap,
      humanTeamIds: state.humanTeamIds,
      humanNicks: state.humanNicks,
      geminiApiKey: cloudCfg.geminiApiKey,
    });

    if (newNews.length > 0) {
      // Clear older weeks' news so only the current played week stays visible
      const sameWeekExisting = (state.news || []).filter(
        (n) => n.week === weekNum && !n.isPreview
      );
      state.news = [...newNews, ...sameWeekExisting].slice(0, 10);
    }

    // Update Haftanın 11'i for this week
    const allWeekMatches = state.matches.filter((m) => m.week === weekNum && m.played);
    const totw = computeTeamOfWeek(allWeekMatches, teamsMap, weekNum);
    if (totw) state.teamOfWeek = totw;

    // Mid-season winter transfer window (weeks 18-21): AI clubs only
    if (weekNum >= 18 && weekNum <= 21) {
      await runAiTransfers(2, weekNum);
    }

    await persistAndSync(true);
    showToast(`${weekNum}. hafta maçları tamamlandı.`);
  } finally {
    ui.busy = false;
    render();
  }
}

async function handleSimulateCupMatches(targetMatches, roundIdx) {
  if (ui.busy || targetMatches.length === 0) return;
  ui.busy = true;
  render();

  try {
    if (!state.lowerLeagues) state.lowerLeagues = createInitialLowerLeagues();
    if (!state.cup) state.cup = createInitialCup(state.teams, state.lowerLeagues);
    const teamsMap = getAllTeamsMap();
    const standings = computeStandings(state.teams, state.matches);
    const standingsMap = Object.fromEntries(standings.map((r) => [r.teamId, r]));

    for (const m of targetMatches) {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) continue;

      const sim = simulateMatch(home, away, standingsMap, state.difficultyBias || 1.0);
      m.played = true;
      m.homeGoals = sim.homeGoals;
      m.awayGoals = sim.awayGoals;
      m.simulatedBy = 'ai';
      m.events = sim.events;
      m.stats = sim.stats;
      m.motm = sim.motm;

      if (m.homeGoals > m.awayGoals) {
        m.winnerId = home.id;
      } else if (m.awayGoals > m.homeGoals) {
        m.winnerId = away.id;
      } else {
        const pen = generatePenaltyResult(home.id, away.id);
        m.penalties = { homePen: pen.homePen, awayPen: pen.awayPen };
        m.winnerId = pen.winnerId;
      }
    }

    const roundName = CUP_ROUNDS[roundIdx]?.name || 'Kupa';
    const advanced = advanceCupIfRoundComplete(state.cup, roundIdx);
    if (advanced && state.cup.currentRoundIdx !== roundIdx) {
      ui.selectedCupRound = state.cup.currentRoundIdx;
    }

    const cupNews = generateCupNews(targetMatches, roundName, teamsMap, state.humanNicks);
    if (cupNews.length > 0) {
      state.news = [...cupNews, ...(state.news || []).filter((n) => !n.isPreview)].slice(0, 8);
    }

    await persistAndSync(true);
    showToast(`Ziraat Kupası ${roundName} maçları tamamlandı.`);
  } finally {
    ui.busy = false;
    render();
  }
}

async function runAiTransfers(maxMoves = 3, weekOverride = null) {
  const weekNum = weekOverride || state.currentWeek;
  const aiTeams = state.teams.filter((t) => !state.humanTeamIds.includes(t.id));
  const buyers = [...aiTeams].sort(() => Math.random() - 0.5).slice(0, maxMoves);
  let doneCount = 0;

  for (const buyer of buyers) {
    if (buyer.budgetM < 3.5) continue;

    // 70% buy from world/free pool, 30% buy from another AI club (never human clubs!)
    const canBuyFromWorld = state.freeAgents.some((fa) => fa.valueM <= buyer.budgetM);
    const useWorld = canBuyFromWorld && (Math.random() < 0.72);

    if (useWorld) {
      const affordable = state.freeAgents.filter((fa) => fa.valueM <= buyer.budgetM);
      if (!affordable.length) continue;
      const pick = affordable[Math.floor(Math.random() * affordable.length)];
      state.freeAgents = state.freeAgents.filter((x) => x.id !== pick.id);
      const feeM = Number((pick.valueM * (0.9 + Math.random() * 0.2)).toFixed(1));
      buyer.budgetM = Math.max(0, Number((buyer.budgetM - feeM).toFixed(1)));
      buyer.players.push({ ...pick });

      const transferRec = {
        id: `tr_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        week: weekNum,
        toTeamId: buyer.id,
        fromTeamId: null,
        playerName: pick.name,
        pos: pick.pos,
        ovr: pick.ovr,
        feeM,
      };
      state.transfers = [transferRec, ...(state.transfers || [])];
      doneCount++;

      if (pick.ovr >= 78 || feeM >= 10) {
        const newsItem = await generateTransferNewsWithAI(
          transferRec,
          buyer,
          null,
          state.humanNicks,
          cloudCfg.geminiApiKey
        );
        state.news = [newsItem, ...(state.news || []).filter((n) => n.week === weekNum && !n.isPreview)].slice(0, 10);
      }
    } else {
      const sellers = aiTeams.filter(
        (s) => s.id !== buyer.id && s.players.length >= 14
      );
      if (!sellers.length) continue;
      const seller = sellers[Math.floor(Math.random() * sellers.length)];
      const sellable = seller.players.filter((pl) => pl.valueM <= buyer.budgetM);
      if (!sellable.length) continue;
      const pick = sellable[Math.floor(Math.random() * sellable.length)];
      seller.players = seller.players.filter((x) => x.id !== pick.id);
      const feeM = Number((pick.valueM * (0.95 + Math.random() * 0.2)).toFixed(1));
      seller.budgetM = Number((seller.budgetM + feeM).toFixed(1));
      buyer.budgetM = Math.max(0, Number((buyer.budgetM - feeM).toFixed(1)));
      buyer.players.push({ ...pick });

      const transferRec = {
        id: `tr_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        week: weekNum,
        toTeamId: buyer.id,
        fromTeamId: seller.id,
        playerName: pick.name,
        pos: pick.pos,
        ovr: pick.ovr,
        feeM,
      };
      state.transfers = [transferRec, ...(state.transfers || [])];
      doneCount++;

      if (pick.ovr >= 78 || feeM >= 10) {
        const newsItem = await generateTransferNewsWithAI(
          transferRec,
          buyer,
          seller,
          state.humanNicks,
          cloudCfg.geminiApiKey
        );
        state.news = [newsItem, ...(state.news || []).filter((n) => n.week === weekNum && !n.isPreview)].slice(0, 10);
      }
    }
  }
  return doneCount;
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  const teamsMap = getTeamsMap();
  const allTeamsMap = getAllTeamsMap();
  const standings = computeStandings(state.teams, state.matches);

  let bodyHtml = '';
  if (ui.activeTab === 'news') {
    bodyHtml = renderNewsScreen(state, allTeamsMap);
  } else if (ui.activeTab === 'matches') {
    bodyHtml = renderMatchesScreen(state, allTeamsMap, ui, adminUnlocked);
  } else if (ui.activeTab === 'standings') {
    bodyHtml = renderStandingsScreen(state, standings, ui);
  } else if (ui.activeTab === 'squads') {
    bodyHtml = renderSquadsScreen(state, teamsMap, ui);
  } else if (ui.activeTab === 'admin' && adminUnlocked) {
    bodyHtml = renderAdminScreen(state, cloudCfg, teamsMap, ui);
  } else {
    ui.activeTab = 'news';
    bodyHtml = renderNewsScreen(state, allTeamsMap);
  }

  root.innerHTML = `
    ${renderHeader(state, adminUnlocked)}
    <main class="main-content">
      ${ui.busy ? `<div class="card" style="text-align:center;color:var(--accent);font-weight:600;">İşleniyor...</div>` : ''}
      ${bodyHtml}
    </main>
    ${renderBottomNav(ui.activeTab, adminUnlocked)}
    ${renderModal(ui.modal, state, allTeamsMap)}
    ${ui.toast ? `<div class="toast ${ui.toast.isError ? 'error' : ''}">${ui.toast.msg}</div>` : ''}
  `;
}

// Event Delegation
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'close-modal') {
    // Backdrop closes only when clicked directly; close button always closes
    if (el.classList.contains('modal-backdrop') && e.target !== el) {
      return;
    }
    ui.modal = null;
    render();
    return;
  }

  if (action === 'a2hs-decline' || action === 'a2hs-done') {
    localStorage.setItem(A2HS_KEY, '1');
    ui.modal = null;
    render();
  } else if (action === 'a2hs-accept') {
    localStorage.setItem(A2HS_KEY, '1');
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
      } catch {
        // ignore
      }
      deferredInstallPrompt = null;
      ui.modal = null;
    } else {
      ui.modal = { type: 'a2hs', iosGuide: true };
    }
    render();
  } else if (action === 'switch-tab') {
    ui.activeTab = el.dataset.tab;
    render();
  } else if (action === 'set-news-filter') {
    ui.newsFilter = el.dataset.val;
    render();
  } else if (action === 'set-match-comp') {
    ui.matchComp = el.dataset.val;
    if (ui.matchComp === 'cup') {
      if (!state.lowerLeagues) state.lowerLeagues = createInitialLowerLeagues();
      if (!state.cup) state.cup = createInitialCup(state.teams, state.lowerLeagues);
      ui.selectedCupRound = state.cup.currentRoundIdx ?? 0;
    }
    render();
  } else if (action === 'change-cup-round') {
    const dir = Number(el.dataset.dir);
    ui.selectedCupRound = Math.max(0, Math.min(5, (ui.selectedCupRound ?? 0) + dir));
    render();
  } else if (action === 'set-standings-league') {
    ui.standingsLeague = el.dataset.val;
    render();
  } else if (action === 'change-week') {
    const dir = Number(el.dataset.dir);
    ui.selectedWeek = Math.max(1, Math.min(34, (ui.selectedWeek || state.currentWeek) + dir));
    render();
  } else if (action === 'set-standings-sub') {
    ui.standingsSub = el.dataset.val;
    render();
  } else if (action === 'select-team') {
    ui.selectedTeamId = el.dataset.team;
    render();
  } else if (action === 'jump-team') {
    ui.selectedTeamId = el.dataset.team;
    ui.activeTab = 'squads';
    render();
  } else if (action === 'set-admin-sub') {
    ui.adminSub = el.dataset.val;
    render();
  } else if (action === 'toggle-admin-auth') {
    if (adminUnlocked) {
      ui.activeTab = 'admin';
      render();
    } else {
      ui.modal = { type: 'pin' };
      render();
    }
  } else if (action === 'lock-admin') {
    adminUnlocked = false;
    setAdminUnlocked(false);
    if (ui.activeTab === 'admin') ui.activeTab = 'news';
    showToast('Yönetici kilidi kapatıldı.');
    render();
  } else if (action === 'open-match') {
    ui.modal = { type: 'match-detail', matchId: el.dataset.id };
    render();
  } else if (action === 'open-news') {
    const news = (state.news || []).find((n) => n.id === el.dataset.id);
    if (!news) return;
    if (news.type === 'transfer' && news.toTeamId) {
      ui.selectedTeamId = news.toTeamId;
      ui.activeTab = 'squads';
      render();
    } else if (news.homeId && news.awayId) {
      const m = news.isCup
        ? (state.cup?.matches || []).find(
            (x) => x.roundName === news.week && x.homeId === news.homeId && x.awayId === news.awayId
          )
        : state.matches.find(
            (x) => x.week === news.week && x.homeId === news.homeId && x.awayId === news.awayId
          );
      if (m) {
        ui.modal = { type: 'match-detail', matchId: m.id };
        render();
      }
    }
  } else if (action === 'open-score-entry') {
    ui.modal = {
      type: 'score-entry',
      matchId: el.dataset.id,
      homeGoals: 0,
      awayGoals: 0,
    };
    render();
  } else if (action === 'step-score' && ui.modal?.type === 'score-entry') {
    const side = el.dataset.side;
    const delta = Number(el.dataset.delta);
    if (side === 'home') {
      ui.modal.homeGoals = Math.max(0, Math.min(12, (ui.modal.homeGoals || 0) + delta));
    } else {
      ui.modal.awayGoals = Math.max(0, Math.min(12, (ui.modal.awayGoals || 0) + delta));
    }
    render();
  } else if (action === 'simulate-week') {
    if (!adminUnlocked) return;
    const weekNum = Number(el.dataset.week);
    const toSim = state.matches.filter((m) => {
      if (m.week !== weekNum || m.played) return false;
      const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
      return !isPvp;
    });
    await handleSimulateMatches(toSim, weekNum);
  } else if (action === 'sim-single-match') {
    if (!adminUnlocked) return;
    const m = state.matches.find((x) => x.id === el.dataset.id);
    if (m && !m.played) {
      await handleSimulateMatches([m], m.week);
    }
  } else if (action === 'simulate-cup-round') {
    if (!adminUnlocked) return;
    const rIdx = Number(el.dataset.round);
    const toSim = (state.cup?.matches || []).filter((m) => {
      if (m.roundIdx !== rIdx || m.played) return false;
      const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
      return !isPvp;
    });
    await handleSimulateCupMatches(toSim, rIdx);
  } else if (action === 'sim-single-cup-match') {
    if (!adminUnlocked) return;
    const m = (state.cup?.matches || []).find((x) => x.id === el.dataset.id);
    if (m && !m.played) {
      await handleSimulateCupMatches([m], m.roundIdx);
    }
  } else if (action === 'run-ai-transfers') {
    if (!adminUnlocked || ui.busy) return;
    ui.busy = true;
    render();
    const n = await runAiTransfers(3);
    await persistAndSync(true);
    ui.busy = false;
    showToast(n > 0 ? `${n} kulüp transfer gerçekleştirdi.` : 'Uygun transfer fırsatı bulunamadı.');
    render();
  } else if (action === 'save-publish-all') {
    saveLocalState(state);
    if (!cloudCfg.supabaseUrl || !cloudCfg.supabaseAnonKey) {
      ui.activeTab = 'admin';
      ui.adminSub = 'cloud';
      showToast('Bu cihazda kaydedildi. Diğer telefonlar için Bulut bağlantısı ekle.');
      render();
      return;
    }
    ui.busy = true;
    render();
    const res = await pushCloudState(cloudCfg, state);
    ui.busy = false;
    if (res.ok) {
      cloudStatus.connected = true;
      showToast('Kaydedildi ve tüm telefonlarda güncellendi!');
    } else {
      showToast(`Bulut hatası: ${res.reason}`, true);
    }
    render();
  } else if (action === 'push-cloud-now') {
    await persistAndSync(true);
    if (cloudStatus.connected) showToast('Veri buluta gönderildi.');
  } else if (action === 'copy-friend-link') {
    const url = buildFriendShareUrl(cloudCfg);
    try {
      await navigator.clipboard.writeText(url);
      showToast('Arkadaş linki kopyalandı.');
    } catch {
      prompt('Bu linki kopyalayıp arkadaşlarına gönder:', url);
    }
  } else if (action === 'copy-sql') {
    try {
      await navigator.clipboard.writeText(SUPABASE_SETUP_SQL);
      showToast('SQL kodu kopyalandı.');
    } catch {
      showToast('Kopyalama başarısız.', true);
    }
  } else if (action === 'reset-season') {
    if (!adminUnlocked) return;
    if (!confirm('Lig 1. haftadan sıfırlanacak. Emin misin?')) return;
    state = createInitialState({
      humanTeamIds: state.humanTeamIds,
      humanNicks: state.humanNicks,
      adminPin: state.adminPin,
    });
    ui.selectedWeek = 1;
    ui.selectedCupRound = 0;
    await persistAndSync(true);
    showToast('Lig sıfırlandı.');
    render();
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'tr-to-team') {
    ui.adminTransferTeam = e.target.value;
    if (ui.adminSourceTeam === ui.adminTransferTeam) ui.adminSourceTeam = 'custom';
    render();
  } else if (e.target.id === 'tr-source-type') {
    ui.adminSourceTeam = e.target.value;
    render();
  }
});

document.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;

  if (form.id === 'pin-form') {
    const fd = new FormData(form);
    const pin = String(fd.get('pin') || '').trim();
    if (pin === String(state.adminPin || 'QWER')) {
      adminUnlocked = true;
      setAdminUnlocked(true);
      ui.modal = null;
      ui.activeTab = 'admin';
      showToast('Yönetici girişi başarılı.');
      render();
    } else {
      showToast('Hatalı şifre!', true);
    }
    return;
  }

  if (form.id === 'score-entry-form') {
    const matchId = form.dataset.matchId;
    const match =
      state.matches.find((m) => m.id === matchId) ||
      (state.cup?.matches || []).find((m) => m.id === matchId);
    if (!match) return;
    const isCup = match.competition === 'cup';

    const teamsMap = getAllTeamsMap();
    const home = teamsMap[match.homeId];
    const away = teamsMap[match.awayId];
    const hg = ui.modal?.homeGoals ?? 0;
    const ag = ui.modal?.awayGoals ?? 0;
    const fd = new FormData(form);

    const events = [];
    const addSideGoals = (team, count, side) => {
      for (let i = 0; i < count; i++) {
        const scorerId = fd.get(`${side}_scorer_${i}`);
        const assistId = fd.get(`${side}_assist_${i}`);
        const scorer = team.players.find((x) => x.id === scorerId);
        const assister = assistId && assistId !== scorerId ? team.players.find((x) => x.id === assistId) : null;
        if (scorer) {
          events.push({
            type: 'goal',
            minute: 4 + Math.floor((86 / Math.max(1, count)) * i + Math.random() * 12),
            teamId: team.id,
            playerId: scorer.id,
            playerName: scorer.name,
            assistId: assister?.id || null,
            assistName: assister?.name || null,
          });
        }
      }
    };
    addSideGoals(home, hg, 'home');
    addSideGoals(away, ag, 'away');
    events.sort((a, b) => a.minute - b.minute);

    const hRat = calcTeamRatings(home);
    const aRat = calcTeamRatings(away);
    const homePoss = Math.max(38, Math.min(62, Math.round(50 + (hRat.mid - aRat.mid) * 1.1)));
    const firstScorer = events.find((ev) => ev.type === 'goal')?.playerName;

    match.played = true;
    match.homeGoals = hg;
    match.awayGoals = ag;
    match.simulatedBy = 'manual';
    match.events = events;
    match.stats = {
      homePoss,
      awayPoss: 100 - homePoss,
      homeShots: Math.max(hg + 3, 6 + hg * 2),
      awayShots: Math.max(ag + 3, 6 + ag * 2),
      homeSot: Math.max(hg, hg + 2),
      awaySot: Math.max(ag, ag + 2),
      homeXg: Number((hg * 0.85 + 0.45).toFixed(2)),
      awayXg: Number((ag * 0.85 + 0.45).toFixed(2)),
    };
    match.motm = firstScorer || (hg >= ag ? home.players[0]?.name : away.players[0]?.name);

    if (isCup) {
      if (hg > ag) {
        match.winnerId = home.id;
      } else if (ag > hg) {
        match.winnerId = away.id;
      } else {
        const penWinnerId = String(fd.get('cupPenWinner') || home.id);
        const homeWins = penWinnerId === home.id;
        match.penalties = { homePen: homeWins ? 5 : 4, awayPen: homeWins ? 4 : 5 };
        match.winnerId = penWinnerId;
      }
      const advanced = advanceCupIfRoundComplete(state.cup, match.roundIdx);
      if (advanced && state.cup.currentRoundIdx !== match.roundIdx) {
        ui.selectedCupRound = state.cup.currentRoundIdx;
      }
    } else {
      applyMatchStatsAndAuthority(state.teams, match);
      advanceWeekIfComplete(match.week);
    }

    ui.modal = null;
    ui.busy = true;
    render();

    if (isCup) {
      const cupNews = generateCupNews([match], match.roundName, teamsMap, state.humanNicks);
      if (cupNews.length > 0) {
        state.news = [...cupNews, ...(state.news || []).filter((n) => !n.isPreview)].slice(0, 8);
      }
    } else {
      const standings = computeStandings(state.teams, state.matches);
      const standingsMap = Object.fromEntries(standings.map((r) => [r.teamId, r]));
      const newsItems = await generateImportantWeekNews({
        weekMatches: [match],
        teamsMap,
        standingsMap,
        humanTeamIds: state.humanTeamIds,
        humanNicks: state.humanNicks,
        geminiApiKey: cloudCfg.geminiApiKey,
      });
      if (newsItems.length > 0) {
        const sameWeekExisting = (state.news || []).filter(
          (n) => n.week === match.week && !n.isPreview
        );
        state.news = [...newsItems, ...sameWeekExisting].slice(0, 10);
      }
      const allWeekMatches = state.matches.filter((m) => m.week === match.week && m.played);
      const totw = computeTeamOfWeek(allWeekMatches, teamsMap, match.week);
      if (totw) state.teamOfWeek = totw;
    }

    ui.busy = false;
    await persistAndSync(true);
    showToast('Maç skoru kaydedildi.');
    render();
    return;
  }

  if (form.id === 'transfer-form') {
    const fd = new FormData(form);
    const toTeamId = String(fd.get('toTeamId'));
    const sourceType = String(fd.get('sourceType'));
    const feeM = Math.max(0, Number(fd.get('feeM') || 0));
    const forceHeadline = fd.get('forceHeadline') === 'on';

    const teamsMap = getAllTeamsMap();
    const toTeam = teamsMap[toTeamId];
    if (!toTeam) return;

    let newPlayer = null;
    let fromTeam = null;

    if (sourceType === 'custom') {
      const name = String(fd.get('playerName') || '').trim();
      const pos = String(fd.get('pos') || 'OS');
      const ovr = Math.max(60, Math.min(99, Number(fd.get('ovr') || 78)));
      const age = Math.max(16, Math.min(44, Number(fd.get('age') || 25)));
      if (!name) return;
      newPlayer = {
        id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        name,
        pos,
        ovr,
        age,
        valueM: feeM || 2.0,
        goals: 0,
        assists: 0,
        yellowCards: 0,
        redCards: 0,
      };
    } else if (sourceType === 'free') {
      const pid = String(fd.get('existingPlayerId'));
      const found = state.freeAgents.find((x) => x.id === pid);
      if (!found) return;
      state.freeAgents = state.freeAgents.filter((x) => x.id !== pid);
      newPlayer = { ...found };
    } else {
      fromTeam = teamsMap[sourceType];
      const pid = String(fd.get('existingPlayerId'));
      const found = fromTeam?.players.find((x) => x.id === pid);
      if (!found || !fromTeam) return;
      fromTeam.players = fromTeam.players.filter((x) => x.id !== pid);
      fromTeam.budgetM = Number((fromTeam.budgetM + feeM).toFixed(1));
      newPlayer = { ...found };
    }

    toTeam.players.push(newPlayer);
    toTeam.budgetM = Math.max(0, Number((toTeam.budgetM - feeM).toFixed(1)));

    const transferRec = {
      id: `tr_${Date.now()}`,
      week: state.currentWeek,
      toTeamId: toTeam.id,
      fromTeamId: fromTeam?.id || null,
      playerName: newPlayer.name,
      pos: newPlayer.pos,
      ovr: newPlayer.ovr,
      feeM,
    };
    state.transfers = [transferRec, ...(state.transfers || [])];

    if (forceHeadline || state.humanTeamIds.includes(toTeam.id) || newPlayer.ovr >= 78 || feeM >= 10) {
      ui.busy = true;
      render();
      const newsItem = await generateTransferNewsWithAI(
        transferRec,
        toTeam,
        fromTeam,
        state.humanNicks,
        cloudCfg.geminiApiKey
      );
      state.news = [
        newsItem,
        ...(state.news || []).filter((n) => n.week === state.currentWeek && !n.isPreview),
      ].slice(0, 10);
      ui.busy = false;
    }

    await persistAndSync(true);
    showToast(`${newPlayer.name} → ${toTeam.name} transferi kaydedildi.`);
    render();
    return;
  }

  if (form.id === 'human-teams-form') {
    const fd = new FormData(form);
    const chosen = [0, 1, 2, 3].map((i) => String(fd.get(`team_${i}`)));
    if (new Set(chosen).size !== 4) {
      showToast('4 farklı takım seçmelisin!', true);
      return;
    }
    const nicks = {};
    chosen.forEach((tid, idx) => {
      const nick = String(fd.get(`nick_${idx}`) || `Oyuncu ${idx + 1}`).trim();
      nicks[tid] = nick;
      const t = state.teams.find((x) => x.id === tid);
      if (t) t.manager = nick;
    });
    state.humanTeamIds = chosen;
    state.humanNicks = nicks;
    state.difficultyBias = Number(fd.get('difficultyBias') || 1.0);
    const pin = String(fd.get('adminPin') || '').trim();
    if (pin.length >= 2) state.adminPin = pin;

    ui.selectedTeamId = chosen[0];
    ui.adminTransferTeam = chosen[0];
    await persistAndSync(true);
    showToast('Takımlar ve ayarlar güncellendi.');
    render();
    return;
  }

  if (form.id === 'cloud-form') {
    const fd = new FormData(form);
    cloudCfg = {
      supabaseUrl: String(fd.get('supabaseUrl') || '').trim(),
      supabaseAnonKey: String(fd.get('supabaseAnonKey') || '').trim(),
      roomId: String(fd.get('roomId') || 'superlig-canli-main').trim(),
      geminiApiKey: String(fd.get('geminiApiKey') || '').trim(),
    };
    saveCloudConfig(cloudCfg);
    await initCloudSync();
    if (cloudCfg.supabaseUrl && cloudCfg.supabaseAnonKey) {
      await persistAndSync(true);
      showToast(cloudStatus.connected ? 'Bulut senkron bağlandı.' : 'Ayarlar kaydedildi.');
    } else {
      showToast('Ayarlar kaydedildi.');
    }
    render();
  }
});

// Boot
const isStandalone =
  window.matchMedia('(display-mode: standalone)').matches ||
  window.navigator.standalone === true;
if (!isStandalone && localStorage.getItem(A2HS_KEY) !== '1') {
  ui.modal = { type: 'a2hs' };
}
render();
initCloudSync();

return {  };
})();

})();
