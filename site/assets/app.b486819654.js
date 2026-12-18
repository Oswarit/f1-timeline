
const TRACK_REGISTRY = {
  "albert_park": {"sectorSplits": [0.3, 0.65], "name": "Albert Park Circuit", "country": "Австралия", "locality": "Мельбурн", "turns": 14, "lengthKm": 5.278, "firstGpYear": 1996, "drsZones": 4, "lapRecord": "1:19.813", "recordHolder": "Шарль Леклер", "recordTeam": "Ferrari", "recordYear": 2024, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:15.915, М. Ферстаппен (Red Bull, 2024 Q3)", "circuitType": "hybrid", "characteristics": ["ПАРКОВАЯ ТРАССА", "БЫСТРЫЕ ЭСКИ", "4 ЗОНЫ DRS", "ОЗЕРО АЛЬБЕРТ"], "seasons": [1996, 2018, 2019, 2022, 2023, 2024, 2025, 2026], "lat": -37.8497, "lon": 144.968, "elevation": {"baseMeters": 12, "deltaMeters": 6.5, "profile": [{"s": 0.0, "alt": 13.0, "turn": "T1", "slope": 0.2}, {"s": 0.15, "alt": 14.5, "turn": "T3", "slope": 0.4}, {"s": 0.35, "alt": 12.0, "turn": "T6", "slope": -0.3}, {"s": 0.55, "alt": 10.5, "turn": "T9", "slope": -0.5}, {"s": 0.75, "alt": 16.0, "turn": "T11", "slope": 0.6}, {"s": 0.9, "alt": 14.0, "turn": "T13", "slope": -0.4}, {"s": 1.0, "alt": 13.0, "turn": "T14", "slope": 0.0}]}},
  "americas": {"sectorSplits": [0.32, 0.67], "name": "Circuit of the Americas (COTA)", "country": "США", "locality": "Остин, Техас", "turns": 20, "lengthKm": 5.513, "firstGpYear": 2012, "drsZones": 2, "lapRecord": "1:36.169", "recordHolder": "Шарль Леклер", "recordTeam": "Ferrari", "recordYear": 2019, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:32.029, В. Боттас (Mercedes, 2019 Q3)", "circuitType": "permanent", "characteristics": ["КРУТОЙ ПОДЪЕМ В Т1 (+30М)", "ЗМЕЙКА ЭСОК", "МНОГОПЛАНОВАЯ ТРАЕКТОРИЯ", "ОБГОННЫЕ ЗОНЫ"], "seasons": [2012, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 30.1328, "lon": -97.6411, "elevation": {"baseMeters": 150, "deltaMeters": 40.9, "profile": [{"s": 0.0, "alt": 160.0, "turn": "Start", "slope": 3.5}, {"s": 0.05, "alt": 190.9, "turn": "T1 Apex", "slope": 11.2}, {"s": 0.15, "alt": 172.0, "turn": "T3-T5 Esses", "slope": -6.5}, {"s": 0.28, "alt": 150.0, "turn": "T11 Hairpin", "slope": -2.8}, {"s": 0.45, "alt": 155.0, "turn": "Back Straight", "slope": 0.8}, {"s": 0.65, "alt": 158.0, "turn": "T15 Stadium", "slope": 0.5}, {"s": 0.85, "alt": 163.0, "turn": "T19", "slope": 1.1}, {"s": 1.0, "alt": 160.0, "turn": "T20", "slope": -0.5}]}},
  "bahrain": {"sectorSplits": [0.32, 0.66], "name": "Bahrain International Circuit", "country": "Бахрейн", "locality": "Сахир", "turns": 15, "lengthKm": 5.412, "firstGpYear": 2004, "drsZones": 3, "lapRecord": "1:31.447", "recordHolder": "Педро де ла Роса", "recordTeam": "McLaren", "recordYear": 2005, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:27.264, Л. Хэмилтон (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["НОЧНОЙ ЭТАП", "ВЫСОКИЙ ТАКТ ИЗНОСА ШИН", "ВЕТЕР И ПЕСОК ПУСТЫНИ", "ТОРМОЖЕНИЕ В Т10"], "seasons": [2004, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025], "lat": 26.0325, "lon": 50.5106, "elevation": {"baseMeters": 7, "deltaMeters": 17.5, "profile": [{"s": 0.0, "alt": 12.0, "turn": "T1", "slope": -1.2}, {"s": 0.2, "alt": 24.5, "turn": "T4", "slope": 2.8}, {"s": 0.4, "alt": 21.0, "turn": "T8", "slope": -1.0}, {"s": 0.55, "alt": 7.0, "turn": "T10", "slope": -4.2}, {"s": 0.75, "alt": 18.0, "turn": "T13", "slope": 1.9}, {"s": 1.0, "alt": 12.0, "turn": "T15", "slope": -0.8}]}},
  "baku": {"sectorSplits": [0.28, 0.64], "name": "Baku City Circuit", "country": "Азербайджан", "locality": "Баку", "turns": 20, "lengthKm": 6.003, "firstGpYear": 2016, "drsZones": 2, "lapRecord": "1:43.009", "recordHolder": "Шарль Леклер", "recordTeam": "Ferrari", "recordYear": 2019, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:40.203, Ш. Леклер (Ferrari, 2023 Q3)", "circuitType": "street", "characteristics": ["СВЕРХДЛИННАЯ ПРЯМАЯ 2.2 КМ", "УЗКИЙ УЧАСТОК У КРЕПОСТИ (7.6М)", "НИЖЕ УРОВНЯ МОРЯ", "СКОРОСТЬ 355+ КМ/Ч"], "seasons": [2016, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 40.3725, "lon": 49.8533, "elevation": {"baseMeters": -28, "deltaMeters": 14.0, "profile": [{"s": 0.0, "alt": -28.0, "turn": "T1", "slope": 0.1}, {"s": 0.3, "alt": -26.0, "turn": "T7", "slope": 0.5}, {"s": 0.45, "alt": -14.0, "turn": "T9 Castle", "slope": 6.8}, {"s": 0.6, "alt": -18.0, "turn": "T12", "slope": -2.5}, {"s": 0.8, "alt": -28.0, "turn": "T16", "slope": -1.8}, {"s": 1.0, "alt": -28.0, "turn": "T20", "slope": 0.0}]}},
  "catalunya": {"sectorSplits": [0.31, 0.67], "name": "Circuit de Barcelona-Catalunya", "country": "Испания", "locality": "Монмело, Барселона", "turns": 14, "lengthKm": 4.657, "firstGpYear": 1991, "drsZones": 2, "lapRecord": "1:16.330", "recordHolder": "Макс Ферстаппен", "recordTeam": "Red Bull Racing", "recordYear": 2023, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:11.383, Л. Норрис (McLaren, 2024 Q3)", "circuitType": "permanent", "characteristics": ["ЭТАЛОН АЭРОДИНАМИКИ", "ТЯЖЕЛЫЙ ИЗНОС ЛЕВОЙ ПЕРЕДНЕЙ ШИНЫ", "ЗАВЕРШАЮЩИЙ СКОРОСТНОЙ ВИРАЖ", "ЗАТЯЖНОЙ Т3"], "seasons": [1991, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 41.57, "lon": 2.2611, "elevation": {"baseMeters": 125, "deltaMeters": 30.0, "profile": [{"s": 0.0, "alt": 130.0, "turn": "T1", "slope": -1.5}, {"s": 0.18, "alt": 145.0, "turn": "T3 Renault", "slope": 3.8}, {"s": 0.35, "alt": 155.0, "turn": "T7 Crest", "slope": 4.2}, {"s": 0.55, "alt": 138.0, "turn": "T10 La Caixa", "slope": -3.5}, {"s": 0.75, "alt": 125.0, "turn": "T12", "slope": -2.0}, {"s": 1.0, "alt": 130.0, "turn": "T14", "slope": 1.0}]}},
  "hockenheimring": {"sectorSplits": [0.32, 0.68], "name": "Hockenheimring", "country": "Германия", "locality": "Хоккенхайм, Баден-Вюртемберг", "turns": 17, "lengthKm": 4.574, "firstGpYear": 1970, "drsZones": 3, "lapRecord": "1:13.780", "recordHolder": "Кими Райкконен", "recordTeam": "McLaren", "recordYear": 2004, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:11.212, С. Феттель (Ferrari, 2018 Q3)", "circuitType": "permanent", "characteristics": ["СТАДИОН МОТОДРОМ", "ПАРАБОЛИКА", "ШПИЛЬКА ОСТ-КУРВЕ", "ИСТОРИЧЕСКИЙ АВТОДРОМ"], "seasons": [2016, 2018, 2019], "lat": 49.3278, "lon": 8.5658, "elevation": {"baseMeters": 102, "deltaMeters": 8.0, "profile": [{"s": 0.0, "alt": 103.0, "turn": "T1", "slope": 0.2}, {"s": 0.3, "alt": 108.0, "turn": "Parabolica", "slope": 0.5}, {"s": 0.5, "alt": 102.0, "turn": "T6 Hairpin", "slope": -0.8}, {"s": 0.75, "alt": 105.0, "turn": "T12 Motodrom", "slope": 0.4}, {"s": 1.0, "alt": 103.0, "turn": "T17", "slope": -0.2}]}},
  "hungaroring": {"sectorSplits": [0.29, 0.65], "name": "Hungaroring", "country": "Венгрия", "locality": "Модьород, Будапешт", "turns": 14, "lengthKm": 4.381, "firstGpYear": 1986, "drsZones": 2, "lapRecord": "1:16.627", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2020, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:13.447, Л. Хэмилтон (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["МОНАКО БЕЗ СТЕН", "ЕСТЕСТВЕННЫЙ АМФИТЕАТР", "МИНИМУМ ОБГОНОВ", "МАКСИМАЛЬНЫЙ ПРИЖИМ"], "seasons": [1986, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 47.5789, "lon": 19.2486, "elevation": {"baseMeters": 215, "deltaMeters": 34.0, "profile": [{"s": 0.0, "alt": 242.0, "turn": "T1", "slope": -4.5}, {"s": 0.15, "alt": 220.0, "turn": "T2", "slope": -3.2}, {"s": 0.35, "alt": 245.0, "turn": "T4 Mansell", "slope": 5.5}, {"s": 0.55, "alt": 249.0, "turn": "T7 Chicane", "slope": 1.2}, {"s": 0.75, "alt": 215.0, "turn": "T11", "slope": -4.8}, {"s": 1.0, "alt": 242.0, "turn": "T14", "slope": 3.9}]}},
  "imola": {"sectorSplits": [0.32, 0.68], "name": "Autodromo Enzo e Dino Ferrari (Imola)", "country": "Италия", "locality": "Имола, Эмилия-Романья", "turns": 19, "lengthKm": 4.909, "firstGpYear": 1980, "drsZones": 1, "lapRecord": "1:15.484", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2020, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:13.609, В. Боттас (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["СТАРЫЙ ФОРМАТ ГРАВИЯ", "ПИРАТЕЛЛА И АКВЕ МИНЕРАЛИ", "ПРОТИВ ЧАСОВОЙ СТРЕЛКИ", "ИСТОРИЧЕСКАЯ ТРАССА"], "seasons": [1980, 2020, 2021, 2022, 2024, 2025], "lat": 44.3439, "lon": 11.7167, "elevation": {"baseMeters": 45, "deltaMeters": 38.0, "profile": [{"s": 0.0, "alt": 48.0, "turn": "T1 Tamburello", "slope": 0.5}, {"s": 0.2, "alt": 58.0, "turn": "T7 Villeneuve", "slope": 2.5}, {"s": 0.35, "alt": 83.0, "turn": "T9 Piratella Crest", "slope": 6.8}, {"s": 0.5, "alt": 45.0, "turn": "T12 Acque Minerali", "slope": -8.5}, {"s": 0.7, "alt": 72.0, "turn": "T14 Variante Alta", "slope": 4.8}, {"s": 0.9, "alt": 46.0, "turn": "T18 Rivazza", "slope": -5.2}, {"s": 1.0, "alt": 48.0, "turn": "T19", "slope": 0.4}]}},
  "interlagos": {"sectorSplits": [0.28, 0.65], "name": "Autódromo José Carlos Pace (Interlagos)", "country": "Бразилия", "locality": "Сан-Паулу", "turns": 15, "lengthKm": 4.309, "firstGpYear": 1973, "drsZones": 2, "lapRecord": "1:10.540", "recordHolder": "Валттери Боттас", "recordTeam": "Mercedes", "recordYear": 2018, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:07.281, Л. Хэмилтон (Mercedes, 2018 Q3)", "circuitType": "permanent", "characteristics": ["ЭССЫ СЕННЫ", "ПРОТИВ ЧАСОВОЙ СТРЕЛКИ", "КРУТОЙ ПОДЪЕМ ЖУНСАО", "ВЫСОКАЯ ПЕРЕМЕНЧИВОСТЬ ПОГОДЫ"], "seasons": [1973, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026], "lat": -23.7036, "lon": -46.6997, "elevation": {"baseMeters": 785, "deltaMeters": 43.0, "profile": [{"s": 0.0, "alt": 820.0, "turn": "T1 Senna S", "slope": -6.5}, {"s": 0.12, "alt": 795.0, "turn": "T3 Curva do Sol", "slope": -4.0}, {"s": 0.28, "alt": 785.0, "turn": "T4 Descida do Lago", "slope": -1.2}, {"s": 0.48, "alt": 802.0, "turn": "T6 Ferradura", "slope": 3.8}, {"s": 0.7, "alt": 790.0, "turn": "T10 Bico de Pato", "slope": -2.5}, {"s": 0.85, "alt": 796.0, "turn": "T12 Junção", "slope": 7.2}, {"s": 1.0, "alt": 828.0, "turn": "Subida dos Boxes", "slope": 5.5}]}},
  "istanbul": {"sectorSplits": [0.32, 0.68], "name": "Intercity Istanbul Park", "country": "Турция", "locality": "Тузла, Стамбул", "turns": 14, "lengthKm": 5.338, "firstGpYear": 2005, "drsZones": 2, "lapRecord": "1:24.770", "recordHolder": "Хуан Пабло Монтойя", "recordTeam": "McLaren", "recordYear": 2005, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:22.798, Л. Хэмилтон (Mercedes, 2021 Q3)", "circuitType": "permanent", "characteristics": ["ЛЕГЕНДАРНЫЙ 4-АПЕКСНЫЙ Т8", "ПЕРЕПАДЫ ВЫСОТ 45М", "СКОРОСТНОЙ РЕЛЬЕФ", "ПРОТИВ ЧАСОВОЙ СТРЕЛКИ"], "seasons": [2020, 2021], "lat": 40.9517, "lon": 29.405, "elevation": {"baseMeters": 130, "deltaMeters": 45.0, "profile": [{"s": 0.0, "alt": 155.0, "turn": "T1 Plunge", "slope": -7.2}, {"s": 0.25, "alt": 135.0, "turn": "T3 Uphill", "slope": 5.4}, {"s": 0.5, "alt": 175.0, "turn": "T8 Quad Apex", "slope": 3.2}, {"s": 0.75, "alt": 130.0, "turn": "T11 Hairpin", "slope": -6.5}, {"s": 1.0, "alt": 155.0, "turn": "T14", "slope": 4.1}]}},
  "jeddah": {"sectorSplits": [0.32, 0.68], "name": "Jeddah Corniche Circuit", "country": "Саудовская Аравия", "locality": "Джидда", "turns": 27, "lengthKm": 6.174, "firstGpYear": 2021, "drsZones": 3, "lapRecord": "1:30.734", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2021, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:27.472, М. Ферстаппен (Red Bull, 2024 Q3)", "circuitType": "street", "characteristics": ["САМАЯ БЫСТРАЯ ГОРОДСКАЯ ТРАССА (250+ КМ/Ч)", "БЭНКИНГ 12° В Т13", "27 СКОРОСТНЫХ ПОВОРОТОВ", "СЛЕПЫЕ ИЗГИБЫ"], "seasons": [2021, 2022, 2023, 2024, 2025], "lat": 21.6319, "lon": 39.1044, "elevation": {"baseMeters": 12, "deltaMeters": 5.5, "profile": [{"s": 0.0, "alt": 13.0, "turn": "T1", "slope": 0.1}, {"s": 0.25, "alt": 15.5, "turn": "T8", "slope": 0.4}, {"s": 0.45, "alt": 17.5, "turn": "T13 Banked", "slope": 0.8}, {"s": 0.7, "alt": 14.0, "turn": "T22", "slope": -0.5}, {"s": 1.0, "alt": 13.0, "turn": "T27", "slope": -0.2}]}},
  "losail": {"sectorSplits": [0.32, 0.66], "name": "Lusail International Circuit", "country": "Катар", "locality": "Лусаил, Доха", "turns": 16, "lengthKm": 5.419, "firstGpYear": 2021, "drsZones": 1, "lapRecord": "1:23.196", "recordHolder": "Макс Ферстаппен", "recordTeam": "Red Bull Racing", "recordYear": 2023, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:20.520, М. Ферстаппен (Red Bull, 2024 Q3)", "circuitType": "permanent", "characteristics": ["СВЕРХВЫСОКИЕ БОКОВЫЕ ПЕРЕГРУЗКИ", "СКОРОСТНАЯ ПЛАВНАЯ СВЯЗКА Т12-Т14", "НОЧНОЙ ЭТАП ПОД СОФИТАМИ", "ЛИМИТЫ СТИНТОВ ШИН"], "seasons": [2021, 2023, 2024, 2025, 2026], "lat": 25.49, "lon": 51.4542, "elevation": {"baseMeters": 14, "deltaMeters": 8.0, "profile": [{"s": 0.0, "alt": 15.0, "turn": "T1", "slope": -0.4}, {"s": 0.25, "alt": 21.0, "turn": "T4", "slope": 1.2}, {"s": 0.5, "alt": 14.0, "turn": "T9", "slope": -1.5}, {"s": 0.75, "alt": 22.0, "turn": "T13 Triple", "slope": 1.8}, {"s": 1.0, "alt": 15.0, "turn": "T16", "slope": -0.9}]}},
  "madring": {"sectorSplits": [0.32, 0.68], "name": "IFEMA Madrid Circuit", "country": "Испания", "locality": "Мадрид (IFEMA / Valdebebas)", "turns": 20, "lengthKm": 5.474, "firstGpYear": 2026, "drsZones": 2, "lapRecord": "н/д", "recordHolder": "н/д", "recordTeam": "н/д", "recordYear": null, "recordSession": "н/д", "lapRecordProvenance": "UNAVAILABLE", "allTimeRecord": "н/д", "allTimeRecordProvenance": "UNAVAILABLE", "circuitType": "hybrid", "characteristics": ["НОВЫЙ ЭТАП 2026 ГОДА", "ПРОЕЗД ЧЕРЕЗ ПАВИЛЬОНЫ ВЫСТАВКИ", "БЭНКИНГ НА ВАЛЬДЕБЕБАС", "ВЫСОКОСКОРОСТНОЙ ТОННЕЛЬ"], "seasons": [2026], "lat": 40.4653, "lon": -3.6153, "elevation": {"baseMeters": 660, "deltaMeters": 22.0, "profile": [{"s": 0.0, "alt": 665.0, "turn": "T1 IFEMA", "slope": 0.8}, {"s": 0.3, "alt": 682.0, "turn": "Valdebebas Crest", "slope": 3.4}, {"s": 0.6, "alt": 660.0, "turn": "Tunnel Plunge", "slope": -4.2}, {"s": 0.85, "alt": 670.0, "turn": "Stadium Curve", "slope": 1.5}, {"s": 1.0, "alt": 665.0, "turn": "T20", "slope": -0.6}]}},
  "marina_bay": {"sectorSplits": [0.32, 0.67], "name": "Marina Bay Street Circuit", "country": "Сингапур", "locality": "Марина-Бэй", "turns": 19, "lengthKm": 4.94, "firstGpYear": 2008, "drsZones": 4, "lapRecord": "1:34.486", "recordHolder": "Даниэль Риккардо", "recordTeam": "RB", "recordYear": 2024, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:29.525, Л. Норрис (McLaren, 2024 Q3)", "circuitType": "street", "characteristics": ["САМАЯ ФИЗИЧЕСКИ ТЯЖЕЛАЯ ГОНКА КАЛЕНДАРЯ", "ТРОПИЧЕСКАЯ ЖАРА И ВЛАЖНОСТЬ", "100% ВЕРОЯТНОСТЬ SAFETY CAR", "МОСТ АНДЕРСОНА"], "seasons": [2008, 2018, 2019, 2022, 2023, 2024, 2025, 2026], "lat": 1.2914, "lon": 103.864, "elevation": {"baseMeters": 15, "deltaMeters": 7.0, "profile": [{"s": 0.0, "alt": 16.0, "turn": "T1 Sheares", "slope": 0.2}, {"s": 0.25, "alt": 18.0, "turn": "T7 Memorial", "slope": 0.4}, {"s": 0.45, "alt": 22.0, "turn": "T11 Anderson Bridge", "slope": 1.5}, {"s": 0.7, "alt": 15.0, "turn": "T14 Raffles", "slope": -1.2}, {"s": 1.0, "alt": 16.0, "turn": "T19", "slope": 0.1}]}},
  "miami": {"sectorSplits": [0.3, 0.65], "name": "Miami International Autodrome", "country": "США", "locality": "Майами-Гарденс, Флорида", "turns": 19, "lengthKm": 5.412, "firstGpYear": 2022, "drsZones": 3, "lapRecord": "1:29.708", "recordHolder": "Макс Ферстаппен", "recordTeam": "Red Bull Racing", "recordYear": 2023, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:26.841, М. Ферстаппен (Red Bull, 2023 Q2)", "circuitType": "hybrid", "characteristics": ["ВОКРУГ СТАДИОНА HARD ROCK", "УЗКАЯ ШИКАНА ПОД ЭСТАКАДОЙ Т14-15", "ПРЯМАЯ 1.3 КМ", "ВЫСОКИЕ ТЕМПЕРАТУРЫ АСФАЛЬТА"], "seasons": [2022, 2023, 2024, 2025, 2026], "lat": 25.9581, "lon": -80.2389, "elevation": {"baseMeters": 4, "deltaMeters": 5.0, "profile": [{"s": 0.0, "alt": 5.0, "turn": "T1", "slope": 0.1}, {"s": 0.35, "alt": 7.0, "turn": "T8", "slope": 0.3}, {"s": 0.65, "alt": 9.0, "turn": "T14 Overpass Climb", "slope": 2.2}, {"s": 0.85, "alt": 4.0, "turn": "T17 Hairpin", "slope": -1.4}, {"s": 1.0, "alt": 5.0, "turn": "T19", "slope": 0.1}]}},
  "monaco": {"sectorSplits": [0.34, 0.68], "name": "Circuit de Monaco", "country": "Монако", "locality": "Монте-Карло / Ла-Кондамин", "turns": 19, "lengthKm": 3.337, "firstGpYear": 1950, "drsZones": 1, "lapRecord": "1:12.909", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2021, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:10.166, Л. Хэмилтон (Mercedes, 2019 Q3)", "circuitType": "street", "characteristics": ["ЖЕМЧУЖИНА ТРОЙНОЙ КОРОНЫ", "ПОДЪЕМ БО-РИВАЖ", "ШПИЛЬКА ФЭРМОНТ (САМЫЙ МЕДЛЕННЫЙ ПОВОРОТ F1 - 45 КМ/Ч)", "СКОРОСТНОЙ БАССЕЙН"], "seasons": [1950, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 43.7347, "lon": 7.4206, "elevation": {"baseMeters": 20, "deltaMeters": 42.0, "profile": [{"s": 0.0, "alt": 24.0, "turn": "Start", "slope": -1.5}, {"s": 0.06, "alt": 20.0, "turn": "T1 Sainte Dévote", "slope": 0.5}, {"s": 0.18, "alt": 55.0, "turn": "T2 Beau Rivage", "slope": 8.5}, {"s": 0.25, "alt": 62.0, "turn": "T4 Casino Square", "slope": 2.0}, {"s": 0.38, "alt": 40.0, "turn": "T5 Mirabeau Haute", "slope": -7.5}, {"s": 0.45, "alt": 28.0, "turn": "T6 Fairmont Hairpin", "slope": -8.2}, {"s": 0.55, "alt": 20.0, "turn": "T8 Portier", "slope": -4.0}, {"s": 0.68, "alt": 22.0, "turn": "T9 Tunnel Exit", "slope": 1.2}, {"s": 0.85, "alt": 21.0, "turn": "T13 Louis Chiron", "slope": 0.0}, {"s": 0.95, "alt": 23.0, "turn": "T17 Rascasse", "slope": 1.0}, {"s": 1.0, "alt": 24.0, "turn": "T19 Antony Noghès", "slope": 0.5}]}},
  "monza": {"sectorSplits": [0.29, 0.67], "name": "Autodromo Nazionale Monza", "country": "Италия", "locality": "Монца, Ломбардия", "turns": 11, "lengthKm": 5.793, "firstGpYear": 1950, "drsZones": 2, "lapRecord": "1:21.046", "recordHolder": "Рубенс Баррикелло", "recordTeam": "Ferrari", "recordYear": 2004, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:18.887, Л. Хэмилтон (Mercedes, 2020 Q3 - Средняя 264.36 км/ч)", "circuitType": "permanent", "characteristics": ["ХРАМ СКОРОСТИ", "ПАРАБОЛИКА АЛЬБОРЕТО", "ВАРИАНТЕ АСКАРИ", "МИНИМАЛЬНЫЙ ПРИЖИМ MONZA-SPEC"], "seasons": [1950, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 45.6156, "lon": 9.2811, "elevation": {"baseMeters": 185, "deltaMeters": 12.0, "profile": [{"s": 0.0, "alt": 186.0, "turn": "T1 Rettifilo", "slope": -0.8}, {"s": 0.25, "alt": 189.0, "turn": "Curva Grande", "slope": 0.5}, {"s": 0.4, "alt": 184.0, "turn": "Variante della Roggia", "slope": -1.2}, {"s": 0.55, "alt": 197.0, "turn": "Lesmo 1 & 2", "slope": 2.5}, {"s": 0.75, "alt": 187.0, "turn": "Variante Ascari", "slope": -1.8}, {"s": 1.0, "alt": 186.0, "turn": "Curva Parabolica", "slope": 0.0}]}},
  "mugello": {"sectorSplits": [0.32, 0.68], "name": "Autodromo Internazionale del Mugello", "country": "Италия", "locality": "Скарперия, Тоскана", "turns": 15, "lengthKm": 5.245, "firstGpYear": 2020, "drsZones": 1, "lapRecord": "1:18.833", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2020, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:15.144, Л. Хэмилтон (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["СКОРОСТНЫЕ СВЯЗКИ АРРАББИАТА 1 И 2", "ТОСКАНСКИЙ РЕЛЬЕФ", "СВЕРХВЫСОКИЕ БОКОВЫЕ G-LOADS"], "seasons": [2020], "lat": 43.9975, "lon": 11.3719, "elevation": {"baseMeters": 280, "deltaMeters": 41.0, "profile": [{"s": 0.0, "alt": 288.0, "turn": "T1 San Donato", "slope": -4.2}, {"s": 0.25, "alt": 315.0, "turn": "T4 Materassi", "slope": 4.5}, {"s": 0.5, "alt": 321.0, "turn": "T8-T9 Arrabbiata", "slope": 5.8}, {"s": 0.75, "alt": 285.0, "turn": "T12 Correntaio", "slope": -6.2}, {"s": 1.0, "alt": 288.0, "turn": "T15 Bucine", "slope": 1.1}]}},
  "nurburgring": {"sectorSplits": [0.32, 0.68], "name": "Nürburgring (GP-Strecke)", "country": "Германия", "locality": "Нюрбург, Рейнланд-Пфальц", "turns": 15, "lengthKm": 5.148, "firstGpYear": 1951, "drsZones": 2, "lapRecord": "1:28.139", "recordHolder": "Макс Ферстаппен", "recordTeam": "Red Bull Racing", "recordYear": 2020, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:25.269, В. Боттас (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["ГОРЫ АЙФЕЛЬ", "ШИКАНА ФЕТТЕЛЯ", "РЕЗКАЯ СМЕНА ПОГОДЫ", "ИСТОРИЧЕСКИЙ АВТОДРОМ"], "seasons": [2020], "lat": 50.3356, "lon": 6.9475, "elevation": {"baseMeters": 610, "deltaMeters": 56.0, "profile": [{"s": 0.0, "alt": 625.0, "turn": "T1 Castrol S", "slope": -4.5}, {"s": 0.2, "alt": 612.0, "turn": "T4 Mercedes Arena", "slope": -2.1}, {"s": 0.4, "alt": 666.0, "turn": "T7 Dunlop Kehre", "slope": 7.2}, {"s": 0.65, "alt": 648.0, "turn": "T10 Schumacher S", "slope": -2.8}, {"s": 1.0, "alt": 625.0, "turn": "T15", "slope": -1.5}]}},
  "portimao": {"sectorSplits": [0.32, 0.68], "name": "Autódromo Internacional do Algarve (Portimão)", "country": "Португалия", "locality": "Портиман, Алгарве", "turns": 15, "lengthKm": 4.653, "firstGpYear": 2020, "drsZones": 2, "lapRecord": "1:18.750", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2020, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:16.466, В. Боттас (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["АМЕРИКАНСКИЕ ГОРКИ", "СЛЕПЫЕ ВЕРШИНЫ И СПУСКИ", "КРУТОЙ ПОВОРОТ ГАЛП", "АТЛАНТИЧЕСКИЙ ВЕТЕР"], "seasons": [2020, 2021], "lat": 37.227, "lon": -8.6267, "elevation": {"baseMeters": 110, "deltaMeters": 38.0, "profile": [{"s": 0.0, "alt": 132.0, "turn": "T1 Primeira", "slope": -6.8}, {"s": 0.25, "alt": 148.0, "turn": "T4 Blind Crest", "slope": 7.5}, {"s": 0.5, "alt": 112.0, "turn": "T8 Hairpin Dip", "slope": -8.2}, {"s": 0.75, "alt": 142.0, "turn": "T11 Crest", "slope": 6.5}, {"s": 1.0, "alt": 132.0, "turn": "T15 Galp", "slope": -3.0}]}},
  "red_bull_ring": {"sectorSplits": [0.27, 0.63], "name": "Red Bull Ring", "country": "Австрия", "locality": "Шпильберг, Штирия", "turns": 10, "lengthKm": 4.318, "firstGpYear": 1970, "drsZones": 3, "lapRecord": "1:05.619", "recordHolder": "Карлос Сайнс", "recordTeam": "McLaren", "recordYear": 2020, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:02.939, В. Боттас (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["САМЫЙ КОРОТКИЙ КРУГ ПО ВРЕМЕНИ (63-65 СЕК)", "КРУТОЙ ПОДЪЕМ В Т3", "3 ПОДРЯД ЗОНЫ DRS", "АЛЬПИЙСКИЙ РЕЛЬЕФ (+65М)"], "seasons": [1970, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 47.2197, "lon": 14.7647, "elevation": {"baseMeters": 678, "deltaMeters": 65.5, "profile": [{"s": 0.0, "alt": 680.0, "turn": "Start", "slope": 1.5}, {"s": 0.12, "alt": 705.0, "turn": "T1 Niki Lauda", "slope": 5.8}, {"s": 0.26, "alt": 743.5, "turn": "T3 Remus Summit", "slope": 9.2}, {"s": 0.42, "alt": 700.0, "turn": "T4 Schlossgold Plunge", "slope": -8.5}, {"s": 0.6, "alt": 690.0, "turn": "T6 Rauch", "slope": -3.2}, {"s": 0.82, "alt": 684.0, "turn": "T9 Jochen Rindt", "slope": -1.8}, {"s": 1.0, "alt": 680.0, "turn": "T10", "slope": -0.8}]}},
  "ricard": {"sectorSplits": [0.32, 0.68], "name": "Circuit Paul Ricard", "country": "Франция", "locality": "Ле-Кастелле, Прованс", "turns": 15, "lengthKm": 5.842, "firstGpYear": 1971, "drsZones": 2, "lapRecord": "1:32.740", "recordHolder": "Себастьян Феттель", "recordTeam": "Ferrari", "recordYear": 2019, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:28.319, Л. Хэмилтон (Mercedes, 2019 Q3)", "circuitType": "permanent", "characteristics": ["ПРЯМАЯ МИСТРАЛЬ 1.8 КМ", "СКОРОСТНОЙ ВИРАЖ СИНЬ (300+ КМ/Ч)", "СИНИЕ И КРАСНЫЕ ЗОНЫ БЕЗОПАСНОСТИ"], "seasons": [2018, 2019, 2021, 2022], "lat": 43.2506, "lon": 5.7917, "elevation": {"baseMeters": 415, "deltaMeters": 15.0, "profile": [{"s": 0.0, "alt": 420.0, "turn": "T1", "slope": 0.3}, {"s": 0.35, "alt": 430.0, "turn": "Mistral Straight", "slope": 0.6}, {"s": 0.55, "alt": 424.0, "turn": "Chicane", "slope": -0.5}, {"s": 0.7, "alt": 428.0, "turn": "Signes Curve", "slope": 0.2}, {"s": 1.0, "alt": 420.0, "turn": "T15", "slope": -0.4}]}},
  "rodriguez": {"sectorSplits": [0.31, 0.66], "name": "Autódromo Hermanos Rodríguez", "country": "Мексика", "locality": "Мехико", "turns": 17, "lengthKm": 4.304, "firstGpYear": 1963, "drsZones": 3, "lapRecord": "1:17.774", "recordHolder": "Валттери Боттас", "recordTeam": "Mercedes", "recordYear": 2021, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:14.758, М. Ферстаппен (Red Bull, 2019 Q3)", "circuitType": "permanent", "characteristics": ["ВЫСОТА 2285М НАД УРОВНЕМ МОРЯ", "РАЗРЕЖЕННЫЙ ВОЗДУХ (НА 20% МЕНЬШЕ КИСЛОРОДА)", "СТАДИОН ФОРО СОЛЬ", "МАКСИМАЛЬНАЯ СКОРОСТЬ 360 КМ/Ч"], "seasons": [1963, 2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 19.4042, "lon": -99.0907, "elevation": {"baseMeters": 2285, "deltaMeters": 6.0, "profile": [{"s": 0.0, "alt": 2286.0, "turn": "T1", "slope": 0.1}, {"s": 0.3, "alt": 2289.0, "turn": "T4 Esses", "slope": 0.3}, {"s": 0.65, "alt": 2287.0, "turn": "Lake Esses", "slope": -0.2}, {"s": 0.85, "alt": 2291.0, "turn": "Foro Sol Stadium", "slope": 0.4}, {"s": 1.0, "alt": 2286.0, "turn": "T17 Peraltada Exit", "slope": -0.3}]}},
  "sepang": {"sectorSplits": [0.32, 0.68], "name": "Sepang International Circuit", "country": "Малайзия", "locality": "Сепанг, Селангор", "turns": 15, "lengthKm": 5.543, "firstGpYear": 1999, "drsZones": 2, "lapRecord": "1:34.080", "recordHolder": "Себастьян Феттель", "recordTeam": "Ferrari", "recordYear": 2017, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:30.076, Л. Хэмилтон (Mercedes, 2017 Q3)", "circuitType": "permanent", "characteristics": ["ТРОПИЧЕСКИЕ ЛИВНИ", "ШИРОКИЕ ТРАЕКТОРИИ ТИЛЬКЕ", "ДВЕ ПАРАЛЛЕЛЬНЫЕ ПРЯМЫЕ", "ЗАТЯЖНЫЕ ВИРАЖИ Т5-Т6"], "seasons": [1999, 2017, 2026], "lat": 2.7608, "lon": 101.738, "elevation": {"baseMeters": 38, "deltaMeters": 18.0, "profile": [{"s": 0.0, "alt": 42.0, "turn": "T1", "slope": -1.8}, {"s": 0.25, "alt": 56.0, "turn": "T5 Uphill Sweep", "slope": 3.8}, {"s": 0.5, "alt": 39.0, "turn": "T9 Hairpin Dip", "slope": -4.2}, {"s": 0.75, "alt": 48.0, "turn": "T13", "slope": 2.1}, {"s": 1.0, "alt": 42.0, "turn": "T15 Final Hairpin", "slope": -1.2}]}},
  "shanghai": {"sectorSplits": [0.3, 0.68], "name": "Shanghai International Circuit", "country": "Китай", "locality": "Цзядин, Шанхай", "turns": 16, "lengthKm": 5.451, "firstGpYear": 2004, "drsZones": 2, "lapRecord": "1:32.238", "recordHolder": "Михаэль Шумахер", "recordTeam": "Ferrari", "recordYear": 2004, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:31.095, С. Феттель (Ferrari, 2018 Q3)", "circuitType": "permanent", "characteristics": ["ФОРМА ИЕРОГЛИФА «ШАН» (上)", "СПИРАЛЬНЫЙ ПОВОРОТ-УЛИТКА 270° Т1-Т3", "СВЕРХДЛИННАЯ ОБРАТНАЯ ПРЯМАЯ 1.2 КМ", "УНИКАЛЬНЫЙ Т13 С БЭНКИНГОМ"], "seasons": [2004, 2018, 2019, 2024, 2025, 2026], "lat": 31.3389, "lon": 121.22, "elevation": {"baseMeters": 10, "deltaMeters": 12.0, "profile": [{"s": 0.0, "alt": 14.0, "turn": "T1 Snail Entry", "slope": 0.8}, {"s": 0.15, "alt": 22.0, "turn": "T2-T3 Spiral Peak", "slope": 2.4}, {"s": 0.35, "alt": 11.0, "turn": "T6 Hairpin", "slope": -2.8}, {"s": 0.65, "alt": 18.0, "turn": "T11-T13 Banked", "slope": 1.5}, {"s": 0.88, "alt": 10.0, "turn": "T14 Hairpin Dip", "slope": -1.9}, {"s": 1.0, "alt": 14.0, "turn": "T16", "slope": 0.5}]}},
  "silverstone": {"sectorSplits": [0.28, 0.63], "name": "Silverstone Circuit", "country": "Великобритания", "locality": "Сильверстоун, Нортгемптоншир", "turns": 18, "lengthKm": 5.891, "firstGpYear": 1950, "drsZones": 2, "lapRecord": "1:27.097", "recordHolder": "Макс Ферстаппен", "recordTeam": "Red Bull Racing", "recordYear": 2020, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:24.303, Л. Хэмилтон (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["РОДИНА ЧЕМПИОНАТА F1 (13 МАЯ 1950)", "СВЯЗКА МАГГОТС-БЕККЕТТС-ЧЭПЕЛ", "КОПС (290 КМ/Ч НА 8-Й ПЕРЕДАЧЕ)", "НЕПРЕДСКАЗУЕМЫЙ БРИТАНСКИЙ ВЕТЕР"], "seasons": [1950, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 52.0786, "lon": -1.0169, "elevation": {"baseMeters": 152, "deltaMeters": 11.5, "profile": [{"s": 0.0, "alt": 155.0, "turn": "T1 Abbey", "slope": -0.5}, {"s": 0.15, "alt": 153.0, "turn": "T3 Village", "slope": -0.8}, {"s": 0.35, "alt": 160.0, "turn": "T7 Brooklands", "slope": 1.4}, {"s": 0.52, "alt": 163.5, "turn": "T9 Copse Crest", "slope": 1.8}, {"s": 0.68, "alt": 156.0, "turn": "Maggotts/Becketts", "slope": -1.9}, {"s": 0.85, "alt": 154.0, "turn": "T15 Stowe", "slope": -0.4}, {"s": 1.0, "alt": 155.0, "turn": "T18 Club", "slope": 0.2}]}},
  "sochi": {"sectorSplits": [0.32, 0.68], "name": "Sochi Autodrom", "country": "Россия", "locality": "Сириус / Сочи", "turns": 18, "lengthKm": 5.848, "firstGpYear": 2014, "drsZones": 2, "lapRecord": "1:35.761", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2019, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:31.304, Л. Хэмилтон (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["ОЛИМПИЙСКИЙ ПАРК", "ЗАТЯЖНОЙ ЛЕВЫЙ ВИРАЖ Т3 (ВОКРУГ МЕДАЛЬНОЙ ПЛОЩАДИ)", "МНОГОЧИСЛЕННЫЕ 90° ПОВОРОТЫ", "ГЛАДКИЙ АСФАЛЬТ"], "seasons": [2016, 2017, 2018, 2019, 2020, 2021], "lat": 43.4057, "lon": 39.9578, "elevation": {"baseMeters": 18, "deltaMeters": 4.0, "profile": [{"s": 0.0, "alt": 19.0, "turn": "T1", "slope": 0.1}, {"s": 0.2, "alt": 21.0, "turn": "T3 Omega", "slope": 0.3}, {"s": 0.55, "alt": 18.0, "turn": "T7", "slope": -0.2}, {"s": 0.8, "alt": 22.0, "turn": "T13", "slope": 0.4}, {"s": 1.0, "alt": 19.0, "turn": "T18", "slope": -0.2}]}},
  "spa": {"sectorSplits": [0.31, 0.66], "name": "Circuit de Spa-Francorchamps", "country": "Бельгия", "locality": "Спа-Франкоршам, Арденны", "turns": 19, "lengthKm": 7.004, "firstGpYear": 1950, "drsZones": 2, "lapRecord": "1:44.701", "recordHolder": "Серхио Перес", "recordTeam": "Red Bull Racing", "recordYear": 2024, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:41.252, Л. Хэмилтон (Mercedes, 2020 Q3)", "circuitType": "permanent", "characteristics": ["САМАЯ ДЛИННАЯ ТРАССА КАЛЕНДАРЯ (7.004 КМ)", "О РУЖ И РАДИЙОН (ПОДЪЕМ 17% / 35М)", "ПЕРЕПАД ВЫСОТ 102М", "МИКРОКЛИМАТ АРДЕННСКОГО ЛЕСА"], "seasons": [1950, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 50.4372, "lon": 5.9714, "elevation": {"baseMeters": 370, "deltaMeters": 102.2, "profile": [{"s": 0.0, "alt": 395.0, "turn": "Start / Finish", "slope": -2.1}, {"s": 0.05, "alt": 378.0, "turn": "T1 La Source Hairpin", "slope": -3.5}, {"s": 0.1, "alt": 388.0, "turn": "T2 Eau Rouge Dip", "slope": 6.8}, {"s": 0.14, "alt": 418.0, "turn": "T3-T4 Raidillon Summit", "slope": 16.5}, {"s": 0.28, "alt": 472.2, "turn": "T5-T6 Les Combes Crest", "slope": 5.2}, {"s": 0.38, "alt": 445.0, "turn": "T8 Malmedy / Rivage", "slope": -4.8}, {"s": 0.52, "alt": 410.0, "turn": "T11 Pouhon Downhill", "slope": -6.2}, {"s": 0.68, "alt": 385.0, "turn": "T14 Stavelot", "slope": -3.5}, {"s": 0.88, "alt": 370.0, "turn": "T16 Blanchimont Dip", "slope": -1.8}, {"s": 0.96, "alt": 388.0, "turn": "T18 Bus Stop Chicane", "slope": 4.5}, {"s": 1.0, "alt": 395.0, "turn": "Straight", "slope": 1.8}]}},
  "suzuka": {"sectorSplits": [0.33, 0.68], "name": "Suzuka International Racing Course", "country": "Япония", "locality": "Судзука, префектура Миэ", "turns": 18, "lengthKm": 5.807, "firstGpYear": 1987, "drsZones": 1, "lapRecord": "1:30.983", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2019, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:27.064, С. Феттель (Ferrari, 2019 Q3)", "circuitType": "permanent", "characteristics": ["ЕДИНСТВЕННАЯ ТРАССА F1 В ФОРМЕ ВОСЬМЕРКИ (МОСТ И ТОННЕЛЬ)", "СВЯЗКА ПЕРВОГО СЕКТОРА S-CURVES", "ЛЕГЕНДАРНЫЙ 130R (310 КМ/Ч)", "СПОН-КУРВ"], "seasons": [1987, 2018, 2019, 2022, 2023, 2024, 2025, 2026], "lat": 34.8431, "lon": 136.541, "elevation": {"baseMeters": 45, "deltaMeters": 40.4, "profile": [{"s": 0.0, "alt": 52.0, "turn": "T1 First Corner", "slope": -1.5}, {"s": 0.18, "alt": 78.0, "turn": "T3-T6 S-Curves", "slope": 6.8}, {"s": 0.3, "alt": 85.4, "turn": "T7 Dunlop Curve Crest", "slope": 4.2}, {"s": 0.45, "alt": 58.0, "turn": "T11 Hairpin", "slope": -7.5}, {"s": 0.6, "alt": 45.0, "turn": "Crossover Underpass", "slope": -3.2}, {"s": 0.72, "alt": 72.0, "turn": "T13 Spoon Curve", "slope": 5.8}, {"s": 0.84, "alt": 62.0, "turn": "130R High Speed", "slope": -2.4}, {"s": 0.92, "alt": 56.0, "turn": "Casio Triangle Chicane", "slope": -1.5}, {"s": 1.0, "alt": 52.0, "turn": "Main Straight", "slope": -0.8}]}},
  "vegas": {"sectorSplits": [0.32, 0.68], "name": "Las Vegas Strip Circuit", "country": "США", "locality": "Лас-Вегас, Невада", "turns": 17, "lengthKm": 6.201, "firstGpYear": 2023, "drsZones": 2, "lapRecord": "1:35.490", "recordHolder": "Оскар Пиастри", "recordTeam": "McLaren", "recordYear": 2023, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:32.726, Ш. Леклер (Ferrari, 2023 Q3)", "circuitType": "street", "characteristics": ["БУЛЬВАР СТРИП (ПРЯМАЯ 1.9 КМ, СКОРОСТЬ 350+ КМ/Ч)", "НОЧНОЙ ЭТАП ПРИ ТЕМПЕРАТУРЕ +10°C", "СФЕРА LAS VEGAS", "НИЗКИЙ УРОВЕНЬ ПРИЖИМА"], "seasons": [2023, 2024, 2025, 2026], "lat": 36.1147, "lon": -115.173, "elevation": {"baseMeters": 610, "deltaMeters": 8.0, "profile": [{"s": 0.0, "alt": 614.0, "turn": "T1 Harmon", "slope": 0.1}, {"s": 0.25, "alt": 618.0, "turn": "Sphere T5-T9", "slope": 0.5}, {"s": 0.55, "alt": 612.0, "turn": "The Strip Straight", "slope": -0.4}, {"s": 0.8, "alt": 610.0, "turn": "T14 Chicane", "slope": -0.3}, {"s": 1.0, "alt": 614.0, "turn": "T17", "slope": 0.3}]}},
  "villeneuve": {"sectorSplits": [0.3, 0.66], "name": "Circuit Gilles Villeneuve", "country": "Канада", "locality": "Монреаль, Квебек", "turns": 14, "lengthKm": 4.361, "firstGpYear": 1978, "drsZones": 2, "lapRecord": "1:13.078", "recordHolder": "Валттери Боттас", "recordTeam": "Mercedes", "recordYear": 2019, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:10.240, С. Феттель (Ferrari, 2019 Q3)", "circuitType": "hybrid", "characteristics": ["СТЕНА ЧЕМПИОНОВ (WALL OF CHAMPIONS)", "ОСТРОВ НОТР-ДАМ", "ЭКСТРЕМАЛЬНЫЕ ТОРМОЖЕНИЯ", "ШИКАНО-ПРЯМОЙ РИТМ"], "seasons": [1978, 2018, 2019, 2022, 2023, 2024, 2025, 2026], "lat": 45.5, "lon": -73.5228, "elevation": {"baseMeters": 14, "deltaMeters": 5.0, "profile": [{"s": 0.0, "alt": 15.0, "turn": "T1-T2 Senna", "slope": -0.2}, {"s": 0.25, "alt": 17.5, "turn": "T6-T7", "slope": 0.6}, {"s": 0.55, "alt": 19.0, "turn": "T10 Hairpin", "slope": 0.4}, {"s": 0.8, "alt": 14.0, "turn": "Droit du Casino", "slope": -0.8}, {"s": 1.0, "alt": 15.0, "turn": "Wall of Champions", "slope": 0.2}]}},
  "yas_marina": {"sectorSplits": [0.33, 0.68], "name": "Yas Marina Circuit", "country": "ОАЭ", "locality": "Абу-Даби, остров Яс", "turns": 16, "lengthKm": 5.281, "firstGpYear": 2009, "drsZones": 2, "lapRecord": "1:26.103", "recordHolder": "Макс Ферстаппен", "recordTeam": "Red Bull Racing", "recordYear": 2021, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:22.109, М. Ферстаппен (Red Bull, 2021 Q3)", "circuitType": "permanent", "characteristics": ["ФИНАЛ СЕЗОНА НА ЗАКАТЕ (ДЕНЬ-НОЧЬ)", "ОТЕЛЬ W ABU DHABI", "СКОРОСТНАЯ ШПИЛЬКА Т5 С БЭНКИНГОМ", "ВЫЕЗД С ПИТ-ЛЕЙН ЧЕРЕЗ ТОННЕЛЬ"], "seasons": [2009, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 24.4672, "lon": 54.6031, "elevation": {"baseMeters": 8, "deltaMeters": 9.0, "profile": [{"s": 0.0, "alt": 10.0, "turn": "T1", "slope": 0.2}, {"s": 0.25, "alt": 17.0, "turn": "T5 Banked Hairpin", "slope": 1.8}, {"s": 0.5, "alt": 9.0, "turn": "T6-T7 Chicanes", "slope": -1.5}, {"s": 0.75, "alt": 14.0, "turn": "T9 Hotel Marina", "slope": 0.8}, {"s": 1.0, "alt": 10.0, "turn": "T16 Final Turn", "slope": -0.6}]}},
  "zandvoort": {"sectorSplits": [0.31, 0.65], "name": "Circuit Zandvoort", "country": "Нидерланды", "locality": "Зандворт, Северная Голландия", "turns": 14, "lengthKm": 4.259, "firstGpYear": 1952, "drsZones": 2, "lapRecord": "1:11.097", "recordHolder": "Льюис Хэмилтон", "recordTeam": "Mercedes", "recordYear": 2021, "recordSession": "Гонка (Race Lap)", "allTimeRecord": "1:08.885, М. Ферстаппен (Red Bull, 2021 Q3)", "circuitType": "permanent", "characteristics": ["БЭНКИНГ 18° (БОЛЬШЕ ЧЕМ В ИНДИАНАПОЛИСЕ!)", "ПЕСЧАНЫЕ ДЮНЫ СЕВЕРНОГО МОРЯ", "ОЛДСКУЛЬНЫЙ ХАРАКТЕР БЕЗ ПРАВА НА ОШИБКУ", "ТАРЗАН-КУРВЕ"], "seasons": [1952, 2021, 2022, 2023, 2024, 2025, 2026], "lat": 52.3888, "lon": 4.5409, "elevation": {"baseMeters": 15, "deltaMeters": 15.0, "profile": [{"s": 0.0, "alt": 16.0, "turn": "T1 Tarzan", "slope": 0.2}, {"s": 0.18, "alt": 27.0, "turn": "T3 Hugenholtz Banked", "slope": 4.5}, {"s": 0.4, "alt": 30.0, "turn": "T7 Scheivlak Dunes", "slope": 3.2}, {"s": 0.65, "alt": 15.0, "turn": "T10 Arena Dip", "slope": -4.8}, {"s": 0.88, "alt": 22.0, "turn": "T14 Arie Luyendyk 18°", "slope": 2.1}, {"s": 1.0, "alt": 16.0, "turn": "Main Straight", "slope": -1.0}]}},
};

const TRACK_ALIASES = {
  "melbourne": "albert_park",
  "austin": "americas",
  "cota": "americas",
  "sakhir": "bahrain",
  "barcelona": "catalunya",
  "catalonia": "catalunya",
  "montmelo": "catalunya",
  "hockenheim": "hockenheimring",
  "budapest": "hungaroring",
  "mogyorod": "hungaroring",
  "interlagos": "interlagos",
  "sao_paulo": "interlagos",
  "saopaulo": "interlagos",
  "jose_carlos_pace": "interlagos",
  "istanbul_park": "istanbul",
  "losail": "losail",
  "lusail": "losail",
  "doha": "losail",
  "madrid": "madring",
  "ifema": "madring",
  "singapore": "marina_bay",
  "monte_carlo": "monaco",
  "montecarlo": "monaco",
  "monza": "monza",
  "spielberg": "red_bull_ring",
  "red-bull-ring": "red_bull_ring",
  "austria": "red_bull_ring",
  "oesterreichring": "red_bull_ring",
  "paul_ricard": "ricard",
  "le_castellet": "ricard",
  "castellet": "ricard",
  "mexico": "rodriguez",
  "mexico_city": "rodriguez",
  "hermanos_rodriguez": "rodriguez",
  "sepang": "sepang",
  "kuala_lumpur": "sepang",
  "shanghai": "shanghai",
  "silverstone": "silverstone",
  "sochi": "sochi",
  "spa_francorchamps": "spa",
  "francorchamps": "spa",
  "suzuka": "suzuka",
  "las_vegas": "vegas",
  "strip": "vegas",
  "montreal": "villeneuve",
  "gilles_villeneuve": "villeneuve",
  "abu_dhabi": "yas_marina",
  "abudhabi": "yas_marina",
  "zandvoort": "zandvoort"
};

const TRACK_REMOTE_IMAGES = {};

const CIRCUIT_TURNS = {
  "hockenheimring": [{"number": 1, "x": 0.171, "y": 0.787, "sector": 1, "name": "Turn 1", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 2, "x": 0.098, "y": 0.629, "sector": 1, "name": "Turn 2", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 3, "x": 0.03, "y": 0.486, "sector": 1, "name": "Turn 3", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 4, "x": 0.083, "y": 0.378, "sector": 1, "name": "Turn 4", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 5, "x": 0.133, "y": 0.321, "sector": 1, "name": "Turn 5", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 6, "x": 0.263, "y": 0.187, "sector": 2, "name": "Turn 6", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 7, "x": 0.35, "y": 0.314, "sector": 2, "name": "Turn 7", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 8, "x": 0.517, "y": 0.383, "sector": 2, "name": "Turn 8", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 9, "x": 0.682, "y": 0.385, "sector": 2, "name": "Turn 9", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 10, "x": 0.859, "y": 0.319, "sector": 2, "name": "Turn 10", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 11, "x": 0.97, "y": 0.285, "sector": 2, "name": "Turn 11", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 12, "x": 0.742, "y": 0.453, "sector": 3, "name": "Turn 12", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 13, "x": 0.556, "y": 0.436, "sector": 3, "name": "Turn 13", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 14, "x": 0.555, "y": 0.588, "sector": 3, "name": "Turn 14", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 15, "x": 0.339, "y": 0.716, "sector": 3, "name": "Turn 15", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 16, "x": 0.184, "y": 0.577, "sector": 3, "name": "Turn 16", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 17, "x": 0.274, "y": 0.752, "sector": 3, "name": "Turn 17", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}],
  "istanbul": [{"number": 1, "x": 0.683, "y": 0.237, "sector": 1, "name": "Turn 1", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 2, "x": 0.911, "y": 0.219, "sector": 1, "name": "Turn 2", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 3, "x": 0.825, "y": 0.064, "sector": 1, "name": "Turn 3", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 4, "x": 0.593, "y": 0.156, "sector": 1, "name": "Turn 4", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 5, "x": 0.518, "y": 0.262, "sector": 2, "name": "Turn 5", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 6, "x": 0.503, "y": 0.327, "sector": 2, "name": "Turn 6", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 7, "x": 0.447, "y": 0.553, "sector": 2, "name": "Turn 7", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 8, "x": 0.255, "y": 0.697, "sector": 2, "name": "Turn 8", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 9, "x": 0.07, "y": 0.842, "sector": 2, "name": "Turn 9", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 10, "x": 0.124, "y": 0.864, "sector": 3, "name": "Turn 10", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 11, "x": 0.536, "y": 0.693, "sector": 3, "name": "Turn 11", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 12, "x": 0.827, "y": 0.473, "sector": 3, "name": "Turn 12", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 13, "x": 0.909, "y": 0.389, "sector": 3, "name": "Turn 13", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 14, "x": 0.635, "y": 0.262, "sector": 3, "name": "Turn 14", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}],
  "mugello": [{"number": 1, "x": 0.496, "y": 0.514, "sector": 1, "name": "Turn 1", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 2, "x": 0.29, "y": 0.437, "sector": 1, "name": "Turn 2", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 3, "x": 0.06, "y": 0.335, "sector": 1, "name": "Turn 3", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 4, "x": 0.189, "y": 0.311, "sector": 1, "name": "Turn 4", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 5, "x": 0.216, "y": 0.27, "sector": 1, "name": "Turn 5", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 6, "x": 0.404, "y": 0.309, "sector": 2, "name": "Turn 6", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 7, "x": 0.549, "y": 0.311, "sector": 2, "name": "Turn 7", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 8, "x": 0.608, "y": 0.343, "sector": 2, "name": "Turn 8", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 9, "x": 0.734, "y": 0.429, "sector": 2, "name": "Turn 9", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 10, "x": 0.905, "y": 0.577, "sector": 2, "name": "Turn 10", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 11, "x": 0.902, "y": 0.751, "sector": 3, "name": "Turn 11", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 12, "x": 0.637, "y": 0.664, "sector": 3, "name": "Turn 12", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 13, "x": 0.38, "y": 0.582, "sector": 3, "name": "Turn 13", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 14, "x": 0.528, "y": 0.595, "sector": 3, "name": "Turn 14", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 15, "x": 0.856, "y": 0.722, "sector": 3, "name": "Turn 15", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}],
  "nurburgring": [{"number": 1, "x": 0.848, "y": 0.061, "sector": 1, "name": "Turn 1", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 2, "x": 0.721, "y": 0.201, "sector": 1, "name": "Turn 2", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 3, "x": 0.573, "y": 0.354, "sector": 1, "name": "Turn 3", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 4, "x": 0.454, "y": 0.438, "sector": 1, "name": "Turn 4", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 5, "x": 0.469, "y": 0.379, "sector": 1, "name": "Turn 5", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 6, "x": 0.4, "y": 0.376, "sector": 2, "name": "Turn 6", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 7, "x": 0.39, "y": 0.529, "sector": 2, "name": "Turn 7", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 8, "x": 0.431, "y": 0.725, "sector": 2, "name": "Turn 8", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 9, "x": 0.283, "y": 0.843, "sector": 2, "name": "Turn 9", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 10, "x": 0.18, "y": 0.97, "sector": 2, "name": "Turn 10", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 11, "x": 0.293, "y": 0.783, "sector": 3, "name": "Turn 11", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 12, "x": 0.354, "y": 0.456, "sector": 3, "name": "Turn 12", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 13, "x": 0.25, "y": 0.367, "sector": 3, "name": "Turn 13", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 14, "x": 0.393, "y": 0.189, "sector": 3, "name": "Turn 14", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 15, "x": 0.676, "y": 0.096, "sector": 3, "name": "Turn 15", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}],
  "portimao": [{"number": 1, "x": 0.156, "y": 0.756, "sector": 1, "name": "Turn 1", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 2, "x": 0.374, "y": 0.692, "sector": 1, "name": "Turn 2", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 3, "x": 0.599, "y": 0.625, "sector": 1, "name": "Turn 3", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 4, "x": 0.867, "y": 0.546, "sector": 1, "name": "Turn 4", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 5, "x": 0.911, "y": 0.373, "sector": 1, "name": "Turn 5", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 6, "x": 0.706, "y": 0.305, "sector": 2, "name": "Turn 6", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 7, "x": 0.796, "y": 0.424, "sector": 2, "name": "Turn 7", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 8, "x": 0.636, "y": 0.379, "sector": 2, "name": "Turn 8", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 9, "x": 0.583, "y": 0.244, "sector": 2, "name": "Turn 9", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 10, "x": 0.439, "y": 0.414, "sector": 2, "name": "Turn 10", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 11, "x": 0.176, "y": 0.474, "sector": 3, "name": "Turn 11", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 12, "x": 0.418, "y": 0.475, "sector": 3, "name": "Turn 12", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 13, "x": 0.58, "y": 0.495, "sector": 3, "name": "Turn 13", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 14, "x": 0.105, "y": 0.543, "sector": 3, "name": "Turn 14", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 15, "x": 0.139, "y": 0.755, "sector": 3, "name": "Turn 15", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}],
  "ricard": [{"number": 1, "x": 0.137, "y": 0.283, "sector": 1, "name": "Turn 1", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 2, "x": 0.298, "y": 0.345, "sector": 1, "name": "Turn 2", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 3, "x": 0.465, "y": 0.409, "sector": 1, "name": "Turn 3", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 4, "x": 0.61, "y": 0.429, "sector": 1, "name": "Turn 4", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 5, "x": 0.771, "y": 0.525, "sector": 1, "name": "Turn 5", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 6, "x": 0.953, "y": 0.603, "sector": 2, "name": "Turn 6", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 7, "x": 0.969, "y": 0.758, "sector": 2, "name": "Turn 7", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 8, "x": 0.886, "y": 0.773, "sector": 2, "name": "Turn 8", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 9, "x": 0.922, "y": 0.636, "sector": 2, "name": "Turn 9", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 10, "x": 0.814, "y": 0.657, "sector": 2, "name": "Turn 10", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 11, "x": 0.693, "y": 0.672, "sector": 3, "name": "Turn 11", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 12, "x": 0.337, "y": 0.412, "sector": 3, "name": "Turn 12", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 13, "x": 0.234, "y": 0.39, "sector": 3, "name": "Turn 13", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 14, "x": 0.033, "y": 0.256, "sector": 3, "name": "Turn 14", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 15, "x": 0.126, "y": 0.276, "sector": 3, "name": "Turn 15", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}],
  "sochi": [{"number": 1, "x": 0.912, "y": 0.817, "sector": 1, "name": "Turn 1", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 2, "x": 0.744, "y": 0.764, "sector": 1, "name": "Turn 2", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 3, "x": 0.695, "y": 0.806, "sector": 1, "name": "Turn 3", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 4, "x": 0.604, "y": 0.749, "sector": 1, "name": "Turn 4", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 5, "x": 0.604, "y": 0.62, "sector": 1, "name": "Turn 5", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 6, "x": 0.615, "y": 0.445, "sector": 1, "name": "Turn 6", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 7, "x": 0.605, "y": 0.262, "sector": 2, "name": "Turn 7", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 8, "x": 0.535, "y": 0.138, "sector": 2, "name": "Turn 8", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 9, "x": 0.352, "y": 0.215, "sector": 2, "name": "Turn 9", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 10, "x": 0.272, "y": 0.069, "sector": 2, "name": "Turn 10", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 11, "x": 0.07, "y": 0.176, "sector": 2, "name": "Turn 11", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 12, "x": 0.248, "y": 0.35, "sector": 2, "name": "Turn 12", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 13, "x": 0.391, "y": 0.274, "sector": 3, "name": "Turn 13", "type": "chicane", "speedKph": null, "gear": null, "drs": false}, {"number": 14, "x": 0.465, "y": 0.35, "sector": 3, "name": "Turn 14", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 15, "x": 0.396, "y": 0.494, "sector": 3, "name": "Turn 15", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 16, "x": 0.576, "y": 0.804, "sector": 3, "name": "Turn 16", "type": "sweeper", "speedKph": null, "gear": null, "drs": false}, {"number": 17, "x": 0.908, "y": 0.933, "sector": 3, "name": "Turn 17", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}, {"number": 18, "x": 0.924, "y": 0.827, "sector": 3, "name": "Turn 18", "type": "hairpin", "speedKph": null, "gear": null, "drs": false}],
};

// Sector and DRS numbers for circuits with telemetry are measured (see applyTrackOutlines); nothing is typed in here for them.
const _RAW_CIRCUIT_SECTORS = {
};

const CCW_CIRCUITS = new Set([
  'imola', 'interlagos', 'istanbul', 'marina_bay', 'yas_marina', 'americas', 'baku', 'jeddah', 'vegas'
]);
const NIGHT_CIRCUITS = new Set([
  'bahrain', 'jeddah', 'marina_bay', 'losail', 'vegas', 'yas_marina'
]);
const CIRCUIT_REGIONS = {
  albert_park: 'ASIA_ME',
  bahrain: 'ASIA_ME',
  jeddah: 'ASIA_ME',
  suzuka: 'ASIA_ME',
  shanghai: 'ASIA_ME',
  baku: 'ASIA_ME',
  marina_bay: 'ASIA_ME',
  losail: 'ASIA_ME',
  yas_marina: 'ASIA_ME',
  sepang: 'ASIA_ME',
  miami: 'AMERICAS',
  villeneuve: 'AMERICAS',
  americas: 'AMERICAS',
  rodriguez: 'AMERICAS',
  interlagos: 'AMERICAS',
  vegas: 'AMERICAS',
  imola: 'EUROPE',
  monaco: 'EUROPE',
  catalunya: 'EUROPE',
  madring: 'EUROPE',
  red_bull_ring: 'EUROPE',
  silverstone: 'EUROPE',
  hungaroring: 'EUROPE',
  spa: 'EUROPE',
  zandvoort: 'EUROPE',
  monza: 'EUROPE',
  hockenheimring: 'EUROPE',
  nurburgring: 'EUROPE',
  mugello: 'EUROPE',
  portimao: 'EUROPE',
  ricard: 'EUROPE',
  sochi: 'EUROPE',
  istanbul: 'EUROPE'
};

function enrichCircuitSectorEntry(canon, base) {
  if (!base || typeof base !== 'object') return base;
  const isCcw = CCW_CIRCUITS.has(canon);
  const path = (typeof CIRCUIT_PATHS !== 'undefined' && CIRCUIT_PATHS[canon]) || '';
  const viewBox = (typeof CIRCUIT_VIEWBOXES !== 'undefined' && CIRCUIT_VIEWBOXES[canon]) || '0 0 500 500';
  return Object.assign(base, {
    id: canon,
    path,
    svgPath: path,
    viewBox,
    direction: isCcw ? 'ccw' : 'cw',
    clockwise: !isCcw,
    directionArrow: isCcw ? '↺' : '↻',
    directionLabel: isCcw ? 'против часовой' : 'по часовой',
    directionFull: isCcw ? 'Против часовой стрелки' : 'По часовой стрелке',
    region: CIRCUIT_REGIONS[canon] || 'EUROPE',
    isNight: NIGHT_CIRCUITS.has(canon)
  });
}

const CIRCUIT_SECTORS = new Proxy(_RAW_CIRCUIT_SECTORS, {
  get(target, prop) {
    if (typeof prop !== 'string' || prop === 'then' || prop === 'toJSON') return target[prop];
    const canon = (typeof TRACK_ALIASES !== 'undefined' && TRACK_ALIASES[prop]) || prop;
    if (prop in target) return enrichCircuitSectorEntry(canon, target[prop]);
    if (canon in target) return enrichCircuitSectorEntry(canon, target[canon]);
    const reg = (typeof TRACK_REGISTRY !== 'undefined' && TRACK_REGISTRY[canon]) || null;
    const turns = (typeof CIRCUIT_TURNS !== 'undefined' && CIRCUIT_TURNS[canon]) || [];
    let s1Count = 0, s2Count = 0, s3Count = 0;
    turns.forEach(t => {
      if (t.sector === 1) s1Count++;
      else if (t.sector === 2) s2Count++;
      else s3Count++;
    });
    const sp1 = Math.round(((reg?.sectorSplits?.[0]) || 0.32) * 1000);
    const sp2 = Math.round(((reg?.sectorSplits?.[1]) || 0.68) * 1000);
    const lenKm = Number(reg?.lengthKm) || 5.0;
    return enrichCircuitSectorEntry(canon, {
      lengthKm: lenKm,
      s1: { start: 0, end: sp1, turns: s1Count ? `T1–T${s1Count}` : 'T1–T4', lengthM: Math.round(lenKm * sp1) },
      s2: { start: sp1, end: sp2, turns: s2Count ? `T${s1Count + 1}–T${s1Count + s2Count}` : 'T5–T9', lengthM: Math.round(lenKm * (sp2 - sp1)) },
      s3: { start: sp2, end: 1000, turns: s3Count ? `T${s1Count + s2Count + 1}–T${turns.length}` : 'T10–T14', lengthM: Math.round(lenKm * (1000 - sp2)) },
      drs: []
    });
  }
});

// Baseline maps below are overridden by the OpenF1 and GeoJSON routes at startup.
const CIRCUIT_PATHS = {
  "hockenheimring": "M85.513 393.513c-6.893-14.714-33.04-71.193-51.075-109.999-6.537-14.063-14.607-29.287-18.795-37.212-.352-.666-1.23-3.384.76-8.29 3.973-9.788 11.35-25.16 19.927-40.95 5.13-9.447 8.433-12.803 10.53-15.124 21.878-24.204 53.435-59.758 75.586-84.163 4.854-5.344 8.97-7.235 15.78 2.4 2.728 3.862 3.027 10.972 3.027 20.074 0 8.13.462 13.698 9.08 20.073 35.813 26.497 93.827 56.47 146.54 55.668 59.069-.9 58.218-6.28 175.293-54.062 6.556-2.678 9.848-3.465 11.857-.803 2.016 2.674 1.029 5.119-1.767 7.492-17.657 14.986-24.342 20.924-25.36 21.583-9.606 6.226-38.151 25.975-73.476 50.6-6.59 4.598-13.684 7.095-21.981 5.967-21.69-2.943-41.367-5.886-77.433-10.439-5.267-.666-5.8-.26-6.557 5.62-.722 5.638-.866 13.45 2.524 26.767 2.523 9.9 8.826 12.044 10.343 19.804 2.157 11.065-10.684 24.903-17.21 29.484-32.983 23.129-62.043 43.52-78.637 55.098-10.29 7.178-26.986 10.438-38.968-4.416-11.679-14.481-40.228-50.316-47.291-58.615-2.61-3.071-10.768-4.926-16.015-1.875-5.316 3.092-7.196 11.41-5.55 17.4 2.508 9.105 5.425 18.331 7.441 23.149 2.017 4.817 5.165 9.691 11.854 12.586 7.438 3.211 14.251 6.018 18.788 12.975 4.54 6.962 7.695 11.78 10.722 17.135 3.026 5.351 1.26 13.782-4.29 18.066-5.547 4.28-15.134 10.968-21.44 15.12-2.706 1.778-15.974 6.467-24.207-11.113z",
  "istanbul": "M341.438 118.349c17.684 1.311 48.193 6.942 64.807 10.181 10.107 1.968 20.776.103 29.596-5.174l13.503-8.07c4.99-2.982 8.642-7.927 10.015-13.57l4.894-20.125c2.158-8.868-.507-18.394-6.95-24.862-7.363-7.391-19.755-17.506-36.972-23.722-3.798-1.373-8.064-1.289-11.867.23l-151.03 60.175a16.47 16.47 0 0 0-10.028 11.876 16.43 16.43 0 0 0 4.3 14.914l4.268 4.39a9.89 9.89 0 0 1 2.543 9.222l-31.593 132.754a46.1 46.1 0 0 1-19.127 27.623L41.474 406.418c-5.504 3.713-7.8 10.225-5.848 16.587 1.936 6.306 7.393 10.381 13.904 10.381.342 0 .686-.01 1.46-.069 3.917-.336 8.044-.898 12.367-1.681l.388.462-2.255 18.723a15.3 15.3 0 0 0 3.741 11.978c2.927 3.29 7.106 5.177 11.47 5.177 1.511 0 3.02-.226 4.486-.67l183.805-55.692a20.3 20.3 0 0 0 12.69-11.228 20.27 20.27 0 0 0-.264-16.96c-12.364-25.836-10.87-37.273-7.44-42.316 20.876-30.685 63.031-46.698 125.293-47.591a24.4 24.4 0 0 0 18.715-9.111 24.34 24.34 0 0 0 4.899-20.232c-1.97-9.573-4.302-19.082-5.915-25.375a2.63 2.63 0 0 1 .438-2.246c.28-.38.915-1.027 2.015-1.083l32.247-1.605a14.92 14.92 0 0 0 11.351-6.118 14.85 14.85 0 0 0 2.374-12.65l-3.423-12.833c-2.05-7.69-7.712-13.996-15.146-16.873L322.12 138.707a7.47 7.47 0 0 1-4.634-5.47c-.512-2.448.2-4.843 1.952-6.575 6.2-6.13 13.449-8.945 21.999-8.313z",
  "mugello": "M248.079 257.036c-10.605-3.29-21.237-6.524-31.705-10.21-16.016-5.642-31.605-12.414-47.365-18.72-14.799-5.921-29.487-12.126-44.31-17.963a236 236 0 0 0-25.21-8.32c-18.197-4.89-36.749-8.602-54.432-14.37-4.344-1.417-10.038-4.11-11.65-8.13-1.712-4.264-4.407-9.751-2.675-14.182 1.682-4.301 5.332-9.033 9.55-10.777 5.841-2.416 12.632-2.465 19.48-2.08 11.105.623 21.57 4.785 32.087 3.97 4.126-.32 8.303-4.417 10.504-7.941 3.784-6.056 5.435-14.047 9.168-20.232 2.506-4.152 6.51-7.614 10.886-9.265 3.645-1.375 11.128-.074 16.807 2.836 32.358 16.578 56.574 30.016 93.203 48.027 21.376 10.51 31.788-25.22 53.286-10.4 25.28 17.429 51.477 34.48 78.88 52.755 5.723 3.817 6.276 12.512 6.684 19.286 1.41 23.581 2.569 38.105 22.155 42.355 9.952 2.16 33.912 7.563 53.286 12.29 6.92 1.689 12.995 6.548 16.998 11.912 4.274 5.729 6.736 14.596 6.303 21.934-.713 12.075-4.963 24.374-8.786 36.304-2.034 6.348-4.603 13.098-8.786 17.774-3.71 4.148-13.418 8.154-19.29 7.941-31.052-1.126-60.204-2.428-90.338-3.781-3.557-.16-7.678-2.758-10.313-5.106-2.458-2.19-3.84-5.303-4.393-8.508-1.463-8.486-1.81-18.949-5.157-26.85-1.618-3.822-6.031-7.436-10.313-8.32-34.807-7.184-71.902-9.032-106.954-15.883-4.292-.839-8.506-3.886-11.078-7.185-3.03-3.887-4.583-9.418-4.583-14.181 0-4.44 3.2-10.467 6.493-13.425 3.583-3.219 7.901-5.073 12.988-5.294 6.5-.283 13.087 1.639 19.099 4.349 8.25 3.719 15.725 10.363 23.682 14.937 3.884 2.233 8.21 4.663 12.606 4.916 8.718.503 18.127-3.658 26.738-2.647 6.413.753 12.542 4.68 18.335 7.942 33.169 18.672 64.986 40.863 98.55 57.859 5.27 2.668 12.585 2.735 17.954 1.134 5.2-1.55 9.67-6.658 12.605-11.155 2.413-3.697 3.319-9.363 3.247-13.993-.055-3.564-1.755-7.41-3.629-10.4-2.71-4.321-5.524-8.208-9.931-10.966-6.67-4.175-14.513-6.99-22.155-9.454-52.583-16.95-105.718-32.408-158.521-48.783z",
  "nurburgring": "M421.599 23.223c6.001 9.505-1.685 16.211-4.647 19.24-33.8 34.564-135.317 139.719-141.545 145.693-7.253 6.958-9.775 9.28-12.19 10.903-6.377 4.286-22.413 15.19-29.633 19.568-3.818 2.317-8.722 2.423-7.502-4.94.43-2.6 1.306-6.67 2.438-12.3 1.033-5.125 6.995-13.25 9.66-17.082 6.846-9.846 3.375-28.669-16.504-28.824-13.403-.103-32.258 5.932-40.417 9.938-5.957 2.926-9.191 5.955-8.16 13.14 1.22 8.48 9.015 9.29 14.254 8.945 3.313-.217 8.566-.326 10.315-.372 3.47-.094 7.565 4.007 7.315 10.716-.25 6.71-5.424 40.255-7.064 49.575-1.578 8.968-2.138 13.675-3.157 16.958-4.595 14.816-13.157 40.712-18.004 55.163-3.283 9.785.375 21.154 9.847 25.626 8.187 3.866 17.419 8.212 22.693 10.903 5.008 2.556 6.8 6.171 6.658 10.158-.156 4.297-1.875 9.318-6.001 11.276-11.999 5.69-33.96 18.241-42.792 23.98-5.69 3.696-19.497 12.377-32.32 26.711-16.895 18.884-24.097 29.304-34.697 49.108-4.688 8.759-13.305 9.66-19.504 4.659-6.471-5.218-6.033-14.87 1.032-20.687 9.847-8.107 47.88-46.34 56.17-54.977 11.628-12.114 11.14-21.334 6.096-38.485-3.563-12.114-4.031-16.522.22-27.953s29.82-92.688 32.32-101.384c2.501-8.697 2.063-12.953-8.159-17.518-10.972-4.901-21.474-9.505-32.915-14.535-5.556-2.444-9.752-6.338-10.972-16.03-.807-6.413 1.823-11.988 6.97-17.516 7.753-8.325 12.128-13.047 16.88-19.507s42.885-52.685 46.385-56.908c3.5-4.224 12.114-10.863 22.006-13.542 12.378-3.355 112.776-30.812 116.778-31.806 4.001-.995 5.375-.995 3.626-7.58-1.371-5.16-1.25-5.715 3-8.2 4.251-2.485 11.959-6.8 20.38-9.318 12.743-3.811 26.786-7.063 37.973-9.728 2.312-.552 15.584-5.076 23.167 6.932z",
  "portimao": "M78.05 377.813c12.738-3.772 333.97-98.235 346.898-101.693 21.996-5.885 41.198-30.459 39.992-55.223-1.331-27.386-10.665-38.702-22.218-48.66-9.125-7.866-37.541-32.506-45.768-38.702-10.22-7.695-30.908-9.578-40.88 5.66-6.222 9.505-3.664 15.865 2.444 21.048 9.332 7.922 34.27 27.703 39.992 32.59 6.889 5.885 4.667 22.405-8.442 20.822-13.548-1.638-34.192-4.479-45.77-6.112-14.442-2.036-26.217-14.711-29.327-25.348-2.869-9.806-12.443-42.32-15.33-51.826-2.295-7.552-9.73-9.824-14.664-8.148-5.998 2.038-9.999 3.621-13.998 5.433-4 1.81-10 5.883-14.22 14.485-6.045 12.312-16.886 34.626-23.995 48.66-7.306 14.419-15.997 19.69-27.995 21.047-16.414 1.858-94.205 11.769-105.758 13.58-9.266 1.451-14.885 13.351-7.554 19.917 7.567 6.773 15.775 14.03 22.885 20.595 6.586 6.078 15.553 8.147 25.329 3.395 15.334-7.456 40.658-20.821 49.1-25.575 6.959-3.917 17.535-7.04 25.995-6.337 10.888.906 58.205 5.299 69.765 6.11 6.442.453 9.65 12.383-.223 15.164-10.442 2.942-169.455 49.128-180.93 52.581-13.035 3.924-22.515.453-28.292-9.958-3.724-6.712-10.22-18.86-14.07-25.197-4.184-6.885-13.23-5.683-15.109 2.415-1.926 8.297-7.85 31.986-10.22 41.944-2.319 9.738 1.209 14.739 5.61 20.71 10.72 14.54 17.052 23.14 21.052 28.856 2.126 3.037 6.027 10.631 15.7 7.767z",
  "ricard": "M68.421 141.745c45.794 17.522 130.788 49.83 210.182 79.992 1.537.584 3.06 1.196 4.603 1.749 6.654 2.383 6.39 2.025 8.454.27 3.347-2.85 5.678-4.792 8.863-7.469 2.019-1.696 4.532-2.468 7.202-1.268 3.147 1.414 4.014 4.227 6.507 8.454 1.045 1.774 2.107 3.715 4.016 5.073 8.725 6.2 10.386 7.327 15.79 11.413 7.957 6.02 13.62 8.008 18.504 9.864 60.184 22.86 105.928 40.24 110.008 41.85 13.572 5.356 22.435 17.19 22.435 36.355 0 19.162.047 42.275-.277 48.473-.83 15.922-17.347 26.571-30.744 20.29-15.926-7.468-12.922-17.548-5.124-29.45 7.478-11.413 9.576-13.794 16.203-23.53 7.478-10.992 3.599-22.826-2.216-25.082-5.69-2.206-7.859.757-17.172 5.495-9.14 4.65-21.188 7.186-36.699 4.65-10.308-1.686-22.968-10.952-28.668-18.6-9.556-12.822-30.329-5.636-30.188 6.623.067 5.925 0 8.313 0 13.104s-2.633 8.455-8.725 3.664c-6.095-4.791-154.412-119.913-161.059-125.267-2.084-1.679-4.376-2.198-6.99-2.343-4.977-.274-7.087-.11-10.224 3.634-1.42 1.694-8.548 11.89-18.122 6.385-5.47-3.144-15.256-8.97-18.719-12.275-6.978-6.66-8.14-8.412-12.28-11.605-9.14-7.046-19.11-15.078-31.298-20.432-12.186-5.355-22.019-10.286-34.898-18.457-3.892-2.468-4.155-4.51-3.324-10.71s-.138-10.285-3.6-13.385c-3.386-3.032-5.678-2.396-21.744-.987-4.297.377-4.49-2.453-3.324-5.918 1.662-4.932 3.79-10.74 5.262-14.936 2.078-5.918 7.074-6.207 11.633-5.918 8.865.563 18.834 12.259 22.989 21.277 3.79 8.211 3.64 15.533 12.744 19.017z",
  "sochi": "m455.768 408.717-82.252-26.313a18.2 18.2 0 0 0-5.538-.868c-7.918 0-14.861 5.058-17.276 12.588l-3.64 10.475-30.216-9.667c-4.302-1.376-9.84-7.292-14.122-15.074-2.061-3.74-.695-8.492 3.04-10.594l12.815-7.203c4.177-2.352 5.678-7.668 3.338-11.853a991 991 0 0 0-6.06-10.622c-16.352-28.38-19.754-34.286-10.743-96.297 11.265-77.441 1.614-128.208-32.262-169.749-5.47-6.721-16.024-8.082-23.093-2.955l-47.268 34.282a13.06 13.06 0 0 1-7.565 2.502l-17.514.203a5.15 5.15 0 0 1-4.61-2.88l-31.745-65.064c-2.195-4.5-7.153-7.21-12.164-6.628l-21.707 2.584A54.7 54.7 0 0 0 80.32 46.53c-12.2 9.382-29.252 22.926-41.223 34.17a12.9 12.9 0 0 0-4.093 9.173 12.9 12.9 0 0 0 3.686 9.355c14.757 15.163 55.935 55.517 72.958 72.165 4.932 4.82 13.376 4.996 18.502.385 8.882-7.986 25.214-22.332 34.78-28.669 3.22-2.132 11.897-7.09 22.984-7.09 13.883 0 26.39 7.53 37.174 22.376 19.923 27.438-.005 56.776-11.911 74.305l-.8 1.18a10.4 10.4 0 0 1-5.057 3.952l-1.416.523a12.27 12.27 0 0 0-7.331 7.416 12.25 12.25 0 0 0 1.018 10.38l78.54 132.062a91.56 91.56 0 0 0 50.85 40.428l118.92 38.042a8.3 8.3 0 0 0 2.532.4 8.24 8.24 0 0 0 8.152-6.876l6.229-36.627c1.103-6.47-2.787-12.86-9.045-14.863z"
};

const CIRCUIT_VIEWBOXES = {
  "albert_park": "-166.7 -3.6 831.8 508.3",
  "americas": "-125.7 19.6 752.2 459.7",
  "bahrain": "-27.2 80.9 553.5 338.2",
  "baku": "-168.6 -6.6 838.3 512.3",
  "catalunya": "-168.4 -6.0 840.5 513.6",
  "hockenheimring": "-41.5 72.5 583.4 356.6",
  "hungaroring": "-170.9 -4.3 840.1 513.4",
  "imola": "-5.4 94.6 509.9 311.6",
  "interlagos": "-163.6 -3.8 831.1 507.9",
  "istanbul": "-136.4 13.6 772.9 472.3",
  "jeddah": "17.0 107.6 466.0 284.8",
  "losail": "-29.8 77.9 562.4 343.7",
  "madring": "-12.2 89.7 524.5 320.5",
  "marina_bay": "-29.4 80.0 558.8 341.5",
  "miami": "17.0 107.3 466.6 285.2",
  "monaco": "-166.6 -3.9 832.7 508.9",
  "monza": "-166.9 -5.1 833.4 509.3",
  "mugello": "3.8 99.4 491.9 300.6",
  "nurburgring": "-167.8 -6.8 837.4 511.8",
  "portimao": "7.5 102.5 484.6 296.1",
  "red_bull_ring": "-5.8 94.4 509.7 311.5",
  "ricard": "-26.6 83.2 552.9 337.9",
  "rodriguez": "-94.8 39.2 688.8 420.9",
  "sepang": "-96.3 39.0 688.1 420.5",
  "shanghai": "-106.6 31.5 714.6 436.7",
  "silverstone": "-170.0 -3.9 840.3 513.5",
  "sochi": "-134.6 14.4 770.2 470.7",
  "spa": "-165.4 -3.5 830.7 507.6",
  "suzuka": "-5.3 94.7 508.9 311.0",
  "vegas": "1.7 98.1 495.4 302.7",
  "villeneuve": "-163.4 -3.6 832.3 508.6",
  "yas_marina": "-169.4 -9.3 838.9 512.6",
  "zandvoort": "-166.5 -5.3 832.5 508.7"
};

/* TRACK_OUTLINES:BEGIN */
const TRACK_OUTLINES = {"albert_park":{"source":{"api":"OpenF1 location + laps","session_key":11230,"year":2026,"session":"Qualifying","driver_number":63,"lap_number":21,"lap_duration":78.518,"sector_times":[27.498,17.284,33.736],"driver":"George RUSSELL"},"lengthM":5248,"direction":"cw","sectors":[333,600],"elevation":{"deltaM":2.5,"profile":[1.0,0.3,0.6,0.8,1.0,1.3,1.4,0.8,1.3,1.2,1.1,1.1,1.6,2.0,1.8,1.4,1.4,1.7,1.5,2.0,1.7,1.7,1.6,1.5,1.7,1.6,1.8,2.0,2.3,2.0,2.2,1.9,0.9,1.0,1.2,1.2,0.8,1.0,1.2,1.5,1.0]},"viewBox":"-166.7 -3.6 831.8 508.3","fit":{"aligned":true,"rotationDeg":1.3,"shapeError":0.007},"path":"M213 366l-53 -53l-9 -11l-2 -7l3 -21l-2 -13l-6 -9l-31 -30l-24 -29l-26 -39l-3 -7l-1 -6l1 -5l3 -2l23 -3l5 -3l3 -4l2 -11l-3 -28l3 -13l9 -13l25 -16l38 -16l20 -11l5 0l7 3l11 7l36 11l13 8l7 9l6 11l4 14l4 25l-3 31l-19 50l-4 13l1 29l8 25l8 16l7 9l17 17l16 13l8 4l26 -1l9 2l27 22l23 22l11 18l7 17l14 47l4 23l-2 5l-4 2l-54 13l-7 -1l-9 -6l-5 -8l-13 -27l-4 -7l-4 -3l-7 1l-10 13l-9 6l-9 1l-9 -3l-10 -8l-73 -75z","drs":{"year":2025,"session_key":9689,"zones":[[107,183],[483,616],[670,768],[925,1052]]}},"americas":{"source":{"api":"OpenF1 location + laps","session_key":11392,"year":2026,"session":"Qualifying","driver_number":12,"lap_number":14,"lap_duration":94.035,"sector_times":[25.31,37.297,31.428],"driver":"Kimi ANTONELLI"},"lengthM":5423,"direction":"ccw","sectors":[302,713],"elevation":{"deltaM":30.3,"profile":[3.6,3.6,15.2,29.9,27.9,14.9,11.7,13.5,11.6,11.6,14.1,14.4,19.4,24.8,20.8,12.1,14.3,15.1,9.5,8.1,11.8,8.8,9.4,8.2,6.5,7.0,9.2,9.6,7.5,7.6,7.8,8.1,10.0,11.1,6.6,4.8,2.0,0.5,2.4,3.8,3.6]},"viewBox":"-125.7 19.6 752.2 459.7","fit":{"aligned":true,"rotationDeg":337.4,"shapeError":0.007},"path":"M81 414l163 44l7 1l6 -2l2 -6l-4 -9l-21 -22l-6 -9l-3 -9l-1 -11l2 -12l4 -8l19 -24l7 -12l4 -9l2 -16l3 -12l11 -14l1 -11l-2 -20l3 -12l6 -9l7 -7l5 -2l8 -1l24 0l10 -3l7 -10l8 -21l6 -7l8 -3l8 2l8 3l7 -1l17 -10l12 -8l10 -11l7 -8l4 -10l25 -81l0 -10l-3 -5l-7 0l-8 5l-56 49l-40 31l-37 26l-43 27l-92 51l-3 5l0 4l2 4l8 5l22 9l8 5l4 3l3 7l0 5l-2 4l-6 4l-6 1l-12 -3l-14 -11l-13 -5l-8 0l-4 3l-3 4l1 5l3 4l28 16l4 4l7 10l4 8l1 8l0 7l-2 9l-8 10l-10 8l-13 4l-13 1l-14 -4l-11 -6l-18 -14l-10 -4l-12 -2l-8 3l-5 3l-39 41l-4 5l-2 6l0 3l2 4l7 4l38 9z","drs":{"year":2025,"session_key":9884,"zones":[[0,99],[537,665]]}},"bahrain":{"source":{"api":"OpenF1 location + laps","session_key":10010,"year":2025,"session":"Qualifying","driver_number":81,"lap_number":14,"lap_duration":89.841,"sector_times":[28.784,38.574,22.483],"driver":"Oscar PIASTRI"},"lengthM":5337,"direction":"cw","sectors":[330,737],"elevation":{"deltaM":16.6,"profile":[0.0,0.2,0.9,2.3,2.9,1.6,2.5,5.9,9.8,14.7,16.3,15.0,14.3,12.8,10.9,4.2,0.6,0.8,2.8,5.8,3.2,1.8,2.1,2.0,2.0,2.0,1.4,3.7,6.7,11.2,15.4,14.6,12.5,11.7,10.4,5.7,5.0,3.3,1.3,0.0,0.1]},"viewBox":"-27.2 80.9 553.5 338.2","fit":{"aligned":true,"rotationDeg":268.6,"shapeError":0.003},"path":"M287 391l-189 -4l-53 1l-8 -1l-6 -3l-2 -5l1 -4l14 -16l3 -9l-1 -9l-8 -26l0 -20l1 -12l27 -158l2 -6l5 -10l3 -3l4 -2l5 0l7 2l8 5l6 6l18 23l10 10l15 12l17 10l5 5l4 5l4 9l1 26l2 9l6 10l6 8l7 5l29 17l7 5l6 6l3 7l-1 3l-5 4l-6 2l-8 1l-13 -2l-64 -12l-17 -1l-10 1l-13 4l-5 3l-6 5l-5 7l-1 6l0 2l4 3l9 3l22 2l34 1l167 4l9 0l11 -3l7 -4l4 -6l3 -12l0 -5l-2 -7l-5 -10l-10 -11l-7 -4l-33 -14l-14 -10l-2 -3l-12 -19l-2 -10l0 -10l3 -14l16 -33l6 -9l5 -4l4 -1l7 -2l5 1l11 5l7 8l44 76l80 136l4 8l2 12l-3 7l-6 5l-10 6l-12 2l-14 0l-44 -3l-92 -1z","drs":{"year":2025,"session_key":10010,"zones":[[1,114],[186,257],[514,616]]}},"baku":{"source":{"api":"OpenF1 location + laps","session_key":11373,"year":2026,"session":"Qualifying","driver_number":63,"lap_number":25,"lap_duration":102.526,"sector_times":[36.009,41.659,24.858],"driver":"George RUSSELL"},"lengthM":5971,"direction":"ccw","sectors":[335,672],"elevation":{"deltaM":26.8,"profile":[0.2,0.2,0.3,0.9,1.3,1.8,1.7,1.6,2.3,2.1,1.8,1.3,1.1,0.7,0.7,0.5,0.8,1.0,1.3,1.4,2.0,5.4,10.4,10.6,19.1,25.8,26.1,24.0,20.8,8.8,2.3,1.0,0.5,0.7,1.0,1.2,0.8,0.9,1.4,0.5,0.2]},"viewBox":"-168.6 -6.6 838.3 512.3","fit":{"aligned":true,"rotationDeg":341.8,"shapeError":0.007},"path":"M417 121l47 -41l3 -4l1 -5l-1 -4l-4 -5l-44 -49l-5 -3l-5 1l-67 54l-93 85l0 6l29 34l3 4l0 5l-3 4l-26 23l-24 26l-2 4l0 5l6 9l0 4l-53 76l-4 2l-5 -4l-26 -36l-8 0l-17 2l-4 -3l-3 -6l-3 -2l-13 6l-18 16l-41 43l-3 13l2 41l19 57l3 2l73 13l8 0l6 -3l2 -6l5 -30l4 -15l25 -49l2 -9l-2 -25l2 -7l43 -64l12 -13l114 -98l67 -56z","drs":{"year":2024,"session_key":9594,"zones":[[116,230],[901,1000]]}},"catalunya":{"source":{"api":"OpenF1 location + laps","session_key":11303,"year":2026,"session":"Qualifying","driver_number":63,"lap_number":12,"lap_duration":74.679,"sector_times":[21.849,30.115,22.715],"driver":"George RUSSELL"},"lengthM":4610,"direction":"cw","sectors":[346,728],"elevation":{"deltaM":29.9,"profile":[8.4,8.5,8.3,6.6,2.4,0.9,0.3,2.6,7.6,12.0,14.8,16.6,18.6,20.3,21.3,20.8,18.8,16.0,12.7,8.0,3.0,3.7,5.8,10.5,18.3,25.0,24.0,22.6,20.8,19.5,20.7,23.2,27.1,28.9,29.9,28.0,21.1,13.6,11.0,9.3,8.4]},"viewBox":"-168.4 -6.0 840.5 513.6","fit":{"aligned":true,"rotationDeg":-0.5,"shapeError":0.005},"path":"M383 189l-57 92l-65 101l-31 53l-10 14l-9 9l-8 3l-7 0l-16 -6l-9 -3l-4 1l-13 5l-24 16l-15 6l-16 0l-17 -6l-11 -9l-5 -6l-5 -12l-2 -14l0 -11l4 -20l3 -12l7 -15l31 -49l18 -24l8 -6l11 -2l8 2l6 4l7 7l4 9l1 8l0 11l-5 14l-38 56l-4 13l1 6l3 5l10 3l16 -5l57 -29l12 -11l7 -8l18 -27l2 -10l-1 -10l-5 -9l-14 -11l-5 -5l-29 -59l-3 -10l-1 -9l1 -11l3 -10l9 -15l6 -4l73 -34l64 -35l32 -14l8 -6l3 -4l0 -6l-2 -9l-10 -9l-9 -2l-17 2l-12 5l-14 10l-8 3l-8 2l-7 -1l-6 -2l-7 -7l-1 -10l1 -9l8 -13l45 -36l7 -3l11 -1l9 1l17 7l39 25l9 7l6 8l6 14l0 17l-7 16l-53 84z","drs":{"year":2025,"session_key":9967,"zones":[[7,158],[644,723]]}},"hungaroring":{"source":{"api":"OpenF1 location + laps","session_key":11338,"year":2026,"session":"Qualifying","driver_number":1,"lap_number":15,"lap_duration":77.207,"sector_times":[27.364,27.621,22.222],"driver":"Lando NORRIS"},"lengthM":4325,"direction":"cw","sectors":[398,749],"elevation":{"deltaM":34.8,"profile":[34.6,34.6,32.9,28.7,26.8,25.5,22.9,21.4,19.9,16.4,10.9,4.8,0.2,1.1,12.4,13.4,14.1,16.6,21.9,24.2,24.6,25.2,25.6,26.4,27.2,28.8,30.5,32.6,32.9,29.6,27.5,26.1,24.8,25.4,26.7,29.7,33.1,34.3,34.6,34.8,34.6]},"viewBox":"-170.9 -4.3 840.1 513.4","fit":{"aligned":true,"rotationDeg":356.1,"shapeError":0.006},"path":"M219 422l-168 -117l-9 -10l-3 -5l0 -7l4 -5l10 -3l20 0l18 5l15 5l13 8l59 42l7 4l10 1l9 -4l4 -6l1 -11l-3 -10l-16 -27l-2 -10l1 -14l44 -95l26 -44l3 -11l-2 -16l-15 -39l-2 -9l1 -8l3 -6l6 -7l10 -3l15 1l16 9l32 29l16 18l2 7l-4 15l1 11l11 34l5 8l11 8l23 2l7 2l7 4l4 5l4 14l-5 38l2 18l5 15l14 17l8 14l3 11l-1 9l-2 8l-6 10l-49 57l-24 31l-10 7l-5 1l-9 -4l-30 -31l-13 -10l-12 -3l-6 1l-5 4l-3 5l0 5l2 7l2 3l40 28l7 10l2 9l-1 7l-4 8l-6 6l-13 3l-13 -3l-11 -6l-51 -39z","drs":{"year":2025,"session_key":9924,"zones":[[5,121],[165,239]]}},"imola":{"source":{"api":"OpenF1 location + laps","session_key":9983,"year":2025,"session":"Qualifying","driver_number":81,"lap_number":17,"lap_duration":74.67,"sector_times":[23.677,25.747,25.246],"driver":"Oscar PIASTRI"},"lengthM":4881,"direction":"ccw","sectors":[362,689],"elevation":{"deltaM":34.4,"profile":[0.8,1.4,2.2,3.4,4.1,4.1,4.0,4.4,5.0,5.5,5.9,6.8,7.9,11.0,13.2,15.8,19.3,24.4,32.9,33.8,28.2,17.1,11.9,14.6,20.9,25.3,28.8,30.9,31.8,31.1,29.6,27.8,23.5,15.2,4.3,2.2,1.1,0.5,0.0,0.3,0.9]},"viewBox":"-5.4 94.6 509.9 311.6","fit":{"aligned":true,"rotationDeg":0.9,"shapeError":0.014},"path":"M362 155l-55 2l-15 -3l-31 -8l-22 -2l-29 0l-33 4l-14 2l-22 6l-5 4l-3 8l-4 6l-22 13l-4 3l-5 8l-35 89l-1 7l3 22l-2 4l-23 19l-20 19l-4 6l0 6l2 3l3 2l6 1l48 -8l29 -3l20 0l40 5l7 -2l7 -6l3 -7l7 -23l-1 -13l-8 -39l-1 -9l1 -4l3 -7l4 -6l5 -5l5 -1l15 3l28 1l42 -1l34 -2l4 1l6 5l4 1l4 -1l41 -18l9 -6l11 -7l15 -14l33 -34l7 -5l27 -11l6 -4l2 -3l0 -4l-2 -9l-3 -6l-5 -6l-4 -2l-5 -1l-9 1l-34 15l-29 11l-6 2l-13 1l-16 0z","drs":{"year":2025,"session_key":9983,"zones":[[6,164]]}},"interlagos":{"source":{"api":"OpenF1 location + laps","session_key":11408,"year":2026,"session":"Qualifying","driver_number":63,"lap_number":18,"lap_duration":86.745,"sector_times":[22.253,45.447,19.045],"driver":"George RUSSELL"},"lengthM":4231,"direction":"ccw","sectors":[288,736],"elevation":{"deltaM":43.2,"profile":[38.3,42.4,43.0,37.3,30.3,26.9,24.4,22.2,18.6,14.4,10.2,8.3,4.7,0.2,1.0,5.3,14.6,21.1,25.7,25.7,25.0,22.8,17.9,18.6,21.8,26.0,26.6,26.1,22.9,16.4,8.7,9.5,11.2,14.0,18.8,30.4,38.1,40.1,37.7,35.5,38.3]},"viewBox":"-163.6 -3.8 831.1 507.9","fit":{"aligned":false,"rotationDeg":43.8,"shapeError":0.006,"note":"old turn markers did not match the measured track"},"path":"M106 240l-55 101l-8 22l0 15l2 7l6 4l7 3l19 1l10 3l5 5l12 25l8 12l16 13l20 8l21 1l17 -3l12 -4l13 -7l117 -74l102 -61l10 -9l6 -7l3 -8l1 -9l-3 -10l-4 -8l-9 -12l-11 -12l-17 -11l-5 -2l-24 -5l-13 1l-126 25l-20 2l-7 -1l-17 -7l-8 -7l-5 -6l-4 -8l-3 -9l0 -10l4 -19l8 -15l8 -11l11 -12l6 -4l10 -2l6 3l3 4l9 23l8 7l9 3l8 -3l3 -3l6 -8l3 -11l2 -36l5 -22l8 -17l6 -5l6 -3l5 0l4 3l5 10l1 10l-3 31l4 13l12 17l11 8l17 7l20 0l58 -16l11 -5l4 -3l3 -3l3 -8l-1 -11l-10 -22l-12 -16l-13 -11l-23 -15l-20 -9l-21 -5l-14 -2l-20 1l-13 2l-19 6l-28 15l-51 35l-24 22l-26 29l-24 34l-32 56z","drs":{"year":2025,"session_key":9865,"zones":[[190,304],[885,1055]]}},"jeddah":{"source":{"api":"OpenF1 location + laps","session_key":10018,"year":2025,"session":"Qualifying","driver_number":1,"lap_number":18,"lap_duration":87.294,"sector_times":[31.507,27.756,28.031],"driver":"Max VERSTAPPEN"},"lengthM":6117,"direction":"ccw","sectors":[340,673],"elevation":{"deltaM":2.3,"profile":[0.6,0.5,0.4,0.6,0.7,0.4,0.3,0.5,1.9,0.7,1.4,2.0,0.5,0.2,0.0,0.8,1.1,1.2,0.6,0.2,1.1,0.7,0.5,0.9,1.2,1.4,0.2,0.3,0.2,0.1,0.7,0.1,0.3,0.1,0.1,0.2,0.2,0.5,0.8,0.8,0.6]},"viewBox":"17.0 107.6 466.0 284.8","fit":{"aligned":true,"rotationDeg":249.1,"shapeError":0.008},"path":"M370 186l-28 24l-31 24l-3 5l3 6l0 2l-1 2l-6 2l-13 3l-7 2l-40 21l-2 1l-3 13l-4 5l-3 3l-6 3l-4 1l-16 0l-7 3l-8 5l-2 3l-2 8l-5 4l-8 4l-10 2l-6 -2l-10 -7l-4 -1l-30 4l-17 4l-14 5l-29 13l-13 8l-4 4l-1 3l0 4l1 2l3 3l8 1l8 -2l6 -4l11 -13l4 -3l7 -4l10 -4l12 -1l16 0l15 -2l5 2l5 7l6 1l8 -1l15 -6l10 -6l22 -19l8 -5l16 -7l11 -7l5 -5l13 -15l9 -7l15 -8l29 -9l4 -3l4 -12l5 -5l8 -4l9 -2l7 0l24 2l10 -1l6 -1l10 -4l6 -4l21 -14l8 -7l8 -10l5 -10l5 -13l10 -33l-1 -4l-3 -3l-4 0l-3 1l-21 13l-39 26l-24 20z","drs":{"year":2025,"session_key":10018,"zones":[[593,677],[758,880],[947,1061]]}},"losail":{"source":{"api":"OpenF1 location + laps","session_key":9846,"year":2025,"session":"Qualifying","driver_number":81,"lap_number":17,"lap_duration":79.387,"sector_times":[29.209,26.919,23.259],"driver":"Oscar PIASTRI"},"lengthM":5394,"direction":"cw","sectors":[387,681],"elevation":{"deltaM":4.2,"profile":[2.1,1.6,1.2,0.6,0.8,0.8,0.6,0.3,0.8,0.8,0.4,0.0,0.0,0.4,1.3,1.5,1.4,1.9,2.1,2.2,2.0,1.6,1.5,1.3,1.3,1.4,1.9,2.3,2.6,2.3,1.9,3.2,3.7,3.3,2.6,2.4,3.4,3.8,4.2,2.8,2.0]},"viewBox":"-29.8 77.9 562.4 343.7","fit":{"aligned":true,"rotationDeg":298.8,"shapeError":0.008},"path":"M314 404l-86 0l-116 2l-12 0l-15 -3l-6 -2l-9 -15l0 -8l1 -4l5 -6l10 -7l41 -23l5 -5l2 -3l2 -5l0 -6l-3 -9l-6 -5l-40 -22l-9 -8l-5 -7l-9 -22l-27 -79l-1 -7l2 -9l6 -8l8 -6l19 -6l7 0l8 1l9 4l3 4l3 7l9 31l10 27l6 8l2 1l3 1l4 0l5 -5l3 -9l3 -23l4 -54l5 -16l7 -7l4 -2l10 -2l5 2l5 2l4 4l3 7l4 16l7 14l10 14l15 16l5 10l1 9l-1 7l-10 34l-2 9l1 4l4 6l5 4l3 1l8 0l8 -1l16 -6l15 -9l13 -11l6 -6l10 -13l8 -15l28 -67l8 -10l12 -6l11 -3l13 0l15 1l21 10l9 14l13 28l2 11l-4 9l-9 13l-20 22l-20 25l-6 11l-1 6l1 7l7 14l32 45l29 44l4 11l-1 6l-2 6l-4 5l-6 4l-4 1l-9 2l-127 0z","drs":{"year":2025,"session_key":9846,"zones":[[2,116]]}},"madring":{"source":{"api":"OpenF1 location + laps","session_key":11365,"year":2026,"session":"Qualifying","driver_number":1,"lap_number":18,"lap_duration":91.824,"sector_times":[28.226,32.797,30.801],"driver":"Lando NORRIS"},"lengthM":5342,"direction":"cw","sectors":[338,719],"elevation":{"deltaM":24.6,"profile":[1.5,1.5,1.6,1.4,0.5,0.6,2.9,6.5,8.9,12.5,13.5,14.4,14.3,20.5,24.6,22.2,17.3,11.9,10.4,11.5,6.9,14.0,9.1,10.4,8.3,7.7,7.0,6.2,4.0,2.3,1.6,2.2,1.6,1.7,1.6,1.6,1.6,1.6,1.6,1.5,1.5]},"viewBox":"-12.2 89.7 524.5 320.5","fit":{"aligned":true,"rotationDeg":90.4,"shapeError":0.005},"path":"M49 344l-15 -101l-1 -3l-2 -3l-4 -3l-6 -2l-3 -3l-2 -4l-1 -9l2 -10l2 -5l4 -6l9 -8l88 -54l12 -4l17 -6l15 -3l10 -1l15 1l11 2l23 9l3 0l7 -2l6 2l5 0l15 -5l22 -10l22 -5l11 -6l2 1l7 8l5 1l4 0l20 -9l19 -1l14 1l6 1l6 4l10 12l7 4l10 0l28 -10l9 0l8 3l6 5l5 7l1 6l1 7l-2 8l-3 6l-8 9l-7 4l-6 1l-7 0l-7 -1l-14 -5l-14 -10l-32 -27l-12 -6l-5 -2l-6 1l-4 2l-19 25l-8 5l-8 2l-27 1l-9 3l-4 2l-7 6l-5 6l-3 6l-2 9l0 27l5 12l1 5l-1 3l-6 4l-38 23l-4 4l-2 6l0 6l2 14l-1 7l-1 8l-4 6l-6 6l-9 4l-12 2l-43 6l-9 1l-5 2l-2 4l5 9l2 19l-1 6l-3 4l-15 5l-34 6l-15 1l-7 -2l-2 -1l-3 -4l-6 -40z","drs":null},"marina_bay":{"source":{"api":"OpenF1 location + laps","session_key":11384,"year":2026,"session":"Qualifying","driver_number":3,"lap_number":11,"lap_duration":91.373,"sector_times":[27.002,38.531,25.84],"driver":"Max VERSTAPPEN"},"lengthM":4856,"direction":"ccw","sectors":[332,700],"elevation":{"deltaM":5.3,"profile":[1.2,1.2,1.1,1.1,0.6,0.8,0.3,1.3,1.1,1.2,1.2,1.5,1.5,1.7,1.9,1.9,2.1,2.7,2.6,2.8,2.7,2.5,2.0,3.2,3.5,5.2,5.3,5.2,2.3,1.9,1.6,1.4,2.2,1.6,1.4,1.4,1.1,0.9,1.2,1.3,1.2]},"viewBox":"-29.4 80.0 558.8 341.5","fit":{"aligned":true,"rotationDeg":0,"shapeError":0.004},"path":"M480 249l-8 -51l-7 -55l-3 -13l-3 -5l-4 -2l-17 -5l-12 -10l-6 -2l-5 2l-3 4l-3 9l0 10l1 11l2 6l14 35l4 17l1 13l-1 8l-3 5l-5 4l-12 3l-15 1l-100 -8l-17 -3l-18 -7l-38 -22l-27 -19l-10 -4l-6 -1l-6 0l-2 1l-7 7l-9 14l-11 23l-4 5l-4 2l-4 -1l-3 -3l-18 -21l-6 -6l-7 -4l-9 -2l-3 1l-7 4l-8 11l-18 35l-34 57l-3 6l0 5l2 8l4 7l9 6l13 5l4 9l3 15l2 4l26 24l10 14l6 3l4 -2l3 -9l4 -31l15 -75l14 -39l3 -5l3 -2l5 0l7 3l39 34l16 9l7 2l14 2l128 8l4 1l3 2l5 14l6 8l7 3l13 2l55 2l9 0l9 -4l4 -4l6 -7l3 -8l3 -11l0 -15l-4 -26z","drs":{"year":2025,"session_key":9892,"zones":[[1,67],[221,339],[637,708],[754,854]]}},"miami":{"source":{"api":"OpenF1 location + laps","session_key":11276,"year":2026,"session":"Qualifying","driver_number":12,"lap_number":14,"lap_duration":87.798,"sector_times":[29.743,33.431,24.624],"driver":"Kimi ANTONELLI"},"lengthM":5345,"direction":"ccw","sectors":[335,682],"elevation":{"deltaM":3.7,"profile":[1.3,1.2,0.9,0.6,0.7,0.8,2.0,1.4,0.7,1.7,1.1,0.6,0.5,0.8,0.8,1.2,1.0,0.8,1.5,0.4,0.5,0.8,0.8,0.7,0.5,3.5,2.4,2.1,0.1,0.6,0.7,0.8,0.8,0.9,1.0,0.8,0.8,1.2,1.5,0.7,1.3]},"viewBox":"17.0 107.3 466.6 285.2","fit":{"aligned":true,"rotationDeg":0.7,"shapeError":0.005},"path":"M219 195l44 28l31 18l6 4l4 5l-1 6l-11 13l-4 6l-2 18l-4 9l-5 5l-7 5l-9 4l-11 2l-9 0l-11 -2l-16 -7l-39 -26l-20 -10l-6 -1l-12 0l-20 10l-10 1l-8 -3l-17 -13l-11 -3l-8 0l-9 4l-6 3l-6 7l-3 8l-1 6l1 4l2 3l3 3l5 2l23 2l31 5l8 1l66 0l13 1l10 2l32 11l13 4l18 2l13 1l18 -2l15 -3l49 -15l33 -14l32 -16l9 -6l2 -3l2 -4l-1 -3l-2 -3l-8 -7l-4 -5l-1 -6l2 -5l3 -5l4 -1l5 -1l10 -1l7 -2l6 -5l4 -8l0 -5l-4 -3l-1 -2l5 -20l-1 -3l-5 -2l-10 -2l-227 -10l-75 -2l-36 -4l-8 0l-4 1l-4 2l-1 4l1 3l6 6l15 9l5 3l6 0l5 -1l30 -12l7 -1l10 0l9 0l14 5l6 2l14 9z","drs":{"year":2025,"session_key":10029,"zones":[[0,54],[420,561],[764,885]]}},"monaco":{"source":{"api":"OpenF1 location + laps","session_key":11295,"year":2026,"session":"Qualifying","driver_number":12,"lap_number":27,"lap_duration":72.051,"sector_times":[18.934,33.989,19.128],"driver":"Kimi ANTONELLI"},"lengthM":3273,"direction":"cw","sectors":[318,740],"elevation":{"deltaM":42.0,"profile":[2.6,4.4,6.5,10.8,20.4,30.6,38.6,39.3,41.0,41.9,33.6,28.6,24.6,20.0,18.4,16.8,14.2,10.9,7.3,6.9,6.7,6.5,6.6,6.6,3.9,1.5,1.4,1.4,1.4,0.7,0.6,0.3,0.2,0.2,0.8,1.4,3.8,3.4,2.7,2.6,2.6]},"viewBox":"-166.6 -3.9 832.7 508.9","fit":{"aligned":true,"rotationDeg":1.7,"shapeError":0.005},"path":"M68 317l1 -32l5 -26l8 -26l6 -7l13 -3l34 -3l59 -13l23 -1l13 -4l30 -13l43 -6l15 -4l8 -7l7 -7l3 -7l1 -9l-1 -8l-4 -13l-17 -25l0 -4l1 -8l9 -14l19 -21l17 -23l14 -15l4 -2l8 3l3 3l6 23l5 9l5 7l5 2l3 -3l0 -5l-12 -15l-1 -5l1 -6l2 -3l14 -7l15 -2l8 8l1 8l-6 49l-7 26l-17 39l-14 17l-7 6l-54 26l-26 10l-30 7l-35 4l-4 3l-5 7l-3 2l-6 0l-13 -3l-91 7l-6 2l-7 4l-10 12l-5 11l-3 11l-2 21l0 6l3 10l5 5l4 10l6 21l2 33l-1 7l-6 6l0 14l6 17l11 18l26 19l1 7l-3 6l-7 3l-17 0l-10 -2l-3 -5l-4 -15l-13 -24l-11 -31l-9 -39l-3 -44z","drs":{"year":2025,"session_key":9975,"zones":[[911,1000]]}},"monza":{"source":{"api":"OpenF1 location + laps","session_key":11357,"year":2026,"session":"Qualifying","driver_number":10,"lap_number":17,"lap_duration":81.786,"sector_times":[26.817,27.706,27.263],"driver":"Pierre GASLY"},"lengthM":5759,"direction":"cw","sectors":[329,644],"elevation":{"deltaM":12.4,"profile":[2.8,3.8,4.7,5.8,6.6,7.3,7.7,8.0,8.4,9.2,9.3,9.7,10.9,12.2,12.3,12.0,11.8,11.2,10.7,9.5,9.0,8.9,8.6,8.2,8.2,8.3,4.1,5.5,6.4,5.8,5.2,4.5,3.4,2.5,1.0,0.3,0.0,0.3,1.2,2.0,2.8]},"viewBox":"-166.9 -5.1 833.4 509.3","fit":{"aligned":true,"rotationDeg":358.1,"shapeError":0.002},"path":"M125 379l10 -184l2 -7l7 -3l1 -3l-7 -29l0 -31l5 -22l6 -11l6 -8l14 -12l18 -9l24 -5l76 -8l4 -3l3 -5l5 -3l16 -5l38 -14l7 -1l7 2l4 3l6 10l5 48l-1 6l-5 5l-69 43l-91 83l-10 11l-3 23l-12 20l-2 7l-11 183l-3 15l-4 8l-8 5l-8 1l-6 -2l-10 -7l-9 -14l-4 -13l-2 -16l1 -58z","drs":{"year":2025,"session_key":9908,"zones":[[3,133],[528,659]]}},"red_bull_ring":{"source":{"api":"OpenF1 location + laps","session_key":11311,"year":2026,"session":"Qualifying","driver_number":63,"lap_number":19,"lap_duration":66.113,"sector_times":[16.424,29.62,20.069],"driver":"George RUSSELL"},"lengthM":4291,"direction":"cw","sectors":[282,675],"elevation":{"deltaM":63.4,"profile":[0.1,0.3,5.8,14.1,17.6,18.9,18.2,20.3,23.2,30.3,52.1,59.2,62.7,63.4,61.8,58.1,53.2,48.6,41.3,36.8,33.1,30.1,28.5,29.9,31.9,31.0,25.7,18.6,13.6,12.4,13.8,15.4,20.4,23.3,22.0,17.4,12.1,5.0,2.8,1.2,0.1]},"viewBox":"-5.8 94.4 509.7 311.5","fit":{"aligned":false,"rotationDeg":21.0,"shapeError":0.003,"note":"old turn markers did not match the measured track"},"path":"M312 448l-165 -17l-12 -3l-7 -5l-4 -7l-1 -3l-3 -19l-22 -103l-4 -31l-8 -85l-5 -25l-2 -7l-15 -37l-21 -45l-3 -8l0 -4l3 -4l4 -3l4 0l19 4l20 6l30 13l36 20l59 37l34 19l28 14l55 23l4 3l5 4l3 5l1 5l-2 5l-4 7l-6 6l-13 7l-10 3l-8 2l-18 1l-15 -3l-7 -1l-22 -11l-47 -27l-12 -4l-10 -2l-9 0l-5 2l-6 3l-5 4l-7 11l-2 5l-2 12l-1 10l2 10l8 39l6 13l7 8l5 3l6 3l11 1l6 -1l7 -2l34 -13l17 -4l13 1l10 2l155 56l16 8l6 3l9 9l5 8l3 8l0 9l-3 39l-1 10l-3 9l-4 4l-5 5l-8 3l-7 1l-21 1l-96 -10z","drs":{"year":2025,"session_key":9951,"zones":[[126,298],[345,484],[946,1082]]}},"rodriguez":{"source":{"api":"OpenF1 location + laps","session_key":11400,"year":2026,"session":"Qualifying","driver_number":44,"lap_number":19,"lap_duration":76.514,"sector_times":[26.852,30.03,19.632],"driver":"Lewis HAMILTON"},"lengthM":4247,"direction":"cw","sectors":[449,794],"elevation":{"deltaM":2.8,"profile":[0.7,0.8,0.8,0.8,0.6,0.5,0.3,0.3,0.5,0.3,0.5,0.5,0.8,0.8,1.3,1.8,2.1,2.3,2.8,2.6,2.5,2.0,1.1,1.1,0.8,0.8,0.8,0.7,0.8,0.8,0.7,0.8,0.3,0.8,0.7,0.8,0.5,0.3,0.5,0.2,0.7]},"viewBox":"-94.8 39.2 688.8 420.9","fit":{"aligned":false,"rotationDeg":19.0,"shapeError":0.003,"note":"old turn markers did not match the measured track"},"path":"M121 56l113 60l207 101l13 9l4 7l1 9l-6 12l-1 5l1 3l5 8l2 6l-3 9l-10 14l-20 20l-81 67l-42 32l-3 4l-2 6l2 4l6 9l1 5l-3 4l-27 9l-4 0l-5 -1l-4 -5l-1 -6l2 -4l36 -66l4 -12l0 -9l-2 -5l-13 -19l-6 -22l-4 -7l-3 -5l-10 -7l-23 -10l-9 -7l-5 -12l-3 -20l-2 -6l-12 -16l-18 -16l-14 -11l-19 -11l-68 -33l-9 -5l-5 -8l-1 -8l2 -9l9 -23l1 -8l-3 -4l-4 -1l-10 3l-8 -1l-21 -11l-5 -6l0 -7l6 -10l8 -6l11 -4l8 0l15 2l12 4l20 10z","drs":{"year":2025,"session_key":9873,"zones":[[35,252],[342,452],[737,829]]}},"sepang":{"source":{"api":"OpenF1 location + laps","session_key":11730,"year":2026,"session":"Qualifying","driver_number":3,"lap_number":11,"lap_duration":95.13,"sector_times":[24.609,31.505,39.016],"driver":"Max VERSTAPPEN"},"lengthM":5501,"direction":"cw","sectors":[259,588],"elevation":{"deltaM":21.7,"profile":[13.3,13.3,15.2,15.1,14.8,13.4,11.4,5.5,0.8,1.7,8.5,13.7,17.0,18.1,14.0,15.5,16.4,17.0,16.5,15.6,14.5,12.3,11.5,15.3,19.7,21.7,20.0,16.7,10.8,11.6,13.3,14.4,13.5,13.4,13.4,13.5,15.3,15.1,13.8,13.4,13.3]},"viewBox":"-96.3 39.0 688.1 420.5","fit":{"aligned":true,"rotationDeg":321.1,"shapeError":0.007},"path":"M274 228l-166 159l-7 5l-7 2l-6 0l-6 -3l-4 -8l0 -8l7 -6l10 -4l7 -4l2 -4l0 -3l-3 -6l-7 -5l-16 -4l-10 -6l-10 -9l-8 -11l-12 -18l-8 -15l-2 -14l1 -13l3 -11l7 -15l37 -57l16 -29l22 -42l7 -9l3 -3l6 -1l9 2l11 8l24 24l24 20l20 11l18 3l9 -1l11 -3l10 -5l6 -6l8 -11l5 -13l1 -15l3 -9l4 -9l5 -5l9 -7l12 -6l17 -2l16 2l92 17l8 4l6 5l7 10l3 14l-1 10l-6 12l-17 19l-54 49l-32 31l-22 23l-7 11l0 7l5 3l9 1l25 -3l11 1l10 4l11 10l10 16l5 16l2 11l0 13l-2 5l-2 4l-7 5l-4 2l-10 2l-74 -4l-22 0l-9 2l-7 4l-9 7l-6 7l-14 30l-5 7l-7 8l-9 6l-19 9l-11 2l-14 -2l-9 -6l-5 -8l-1 -8l3 -8l6 -9l97 -110l66 -77l52 -56l9 -13l2 -6l0 -5l-5 -9l-8 -5l-7 1l-4 1l-12 11l-98 95z","drs":null},"shanghai":{"source":{"api":"OpenF1 location + laps","session_key":11241,"year":2026,"session":"Qualifying","driver_number":12,"lap_number":14,"lap_duration":92.064,"sector_times":[24.013,27.664,40.387],"driver":"Kimi ANTONELLI"},"lengthM":5463,"direction":"cw","sectors":[262,549],"elevation":{"deltaM":7.1,"profile":[1.6,0.1,0.1,0.1,3.8,6.1,6.6,2.4,0.3,0.1,1.7,1.6,0.6,0.3,1.5,0.4,0.2,2.4,2.6,0.7,0.3,0.3,0.3,0.3,2.1,3.5,3.1,2.1,1.0,0.4,0.2,0.3,0.3,0.4,0.4,0.4,0.3,0.4,2.0,1.7,0.1]},"viewBox":"-106.6 31.5 714.6 436.7","fit":{"aligned":true,"rotationDeg":99.5,"shapeError":0.023},"path":"M139 278l-9 -191l4 -13l6 -8l12 -8l9 -2l9 1l10 4l7 6l2 7l0 11l-5 8l-3 1l-7 0l-14 -7l-7 1l-5 5l-1 5l3 8l8 7l7 4l10 2l9 -2l8 -4l85 -51l83 -13l4 1l3 3l0 4l-3 5l-11 10l-9 7l-15 8l-60 21l-10 5l-8 6l-10 15l-3 16l1 12l4 11l5 8l6 6l29 21l6 8l4 11l-1 10l-2 6l-7 10l-10 6l-31 10l-3 4l0 9l20 23l2 0l11 -2l150 -57l1 -1l2 -5l-12 -19l2 -8l6 -5l6 -4l6 -1l10 0l8 2l6 4l5 5l5 9l1 13l-2 13l-6 10l-10 11l-6 3l-410 175l-3 -2l0 -4l7 -10l10 -10l95 -47l1 -4l-6 -101z","drs":{"year":2025,"session_key":9994,"zones":[[720,853],[966,1086]]}},"silverstone":{"source":{"api":"OpenF1 location + laps","session_key":11322,"year":2026,"session":"Qualifying","driver_number":12,"lap_number":18,"lap_duration":88.111,"sector_times":[28.348,35.521,24.242],"driver":"Kimi ANTONELLI"},"lengthM":5825,"direction":"cw","sectors":[311,729],"elevation":{"deltaM":11.3,"profile":[0.2,1.1,3.8,6.2,7.7,9.0,9.2,10.2,10.2,10.3,10.0,10.2,10.1,9.7,7.4,7.1,7.8,7.3,6.4,6.0,6.3,7.6,8.7,10.4,11.3,10.4,9.8,9.2,7.5,6.6,6.0,4.7,3.2,5.2,7.0,2.7,1.6,1.7,1.4,0.4,0.1]},"viewBox":"-170.0 -3.9 840.3 513.5","fit":{"aligned":false,"rotationDeg":35.1,"shapeError":0.003,"note":"old turn markers did not match the measured track"},"path":"M82 262l84 -29l12 -3l11 -1l18 6l29 23l14 6l15 1l34 -5l9 0l6 1l5 4l2 7l-8 22l1 6l3 5l6 0l7 -2l8 -6l9 -8l6 -10l4 -9l0 -18l-42 -163l-8 -11l-8 -5l-7 -1l-10 4l-13 14l-7 3l-8 0l-4 -2l-3 -5l0 -10l8 -11l12 -9l18 -9l17 -5l20 -1l15 2l14 4l90 48l7 6l11 21l1 12l-2 9l-10 27l-11 22l-26 42l-16 47l-23 22l-7 11l-5 28l-5 9l-8 5l-8 3l-27 0l-24 7l-124 69l-32 16l-16 6l-7 2l-13 0l-8 -4l-9 -9l-3 -6l-2 -12l2 -25l0 -21l-1 -23l-4 -25l-3 -6l-5 -3l-13 -1l-3 -1l-4 -5l-3 -6l0 -10l1 -8l8 -15l10 -8l23 -9z","drs":{"year":2025,"session_key":9943,"zones":[[222,318],[713,842]]}},"spa":{"source":{"api":"OpenF1 location + laps","session_key":11330,"year":2026,"session":"Qualifying","driver_number":12,"lap_number":14,"lap_duration":104.361,"sector_times":[30.16,46.059,28.142],"driver":"Kimi ANTONELLI"},"lengthM":6952,"direction":"cw","sectors":[323,725],"elevation":{"deltaM":102.4,"profile":[48.3,52.1,56.8,54.9,47.0,34.9,24.2,38.6,54.3,67.6,77.3,88.5,97.4,101.5,101.9,96.8,87.7,80.6,72.1,61.0,49.0,32.7,19.1,10.0,9.1,10.6,10.9,8.8,4.4,0.6,3.5,11.6,16.1,23.5,28.2,30.6,38.0,41.6,43.2,45.5,48.4]},"viewBox":"-165.4 -3.5 830.7 507.6","fit":{"aligned":false,"rotationDeg":62,"shapeError":0.005,"note":"old turn markers did not match the measured track"},"path":"M409 113l38 -68l5 -4l3 0l2 2l2 4l1 40l-4 25l-25 74l-1 20l-2 8l-4 5l-21 21l-28 55l-10 14l-115 122l-9 8l-5 2l-17 -3l-5 1l-6 4l-12 12l-8 4l-8 0l-5 -2l-53 -26l-9 -7l-2 -6l1 -4l5 -6l7 -1l7 2l22 12l8 1l7 -3l28 -31l51 -46l4 -7l1 -8l-1 -8l-5 -11l-9 -12l-10 -5l-11 -3l-15 0l-61 11l-9 0l-6 -2l-8 -8l-2 -4l-1 -16l-4 -6l-4 -4l-13 -4l-39 0l-5 -2l-5 -4l-3 -9l0 -11l2 -15l4 -8l9 -9l9 -4l19 -4l17 2l22 5l20 7l45 27l17 7l26 3l34 -4l8 -2l11 -7l42 -48l35 -28l12 -5l8 8l5 -2l4 -5l19 -35z","drs":{"year":2025,"session_key":9935,"zones":[[1,42],[231,333]]}},"suzuka":{"source":{"api":"OpenF1 location + laps","session_key":11249,"year":2026,"session":"Qualifying","driver_number":12,"lap_number":11,"lap_duration":88.778,"sector_times":[31.855,39.439,17.484],"driver":"Kimi ANTONELLI"},"lengthM":5770,"direction":"cw","sectors":[377,813],"elevation":{"deltaM":40.2,"profile":[19.8,14.8,9.6,4.4,0.0,2.4,4.5,8.8,15.2,20.7,21.1,19.9,30.2,33.4,30.8,27.6,25.9,26.0,34.2,37.5,38.3,38.5,39.8,34.7,37.4,39.8,40.1,40.0,37.7,28.2,27.9,31.9,32.1,32.1,34.4,37.0,36.7,35.5,31.1,23.9,19.8]},"viewBox":"-5.3 94.7 508.9 311.0","fit":{"aligned":true,"rotationDeg":1.3,"shapeError":0.007},"path":"M386 221l96 119l3 6l1 5l0 4l-3 12l-3 4l-4 4l-4 1l-7 0l-7 -4l-3 -3l-13 -23l-9 -10l-6 -4l-15 -3l-4 -1l-5 -3l-4 -6l-6 -19l-4 -7l-4 -3l-6 -2l-14 -1l-6 -2l-6 -4l-4 -4l-3 -6l-1 -6l9 -23l0 -6l-2 -4l-4 -6l-7 -5l-14 -5l-12 -2l-13 0l-6 2l-8 3l-12 8l-16 21l-12 12l-4 1l-18 3l-11 -1l-5 -2l-3 -5l-11 -64l0 -6l3 -9l7 -14l0 -4l-3 -3l-3 -1l-4 2l-18 27l-5 7l-5 4l-5 3l-7 3l-15 2l-10 0l-19 -5l-15 -6l-13 -10l-6 -7l-5 -7l-11 -26l-7 -12l-4 -5l-3 -1l-6 -2l-11 1l-9 3l-4 4l-2 5l0 6l2 7l4 6l8 8l20 14l22 14l16 8l24 9l102 37l8 0l9 -3l17 -9l8 -6l31 -29l7 -5l7 -1l8 5l5 0l11 -8l7 -2l9 0l5 1l9 3l6 4l11 10l13 16z","drs":{"year":2025,"session_key":10002,"zones":[[9,106]]}},"vegas":{"source":{"api":"OpenF1 location + laps","session_key":9854,"year":2025,"session":"Qualifying","driver_number":4,"lap_number":24,"lap_duration":107.934,"sector_times":[30.43,36.842,40.662],"driver":"Lando NORRIS"},"lengthM":6144,"direction":"ccw","sectors":[270,545],"elevation":{"deltaM":16.2,"profile":[6.4,6.4,6.2,6.1,6.6,5.3,4.3,4.7,4.5,4.6,4.5,3.2,2.0,1.6,0.9,1.0,0.4,0.0,0.6,1.7,3.3,4.7,4.4,5.3,5.5,6.3,8.0,10.1,12.5,13.7,14.2,14.2,15.6,16.0,16.2,16.2,15.8,14.6,13.0,10.5,6.5]},"viewBox":"1.7 98.1 495.4 302.7","fit":{"aligned":true,"rotationDeg":270.9,"shapeError":0.004},"path":"M444 161l-38 -35l-3 -2l-6 0l-4 2l-3 3l-2 5l0 6l2 5l3 5l11 12l2 5l0 4l-1 6l-5 9l-6 5l-5 2l-8 2l-27 1l-149 3l-8 -2l-3 -4l0 -4l0 -33l-1 -8l-3 -6l-4 -8l-8 -8l-7 -5l-11 -3l-4 0l-5 2l-5 8l-3 2l-6 -1l-12 -6l-6 1l-3 1l-1 4l-1 66l-1 13l-3 9l-6 12l-9 8l-8 5l-27 12l-8 6l-5 7l-7 12l-4 13l-1 11l2 5l10 3l18 9l43 24l23 11l35 11l29 6l20 3l21 1l63 1l142 3l8 -1l4 -2l3 -2l2 -8l7 -9l2 -8l1 -136l-2 -20l-3 -11l-8 -12l-10 -9z","drs":{"year":2024,"session_key":9640,"zones":[[118,230],[694,816]]}},"villeneuve":{"source":{"api":"OpenF1 location + laps","session_key":11287,"year":2026,"session":"Qualifying","driver_number":63,"lap_number":23,"lap_duration":72.578,"sector_times":[20.6,22.902,29.076],"driver":"George RUSSELL"},"lengthM":4306,"direction":"cw","sectors":[247,569],"elevation":{"deltaM":5.2,"profile":[0.2,0.6,0.8,0.9,1.6,4.0,5.2,4.9,3.5,0.8,0.5,0.4,1.3,2.3,3.0,3.9,4.0,3.9,3.7,3.8,3.9,3.3,3.3,3.3,3.3,3.1,3.0,2.9,2.9,2.4,2.0,0.4,0.3,0.0,0.2,0.6,0.3,0.0,0.2,0.2,0.2]},"viewBox":"-163.4 -3.6 832.3 508.6","fit":{"aligned":true,"rotationDeg":1.3,"shapeError":0.008},"path":"M313 412l0 16l-3 32l3 7l11 9l0 5l-3 3l-3 1l-8 0l-19 -5l-16 -10l-19 -16l-8 -11l1 -11l-3 -8l-13 -17l-15 -13l-6 -8l-3 -13l1 -29l-2 -9l-4 -5l-14 -1l-7 -5l-5 -11l-3 -24l-1 -32l1 -25l4 -24l7 -28l4 -10l11 -5l8 -8l11 -41l3 -21l2 -28l-7 -46l2 -4l3 0l3 1l2 7l3 21l27 69l11 39l28 134l0 7l-5 11l0 9l21 95z","drs":{"year":2025,"session_key":9959,"zones":[[337,435],[691,873],[921,1000]]}},"yas_marina":{"source":{"api":"OpenF1 location + laps","session_key":9835,"year":2025,"session":"Qualifying","driver_number":1,"lap_number":17,"lap_duration":82.207,"sector_times":[16.858,35.71,29.639],"driver":"Max VERSTAPPEN"},"lengthM":5229,"direction":"ccw","sectors":[229,674],"elevation":{"deltaM":11.1,"profile":[0.1,0.2,0.2,1.1,1.3,5.7,10.6,10.6,5.2,2.9,3.8,3.4,1.4,2.6,2.8,2.8,2.5,0.6,0.7,1.2,2.6,3.3,2.1,1.3,1.3,1.1,1.2,0.7,1.8,1.2,0.8,0.8,0.7,1.1,0.9,0.9,1.2,2.1,1.9,1.8,0.2]},"viewBox":"-169.4 -9.3 838.9 512.6","fit":{"aligned":true,"rotationDeg":358.6,"shapeError":0.005},"path":"M218 283l92 -13l6 -3l3 -8l0 -10l-3 -19l-6 -20l-5 -8l-10 -8l-25 -8l-10 -11l-3 -8l-1 -11l6 -46l-2 -39l-6 -43l-5 -9l-7 -2l-7 5l-4 8l-15 49l-73 225l-2 10l0 8l3 4l11 -1l5 3l7 25l6 12l9 14l9 10l59 48l24 17l23 12l46 17l5 0l9 -3l4 -5l2 -9l-2 -9l-3 -6l-10 -8l-65 -7l-19 -10l-12 -12l-6 -17l0 -10l2 -7l4 -2l18 -3l4 -3l3 -5l0 -16l-4 -6l-4 -4l-7 -2l-6 1l-50 7l-13 -4l-5 -4l-15 -26l-3 -9l1 -12l1 -3l5 -2l41 -4z","drs":{"year":2025,"session_key":9835,"zones":[[331,480],[549,678]]}},"zandvoort":{"source":{"api":"OpenF1 location + laps","session_key":11349,"year":2026,"session":"Qualifying","driver_number":1,"lap_number":20,"lap_duration":71.163,"sector_times":[24.456,24.898,21.809],"driver":"Lando NORRIS"},"lengthM":4208,"direction":"cw","sectors":[348,690],"elevation":{"deltaM":9.0,"profile":[2.8,2.8,3.9,3.8,3.4,2.2,2.1,3.9,2.5,2.3,8.6,4.0,1.7,7.7,8.9,2.3,4.4,2.6,1.4,1.5,1.3,1.4,1.4,1.9,2.0,2.3,2.7,3.7,2.4,1.2,0.0,0.3,0.4,0.3,0.4,1.9,5.3,5.0,3.1,2.8,2.8]},"viewBox":"-166.5 -5.3 832.5 508.7","fit":{"aligned":false,"rotationDeg":64.2,"shapeError":0.009,"note":"old turn markers did not match the measured track"},"path":"M303 53l74 -4l59 -8l7 0l8 3l5 5l4 6l1 10l-4 7l-5 6l-6 3l-21 5l-42 2l-15 3l-14 5l-19 11l-10 3l-11 -1l-6 -4l-26 -22l-11 -6l-6 0l-10 4l-4 5l-2 6l1 9l7 11l36 37l15 21l10 21l12 40l11 27l10 13l9 8l35 24l16 16l17 29l16 36l5 14l1 13l-3 15l-4 10l-10 11l-11 8l-16 5l-15 0l-43 -5l-47 0l-12 -1l-12 -8l-9 -13l-10 -26l-2 -25l0 -9l5 -15l5 -7l6 -4l13 2l17 9l9 9l25 34l13 10l7 2l6 0l9 -5l4 -4l5 -8l1 -5l0 -12l-16 -47l-12 -22l-16 -24l-20 -24l-28 -29l-30 -29l-31 -27l-2 -7l3 -10l1 -8l-3 -8l-5 -5l-7 -4l-10 2l-16 9l-81 60l-13 6l-8 1l-12 -2l-11 -8l-11 -20l-10 -29l-2 -23l3 -22l6 -12l6 -8l12 -11l12 -6l11 -2l210 -16z","drs":{"year":2025,"session_key":9916,"zones":[[612,706],[842,1053]]}}};
/* TRACK_OUTLINES:END */
/* LEGACY_ROUTES:BEGIN
https://github.com/bacinger/f1-circuits · MIT
Copyright (c) 2019-2025 Tomislav Bacinger

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


*/
Object.assign(TRACK_OUTLINES,{"ricard":{"path":"M260.9 269.6l-18.5 -14.1l-16 -12.5l-16.6 -12.2l-14.7 -11.4l-11.2 -8.5l-1.5 -1l-2.4 -0.8l-2.8 -0.2l-2.7 0l-2.1 0.3l-1.8 0.7l-1.9 1.4l-1.4 1.8l-1.6 2.3l-1.6 1.5l-2.2 1.5l-2.5 0.9l-2.5 0.3l-2.7 -0.2l-3.3 -1.3l-11.2 -6.2l-2.9 -1.7l-2.2 -1.6l-5 -5.2l-3.7 -3.8l-6 -4.4l-7.5 -6l-5.7 -3.8l-4.3 -3l-4 -2.1l-3.7 -1.9l-7.2 -3l-8.2 -3.5l-9 -5.1l-11.1 -6.6l-1.9 -1.6l-1.2 -1.1l-0.6 -1.4l-0.4 -1.4l0 -1.4l1 -5.5l0.2 -1.8l-0.1 -1.3l-0.3 -1.6l-0.9 -1.9l-0.8 -1.5l-1.4 -1.5l-1.7 -1.4l-2.3 -1l-2.8 -0.3l-2.8 0l-9.6 1.5l-2.8 0.1l-1.5 -0.4l-0.9 -0.9l-0.4 -1.2l0 -0.9l0.5 -2l4.8 -14.2l0.7 -1.5l0.9 -1.1l1.6 -1.5l1.7 -1l2 -0.7l2.1 -0.3l1.9 0.2l2.8 0.8l3.2 1.4l2.8 1.7l3.1 2.4l3.2 2.9l1.6 1.8l1.6 2.5l1.8 2.3l1.1 2.1l1.2 1.9l4.1 9.8l0.7 1.7l1 1.7l0.9 1.3l0.9 1.1l1.5 1.3l1.9 0.9l18.2 6.8l78 29.1l26.1 9.9l64.7 24.2l20.4 7.6l1.9 0.4l1.7 -0.4l1.6 -1.1l7.1 -6.7l1.4 -1l1.6 -0.8l1.6 0l2 0.3l2.1 1.3l1.4 1.3l5.4 8.2l1.6 1.8l3.4 2.4l18.8 12.9l2.6 1.5l2.8 1.2l22.4 8.5l25.2 9.4l21.1 7.8l22 8.3l18.5 7.2l2.3 1l2.4 1.3l2.4 1.7l2.8 2.2l2.6 2.7l2.2 2.6l1.8 2.6l1.3 2.5l1.2 3.2l1 3.2l0.4 2.2l0.2 2.5l0 3.3l0.2 47l-0.1 2.2l-0.3 2.4l-0.6 2.3l-1 2.1l-1.4 2.6l-1.6 2.1l-1.6 1.8l-1.8 1.4l-2.1 1.4l-2.8 1.2l-2.7 1l-3 0.7l-2.9 0.1l-2.9 -0.3l-3.2 -0.9l-3.1 -1.6l-3.1 -2.1l-2.3 -2l-1.7 -2.1l-1.1 -1.8l-0.7 -1.8l-0.3 -2l0.3 -2.1l0.6 -2.1l1.5 -3.5l3.2 -5.9l3.1 -5.1l3.3 -4.6l9.9 -12.9l1.2 -1.8l1.4 -2.6l0.9 -2.5l0.6 -2.5l0 -3.5l-0.4 -2.8l-0.6 -2.1l-0.7 -1.7l-1.3 -1.7l-1.8 -1.6l-2.2 -1.3l-2.2 -0.4l-2.2 0.1l-2.2 0.7l-2.2 1.1l-2.6 1.6l-4 2.2l-4.7 1.9l-4.7 1.6l-4.8 1.1l-4.8 0.7l-6.1 0l-5.7 -0.4l-5.1 -1.2l-5.1 -1.4l-4.9 -2.2l-4.9 -2.8l-4.6 -3.5l-4 -3.7l-4.1 -4.5l-2.2 -2l-2.6 -1.6l-3.2 -1.1l-3.7 -0.2l-3.1 0.2l-3.1 0.9l-2.9 1.6l-2.5 2.1l-1.7 2.2l-1.1 1.7l-0.7 1.5l-0.4 2.9l-0.4 13.9l-0.3 1.3l-0.7 1l-1.2 0.7l-1.6 0.1l-1.6 -0.6l-26.3 -20.3z","viewBox":"0 0 500 500","direction":"cw","lengthM":5842,"source":{"api":"GeoJSON","id":"fr-1969","license":"MIT","event":"2022/france"}},"hockenheimring":{"path":"M64.2 316.1l-18.1 -36.9l-17.7 -33l-0.4 -2.5l0.8 -2.6l8 -18.2l3.8 -8.2l4 -7.5l4.4 -6.6l4.3 -5.6l8 -9.3l17.2 -17.7l53.3 -55.9l2.3 -1.1l3 -0.5l2.5 1.1l2.6 2.5l2.9 4.6l2.1 5.7l0.4 5l-0.2 6.9l0.6 3.7l0.8 3.2l2.2 4.4l2.5 3.3l4.3 3.1l12.5 7.7l13.4 7.6l14 7l13.3 6.2l9.9 4.2l12.4 4.3l12.4 3.4l10.7 2.5l14.4 2.6l10 1.3l11.5 1l9.7 0.1l12.6 -0.6l12.3 -1.3l12.4 -2.4l14 -3.7l26.1 -8.8l85.7 -32.5l2.7 -0.5l2.4 0.7l1.4 1.9l0.4 2.1l-0.7 1.9l-1.5 1.6l-32.9 21.6l-68.6 45.3l-4.9 1.9l-5.4 0.5l-75.5 -9.4l-3.3 0l-2.2 1.9l-1.3 4.1l-0.4 6.8l0.6 8.4l2.1 6.9l3.6 6.4l4.4 5.9l1.7 3.4l0.7 3.5l0 3.2l-0.9 3.4l-2.3 4.6l-2.7 3.9l-3.4 3.3l-6.7 5.3l-36.4 24.3l-43.2 28.2l-4 2.1l-4.3 1.4l-3.9 0.3l-4.5 -0.4l-3.8 -0.8l-3.8 -1.6l-3.6 -2.5l-4 -3.4l-4.8 -6l-38.8 -45.8l-2.9 -2.4l-3.2 -1.6l-3.6 -0.3l-3.5 0.3l-3 1.5l-2.4 2.4l-1.9 2.9l-1.1 3.3l-0.1 3.6l0.6 4l6.3 19.5l1.6 3.2l2.3 3.3l3.5 2.9l3.6 1.8l7.9 3l3.8 2.1l2.9 2.7l3.1 3.9l9.8 13.9l1.7 3.8l0.7 2.7l-0.3 2.9l-0.8 3.1l-2.3 3l-3.9 3.2l-14.6 10.4l-5 2.7l-3.4 0.7l-3.8 0l-4.4 -1l-4.1 -2.6l-3.6 -3.6l-3.3 -4.7l-2.9 -5.1z","viewBox":"0 0 500 500","direction":"cw","lengthM":4574,"source":{"api":"GeoJSON","id":"de-1932","license":"MIT","event":"2019/germany"}},"sochi":{"path":"M431.5 190l-26.1 40.3l-5.9 6.1l-8 6.1l-8.9 4.8l-12.7 4l-33.4 8.9l-49.8 13.4l-53.1 14.1l-3.5 -0.4l-1.2 -1l-0.8 -3.3l-1.4 -4.6l-2.2 -3.4l-24 -23.5l-8.7 -6.3l-10.7 -4.3l-12.8 -1.1l-12.6 2.5l-10.6 5.5l-8.3 7.8l-5 7.5l-4.1 9.2l-1.5 10l0.7 11.1l2.9 9.4l15 31.1l0.3 3.5l-1.4 2.8l-3.4 2.5l-79.5 47.3l-2.4 1l-3.8 0.1l-2.8 -1.6l-1.8 -2.4l-19.7 -44l-1.9 -7.5l-0.4 -6l0.6 -6.7l5 -25.6l1 -2.1l1.9 -1.1l2.5 -0.7l64.8 -9.7l1.6 -0.7l1.5 -1.2l1.2 -1.7l4 -16l0.3 -2.4l0.3 -3l-0.4 -2.6l-20.1 -56.7l0 -2.3l0.8 -2l1.5 -2l2.2 -1.5l20.2 -8.2l9.3 -2.2l8.8 -1.6l12 -0.9l10.5 0.2l12.1 1.2l11.4 2.2l20 3.3l10.7 2.7l11 3.9l11.8 4.8l40.7 18.6l11.2 3.9l10.1 2.1l11.3 1l11.6 -0.5l10.9 -2l16.5 -4.8l3.1 0.8l1.3 2l5.2 17.7l2.4 2.5l4.1 1.5l4.5 -0.3l6.5 -1.5l7.2 -3.6l6.4 -5.8l5.3 -7.5l11.8 -16.9l0.6 -2l-0.3 -1.6l-2.2 -1.8l-10.7 -7.9l-1.9 -2.8l-0.7 -3.9l1.2 -3.6l17.1 -26.3l15.2 -24.9l12.2 -18.8l2.7 -1.7l3.5 1l27.2 12.1l2.6 1.5l0.9 2.2l-0.7 2.6z","viewBox":"0 0 500 500","direction":"cw","lengthM":5848,"source":{"api":"GeoJSON","id":"ru-2014","license":"MIT","event":"2021/russia"}},"nurburgring":{"path":"M364.7 98.2l-80.5 82.2l-16.8 16.4l-8 6.3l-7.9 5.8l-17.4 12l-3.7 0.5l-2.3 -1.3l-1.2 -2.9l0.8 -4.1l2.4 -9.2l3.9 -8.1l7.6 -13.9l0.7 -3.4l-0.2 -4.2l-1.5 -4.5l-3.1 -4.3l-3.2 -2.8l-3.8 -2l-4.5 -0.9l-3 0.2l-18.5 2.7l-8.4 2.3l-7.5 2.4l-5.5 3.4l-3 2.7l-1.3 2.9l-0.1 4.3l0.9 4.2l3.7 3.5l5 1.4l8.8 -0.4l4.9 0.2l2.8 1.3l2.7 3.1l0.6 3.6l-0.8 9l-1.5 13.2l-3.7 21.6l-2 10.9l-1.9 9.4l-1.7 6.3l-7.3 22l-6.4 21.1l-2.2 6.6l-0.4 3.3l-0.2 3.1l0.9 4.1l1.5 3.5l2.2 3.5l3.3 3.2l2.3 1.4l9.7 4.7l11.6 5.3l3.4 2.6l1.8 2.9l0.9 2.5l0.2 3.2l-0.3 1.7l-1.1 3.9l-3.7 3.5l-14.6 7.7l-19.2 10.9l-9.2 6l-9.1 6.5l-14.2 12.9l-7.5 7.4l-7 8.6l-6.7 8.8l-6.2 9.1l-11.1 18.9l-3.5 3.6l-4 1.4l-3.5 0.1l-3.8 -1.2l-3.2 -2.4l-2.3 -3.2l-0.8 -3.9l0.1 -3.7l1.5 -3.7l5.8 -6l47.6 -47.5l5.6 -5.6l2.1 -3.3l2 -4.5l1.4 -5.3l0.3 -7l-1.1 -6.3l-3.3 -9.8l-0.8 -5l0 -8.4l1.4 -6.7l21 -65.4l9.1 -28.5l3.1 -11.2l-0.6 -3.7l-2.3 -4.3l-1.6 -1.9l-2.2 -1.2l-35.9 -15.9l-4.1 -3.5l-2.2 -3.5l-1.3 -4.2l-0.3 -5.8l0.9 -3.8l2.1 -4.3l4.9 -6.3l30.6 -36.9l30.2 -36.9l3.3 -2.6l4.2 -3.1l5.6 -2.6l21.8 -6.3l96.2 -25.2l1.2 -1.2l0.1 -1.9l-0.9 -3.1l-0.8 -3.7l0.7 -2.7l4.1 -2.4l16.3 -7.4l10.1 -2.9l34.9 -8.1l5.1 0l4.6 2.3l3.5 3.8l1.7 3.4l0.7 3.3l-0.1 4.9l-1.5 4.6l-46.1 47.1z","viewBox":"0 0 500 500","direction":"cw","lengthM":5148,"source":{"api":"GeoJSON","id":"de-1927","license":"MIT","event":"2020/germany"}},"portimao":{"path":"M161.8 214.4l-34.1 -117.2l-7.7 -27.9l-0.3 -3.5l1.8 -3.2l3.6 -3.6l4.5 -2.8l21.6 -16.1l15.1 -10.6l5.1 -1.5l4 0.3l48.7 11.8l2.6 2.4l1.1 2.7l0.3 2.6l-0.8 3l-2.9 3l-27.7 16.3l-4.2 3.5l-3.5 5.1l-1.2 3.1l-1.3 5.1l0.5 8.2l53.2 185.7l2.7 8.3l3.5 3l3.7 0l3.7 -2l2.2 -3.5l0.6 -7.2l5.7 -54.5l0.8 -10.9l-1.4 -12.6l-2.6 -8.7l-3.5 -7.9l-26.9 -51.2l-1.4 -5.7l0.6 -6.2l2 -5.4l4.6 -6.5l20.7 -24.6l3.1 -1.2l3.5 -0.5l5.2 1l4.2 2.9l2.1 3.6l16.3 112.3l1 5l2.6 6.3l2.5 4.9l5.8 6.4l8.2 5.7l54.9 28.2l4.7 4.4l5.3 7.6l4.9 12.9l0.8 5.3l-0.9 4.3l-1.8 2.9l-3.5 3.1l-58.8 18l-3.8 2l-5.4 4.5l-5.8 6.4l-4.2 7.9l-2.1 9.1l-7 47l0.5 4.4l2.4 3.3l3.8 3.7l5.7 0.8l4.6 -1l2.1 -1.6l36.5 -44.2l5.3 -2.7l5.6 -1.2l7.1 1.7l5.9 5.2l4.2 5.8l1.7 4.2l1.7 8.6l-0.2 4.9l-1 5.7l-2.7 5.7l-7.3 10.1l-37 44.5l-7.9 6.7l-7.1 4.7l-5.7 2.8l-8.8 3.1l-8.4 1.6l-10.5 0l-8.2 -1.3l-8.3 -2.2l-8.1 -3.8l-8.2 -4.8l-6.8 -6.5l-5.6 -6.4l-5.9 -8.8l-63.5 -220z","viewBox":"0 0 500 500","direction":"cw","lengthM":4653,"source":{"api":"GeoJSON","id":"pt-2008","license":"MIT","event":"2020/portugal"}},"mugello":{"path":"M248.4 243l11.7 -25.8l10.7 -22.2l21.8 -37.1l17.5 -30.6l15.1 -34.2l20.8 -53.1l3.2 -5.3l3.3 -3l3.6 -2.6l7.1 -1.1l6 1.1l4.8 2.9l3.6 4.4l2.6 5l0.2 10.2l-1.6 10.8l-5.5 29.9l-0.2 3.8l0.9 3.3l2 3.9l3.1 3.2l8.3 5l13.7 9l3.1 4.3l1.7 5.3l0.6 4.5l-0.2 4.7l-1.7 5.3l-3.3 5.7l-60.5 92l-1.2 3.6l-0.5 3.3l0.2 2.9l0.6 2.9l1.9 4.9l6.3 13.4l1.2 4.5l0 3.8l-0.6 4l-1.4 3.7l-1.7 3l-4.6 6.3l-57.4 70.2l-2.6 2.3l-3.4 2.3l-3.4 1.5l-2.8 0.8l-3.3 0.1l-30.6 -0.2l-3.9 0.7l-6.8 2.5l-5.1 3.3l-3.9 3.5l-3.3 4.4l-3.1 5.4l-2.1 5.4l-13.9 39.4l-2 5.8l-2.5 5.7l-3.9 6l-3.6 4.2l-5.1 4.2l-4.8 3l-6.7 2l-6.3 0.9l-6.5 -0.3l-8.7 -1.9l-4.1 -1l-4.5 -1.8l-26.9 -14.1l-4.6 -2.9l-4.8 -5l-3 -4.7l-2.7 -5.7l-1.2 -7.1l0 -5.1l1 -9.8l16.5 -85.7l1 -3.2l2.5 -4.4l3.6 -2.7l3.6 -1.9l6 -1l20.2 -0.1l4 -0.8l3.6 -1.6l3.5 -2.7l4.4 -5.1l2.4 -6.4l28.7 -100.8l1.8 -4.8l3.4 -5.3l4.1 -3.9l4.1 -2.5l5 -1.2l5 0l5.9 1.4l5.8 3.7l3.9 4.7l1.9 4.8l1.1 6.7l-0.8 5.9l-2.9 7.4l-8.2 12.6l-18 22.3l-1.5 3.3l-1.1 3.7l-0.4 4.7l-0.1 21.6l-0.9 3.5l-3.8 6.4l-78.8 106.2l-1.6 3.8l-2.1 5.1l-0.7 4.1l0.1 8.1l1.3 4.6l3.6 6.1l4.5 4.3l7.2 3.7l5.3 0.7l8 -0.8l7.1 -2.6l6.4 -4.4l6.5 -6.6l6.7 -10.3l23.6 -52.2z","viewBox":"0 0 500 500","direction":"cw","lengthM":5245,"source":{"api":"GeoJSON","id":"it-1914","license":"MIT","event":"2020/tuscany"}},"istanbul":{"path":"M184.4 420.4l68.6 -15.2l5.4 -2.4l2.5 -4.9l-0.7 -4l-4.4 -18.4l-2.6 -9.6l0 -7.2l1.8 -10.3l6.2 -11.1l10.2 -9.8l20.7 -12.3l12 -4.9l14.8 -5l27.3 -5.2l17.4 -0.8l9.7 -0.1l13.8 2l6.1 -0.8l6.5 -3l6.2 -6.2l3.2 -7.3l1.4 -7.1l-3 -22.6l0.7 -4.6l3.2 -2.9l4.9 0l14.6 1.8l13 0l7 -1.8l3.1 -3.6l0.6 -4.3l-3.6 -19.8l-2.3 -4.5l-4.5 -3.4l-111.7 -56.9l-7.1 -5.3l-2.5 -5.1l0.2 -5l1.4 -4.3l3.1 -3.3l9.4 -5.7l8.1 -1.9l6.8 -0.5l34.1 6.3l28.2 6.6l14.3 4.1l6.9 1.5l4.5 -1.1l22.2 -12.3l2.8 -3.8l7.1 -21.5l-0.1 -5.4l-2 -4.9l-8.6 -14.5l-7.5 -8.7l-11.7 -11.3l-5.3 -2.4l-8.1 -0.7l-11 1.4l-141.5 42.1l-8.2 4.5l-2.8 3.7l0.4 5l5.2 8.3l3.4 7.1l0 7.9l-45.1 139.8l-5.5 7.2l-8.8 8.2l-182.7 99l-3.4 3.6l-0.7 4.8l0.8 4.6l3.8 4.7l4.1 1.5l12.1 -1l3.4 1.5l1.7 2.6l-0.5 5.7l-3.4 21l0.5 4l2.8 2.8l4.2 0z","viewBox":"0 0 500 500","direction":"ccw","lengthM":5338,"source":{"api":"GeoJSON","id":"tr-2005","license":"MIT","event":"2021/turkey"}}});
/* LEGACY_ROUTES:END */
// Circuit geometry measured from OpenF1 telemetry (scripts/build_track_outlines.py): the fastest clean qualifying lap
// gives the outline, the direction, where sectors 1 and 2 end, the height difference and (2025 or earlier, the last
// seasons with DRS) where DRS was open. It replaces the hand-drawn maps and the typed-in sector and DRS numbers.
// Sector labels show the measured sector length; hand-placed turn markers are not drawn on measured maps.
function applyTrackOutlines() {
  for (const [id, o] of Object.entries(TRACK_OUTLINES)) {
    try {
      CIRCUIT_PATHS[id] = o.path;
      if (o.viewBox) CIRCUIT_VIEWBOXES[id] = o.viewBox;
      if (o.direction === 'ccw') CCW_CIRCUITS.add(id); else CCW_CIRCUITS.delete(id);
      if (o.source?.api === 'GeoJSON') {
        CIRCUIT_TURNS[id] = []; // Unregistered manual markers do not fit geographic paths.
        continue;
      }
      const [s1, s2] = o.sectors;
      const reg = TRACK_REGISTRY[id] || null;
      const km = (reg && reg.lengthKm) || o.lengthM / 1000;
      const zones = ((o.drs && o.drs.zones) || []).map((z, k) => ({ id: k + 1, start: z[0], end: z[1], label: `DRS ${k + 1}`, det: '' }));
      // the old turn markers were placed by hand and do not sit on the measured line (at Monza T10 and T11 were swapped
      // around the lap): they are not shown on measured maps rather than pointing at the wrong place
      CIRCUIT_TURNS[id] = [];
      const km1 = v => `${(km * v / 1000).toLocaleString('ru-RU', { maximumFractionDigits: 1 })} км`;
      _RAW_CIRCUIT_SECTORS[id] = {
        lengthKm: km,
        s1: { start: 0, end: s1, turns: km1(s1), lengthM: Math.round(km * s1) },
        s2: { start: s1, end: s2, turns: km1(s2 - s1), lengthM: Math.round(km * (s2 - s1)) },
        s3: { start: s2, end: 1000, turns: km1(1000 - s2), lengthM: Math.round(km * (1000 - s2)) },
        drs: zones,
        drsYear: (o.drs && o.drs.year) || null,
        source: o.source,
        turnsShown: false
      };
      if (reg) {
        reg.sectorSplits = [s1 / 1000, s2 / 1000];
        reg.drsZones = zones.length;
        reg.elevation = {
          deltaMeters: o.elevation.deltaM,
          profile: o.elevation.profile.map((alt, k, arr) => ({ s: +(k / (arr.length - 1)).toFixed(3), alt })),
          relative: true,
          source: 'OpenF1'
        };
      }
    } catch (e) { console.warn('track outline', id, e); }
  }
}
applyTrackOutlines();

function generateCircuitThumbnail(circuitId) {
  const canon = TRACK_ALIASES[circuitId] || circuitId;
  const path = CIRCUIT_PATHS[canon];
  if (!path) {
    return generateTrackSchemaUnavailableSvg(canon);
  }
  const vb = CIRCUIT_VIEWBOXES[canon] || "0 0 500 500";
  const [vx, vy, vw, vh] = vb.split(" ").map(Number);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="100%" height="100%">
    <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="#0c0e12" rx="16"/>
    <defs>
      <pattern id="grid_${canon}" width="25" height="25" patternUnits="userSpaceOnUse">
        <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
      </pattern>
      <filter id="glow_${canon}" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.5" result="blur"/>
        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
      </filter>
    </defs>
    <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="url(#grid_${canon})"/>
    <path d="${path}" fill="none" stroke="rgba(225,6,0,0.18)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${path}" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${path}" fill="none" stroke="#e10600" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow_${canon})"/>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function generateTrackVectorFallback(circuitId) {
  return generateCircuitThumbnail(circuitId);
}

function generateTrackSchemaUnavailableSvg(circuitId) {
  const code = String(circuitId || 'F1').slice(0, 4).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 0 820 500" width="100%" height="100%">
    <rect x="-160" y="0" width="820" height="500" fill="#0f1117" rx="16"/>
    <circle cx="250" cy="230" r="70" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2" stroke-dasharray="6 6"/>
    <line x1="250" y1="140" x2="250" y2="320" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
    <line x1="160" y1="230" x2="340" y2="230" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
    <circle cx="250" cy="230" r="8" fill="none" stroke="#8e8e93" stroke-width="2"/>
    <text x="250" y="360" fill="#f2f2f7" font-family="'Oxanium', sans-serif" font-size="20" font-weight="700" text-anchor="middle" letter-spacing="2">СХЕМА НЕДОСТУПНА</text>
    <text x="250" y="390" fill="#8e8e93" font-family="'Rajdhani', sans-serif" font-size="13" font-weight="600" text-anchor="middle" letter-spacing="1">${code}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function renderTrackSchemaUnavailable(circuitId) {
  const code = String(circuitId || 'F1').slice(0, 4).toUpperCase();
  return `<div class="track-schema-unavailable" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:220px;background:#0f1117;border-radius:12px;color:#8e8e93;padding:20px;text-align:center;">
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.6;margin-bottom:12px;">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
    <span style="font-family:'Oxanium',sans-serif;font-size:14px;font-weight:700;letter-spacing:1px;color:#f2f2f7;">СХЕМА НЕДОСТУПНА</span>
    <span style="font-size:12px;color:#8e8e93;margin-top:4px;">Трек-вектор отсутствует в базе данных (${esc(code)})</span>
  </div>`;
}

function validateCircuitGeometry(canonId) {
  const path = CIRCUIT_PATHS[canonId];
  if (!path || typeof path !== 'string' || path.length < 30) return false;
  if (!/^[Mm]/.test(path.trim()) || !/[Zz]$/.test(path.trim())) return false;
  if (/120\s+180\s+C\s+120\s+120/i.test(path)) return false;
  return true;
}

function getCircuitAssetStatus(circuitId) {
  const canon = TRACK_ALIASES[circuitId] || circuitId;
  if (canon && validateCircuitGeometry(canon)) {
    return { status: 'AVAILABLE', label: 'СХЕМА ЕСТЬ', badgeClass: 'badge-available', color: '#30d158', verified: true };
  }
  if (canon && TRACK_REGISTRY[canon]) {
    return { status: 'UNAVAILABLE', label: 'СХЕМА НЕДОСТУПНА', badgeClass: 'badge-unavailable', color: '#8e8e93', verified: false };
  }
  return { status: 'UNAVAILABLE', label: 'СХЕМА НЕДОСТУПНА', badgeClass: 'badge-unavailable', color: '#8e8e93', verified: false };
}

function resolveTrackImage(circuitId) {
  const canon = TRACK_ALIASES[circuitId] || circuitId;
  if (canon && CIRCUIT_PATHS[canon]) {
    return generateCircuitThumbnail(canon);
  }
  return generateTrackSchemaUnavailableSvg(canon);
}

function trackImg(c, className) {
  const cid = String(c?.circuitId || c?.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const cname = String(c?.circuitName || c?.name || cid).replace(/[&<>"']/g, '');
  const src = resolveTrackImage(cid);
  const cls = className ? ` ${String(className).replace(/[^a-zA-Z0-9_\-\s]/g, '')}` : '';
  return `<img src="${src}" alt="Схема трассы ${cname}" class="track-thumb track-img${cls}" width="180" height="110" loading="lazy" onerror="handleTrackImgError(this, '${cid}')" />`;
}

function handleTrackImgError(img, circuitId) {
  if (!img) return;
  img.onerror = null;
  img.src = generateTrackSchemaUnavailableSvg(circuitId);
}

function validateCircuitSystem(logToConsole = false) {
  const keys = Object.keys(TRACK_REGISTRY);
  const results = {
    total: keys.length,
    passed: 0,
    warned: 0,
    failed: 0,
    details: []
  };

  keys.forEach(id => {
    const entry = TRACK_REGISTRY[id];
    const issues = [];
    const warnings = [];

    if (!entry.name) issues.push('Missing circuit name');
    if (!entry.country) issues.push('Missing country');
    if (typeof entry.lat !== 'number' || entry.lat < -90 || entry.lat > 90) issues.push(`Invalid latitude: ${entry.lat}`);
    if (typeof entry.lon !== 'number' || entry.lon < -180 || entry.lon > 180) issues.push(`Invalid longitude: ${entry.lon}`);
    if (!entry.lapRecord) warnings.push('Missing verified lap record');
    if (!entry.recordHolder) warnings.push('Missing lap record holder');
    if (!entry.recordYear) warnings.push('Missing record year');
    if (!entry.elevation || !entry.elevation.profile || !entry.elevation.profile.length) warnings.push('Missing elevation profile');
    if (!CIRCUIT_PATHS[id]) warnings.push('No embedded SVG path');

    const turns = (CIRCUIT_TURNS && CIRCUIT_TURNS[id]) || [];
    // measured maps (TRACK_OUTLINES) intentionally carry no hand-placed turn markers
    if (!turns.length && !(typeof TRACK_OUTLINES !== 'undefined' && TRACK_OUTLINES[id])) warnings.push('No turn overlay metadata');

    const status = issues.length > 0 ? 'FAIL' : (warnings.length > 0 ? 'WARN' : 'PASS');
    if (status === 'PASS') results.passed++;
    else if (status === 'WARN') results.warned++;
    else results.failed++;

    results.details.push({ id, name: entry.name, status, issues, warnings });
  });

  results.status = results.failed === 0 ? 'PASS' : 'FAIL';

  if (logToConsole && typeof console !== 'undefined' && console.groupCollapsed) {
    console.groupCollapsed(`[CircuitSystem Audit] Deep Validation Report: ${results.status} (${results.passed} PASS, ${results.warned} WARN, ${results.failed} FAIL)`);
    console.table(results.details.map(d => ({ ID: d.id, Status: d.status, Issues: d.issues.join('; ') || 'None', Warnings: d.warnings.join('; ') || 'None' })));
    console.groupEnd();
  }

  return results;
}
if (typeof window !== 'undefined') {
  try { window.f1TrackValidation = validateCircuitSystem(false); } catch (e) {}
}
function classifyResultStatus(statusStr) {
  if (!statusStr) return 'UNKNOWN';
  const s = String(statusStr).trim();
  if (s === 'Finished') return 'FINISHED';
  if (/^\+\d+\s*Laps?$/i.test(s) || s.toLowerCase() === 'lapped') return 'LAPPED';
  if (/collision|accident|spun off|crash|damage/i.test(s)) return 'ACCIDENT';
  if (/disqualified/i.test(s)) return 'DISQUALIFIED';
  if (/did not start|dns/i.test(s)) return 'DNS';
  if (/withdrew|withdrawn/i.test(s)) return 'WITHDRAWN';
  if (/not classified|nc/i.test(s)) return 'NOT_CLASSIFIED';
  if (/engine|gearbox|brakes?|hydraulics?|suspension|electrical|mechanical|retired|power unit|overheating|puncture|wheel|radiator|exhaust|clutch|fuel|water|oil|driveshaft|throttle|steering/i.test(s)) {
    return 'RETIRED';
  }
  return 'UNKNOWN';
}

function isActualDnf(statusStr) {
  const cat = classifyResultStatus(statusStr);
  return cat === 'RETIRED' || cat === 'ACCIDENT';
}

function isRaceCompleted(r) {
  if (!r) return false;
  if (Array.isArray(r.Results) && r.Results.length > 0) return true;
  const rSeason = Number(r.season);
  if (rSeason && rSeason < CURRENT_SEASON) return true;
  const exact = raceTime(r);
  if (Number.isFinite(exact)) {
    return Date.now() > (exact + 2.5 * 3600 * 1000);
  }
  const dOnly = raceDate(r);
  if (Number.isFinite(dOnly)) {
    return Date.now() > (dOnly + 12 * 3600 * 1000);
  }
  return false;
}

function isRaceUpcoming(r) {
  return !isRaceCompleted(r);
}

// Линейные значки интерфейса (вместо цветных эмодзи): 24×24, цвет берут от текста
const UI_ICONS = {
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/>',
  finish: '<path d="M5 21V3"/><path d="M5 4h14v8H5z"/><path d="M5 8h14M9.7 4v8M14.3 4v8"/>',
  crash: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  chart: '<path d="M4 19h16"/><path d="m5 15 4-4 3 3 7-7"/><path d="M15 7h4v4"/>',
  pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/>',
  weather: '<path d="M12 2v2M4.9 4.9l1.4 1.4M2 12h2M19.1 4.9l-1.4 1.4"/><path d="M8.5 13a4 4 0 1 1 7-3.5"/><path d="M8 20h9a3.5 3.5 0 0 0 0-7h-.6A5 5 0 0 0 8 15.2 2.4 2.4 0 0 0 8 20z"/>',
  tyre: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  download: '<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>'
};
function uiIcon(name) {
  return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${UI_ICONS[name] || ''}</svg>`;
}

function racePodiumHtml(results) {
  const top = (results || []).filter(r => ['1', '2', '3'].includes(String(r.position)) && !r.excludedFromPodium).sort((a, b) => Number(a.position) - Number(b.position));
  if (top.length < 3) return '';
  const order = [top[1], top[0], top[2]];  // P2, P1, P3 as on a real podium
  return `<div class="podium" role="group" aria-label="Подиум гонки">${order.map(r => {
    const pos = Number(r.position);
    const tc = teamColor(r.Constructor?.name);
    const photo = (typeof Headshots !== 'undefined' && r.Driver?.code) ? Headshots.url(r.Driver.code, 2) : null;
    const gap = pos === 1 ? (r.Time?.time || '') : (r.Time?.time ? `+${String(r.Time.time).replace(/^\+/, '')}` : '');
    return `<div class="pod pod-${pos}" style="--tc:${tc}">
      ${photo ? `<img class="pod-ph" src="${esc(photo)}" alt="" width="56" height="56" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}
      <b class="pod-num">${pos}</b>
      <span class="pod-name">${esc(r.Driver?.familyName || '')}</span>
      <small>${esc(r.Constructor?.name || '')}</small>
      ${gap ? `<small class="pod-gap">${esc(gap)}</small>` : ''}
    </div>`;
  }).join('')}</div>`;
}


class TyreStint {
  constructor({ driverId, stintNumber, compound, startLap, endLap, laps, pitDuration, isEstimated = false, isCurrent = false, source = 'JOLPICA' }) {
    this.driverId = driverId;
    this.stintNumber = Number(stintNumber);
    this.compound = compound || 'UNAVAILABLE';
    this.startLap = Number(startLap);
    this.endLap = Number(endLap);
    this.laps = Math.max(1, Number(laps) || (this.endLap - this.startLap + 1));
    this.pitDuration = (pitDuration !== undefined && pitDuration !== null && pitDuration !== '') ? String(pitDuration) : null;
    this.isEstimated = Boolean(isEstimated);
    this.isCurrent = Boolean(isCurrent);
    this.source = source;
  }

  getCompoundBadgeClass() {
    switch (String(this.compound || '').toUpperCase()) {
      case 'SOFT': return 'stint-compound-soft';
      case 'MEDIUM': return 'stint-compound-medium';
      case 'HARD': return 'stint-compound-hard';
      case 'INTERMEDIATE': return 'stint-compound-inter';
      case 'WET': return 'stint-compound-wet';
      default: return 'stint-compound-unavail';
    }
  }

  getCompoundShortLabel() {
    switch (String(this.compound || '').toUpperCase()) {
      case 'SOFT': return 'S';
      case 'MEDIUM': return 'M';
      case 'HARD': return 'H';
      case 'INTERMEDIATE': return 'I';
      case 'WET': return 'W';
      default: return 'Н/Д';
    }
  }
}


class PitStop {
  constructor({ driverId, stopNumber, lap, duration, time, isEstimated = false, source = 'JOLPICA' }) {
    this.driverId = driverId;
    this.stopNumber = Number(stopNumber);
    this.lap = Number(lap) || 0;
    this.duration = (duration !== undefined && duration !== null && duration !== '' && duration !== 'Н/Д') ? String(duration) : null;
    this.time = time || null;
    this.isEstimated = Boolean(isEstimated);
    this.source = source;
  }
}

const StrategyAdapters = {
  historical: (pitStops, results, totalLaps) => {
    const stopsByDriver = {};
    (pitStops || []).forEach(s => {
      const did = s.driverId;
      if (!stopsByDriver[did]) stopsByDriver[did] = [];
      stopsByDriver[did].push(new PitStop({
        driverId: did,
        stopNumber: Number(s.stop),
        lap: Number(s.lap),
        duration: s.duration ? String(s.duration) : null,
        time: s.time || null,
        source: 'JOLPICA'
      }));
    });

    const driverMap = {};
    (results || []).forEach(d => {
      const did = d.Driver.driverId;
      const dStops = (stopsByDriver[did] || []).sort((a, b) => a.lap - b.lap);
      const parsedLaps = parseInt(d.laps);
      const lapsCompleted = (!isNaN(parsedLaps) && parsedLaps > 0) ? parsedLaps : totalLaps;
      const stints = [];
      let prevLap = 0;

      dStops.forEach((ps, idx) => {
        const stopLap = ps.lap;
        const span = Math.max(1, stopLap - prevLap);
        stints.push(new TyreStint({
          driverId: did,
          stintNumber: idx + 1,
          compound: 'UNAVAILABLE',
          startLap: prevLap + 1,
          endLap: stopLap,
          laps: span,
          pitDuration: ps.duration,
          isEstimated: false,
          source: 'JOLPICA'
        }));
        prevLap = stopLap;
      });

      const finalSpan = Math.max(1, lapsCompleted - prevLap);
      stints.push(new TyreStint({
        driverId: did,
        stintNumber: stints.length + 1,
        compound: 'UNAVAILABLE',
        startLap: prevLap + 1,
        endLap: lapsCompleted,
        laps: finalSpan,
        pitDuration: null,
        isEstimated: false,
        source: 'JOLPICA'
      }));

      driverMap[did] = { stints, pitStops: dStops, totalLaps: lapsCompleted };
    });

    return driverMap;
  }
};


'use strict';

const IS_FILE_PROTOCOL = typeof window !== 'undefined' && window.location.protocol === 'file:';

const CONFIG = {
  api: (typeof window !== 'undefined' && window.F1_API_OVERRIDE) || 'https://api.jolpi.ca/ergast/f1',
  ttl: 15 * 60 * 1000,
  timeout: 4500,
  retries: 1,
  seasonStart: 2018,
  maxConcurrent: 6,
  retryDelayMs: 600
};

class DataRequestError extends Error {
  constructor(message, status = 0, retryAt = 0) {
    super(message);
    this.name = 'DataRequestError';
    this.status = status;
    this.retryAt = retryAt;
  }
}

function cancelledRequest() {
  return new DOMException('Aborted', 'AbortError');
}

const DataGateway = {
  limits: {
    jolpica: { concurrent: 3, windows: [[4, 1000], [450, 3600000]] },
    openf1: { concurrent: 1, windows: [[3, 1000], [30, 60000]] },
    meteo: { concurrent: 2, windows: [[8, 1000], [60, 60000], [400, 3600000], [4000, 86400000]] }
  },
  providers: {},
  active: 0,
  provider(name) {
    return this.providers[name] ||= { name, active: 0, queue: [], times: [], failures: 0, retryAt: 0, timer: null };
  },
  cooldown(source) {
    try {
      const saved = JSON.parse(safeStorage.get(`f1tl:rate:${source.name}:cooldown`) || 'null');
      if (saved?.until > Math.max(source.retryAt, Date.now())) {
        source.retryAt = saved.until;
        source.error = new DataRequestError(saved.message, saved.status, saved.until);
      }
    } catch { /* An unavailable or corrupt store leaves this tab's limits in effect. */ }
  },
  retryAfter(header, now = Date.now()) {
    if (!header) return 0;
    return /^\d+(?:\.\d+)?$/.test(header.trim()) ? now + Math.ceil(Number(header) * 1000) : Date.parse(header) || 0;
  },
  wait(ms, signal) {
    if (signal.aborted) return Promise.reject(cancelledRequest());
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { signal.removeEventListener('abort', stop); resolve(); }, ms);
      function stop() { clearTimeout(timer); reject(cancelledRequest()); }
      signal.addEventListener('abort', stop, { once: true });
    });
  },
  queue(name, task, signal, priority) {
    const source = this.provider(name);
    if (signal.aborted) return Promise.reject(cancelledRequest());
    return new Promise((resolve, reject) => {
      const job = { task, priority, resolve, reject, signal };
      job.stop = () => { source.queue = source.queue.filter(candidate => candidate !== job); reject(cancelledRequest()); };
      signal.addEventListener('abort', job.stop, { once: true });
      source.queue.push(job);
      this.drain(source);
    });
  },
  rejectQueued(source, error) {
    for (const job of source.queue.splice(0)) {
      job.signal.removeEventListener('abort', job.stop);
      job.reject(error);
    }
  },
  drain(source) {
    clearTimeout(source.timer);
    this.cooldown(source);
    const now = Date.now();
    if (source.retryAt > now) {
      this.rejectQueued(source, new DataRequestError(source.error.message, source.error.status, source.retryAt));
      return;
    }
    const policy = this.limits[source.name];
    const timestampKey = source.name === 'jolpica' ? 'f1tl:rate:timestamps' : `f1tl:rate:${source.name}`;
    try {
      const saved = JSON.parse(safeStorage.get(timestampKey) || 'null');
      if (Array.isArray(saved)) source.times = saved.filter(Number.isFinite);
    } catch {}
    source.times = source.times.filter(t => t <= now && now - t < policy.windows.at(-1)[1]);
    while (this.active < CONFIG.maxConcurrent && source.active < policy.concurrent && source.queue.length) {
      const next = Math.max(...policy.windows.map(([cap, span]) => {
        const last = source.times.at(-cap);
        return last === undefined ? 0 : last + span;
      }));
      if (next > now) {
        if (next - now <= 1500) {
          source.timer = setTimeout(() => this.drain(source), next - now + 5);
        } else {
          // A sustained quota can hold the slot shut for an hour. Let screens fall back now.
          source.retryAt = next;
          source.error = new DataRequestError('Достигнут локальный лимит запросов', 429, next);
          Health.mark(source.name, false, { error: source.error.message });
          this.rejectQueued(source, source.error);
        }
        return;
      }
      const firstPriority = source.queue.findIndex(job => job.priority);
      const [job] = source.queue.splice(Math.max(0, firstPriority), 1);
      job.signal.removeEventListener('abort', job.stop);
      source.active++;
      this.active++;
      source.times.push(Date.now());
      safeStorage.set(timestampKey, JSON.stringify(source.times));
      job.task().then(job.resolve, job.reject).finally(() => {
        source.active--;
        this.active--;
        for (const provider of Object.values(this.providers)) if (provider.queue.length) this.drain(provider);
      });
    }
  },
  async attempt(name, url, { timeout, signal, priority, parse }) {
    return this.queue(name, async () => {
      const controller = new AbortController();
      const stop = () => controller.abort();
      const timer = setTimeout(stop, timeout);
      signal.addEventListener('abort', stop, { once: true });
      try {
        if (signal.aborted) throw cancelledRequest();
        const res = await fetch(url, { signal: controller.signal, cache: 'no-store', headers: { Accept: 'application/json' } });
        if (!res.ok) throw new DataRequestError(`HTTP ${res.status}`, res.status, this.retryAfter(res.headers.get('Retry-After')));
        return parse(await safeReadJson(res));
      } catch (error) {
        if (signal.aborted) throw cancelledRequest();
        if (controller.signal.aborted) throw new DataRequestError('Таймаут запроса');
        throw error;
      } finally {
        clearTimeout(timer);
        signal.removeEventListener('abort', stop);
      }
    }, signal, priority);
  },
  async run(name, url, options) {
    const source = this.provider(name);
    const start = performance.now();
    const { signal, retries, background } = options;
    this.cooldown(source);
    if (navigator.onLine === false || (background && document.hidden)) throw new DataRequestError(navigator.onLine === false ? 'Офлайн' : 'Вкладка скрыта');
    if (source.retryAt > Date.now()) {
      Health.mark(name, false, { error: source.error.message });
      throw new DataRequestError(source.error.message, source.error.status, source.retryAt);
    }
    Health.pending(name, 1);
    try {
      for (let attempt = 0; ; attempt++) {
        try {
          const parsed = await this.attempt(name, url, options);
          if (source.retryAt <= Date.now()) {
            source.failures = 0;
            Health.mark(name, true, { data: false, ms: Math.round(performance.now() - start) });
          }
          return parsed;
        } catch (error) {
          if (signal.aborted) throw cancelledRequest();
          const status = error.status || 0;
          const now = Date.now();
          if (source.retryAt > now) throw error;
          const temporary = !status || status >= 500;
          const denied = status === 401 || status === 403;
          if (temporary) source.failures++;
          const backoff = Math.min(30000, CONFIG.retryDelayMs * 2 ** Math.max(0, source.failures - 1)) * (0.75 + Math.random() * 0.5);
          if (status === 429 || denied || source.failures >= 3 || error.retryAt > now) {
            source.retryAt = Math.max(error.retryAt || 0, now + (denied ? 2 * 60000 : status === 429 ? 60000 : Math.max(10000, backoff)));
            source.error = error;
            safeStorage.set(`f1tl:rate:${name}:cooldown`, JSON.stringify({ until: source.retryAt, status, message: error.message }));
            this.drain(source);
          }
          if (denied || status === 429 || temporary) Health.mark(name, false, { error: error.message });
          if (!temporary || source.retryAt > now || attempt >= retries) throw error;
          await this.wait(backoff, signal);
        }
      }
    } finally { Health.pending(name, -1); }
  },
  network(name, url, { signal, background = false, ...options } = {}) {
    if (signal?.aborted || (background && document.hidden)) return Promise.reject(cancelledRequest());
    const key = `${name}:${url}`;
    let entry = state.inflight.get(key);
    if (!entry || entry.controller.signal.aborted) {
      const controller = new AbortController();
      entry = { controller, subscribers: 0 };
      state.inflight.set(key, entry);
      const current = entry;
      entry.promise = this.run(name, url, {
        timeout: CONFIG.timeout, retries: CONFIG.retries, priority: false,
        parse: data => data, ...options, signal: controller.signal, background
      }).finally(() => { if (state.inflight.get(key) === current) state.inflight.delete(key); });
    }
    entry.subscribers++;
    return new Promise((resolve, reject) => {
      let done = false;
      const finish = (callback, value) => {
        if (done) return;
        done = true;
        signal?.removeEventListener('abort', stop);
        entry.subscribers--;
        callback(value);
      };
      const stop = () => {
        finish(reject, cancelledRequest());
        if (!entry.subscribers) entry.controller.abort();
      };
      signal?.addEventListener('abort', stop, { once: true });
      entry.promise.then(data => finish(resolve, data), error => finish(reject, error));
    });
  }
};

const CURRENT_SEASON = (() => {
  const now = new Date();
  return now.getUTCMonth() >= 2 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
})();

const TEAM_COLORS = {
  'Cadillac': '#c4a747',
  'Cadillac F1 Team': '#c4a747',
  'Alpine F1 Team': '#0093cc',
  'RB F1 Team': '#6692ff',
  'Red Bull': '#3671c6',
  'Red Bull Racing': '#3671c6',
  Ferrari: '#e80020',
  McLaren: '#ff8000',
  Mercedes: '#27f4d2',
  'Aston Martin': '#229971',
  Alpine: '#0093cc',
  Williams: '#64c4ff',
  'Racing Bulls': '#6692ff',
  RB: '#6692ff',
  Haas: '#b6babd',
  'Haas F1 Team': '#b6babd',
  Sauber: '#52e252',
  'Kick Sauber': '#52e252',
  Audi: '#777777',
  Renault: '#fff500',
  'AlphaTauri': '#5e8faa',
  'Racing Point': '#f596c8',
  'Alfa Romeo': '#900000',
  'Toro Rosso': '#469bff'
};

const state = {
  season: CURRENT_SEASON,
  tab: 'home',
  standings: null,
  calendar: null,
  history: null,
  trackHistory: new Map(),
  charts: {},
  inflight: new Map(),
  imageCache: { drivers: new Map(), tracks: new Map() },
  lastSync: null,
  seasons: {
    home: CURRENT_SEASON,
    standings: CURRENT_SEASON,
    calendar: CURRENT_SEASON,
    circuits: CURRENT_SEASON,
    drivers: CURRENT_SEASON,
    teams: CURRENT_SEASON,
    compare: CURRENT_SEASON,
    history: CURRENT_SEASON - 1
  },
  pageData: {}
};

const safeStorage = {
  _mem: new Map(),
  get(key) {
    if (this._mem.has(key)) return this._mem.get(key);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const v = window.localStorage.getItem(key);
        if (v !== null) return v;
      }
    } catch {}
    return null;
  },
  has(key) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        if (window.localStorage.getItem(key) !== null) return true;
      }
    } catch {}
    return this._mem.has(key);
  },
  set(key, val) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, String(val));
        this._mem.delete(key);
        return;
      }
    } catch (e) {
      const isQuota = e && (
        e.name === 'QuotaExceededError' ||
        e.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
        e.code === 22 || e.code === 1014 ||
        (e.message && e.message.toLowerCase().includes('quota'))
      );
      if (isQuota && typeof window !== 'undefined' && window.localStorage) {
        try {
          const items = [];
          for (let i = 0; i < window.localStorage.length; i++) {
            const k = window.localStorage.key(i);
            if (k && (k.startsWith('f1tl:v4:') || k.startsWith('f1tl:wx:'))) {
              let ts = 0;
              try {
                const parsed = JSON.parse(window.localStorage.getItem(k));
                ts = parsed?.ts || 0;
              } catch {}
              items.push({ key: k, ts });
            }
          }
          items.sort((a, b) => a.ts - b.ts);
          const toEvict = Math.max(1, Math.ceil(items.length * 0.35));
          for (let i = 0; i < toEvict && i < items.length; i++) {
            window.localStorage.removeItem(items[i].key);
          }
          window.localStorage.setItem(key, String(val));
          this._mem.delete(key);
          return;
        } catch {}
      }
    }
    this._mem.set(key, String(val));
  },
  remove(key) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {}
    this._mem.delete(key);
  },
  clear() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const keysToRemove = [];
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k && k.startsWith('f1tl:')) keysToRemove.push(k);
        }
        for (const k of keysToRemove) {
          window.localStorage.removeItem(k);
        }
      }
    } catch {}
    for (const k of Array.from(this._mem.keys())) {
      if (k.startsWith('f1tl:')) this._mem.delete(k);
    }
  },
  key(i) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.key(i);
      }
    } catch {}
    return Array.from(this._mem.keys())[i] || null;
  },
  length() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.length;
      }
    } catch {}
    return this._mem.size;
  }
};

const f1IdbStore = {
  dbName: 'F1RuntimeDB',
  storeName: 'endpoints',
  _db: null,
  _dbPromise: null,
  async getDb() {
    if (this._db) return this._db;
    if (this._dbPromise) return this._dbPromise;
    if (typeof indexedDB === 'undefined') return null;
    this._dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(this.dbName, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName, { keyPath: 'path' });
          }
        };
        req.onsuccess = (e) => {
          this._db = e.target.result;
          this._db.onclose = () => { this._db = null; this._dbPromise = null; };
          this._db.onversionchange = () => { this._db?.close(); this._db = null; this._dbPromise = null; };
          resolve(this._db);
        };
        req.onerror = () => {
          this._dbPromise = null;
          resolve(null);
        };
        req.onblocked = () => {
          this._dbPromise = null;
          resolve(null);
        };
      } catch {
        this._dbPromise = null;
        resolve(null);
      }
    });
    return this._dbPromise;
  },
  async get(path) {
    if (!path) return null;
    const clean = String(path).replace(/^\/+/, '');
    try {
      const db = await this.getDb();
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).get(clean);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
        tx.onabort = () => resolve(null);
      });
    } catch { return null; }
  },
  async set(path, data, ts = Date.now(), metadata = {}) {
    if (!path || !data) return false;
    const clean = String(path).replace(/^\/+/, '');
    const snap = metadata.provider === 'jolpica' && getEmbeddedSnapshot();
    if (snap?.endpoints && !clean.includes('?')) {
      snap.endpoints[clean] = data;
      _snapshotLookupCache.set(clean, { data, ts, ...metadata, source: 'snapshot', status: 'SNAPSHOT' });
    }
    try {
      const db = await this.getDb();
      if (!db) return false;
      return new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        const store = tx.objectStore(this.storeName);
        const prior = store.get(clean);
        prior.onsuccess = () => {
          if (!prior.result || prior.result.ts <= ts) store.put({ path: clean, data, ts, ...metadata });
        };
        tx.oncomplete = () => resolve(true);
        tx.onabort = tx.onerror = () => resolve(false);
      });
    } catch { return false; }
  },
  async getAll() {
    try {
      const db = await this.getDb();
      if (!db) return [];
      return new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const store = tx.objectStore(this.storeName);
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
    } catch {
      return [];
    }
  },
  async keys() {
    try {
      const all = await this.getAll();
      return all.map(x => x.path);
    } catch {
      return [];
    }
  },
  async count() {
    try {
      const db = await this.getDb();
      if (!db) return 0;
      return new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const store = tx.objectStore(this.storeName);
        const req = store.count();
        req.onsuccess = () => resolve(req.result || 0);
        req.onerror = () => resolve(0);
      });
    } catch {
      return 0;
    }
  },
  async clear() {
    try {
      const db = await this.getDb();
      if (!db) return;
      await new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        const store = tx.objectStore(this.storeName);
        store.clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
      if (typeof _embeddedSnapshot !== 'undefined') {
        _embeddedSnapshot = null;
      }
      if (typeof _snapshotLookupCache !== 'undefined') {
        _snapshotLookupCache.clear();
      }
    } catch {}
  }
};
f1IdbStore.isFresh = function(entry, customTtlMs = null) {
  if (!entry || typeof entry !== 'object') return false;
  const maxAge = Number(customTtlMs) || Number(entry.ttl) || (typeof getEndpointTTL === 'function' ? getEndpointTTL(entry.path || '') : 900000);
  return (Date.now() - Number(entry.ts || 0)) <= maxAge;
};
f1IdbStore.getWithTTL = async function(path, { allowStale = false, maxAgeMs = null } = {}) {
  const entry = await this.get(path);
  if (!entry) return null;
  if (this.isFresh(entry, maxAgeMs) || allowStale) return entry;
  return null;
};
f1IdbStore.evictExpired = async function() {
  try {
    const all = await this.getAll();
    const db = await this.getDb();
    if (!db || !all.length) return 0;
    let removed = 0;
    await new Promise((resolve) => {
      const tx = db.transaction(this.storeName, 'readwrite');
      const store = tx.objectStore(this.storeName);
      all.forEach(item => {
        if (item && item.path && !this.isFresh(item)) {
          store.delete(item.path);
          removed++;
        }
      });
      tx.oncomplete = () => resolve(removed);
      tx.onerror = () => resolve(removed);
    });
    return removed;
  } catch {
    return 0;
  }
};
const f1_idb_store = f1IdbStore;
if (typeof window !== 'undefined') {
  window.f1IdbStore = f1IdbStore;
  window.f1_idb_store = f1IdbStore;
  window.safeStorage = safeStorage;
}

async function syncIdbToSnapshot() {
  if (typeof f1IdbStore === 'undefined' || !f1IdbStore.getAll) return;
  try {
    const entries = await f1IdbStore.getAll();
    if (!Array.isArray(entries) || entries.length === 0) return;
    const snap = getEmbeddedSnapshot();
    if (snap && snap.endpoints) {
      for (const item of entries) {
        if (item && item.path && item.data) {
          const clean = String(item.path).replace(/^\/+/, '');
          const cleanNoQuery = clean.split('?')[0];
          snap.endpoints[clean] = item.data;
          snap.endpoints[cleanNoQuery] = item.data;
          if (typeof _snapshotLookupCache !== 'undefined') {
            _snapshotLookupCache.delete(clean);
            _snapshotLookupCache.delete(cleanNoQuery);
            _snapshotLookupCache.delete(item.path);
          }
        }
      }
    }
  } catch (e) {
    console.warn('syncIdbToSnapshot notice:', e);
  }
}
if (typeof window !== 'undefined') window.syncIdbToSnapshot = syncIdbToSnapshot;

window.f1Diagnostics = {
  network: {
    endpoint: CONFIG.api,
    status: 'IDLE',
    source: 'UNKNOWN',
    error: null,
    retry: 0,
    cache: 'none',
    inflight: () => Array.from(state.inflight.keys()),
    history: [],
    record(info) {
      this.endpoint = info.url || info.endpoint;
      this.status = info.status ? `HTTP ${info.status}` : (info.error ? 'ERROR' : 'ONLINE');
      this.source = info.source || 'network';
      this.error = info.error || null;
      this.retry = info.retry || 0;
      this.cache = info.cache || 'none';
      this.history.unshift({ ...info, time: Date.now() });
      if (this.history.length > 50) this.history.pop();
    }
  },
  cache: {
    size: () => {
      let count = 0, bytes = 0;
      try {
        for (let i = 0; i < safeStorage.length(); i++) {
          const k = safeStorage.key(i);
          if (k && k.startsWith('f1tl:')) {
            count++;
            bytes += (safeStorage.get(k) || '').length;
          }
        }
      } catch {}
      return { count, bytes };
    },
    inspect: key => {
      if (!key) return null;
      const cleanKey = String(key).replace(/^f1tl:[^:]*:/, '');
      return readCache(cleanKey, { allowStale: true });
    },
    clear: () => {
      try {
        const keys = [];
        for (let i = 0; i < safeStorage.length(); i++) {
          const k = safeStorage.key(i);
          if (k && k.startsWith('f1tl:')) keys.push(k);
        }
        keys.forEach(k => safeStorage.remove(k));
      } catch {}
    }
  },
  api: {
    status: () => ({ lastSync: state.lastSync, season: state.season, apiBase: CONFIG.api }),
    errors: [],
    recordError(err) {
      this.errors.unshift({ ...err, time: Date.now() });
      if (this.errors.length > 30) this.errors.pop();
    }
  },
  render: {
    tab: () => state.tab,
    season: () => state.season,
    charts: () => Object.keys(state.charts)
  },
  assets: {
    validate: () => (typeof validateCircuitSystem === 'function' ? validateCircuitSystem() : null)
  }
};

const pageSeason = page => Number(state.seasons[page] || state.season);
const setPageSeason = (page, season) => {
  const num = Number(season) || CURRENT_SEASON;
  state.seasons[page] = num;
  try {
    safeStorage.set('f1tl:season', String(num));
    safeStorage.set('f1tl:seasons', JSON.stringify(state.seasons));
  } catch {}
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const esc = v => String(v ?? '—').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
}[c]));

const driverName = d => d ? `${d.givenName || ''} ${d.familyName || ''}`.trim() : '—';

const raceTime = r => {
  const iso = r?.date && r?.time ? `${r.date}T${r.time}` : null;
  const t = iso ? Date.parse(iso) : NaN;
  return Number.isFinite(t) ? t : NaN;
};

const raceDate = r => {
  if (!r?.date) return NaN;
  const [y, m, d] = r.date.split('-').map(Number);
  if (!y || !m || !d) return NaN;
  return Date.UTC(y, m - 1, d, 12, 0, 0); // Noon UTC avoids midnight timezone shift
};

const scheduleMoment = r => Number.isFinite(raceTime(r)) ? raceTime(r) : raceDate(r);

const fmtDate = t => Number.isFinite(t)
  ? new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(t))
  : 'Дата не указана';

const fmtSchedule = r => {
  const exact = raceTime(r);
  if (Number.isFinite(exact)) return fmtDate(exact);
  const dateOnly = raceDate(r);
  return Number.isFinite(dateOnly)
    ? new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(dateOnly))
    : 'Дата не указана';
};

const fmtNum = v => {
  if (v == null || v === '') return '—';
  const n = Number(v);
  if (Number.isNaN(n)) return '—';
  return n % 1 ? n.toFixed(1) : n.toLocaleString('ru-RU');
};

const isOfficialFastestLap = r => String(r?.FastestLap?.rank) === '1' || String(r?.FastestLap?.rank) === '1.0' || String(r?.fastestLap?.rank) === '1';

function findOfficialFastestLap(results) {
  if (!Array.isArray(results) || !results.length) return null;
  const official = results.find(isOfficialFastestLap) || results.find(r => r?.FastestLap?.rank == 1 || r?.fastestLap?.rank == 1);
  if (official) return official;

  let best = null;
  let bestSec = Infinity;
  for (const r of results) {
    const rawTime = r?.FastestLap?.Time?.time || r?.FastestLap?.time || r?.fastestLap?.time;
    if (rawTime) {
      const parts = String(rawTime).trim().split(':');
      let sec = NaN;
      if (parts.length === 2) {
        sec = parseFloat(parts[0]) * 60 + parseFloat(parts[1]);
      } else if (parts.length === 1) {
        sec = parseFloat(parts[0]);
      }
      if (!isNaN(sec) && sec > 0 && sec < bestSec) {
        bestSec = sec;
        best = r;
      }
    }
  }
  return best || results.find(r => r?.FastestLap || r?.fastestLap) || null;
}

async function showShareableRaceReport(...args) { const self = showShareableRaceReport; await LazyMod.load(); if (showShareableRaceReport === self) throw new Error("showShareableRaceReport: second script missing"); return showShareableRaceReport(...args); }
if (typeof window !== 'undefined') {
  window.showShareableRaceReport = showShareableRaceReport;
  window.shareRaceResults = showShareableRaceReport;
}

function teamColor(name) {
  if (!name) return '#64748b';
  const clean = String(name).trim();
  const lower = clean.toLowerCase();
  if (TEAM_COLORS[clean]) return TEAM_COLORS[clean];
  if (TEAM_COLORS[lower]) return TEAM_COLORS[lower];
  for (const [k, v] of Object.entries(TEAM_COLORS)) {
    if (lower.includes(k.toLowerCase())) return v;
  }
  if (typeof console !== 'undefined' && console.warn) {
    console.warn(`[TeamColor] Unknown constructor "${name}", using neutral fallback #64748b.`);
  }
  return '#64748b';
}

// Плашка состояния: на экране одно понятное слово, подробности в подсказке и в окне «Состояние источников».
function statusWords(type) {
  if (navigator.onLine === false) return ['Офлайн', 'Устройство не в сети', 'offline'];
  if (['offline','snapshot','cached'].includes(type)) return ['Из кэша', 'Сохранённые данные. Подробности в подвале', 'offline'];
  if (type === 'delayed') return ['Задержка', 'Ожидаем публикации', 'offline'];
  if (type) return ['Источники', 'Подробности в разделе «Данные и помощь»', ''];
  return ['Обновляется', 'Проверяем актуальность данных', ''];
}

function setStatus(type) {
  const el = $('#status');
  if (!el) return;
  el.dataset.state = type || '';
  const fallback = document.querySelector('.panel.active .standing-asof[data-reserve="true"]:not(:empty)');
  const cached = document.querySelector('.panel.active .standing-asof[data-cached="true"]:not(:empty)');
  const [word, detail, cls] = fallback && navigator.onLine
    ? ['Резерв', 'Результаты гонки из OpenF1', 'offline']
    : statusWords(document.querySelector('#news.active') ? 'updated' : cached ? 'cached' : type);
  el.setAttribute('aria-label', word + '. ' + detail);
  el.className = `status ${cls}`;
  const t = $('#statusText');
  if (t) t.textContent = word;
  el.dataset.short = word === 'Источники' ? 'Данные' : word;
  el.title = `${detail}. Нажмите, чтобы проверить источники`;
}

let _toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  if (_toastTimer) clearTimeout(_toastTimer);
  el.textContent = msg;
  el.hidden = false;
  _toastTimer = setTimeout(() => { el.hidden = true; }, 4200);
}

function cacheKey(path) { return `f1tl:v4:${path}`; }

function getEndpointTTL(path) {
  const p = String(path || '');
  const m = p.match(/^(\d{4})/);
  const season = m ? Number(m[1]) : null;

  if (season && season < CURRENT_SEASON) {
    return 30 * 24 * 60 * 60 * 1000;
  }

  if ((p.endsWith('.json') && !p.includes('/') && !p.includes('results') && !p.includes('standings')) || p.includes('races.json')) {
    return 6 * 60 * 60 * 1000;
  }

  let isRaceDay = false;
  try {
    const todayStr = new Date().toISOString().slice(0, 10);
    if (state.calendar && Array.isArray(state.calendar)) {
      isRaceDay = state.calendar.some(r => r.date === todayStr);
    }
  } catch {}

  return isRaceDay ? (5 * 60 * 1000) : (15 * 60 * 1000);
}

function readCache(path, options = {}) {
  let allowStale = true;
  let maxAgeMs = getEndpointTTL(path);
  if (typeof options === 'boolean') {
    allowStale = options;
  } else if (typeof options === 'number') {
    maxAgeMs = options;
    allowStale = false;
  } else if (options && typeof options === 'object') {
    if (options.allowStale !== undefined) allowStale = Boolean(options.allowStale);
    if (options.maxAgeMs !== undefined) maxAgeMs = Number(options.maxAgeMs);
  }
  try {
    const raw = safeStorage.get(cacheKey(path));
    if (!raw) return null;
    const x = JSON.parse(raw);
    if (!x || typeof x !== 'object') return null;
    const age = Date.now() - (x.ts || 0);
    if (age < maxAgeMs) return x;
    if (allowStale) return x;
    return null;
  } catch {
    return null;
  }
}

let _embeddedSnapshot = null;
const _snapshotLookupCache = new Map();
const _raceDetailsMemCache = new Map();
function getEmbeddedSnapshot() {
  if (_embeddedSnapshot !== null) return _embeddedSnapshot;
  if (typeof window !== 'undefined' && window.__F1_CORE) { _embeddedSnapshot = window.__F1_CORE; return _embeddedSnapshot; }
  try {
    const el = document.getElementById('f1-snapshot');
    if (el && el.textContent) {
      const parsed = JSON.parse(el.textContent);
      _embeddedSnapshot = Array.isArray(parsed) ? parsed[0] : parsed;
    }
  } catch (e) {
    console.warn('Failed to parse embedded snapshot:', e);
  }
  return _embeddedSnapshot;
}

function readSnapshot(path) {
  if (!path) return null;
  if (_snapshotLookupCache.has(path)) return _snapshotLookupCache.get(path);
  const snap = getEmbeddedSnapshot();
  if (!snap || !snap.endpoints) return null;
  const clean = String(path).replace(/^\/+/, '');
  const cleanNoQuery = clean.split('?')[0];
  const query = new URLSearchParams(clean.split('?')[1] || '');
  const fallback = [...query].every(([key, value]) => key === 'limit' || (key === 'offset' && value === '0'));
  const data = snap.endpoints[clean] || (fallback ? snap.endpoints[cleanNoQuery] : null);
  if (data) {
    const ts = snap._metadata?.generatedAt ? new Date(snap._metadata.generatedAt).getTime() : null;
    const res = { data, source: 'snapshot', ts, status: 'SNAPSHOT' };
    _snapshotLookupCache.set(path, res);
    return res;
  }
  _snapshotLookupCache.set(path, null);
  return null;
}

// Site build (GitHub Pages): scripts/build_site.py sets window.__F1_SITE. The page then carries only the current season
// and the archive seasons arrive as separate files. In the single-file build SITE is null and nothing here runs.
const SITE = (typeof window !== 'undefined' && window.__F1_SITE) || null;
if (SITE) {
  try {
    const self = document.currentScript && document.currentScript.src;
    SITE.base = self && /\/assets\/[^/]+$/.test(self) ? new URL('../', self).pathname : new URL(SITE.root || './', location.href).pathname;
  } catch { SITE.base = '/'; }
}
const SnapshotStore = {
  loaded: new Set(),
  pending: new Map(),
  allDone: !SITE,
  _all: null,
  files() { return (SITE && SITE.seasons) || {}; },
  seasonOf(path) { const m = String(path || '').replace(/^\/+/, '').match(/^(\d{4})(?:[\/.]|$)/); return m ? m[1] : null; },
  needs(path) { const y = this.seasonOf(path); return Boolean(y && this.files()[y] && !this.loaded.has(y)); },
  load(year) {
    year = String(year);
    const file = this.files()[year];
    if (!file || this.loaded.has(year)) return Promise.resolve(false);
    if (this.pending.has(year)) return this.pending.get(year);
    const job = fetch(SITE.base + file)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(eps => {
        const snap = getEmbeddedSnapshot();
        if (snap && snap.endpoints) for (const k in eps) if (!(k in snap.endpoints)) snap.endpoints[k] = eps[k];
        this.loaded.add(year);
        this.pending.delete(year);
        this.refresh();
        return true;
      })
      .catch(e => { this.pending.delete(year); console.warn('archive season', year, e); return false; });
    this.pending.set(year, job);
    return job;
  },
  ensure(path) { return this.needs(path) ? this.load(this.seasonOf(path)) : Promise.resolve(false); },
  whenAll() {
    if (this.allDone) return Promise.resolve(true);
    if (!this._all) {
      this._all = (async () => {
        const years = Object.keys(this.files()).sort().reverse();
        let ok = true;
        for (const y of years) ok = (await this.load(y) || this.loaded.has(y)) && ok;
        this.allDone = ok;
        if (!ok) this._all = null;      // a failed file is retried on the next request
        return ok;
      })();
    }
    return this._all;
  },
  // results computed from the snapshot before a season arrived are dropped so they are recomputed with it
  refresh() {
    _snapshotLookupCache.clear();
    try { _traitCache.clear(); _traitStats.clear(); } catch {}
    try {
      const fresh = buildDriverCareerProgression(getEmbeddedSnapshot());
      Object.keys(DRIVER_CAREER_PROGRESSION).forEach(k => delete DRIVER_CAREER_PROGRESSION[k]);
      Object.assign(DRIVER_CAREER_PROGRESSION, fresh);
    } catch {}
  }
};

// Site build: Chart.js is a separate file loaded after the first screen; a chart asked for earlier is drawn when it arrives.
// In the single-file build Chart.js is inlined, so waiting() is always false.
const ChartLib = {
  failed: false,
  _job: null,
  waiting() { return Boolean(SITE && SITE.chart && !window.Chart && !this.failed); },
  load() {
    if (!this.waiting()) return Promise.resolve();
    if (!this._job) {
      this._job = new Promise(resolve => {
        const el = document.createElement('script');
        el.src = SITE.base + SITE.chart;
        el.onload = () => resolve();
        el.onerror = () => { this.failed = true; resolve(); };
        document.head.appendChild(el);
      });
    }
    return this._job;
  },
  then(fn) { this.load().then(() => { try { fn(); } catch (e) { console.warn('chart', e); } }); }
};

function writeCache(path, data, metadata = {}, { local = true } = {}) {
  const ts = metadata.receivedAt || Date.now();
  if (local) {
    try { safeStorage.set(cacheKey(path), JSON.stringify({ ts, data, ...metadata })); } catch {}
  }
  f1IdbStore.set(path, data, ts, metadata).catch(() => {});
}


async function safeReadJson(res) {
  const text = await res.text();
  if (!text || !text.trim()) {
    throw new Error('Empty response body');
  }
  return JSON.parse(text);
}

function isLiveSeasonPath(path) {
  const p = String(path || '');
  if (p.startsWith('current')) return true;
  const m = p.match(/^(\d{4})/);
  return Boolean(m && Number(m[1]) >= CURRENT_SEASON);
}

function endpointMetadata(provider, path, data, ts) {
  const session = /[?&]session_key=(\d+)/.exec(path)?.[1];
  const race = /^(\d{4})\/(\d+)\/(results|qualifying|sprint|laps|pitstops)\.json/.exec(path);
  const season = /^(\d{4})(?:[./]|$)/.exec(path)?.[1] || /[?&]year=(\d{4})/.exec(path)?.[1];
  const sessionKey = Number(session || data?.[0]?.session_key) || null;
  return {
    provider, season: Number(season || data?.MRData?.RaceTable?.season || data?.[0]?.year) || null,
    round: Number(race?.[2]) || null, sessionKey,
    sessionId: sessionKey ? String(sessionKey) : race ? race.slice(1).join('/') : null,
    receivedAt: ts, lastSuccessAt: ts, freshUntil: ts ? ts + getEndpointTTL(path) : null
  };
}

function gatewayResult(provider, path, entry, source, status, freshness, error) {
  const { ts, data, ...metadata } = entry;
  return { data, ts, ...endpointMetadata(provider, path, data, ts), ...metadata, source, status, freshness, error };
}

function validateJolpica(path, data) {
  const report = data?.MRData;
  const table = Object.values(report || {}).find(value => value && typeof value === 'object' && !Array.isArray(value));
  const rows = Object.values(table || {}).find(Array.isArray);
  if (!rows || rows.some(row => !row || typeof row !== 'object')) throw new DataRequestError('Некорректный ответ Jolpica');
  const total = Number(report.total);
  const offset = Number(report.offset) || 0;
  const limit = Number(report.limit);
  let count = rows.length;
  const section = /(?:^|\/)(results|qualifying|sprint|laps|pitstops|driverstandings|constructorstandings)(?:[/.]|$)/.exec(path)?.[1];
  const collection = {
    results: 'Results', qualifying: 'QualifyingResults', sprint: 'SprintResults', laps: 'Laps',
    pitstops: 'PitStops', driverstandings: 'DriverStandings', constructorstandings: 'ConstructorStandings'
  }[section];
  if (collection) {
    const entries = rows.flatMap(row => Array.isArray(row[collection]) ? row[collection] : []);
    count = section === 'laps' ? entries.reduce((sum, lap) => sum + (lap.Timings?.length || 0), 0) : entries.length;
  }
  if (Number.isFinite(total) && Number.isFinite(limit) && count < Math.min(limit, total - offset)) {
    throw new DataRequestError('Неполный ответ Jolpica');
  }
  return { data, usable: count > 0 };
}

function validJolpica(path, data) {
  try { return validateJolpica(path, data).usable; } catch { return false; }
}

async function request(path, { force = false, signal = null, timeout = CONFIG.timeout, retries = CONFIG.retries, priority = false, background = false } = {}) {
  if (signal?.aborted) throw cancelledRequest();
  if (SnapshotStore.needs(path)) await SnapshotStore.ensure(path);
  const cached = readCache(path);
  const local = validJolpica(path, cached?.data) ? cached : null;
  const ttl = getEndpointTTL(path);
  if (!force && local && Date.now() - local.ts < ttl) return gatewayResult('jolpica', path, local, 'cache', 'CACHE', navigator.onLine === false ? 'offline' : 'cached');
  const snap = readSnapshot(path);
  if (!force && !isLiveSeasonPath(path) && snap) return gatewayResult('jolpica', path, snap, snap.source, snap.status, 'cached');
  const stored = await f1IdbStore.get(path);
  if (signal?.aborted) throw cancelledRequest();
  const idb = validJolpica(path, stored?.data) ? stored : null;
  if (!force && idb && Date.now() - idb.ts < ttl) return gatewayResult('jolpica', path, idb, 'indexeddb', 'INDEXEDDB', navigator.onLine === false ? 'offline' : 'cached');
  let failure;
  let empty;
  try {
    const received = await DataGateway.network('jolpica', `${CONFIG.api}/${path}`, {
      signal, timeout, retries, priority, background, parse: data => validateJolpica(path, data)
    });
    if (received.usable) {
      state.lastSync = Date.now();
      Health.recordData('jolpica', state.lastSync);
      const metadata = endpointMetadata('jolpica', path, received.data, state.lastSync);
      writeCache(path, received.data, metadata);
      return gatewayResult('jolpica', path, { data: received.data, ts: state.lastSync }, 'network', 'NETWORK', 'fresh');
    }
    empty = received.data;
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    failure = error;
  }
  const freshness = navigator.onLine === false ? 'offline' : 'stale';
  if (idb && (!local || idb.ts > local.ts)) return gatewayResult('jolpica', path, idb, 'indexeddb', 'INDEXEDDB_FALLBACK', freshness, failure);
  if (local) return gatewayResult('jolpica', path, local, 'stale', 'STALE', freshness, failure);
  if (snap) return gatewayResult('jolpica', path, snap, snap.source, snap.status, freshness, failure);
  if (empty) return gatewayResult('jolpica', path, { data: empty, ts: null }, 'network', 'EMPTY', 'delayed');
  throw failure || new DataRequestError('Данные недоступны');
}

const OPENF1_API = 'https://api.openf1.org/v1';
const OPENF1_FIRST_SEASON = 2023;

function validateOpenF1(path, rows) {
  const endpoint = path.split('?')[0];
  const fields = {
    sessions: ['session_key'], meetings: ['meeting_key'], drivers: ['driver_number', 'name_acronym'],
    stints: ['driver_number', 'lap_start'], pit: ['driver_number', 'lap_number'],
    laps: ['driver_number', 'lap_number'], race_control: ['category', 'message'],
    position: ['driver_number', 'date', 'position'], intervals: ['driver_number', 'date'],
    weather: ['date'], car_data: ['date', 'speed'], location: ['date', 'x', 'y'],
    overtakes: ['date'], session_result: ['driver_number']
  }[endpoint] || [];
  const session = /[?&]session_key=(\d+)/.exec(path)?.[1];
  return Array.isArray(rows) && rows.every(row => row && !Array.isArray(row) && typeof row === 'object' &&
    fields.every(key => row[key] !== undefined) && (!session || row.session_key === undefined || String(row.session_key) === session));
}

async function openF1GetResult(path, { fresh = false, signal = null, priority = false, background = false, season, maxAge } = {}) {
  if (signal?.aborted) throw cancelledRequest();
  const key = `openf1/${path}`;
  const ttl = maxAge ?? (/^sessions\?year=/.test(path) ? 5 * 60000 : CONFIG.ttl);
  const raw = readCache(key);
  const local = raw?.data?.length && validateOpenF1(path, raw.data) ? raw : null;
  if (!fresh && local && Date.now() - local.ts < ttl) return gatewayResult('openf1', path, local, 'cache', 'CACHE', navigator.onLine === false ? 'offline' : 'cached');
  const stored = await f1IdbStore.get(key);
  if (signal?.aborted) throw cancelledRequest();
  const idb = stored?.data?.length && validateOpenF1(path, stored.data) ? stored : null;
  if (!fresh && idb && Date.now() - idb.ts < ttl) return gatewayResult('openf1', path, idb, 'indexeddb', 'INDEXEDDB', navigator.onLine === false ? 'offline' : 'cached');
  const snap = readSnapshot(key);
  let failure;
  try {
    const rows = await DataGateway.network('openf1', `${OPENF1_API}/${path}`, {
      signal, timeout: 10000, priority, background, parse: data => {
        if (!validateOpenF1(path, data)) throw new DataRequestError('Некорректный ответ OpenF1');
        return data;
      }
    });
    if (rows.length) {
      const prior = idb && (!local || idb.ts > local.ts) ? idb : local;
      const identity = row => [row.driver_number, row.lap_number, row.stint_number, row.date, row.date_start].join('/');
      // A completed session's samples can grow or receive corrections. Preserve rows missing from a partial response.
      const stablePath = !/^sessions\?|session_key=latest|^drivers\?/.test(path);
      const previousKeys = stablePath && prior?.provider === 'openf1' ? new Set(prior.data.map(identity)) : null;
      for (const row of previousKeys ? rows : []) previousKeys.delete(identity(row));
      if (previousKeys?.size) throw new DataRequestError('Неполный ответ OpenF1');
      const ts = Date.now();
      Health.recordData('openf1', ts);
      const metadata = endpointMetadata('openf1', path, rows, ts);
      metadata.freshUntil = ts + ttl;
      if (season) metadata.season = Number(season) || metadata.season;
      writeCache(key, rows, metadata, { local: rows.length < 300 });
      return gatewayResult('openf1', path, { data: rows, ts, ...metadata }, 'network', 'NETWORK', 'fresh');
    }
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    failure = error;
  }
  const freshness = navigator.onLine === false ? 'offline' : 'stale';
  if (idb && (!local || idb.ts > local.ts)) return gatewayResult('openf1', path, idb, 'indexeddb', 'INDEXEDDB_FALLBACK', freshness, failure);
  if (local) return gatewayResult('openf1', path, local, 'stale', 'STALE', freshness, failure);
  if (snap?.data?.length && validateOpenF1(path, snap.data)) return gatewayResult('openf1', path, snap, snap.source, snap.status, freshness, failure);
  if (failure && failure.status !== 404) throw failure;
  return gatewayResult('openf1', path, { data: [], ts: null }, 'network', 'EMPTY', 'delayed', failure);
}

async function openF1Get(path, slim = null, options = {}) {
  const { data } = await openF1GetResult(path, options);
  return slim ? data.map(slim) : data;
}

function openF1SessionNames(key) {
  const names = {
    FirstPractice: ['Practice 1'], SecondPractice: ['Practice 2'], ThirdPractice: ['Practice 3'],
    SprintQualifying: ['Sprint Qualifying', 'Sprint Shootout'], SprintShootout: ['Sprint Shootout', 'Sprint Qualifying']
  };
  return names[key] || [key];
}

function matchOpenF1Session(rows, season, race, sessionName, additionalStart) {
  const schedule = sessionName === 'Race' ? race : race?.[sessionName] ||
    (sessionName === 'Sprint Qualifying' ? race?.SprintQualifying || race?.SprintShootout : null);
  const day = schedule?.date;
  const start = additionalStart ?? (schedule?.time ? Date.parse(`${day}T${schedule.time}`) : NaN);
  const names = openF1SessionNames(sessionName);
  const matches = rows.filter(row => {
    if (row.is_cancelled || (!Number.isInteger(Number(row.session_key)) || Number(row.session_key) <= 0) || (row.year && Number(row.year) !== Number(season))) return false;
    if (row.session_name && !names.includes(row.session_name)) return false;
    if (Number.isFinite(start)) return Math.abs(Date.parse(row.date_start) - start) <= 90 * 60000;
    return day && String(row.date_start || '').slice(0, 10) === day;
  });
  if (matches.length < 2) return matches[0] || null;
  return Number.isFinite(start) ? matches.sort((a, b) => Math.abs(Date.parse(a.date_start) - start) - Math.abs(Date.parse(b.date_start) - start))[0] : null;
}

async function findOpenF1Session(season, race, sessionName = 'Race', options = {}) {
  if (Number(season) < OPENF1_FIRST_SEASON || !race) return null;
  const names = openF1SessionNames(sessionName);
  const path = `sessions?year=${Number(season)}${names.length === 1 ? `&session_name=${encodeURIComponent(names[0])}` : ''}`;
  const rows = await openF1Get(path, null, options);
  return matchOpenF1Session(rows, season, race, sessionName, options.start);
}

async function loadOpenF1Classification(season, race, options = {}) {
  const start = race && scheduleMoment(race);
  if (!Number.isFinite(start) || start >= Date.now() ||
      race.is_cancelled || race.isCancelled || !isRaceCompleted({ ...race, season })) return null;
  try {
    const session = await findOpenF1Session(season, race, 'Race', options);
    const end = Date.parse(session?.date_end);
    if (!Number.isFinite(end) || end > Date.now()) return null;

    const key = session.session_key;
    const result = await openF1GetResult(`session_result?session_key=${key}`, { ...options, season });
    const rows = result.data;
    const numbers = new Set(rows.map(row => row.driver_number));
    if (rows.length < 3 || numbers.size !== rows.length || rows.some(row => row.session_key !== key)) return null;
    const roster = await openF1Get(`drivers?session_key=${key}`, null, { ...options, season });
    const drivers = new Map(roster.filter(row => row.session_key === key).map(row => [row.driver_number, row]));
    if (rows.some(row => !drivers.has(row.driver_number))) return null;

    const results = rows.map(row => {
      const driver = drivers.get(row.driver_number);
      let status = '—';
      if (row.dsq) status = 'DSQ';
      else if (row.dns) status = 'DNS';
      else if (row.dnf) status = 'DNF';
      else if (row.dsq === false && row.dns === false && row.dnf === false && row.position != null) status = 'Финиш';
      const position = Number.isInteger(row.position) && row.position > 0 ? String(row.position) : null;
      return {
        position, status, excludedFromPodium: status !== 'Финиш',
        Driver: { givenName: driver.first_name, familyName: driver.last_name || driver.full_name || String(row.driver_number), code: driver.name_acronym },
        Constructor: { name: driver.team_name },
        laps: row.number_of_laps, points: row.points
      };
    });
    results.sort((a, b) => Number(a.position ?? Infinity) - Number(b.position ?? Infinity));
    if (!['1', '2', '3'].every(position => results.some(row => row.position === position && !row.excludedFromPodium))) return null;
    return { ...result, results };
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    return null;
  }
}


function readRaces(data) { return data?.MRData?.RaceTable?.Races || []; }
function readDrivers(data) { return data?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings || []; }
function readTeams(data) { return data?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings || []; }

function apiSource(result) {
  if (!result) return;
  if (result.status === 'EMPTY') {
    setStatus('delayed', 'ДАННЫЕ ЕЩЁ НЕ ОПУБЛИКОВАНЫ');
  } else if (result.source === 'network') {
    setStatus('updated', 'ОБНОВЛЕНО');
    const el = $('#syncTime');
    if (el) el.textContent = `Синхронизация: ${fmtDate(result.ts)}`;
  } else if (result.source === 'stale') {
    setStatus('offline', 'OFFLINE · КЭШ');
    toast('Сеть недоступна. Отображены сохранённые данные.');
  } else if (result.source === 'cache') {
    setStatus('cached', 'КЭШ АКТУАЛЕН');
  } else if (result.source === 'snapshot' && result.error) {
    setStatus('snapshot', `ВСТРОЕННЫЙ СНЭПШОТ (СЕТЬ НЕДОСТУПНА) от ${fmtDate(result.ts)}`);
    toast('Сеть недоступна. Отображены данные встроенного снэпшота.');
  } else if (result.source === 'snapshot') {
    setStatus('cached', 'АРХИВ СЕЗОНА · ВСТРОЕННЫЕ ДАННЫЕ');
  }
}

function seasonOptions() {
  const years = [];
  for (let y = CURRENT_SEASON; y >= CONFIG.seasonStart; y--) years.push(y);
  return years;
}

function fillSeasons() {
  const opts = seasonOptions().map(y => `<option value="${y}">${y}</option>`).join('');
  ['standingsSeason', 'calendarSeason', 'driverSeason', 'teamSeason', 'compareSeason'].forEach(id => {
    const el = $('#' + id);
    if (el) {
      el.innerHTML = opts;
      el.value = pageSeason(id.replace('Season', '').replace('driver', 'drivers').replace('team', 'teams'));
    }
  });
  const hist = $('#historySeason');
  if (hist) {
    const years = [];
    for (let y = CURRENT_SEASON; y >= 1950; y--) years.push(y);
    hist.innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join('');
    hist.value = state.seasons.history;
  }
}

async function loadSeasonBundle(season = state.season, { force = false, signal = null } = {}) {
  const settled = await Promise.allSettled([
    request(`${season}/driverstandings.json`, { force, signal }),
    request(`${season}/constructorstandings.json`, { force, signal }),
    request(`${season}.json`, { force, signal })
  ]);

  const [sRes, cRes, rRes] = settled;
  const s = sRes.status === 'fulfilled' ? sRes.value : null;
  const c = cRes.status === 'fulfilled' ? cRes.value : null;
  const r = rRes.status === 'fulfilled' ? rRes.value : null;

  const driversArr = s ? readDrivers(s.data) : [];
  const teamsArr = c ? readTeams(c.data) : [];
  const racesArr = r ? readRaces(r.data) : [];

  driversArr.data = driversArr;
  driversArr.status = s ? (s.status || 'UPDATED') : 'ERROR';
  driversArr.source = s ? (s.source || 'network') : 'none';
  driversArr.timestamp = s ? s.ts : null;
  driversArr.error = sRes.status === 'rejected' ? sRes.reason?.message : (s?.error?.message || null);

  teamsArr.data = teamsArr;
  teamsArr.status = c ? (c.status || 'UPDATED') : 'ERROR';
  teamsArr.source = c ? (c.source || 'network') : 'none';
  teamsArr.timestamp = c ? c.ts : null;
  teamsArr.error = cRes.status === 'rejected' ? cRes.reason?.message : (c?.error?.message || null);

  racesArr.data = racesArr;
  racesArr.status = r ? (r.status || 'UPDATED') : 'ERROR';
  racesArr.source = r ? (r.source || 'network') : 'none';
  racesArr.timestamp = r ? r.ts : null;
  racesArr.error = rRes.status === 'rejected' ? rRes.reason?.message : (r?.error?.message || null);

  const fulfilled = [s, c, r].filter(Boolean);
  if (fulfilled.some(item => item.status === 'EMPTY')) {
    setStatus('delayed', 'ДАННЫЕ ЕЩЁ НЕ ОПУБЛИКОВАНЫ');
  } else if (fulfilled.length > 0 && fulfilled.some(x => x.source === 'snapshot' && x.error)) {
    const snap = getEmbeddedSnapshot();
    const snapDate = snap?._metadata?.generatedAt ? fmtDate(new Date(snap._metadata.generatedAt).getTime()) : '2026-10-13';
    setStatus('snapshot', `ВСТРОЕННЫЙ СНЭПШОТ (СЕТЬ НЕДОСТУПНА) от ${snapDate}`);
    toast('Сеть недоступна. Отображены данные встроенного снэпшота.');
  } else if (fulfilled.length === 3 && fulfilled.every(x => x.source === 'network')) {
    setStatus('updated', 'ОБНОВЛЕНО');
    const el = $('#syncTime');
    if (el) el.textContent = `Синхронизация: ${fmtDate(Date.now())}`;
  } else if (fulfilled.length > 0 && fulfilled.some(x => x.source === 'stale')) {
    setStatus('offline', 'OFFLINE · КЭШ');
    toast('Сеть недоступна. Отображены сохранённые данные.');
  } else if (fulfilled.length > 0 && fulfilled.every(x => x.source === 'cache')) {
    setStatus('cached', 'КЭШ АКТУАЛЕН');
  } else if (fulfilled.length === 3 && fulfilled.every(x => x.source === 'snapshot')) {
    setStatus('cached', 'АРХИВ СЕЗОНА · ВСТРОЕННЫЕ ДАННЫЕ');
  } else if (fulfilled.length === 3 && fulfilled.every(x => ['cache', 'indexeddb', 'network'].includes(x.source))) {
    setStatus('cached', 'КЭШ АКТУАЛЕН');
  } else if (fulfilled.length > 0 && fulfilled.length < 3) {
    setStatus('offline', 'ЧАСТИЧНЫЕ ДАННЫЕ');
  } else if (fulfilled.length === 0) {
    setStatus('offline', 'OFFLINE · ОШИБКА');
  }

  return {
    season,
    editions: {
      drivers: standingsEdition(s?.data, s?.source, s?.lastSuccessAt ?? s?.ts),
      teams: standingsEdition(c?.data, c?.source, c?.lastSuccessAt ?? c?.ts),
      races: dataEdition(r)
    },
    drivers: driversArr,
    teams: teamsArr,
    races: racesArr
  };
}

const NavMotion = {
  indicator: null,
  container: null,
  observer: null,

  init() {
    this.container = $('#nav');
    if (!this.container) return;
    this.indicator = this.container.querySelector('.nav-indicator');
    this.update(false);
    document.fonts?.ready.then(() => this.update(false));

    if (window.ResizeObserver) {
      this.observer = new ResizeObserver(() => this.update(false));
      this.observer.observe(this.container);
      this.container.querySelectorAll('[data-tab]').forEach(tab => this.observer.observe(tab));
    } else {
      window.addEventListener('resize', () => this.update(false), { passive: true });
    }
  },

  update(animated = true) {
    const active = this.container?.querySelector('[data-tab].active, #desktopMore.active');
    if (!active || !this.indicator) return;

    const left = active.offsetLeft;
    const width = active.offsetWidth;

    if (!animated) {
      this.indicator.style.transition = 'none';
      this.indicator.style.transform = `translate3d(${left}px, 0, 0)`;
      this.indicator.style.width = `${width}px`;
      void this.indicator.offsetWidth;
      this.indicator.style.transition = '';
    } else {
      this.indicator.style.transform = `translate3d(${left}px, 0, 0)`;
      this.indicator.style.width = `${width}px`;
    }

    const navEl = this.container.closest('nav') || document.querySelector('header nav');
    if (navEl) {
      const targetLeft = active.offsetLeft - (navEl.clientWidth - active.offsetWidth) / 2;
      navEl.scrollLeft = Math.max(0, targetLeft);
    }
  }
};

function animateCountUp(el, endVal, { decimals = 0, duration = 600 } = {}) {
  if (!el) return;
  const end = Number(endVal);
  if (Number.isNaN(end)) { el.textContent = String(endVal); return; }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = decimals ? end.toFixed(decimals) : end.toLocaleString('ru-RU');
    return;
  }
  const startTime = performance.now();
  const step = now => {
    if (!el.isConnected) return;
    const progress = Math.min(1, (now - startTime) / duration);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = end * ease;
    el.textContent = decimals ? current.toFixed(decimals) : Math.round(current).toLocaleString('ru-RU');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = decimals ? end.toFixed(decimals) : end.toLocaleString('ru-RU');
  };
  requestAnimationFrame(step);
}

const Skeletons = {
  table(rows = 6, cols = 4) {
    let r = '';
    for (let i = 0; i < rows; i++) {
      r += `<tr>${Array(cols).fill('<td><div class="skeleton skeleton-text"></div></td>').join('')}</tr>`;
    }
    return `<div class="table-wrap"><table><thead><tr>${Array(cols).fill('<th><div class="skeleton skeleton-text" style="width:60px"></div></th>').join('')}</tr></thead><tbody>${r}</tbody></table></div>`;
  },
  cards(count = 6) {
    return `<div class="driver-grid">${Array(count).fill('<div class="skeleton-card"><div class="skeleton skeleton-title"></div><div class="skeleton skeleton-text"></div><div class="skeleton skeleton-text" style="width:80%"></div></div>').join('')}</div>`;
  }
};

const ImageObserver = {
  instance: null,
  get() {
    if (!this.instance && window.IntersectionObserver) {
      this.instance = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            obs.unobserve(entry.target);
            if (entry.target.isConnected) loadImage(entry.target);
          }
        });
      }, { rootMargin: '160px' });
    }
    return this.instance;
  },
  observeAll(root) {
    const io = this.get();
    const imgs = root.querySelectorAll('[data-wiki]:not([data-loaded])');
    if (!io) { imgs.forEach(loadImage); return; }
    imgs.forEach(i => io.observe(i));
  },
  clear(root) {
    if (!this.instance) return;
    root.querySelectorAll('[data-wiki]:not([data-loaded])').forEach(el => this.instance.unobserve(el));
  }
};

async function loadImage(el) {
  const url = el.dataset.wiki;
  if (!url || el.dataset.loaded) return;
  el.dataset.loaded = '1';
  try {
    const title = decodeURIComponent(url.split('/wiki/')[1] || '');
    const cache = state.imageCache.drivers.get(title);
    const data = cache || await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`).then(r => r.ok ? r.json() : null);
    if (data?.thumbnail?.source && el.isConnected && el.dataset.wiki === url) {
      state.imageCache.drivers.set(title, data);
      const img = document.createElement('img');
      img.src = data.thumbnail.source;
      img.alt = `Фото ${el.parentElement?.querySelector('h3')?.textContent || 'пилота'}`;
      img.className = 'wiki-photo loaded';
      img.onload = () => { if (el.dataset.wiki === url && el.isConnected) el.replaceChildren(img); };
    }
  } catch {
    el.removeAttribute('data-wiki');
  }
}

function chartAnimation(ms = 900) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return { duration: 0 };
  return { duration: ms, easing: 'easeOutCubic', delay: ctx => (ctx.type === 'data' && ctx.mode === 'default' ? Math.min(ctx.dataIndex, 20) * 45 : 0) };
}

function drawChart(id, type, labels, datasets, opts = {}) {
  const canvas = $('#' + id);
  if (!canvas) return;
  if (ChartLib.waiting()) return void ChartLib.then(() => {
    if (canvas.isConnected) drawChart(id, type, labels, datasets, opts);
  });
  if (!window.Chart) {
    const box = canvas.closest('.chart-box') || canvas.parentElement;
    if (box) {
      let tableHtml = '<div class="table-wrap" style="overflow-x:auto;"><table class="data-table"><thead><tr><th>Параметр</th>';
      (labels || []).forEach(l => { tableHtml += `<th>${esc(l)}</th>`; });
      tableHtml += '</tr></thead><tbody>';
      (datasets || []).forEach(ds => {
        tableHtml += `<tr><td><strong>${esc(ds.label || 'Показатель')}</strong></td>`;
        (ds.data || []).forEach(val => {
          tableHtml += `<td>${val !== null && val !== undefined ? esc(val) : '—'}</td>`;
        });
        tableHtml += '</tr>';
      });
      tableHtml += '</tbody></table></div>';
      box.innerHTML = tableHtml;
    }
    return;
  }
  if (state.charts[id]) state.charts[id].destroy();

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const tickColor = isLight ? '#566173' : '#8d98a7';
  const gridColor = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)';

  state.charts[id] = new Chart(canvas, {
    type,
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimation(),
      plugins: {
        legend: {
          labels: { color: tickColor, font: { family: 'Inter', size: 12, weight: 600 } }
        }
      },
      scales: {
        x: { ticks: { color: tickColor, font: { family: 'Inter' } }, grid: { display: false } },
        y: { beginAtZero: true, ticks: { color: tickColor, font: { family: 'Inter' } }, grid: { color: gridColor } }
      },
      ...opts
    }
  });
}

function updateChartsTheme() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const tickColor = isLight ? '#566173' : '#8d98a7';
  const gridColor = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)';
  const tooltipBg = isLight ? '#ffffff' : 'rgba(0, 0, 0, 0.8)';
  const scaleBorderColor = isLight ? '#d8e0ec' : 'rgba(255, 255, 255, 0.1)';

  if (window.Chart && Chart.defaults) {
    Chart.defaults.color = tickColor;
    if (Chart.defaults.borderColor) Chart.defaults.borderColor = gridColor;
  }

  Object.values(state.charts).forEach(c => {
    if (!c || typeof c.update !== 'function') return;
    if (!c.canvas || !c.ctx || !c.canvas.isConnected) return;
    if (c.options?.plugins?.legend?.labels) c.options.plugins.legend.labels.color = tickColor;
    if (c.options?.plugins?.tooltip) {
      c.options.plugins.tooltip.backgroundColor = tooltipBg;
      c.options.plugins.tooltip.titleColor = isLight ? '#111418' : '#ffffff';
      c.options.plugins.tooltip.bodyColor = isLight ? '#111418' : '#ffffff';
    }
    if (c.options?.scales?.x) {
      if (!c.options.scales.x.border) c.options.scales.x.border = {};
      c.options.scales.x.border.color = scaleBorderColor;
      if (c.options.scales.x.ticks) c.options.scales.x.ticks.color = tickColor;
    }
    if (c.options?.scales?.y) {
      if (!c.options.scales.y.border) c.options.scales.y.border = {};
      c.options.scales.y.border.color = scaleBorderColor;
      if (c.options.scales.y.ticks) c.options.scales.y.ticks.color = tickColor;
      if (c.options.scales.y.grid) c.options.scales.y.grid.color = gridColor;
    }
    try { c.update(); } catch(e) {}
  });
}

function renderDriverTable(list, limit = 22, season = state.season) {
  if (!list.length) return '<div class="empty"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:6px 0 0">Для выбранного сезона таблица пилотов недоступна.</p></div>';
  const leaderPtsRaw = Number(list[0]?.points);
  const leaderPoints = Number.isFinite(leaderPtsRaw) ? leaderPtsRaw : 0;

  const rows = list.slice(0, limit).map((x, idx) => {
    const pos = Number(x.position) || idx + 1;
    const badgeClass = pos === 1 ? 'p1' : pos === 2 ? 'p2' : pos === 3 ? 'p3' : '';
    const team = x.Constructors?.[0]?.name || '—';
    const color = teamColor(team);
    const pts = Number(x.points) || 0;
    const gap = idx === 0 ? 'Лидер' : `-${fmtNum(leaderPoints - pts)}`;

    return `<tr data-driver="${esc(x.Driver.driverId)}" data-season="${esc(season)}" tabindex="0" class="stagger-item${Favs.has('driver', x.Driver.driverId) ? ' fav-row' : ''}" style="--stagger-idx:${idx}">
      <td style="width:40px"><span class="pos-badge ${badgeClass}">${pos}</span></td>
      <td>
        <div class="team-cell">
          <span class="team-livery-bar" style="background:${color}"></span>
          <span class="cell-name"><b>${esc(driverName(x.Driver))}</b><small class="cell-sub">${esc(team)}</small><span class="pts-share" aria-hidden="true"><i style="width:${(leaderPoints ? Math.max(2, pts / leaderPoints * 100) : 0).toFixed(1)}%;background:${color}"></i></span></span>
        </div>
      </td>
      <td class="col-team">${esc(team)}</td>
      <td class="num"><b>${fmtNum(x.points)}</b></td>
      <td class="num gap-cell col-gap">${gap}</td>
      <td class="num col-wins">${fmtNum(x.wins)}</td>
    </tr>`;
  }).join('');

  return `<table>
    <thead>
      <tr>
        <th>#</th>
        <th>Пилот</th>
        <th class="col-team">Команда</th>
        <th class="num">Очки</th>
        <th class="num col-gap">Отрыв</th>
        <th class="num col-wins">Победы</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function renderTeamTable(list, season = state.season, limit = 12) {
  if (!list.length) return '<div class="empty"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:6px 0 0">Для выбранного сезона таблица конструкторов недоступна.</p></div>';
  const leaderPtsRaw = Number(list[0]?.points);
  const leaderPoints = Number.isFinite(leaderPtsRaw) ? leaderPtsRaw : 0;

  const rows = list.slice(0, limit).map((x, idx) => {
    const pos = Number(x.position) || idx + 1;
    const badgeClass = pos === 1 ? 'p1' : pos === 2 ? 'p2' : pos === 3 ? 'p3' : '';
    const color = teamColor(x.Constructor.name);
    const pts = Number(x.points) || 0;
    const gap = idx === 0 ? 'Лидер' : `-${fmtNum(leaderPoints - pts)}`;

    return `<tr data-team="${esc(x.Constructor.constructorId)}" data-season="${esc(season)}" tabindex="0" class="stagger-item${Favs.has('team', x.Constructor.constructorId) ? ' fav-row' : ''}" style="--stagger-idx:${idx}">
      <td style="width:40px"><span class="pos-badge ${badgeClass}">${pos}</span></td>
      <td>
        <div class="team-cell">
          <span class="team-livery-bar" style="background:${color}"></span>
          <b>${esc(x.Constructor.name)}</b>
        </div>
      </td>
      <td class="num"><b>${fmtNum(x.points)}</b></td>
      <td class="num gap-cell col-gap">${gap}</td>
      <td class="num col-wins">${fmtNum(x.wins)}</td>
    </tr>`;
  }).join('');

  return `<table>
    <thead>
      <tr>
        <th>#</th>
        <th>Конструктор</th>
        <th class="num">Очки</th>
        <th class="num col-gap">Отрыв</th>
        <th class="num col-wins">Победы</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function dataEdition(result) {
  return { source: result?.source, status: result?.status, ts: result?.lastSuccessAt ?? result?.ts };
}

function showDataEdition(element, edition, prefix = '', fromCache = false) {
  if (!element) return;
  const timestamp = Number(edition?.ts);
  const knownTime = Number.isFinite(timestamp) && timestamp > 0;
  const fresh = edition?.source === 'network' && !fromCache && edition.status !== 'EMPTY';
  const time = knownTime ? new Date(timestamp).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : '';
  let label = '';
  if (edition?.status === 'EMPTY') label = 'Данные ещё не опубликованы';
  else if (fresh && time) label = 'Обновлено в ' + time;
  else if (edition?.source && !['none', 'error'].includes(edition.source)) {
    label = 'Сохранённые данные' + (time ? ' · ' + time : '');
  }
  element.dataset.cached = String(!fresh && label.startsWith('Сохранённые'));
  element.dataset.reserve = String(prefix === 'OpenF1');
  element.textContent = [prefix, label].filter(Boolean).join(' · ');
  if (element.matches('.standing-asof')) setStatus($('#status')?.dataset.state);
  element.title = knownTime ? 'Последнее успешное обновление: ' + fmtDate(timestamp) : '';
}

function standingsEdition(data, source, ts) {
  const list = data?.MRData?.StandingsTable?.StandingsLists?.[0];
  return { round: Number(list?.round) || 0, source, ts };
}

function showStandingsDates(page, bundle, fromCache = false) {
  for (const kind of ['drivers','teams']) {
    const el = document.querySelector(`[data-asof="${page}-${kind}"]`);
    const edition = bundle?.editions?.[kind];
    const race = edition?.round && bundle.races?.find(r => Number(r.round) === edition.round);
    const after = race?.raceName ? `После ${ruGP(race.raceName)}` : edition?.round ? `После этапа ${edition.round}` : '';
    showDataEdition(el, edition, bundle?.[kind]?.length ? after : '', fromCache);
  }
}

function syncHomeSpoilers() {
  const race = $('#lastRace').dataset.watchKey;
  const enabled = safeStorage.get('f1tl:spoilerFree') === '1';
  $('#spoilerFree').checked = enabled;
  document.documentElement.classList.toggle('mask-home', enabled && (race === undefined || Boolean(race && !Watch.has(race))));
  FeatureScreens.setSpoilers(enabled);
  if (document.documentElement.classList.contains('mask-home')) Live.controller?.abort();
}

function rSeasonOf(r, fallback) { return Number(r?.season || fallback); }
function renderLastRace(races) {
  const currentSeason = Number(races[0]?.season) || Number(state.season) || CURRENT_SEASON;
  const done = races.filter(r => {
    const rSeason = Number(r.season || currentSeason);
    const hasKnownResults = Boolean(r.Results?.length || readSnapshot(`${rSeason}/${r.round}/results.json`));
    return (hasKnownResults || isRaceCompleted({ ...r, season: rSeason })) && Number.isFinite(scheduleMoment(r)) && scheduleMoment(r) <= Date.now();
  });
  const r = done.at(-1);
  const root = $('#lastRace');
  showDataEdition($('#lastRaceEdition'), null);
  const key = r ? `${rSeasonOf(r, currentSeason)}-${r.round}` : '';
  if (root.dataset.watchKey !== key) {
    $('#raceChangesCard').hidden = true;
    ++RaceChanges._t;
  }
  root.dataset.watchKey = key;
  syncHomeSpoilers();
  if (!r) {
    if (!races?.length) {
      $('#lastRace').innerHTML = '<div class="empty"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:6px 0 0">В выбранном сезоне данные этапов недоступны.</p></div>';
    } else {
      $('#lastRace').innerHTML = '<div class="empty">В выбранном сезоне ещё нет завершённых этапов.</div>';
    }
    return;
  }
  $('#lastRace').innerHTML = `<div class="last-race-card">
    ${trackImg(r.Circuit, 'track-thumb')}
    <div class="last-race-info">
      <div class="eyebrow">Раунд ${esc(r.round)}</div>
      <h3 style="margin:2px 0 4px">${esc(ruGP(r.raceName))}</h3>
      <p class="subtle" style="margin:0 0 10px">${esc(r.Circuit?.circuitName)} · ${fmtSchedule(r)}</p>
      <div class="last-race-actions"><button class="btn" data-race="${esc(r.round)}" data-season="${esc(rSeasonOf(r, currentSeason))}">Открыть результаты</button><button type="button" class="btn secondary" data-share-race="${esc(r.round)}" data-season="${esc(rSeasonOf(r, currentSeason))}" style="font-size:12px;padding:6px 12px">Поделиться итогом</button></div>
    </div>
  </div><div class="spoiler-gate"><p>Итоги скрыты до просмотра гонки.</p>${Watch.button(rSeasonOf(r, currentSeason), Number(r.round))}</div>
  <div class="last-podium" id="lastPodium"></div>`;
  $('#lastRace').classList.remove('empty');
  const box = $('#lastPodium');
  const rSeason = Number(r.season || currentSeason);
  (async () => {
    try {
      const path = `${rSeason}/${r.round}/results.json`;
      const saved = readSnapshot(path);
      const options = { background: true, signal: _currentTabAbortController?.signal };
      const primary = saved || (state.tab === 'home' ? await request(path, options).catch(error => {
        if (error.name === 'AbortError') throw error;
        return null;
      }) : null);
      const published = readRaces(primary?.data)[0]?.Results;
      const reserve = !published?.length && box.isConnected && state.tab === 'home'
        ? await loadOpenF1Classification(rSeason, r, options) : null;
      if (!box.isConnected || options.signal?.aborted) return;
      box.innerHTML = racePodiumHtml(published?.length ? published : reserve?.results) ||
        '<p class="subtle">Данных о подиуме пока нет.</p>';
      const edition = reserve || (published?.length ? primary : null);
      showDataEdition($('#lastRaceEdition'), dataEdition(edition), reserve ? 'OpenF1' : edition ? 'Jolpica' : '');
    } catch {
      if (box.isConnected) box.textContent = 'Не удалось загрузить подиум.';
    }
  })();
}

function renderWeekend(race, races) {
  const fold = $('#weekendFold'), line = $('#nextSession'), box = $('#raceWeekendContainer');
  clearTimeout(renderWeekend.timer);
  fold.hidden = !race;
  stopCountdown();
  countdownTarget = null;
  const timer = $('#countdownBox'), label = $('#countdownLabel');
  timer.hidden = label.hidden = true;
  if (!race) { line.textContent = ''; box.replaceChildren(); return; }
  const now = Date.now();
  const sessions = weekendSessions([race]);
  const next = sessions.find(s => s.start > now);
  const current = sessions.find(s => s.start <= now && s.end > now);
  const dateFmt = new Intl.DateTimeFormat('ru-RU', { weekday: 'short', day: 'numeric', month: 'short' });
  const timeFmt = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' });
  const floatingDateFmt = new Intl.DateTimeFormat('ru-RU', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  const rows = [];
  for (const [key, label] of [...SESSION_DEFS, ['Race', 'Гонка']]) {
    const entry = key === 'Race' ? race : race[key];
    if (!entry?.date) continue;
    const start = raceTime(entry);
    const dated = Number.isFinite(start);
    const date = dated ? start : raceDate(entry);
    if (!Number.isFinite(date)) continue;
    const status = dated && current?.key === key ? 'live' : dated && start <= now ? 'completed' : 'scheduled';
    rows.push({ date, dateOnly: !dated, day: (dated ? dateFmt : floatingDateFmt).format(date), label, status,
      time: dated ? timeFmt.format(start) : 'Время уточняется' });
  }
  const days = new Map();
  for (const row of rows.sort((a, b) => a.date - b.date)) {
    if (!days.has(row.day)) days.set(row.day, []);
    days.get(row.day).push(row);
  }
  const uncertain = rows.find(s => s.dateOnly && s.date + 43200000 > now && (!next || s.date - 43200000 < next.start));
  if (uncertain) line.textContent = `Ближайшая сессия · ${uncertain.label} · ${uncertain.day}, время уточняется`;
  else if (next) line.textContent = `Ближайшая сессия · ${next.label} · ${dateFmt.format(next.start)}, ${timeFmt.format(next.start)} по вашему времени`;
  else line.textContent = 'Время ближайшей сессии пока неизвестно';
  if (next && !uncertain) {
    label.textContent = `До старта · ${next.label}`;
    timer.hidden = label.hidden = false;
    startCountdown(next.start);
  }
  $('#weekendCalendarLink').dataset.round = race.round || '';
  $('#weekendCalendarLink').dataset.season = race.season || state.season;
  const badges = { live: 'По расписанию', completed: 'Прошла', scheduled: 'Ожидается' };
  box.innerHTML = '<div class="weekend-grid">' + [...days].map(([day, items]) => `
    <div class="weekend-day-card"><div class="weekend-day-title">${esc(day)}</div>
      ${items.map(s => `<div class="session-row session-${s.status === 'scheduled' ? 'upcoming' : s.status}">
        <span class="session-name">${esc(s.label)}</span><span class="session-time">${esc(s.time)}</span>
        <span class="session-badge ${s.status}">${badges[s.status]}</span></div>`).join('')}
    </div>`).join('') + '</div>';
  const boundary = Math.min(next?.start ?? Infinity, current?.end ?? Infinity, uncertain ? uncertain.date + 43200000 : Infinity, scheduleMoment(race));
  if (Number.isFinite(boundary) && boundary > now) {
    renderWeekend.timer = setTimeout(() => {
      if (nextRace(races) === race) renderWeekend(race, races);
      else renderNext(races);
    }, Math.min(boundary - now + 25, 2147483647));
  }
}

function nextRace(races) {
  return races.find(r => Number.isFinite(scheduleMoment(r)) && scheduleMoment(r) > Date.now());
}

function renderNext(races) {
  const n = nextRace(races);
  const finished = !n && races.length > 0 && races.every(isRaceCompleted);
  $('#home').classList.toggle('season-finished', finished);
  renderWeekend(n, races);
  if (!n) {
    GhostLap.stop($('#nextTrack'));
    $('#heroLapHud').replaceChildren();
    $('#nextTrack').removeAttribute('data-drawn');
    if (!races?.length) {
      $('#nextName').textContent = 'НЕТ ДАННЫХ';
      $('#nextMeta').textContent = 'Данные расписания календаря временно недоступны.';
    } else if (finished) {
      $('#nextName').textContent = 'Сезон завершён';
      $('#nextMeta').textContent = '';
    } else {
      $('#nextName').textContent = 'Заключительный этап';
      $('#nextMeta').textContent = 'Итоги появятся после публикации результатов.';
    }
    $('#cdDays').textContent = '--';
    $('#cdHours').textContent = '--';
    $('#cdMins').textContent = '--';
    $('#cdSecs').textContent = '--';
    const noTrack = $('#nextTrack'); if (noTrack) noTrack.hidden = true;
    const noLeg = $('#heroSectorsLegend'); if (noLeg) noLeg.innerHTML = '';
    return;
  }

  const trackBg = $('#nextTrack');
  if (trackBg) {
    const cid = String(n.Circuit?.circuitId || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const known = Boolean(cid && CIRCUIT_PATHS[TRACK_ALIASES[cid] || cid]);
    const canon = TRACK_ALIASES[cid] || cid;
    if (known && trackBg.dataset.drawn !== canon) {
      trackBg.innerHTML = heroTrackSvg(canon);
      trackBg.dataset.drawn = canon;
      startTrackLap(trackBg);
      initTrackSectorHover(trackBg, canon);
      GhostLap.mount($('#heroLapHud'), trackBg, canon);
    }
    trackBg.hidden = !known;
    if (!known) {
      const leg = $('#heroSectorsLegend');
      if (leg) leg.innerHTML = '';
    }
  }
  const nextNameVal = ruGP(n.raceName);
  if ($('#nextName').textContent !== nextNameVal) $('#nextName').textContent = nextNameVal;
  const nextMetaVal = `${n.Circuit?.circuitName || 'Автодром F1'} · Гонка: ${fmtSchedule(n)}`;
  if ($('#nextMeta').textContent !== nextMetaVal) $('#nextMeta').textContent = nextMetaVal;

  WeekendWeather.load(n);

}

let countdownTarget = null;

function stopCountdown() {
  clearInterval(window.countdownTimer);
  window.countdownTimer = null;
}

function startCountdown(t) {
  countdownTarget = t;
  stopCountdown();
  if (state.tab !== 'home') return;
  const tick = () => {
    const diff = t - Date.now();
    if (diff <= 0) {
      $('#cdDays').textContent = '00';
      $('#cdHours').textContent = '00';
      $('#cdMins').textContent = '00';
      $('#cdSecs').textContent = '00';
      stopCountdown();
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const pad = n => String(n).padStart(2, '0');
    const put = (id, v) => {
      const el = $(id);
      if (!el || el.textContent === v) return;
      el.textContent = v;
      if (!Motion.reduced()) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
    };
    put('#cdDays', pad(days));
    put('#cdHours', pad(hours));
    put('#cdMins', pad(mins));
    put('#cdSecs', pad(secs));
  };
  window.countdownTimer = setInterval(tick, 1000);
  tick();
}

function resolveCanonicalCircuitId(circuit) {
  const raw = String(circuit?.circuitId || circuit?.id || '').trim().toLowerCase();
  return (typeof TRACK_ALIASES !== 'undefined' && TRACK_ALIASES[raw]) || raw;
}

function getCircuitRegion(race) {
  const canon = resolveCanonicalCircuitId(race?.Circuit);
  if (canon && CIRCUIT_REGIONS[canon]) return CIRCUIT_REGIONS[canon];
  const country = String(race?.Circuit?.Location?.country || '').toLowerCase();
  if (/usa|united states|canada|mexico|brazil|сша|канада|мексика|бразилия/.test(country)) return 'AMERICAS';
  if (/bahrain|saudi|qatar|uae|emirates|japan|china|singapore|azerbaijan|australia|malaysia|бахрейн|саудов|катар|оаэ|япония|китай|сингапур|азербайджан|австралия/.test(country)) return 'ASIA_ME';
  return 'EUROPE';
}

function isNightRace(race) {
  const canon = resolveCanonicalCircuitId(race?.Circuit);
  if (canon && NIGHT_CIRCUITS.has(canon)) return true;
  const rName = String(race?.raceName || '').toLowerCase();
  return /bahrain|saudi|singapore|qatar|las vegas|sakhir/.test(rName);
}

function calendarTrackContourHtml(circuit, roundNum = '') {
  const canon = resolveCanonicalCircuitId(circuit);
  const sec = (canon && CIRCUIT_SECTORS[canon]) || null;
  const path = sec?.path || (canon && CIRCUIT_PATHS[canon]) || '';
  const vb = sec?.viewBox || (canon && CIRCUIT_VIEWBOXES[canon]) || '0 0 500 500';
  const cname = String(circuit?.circuitName || circuit?.name || canon || 'Трасса').replace(/[&<>"']/g, '');
  const dir = sec?.direction || (CCW_CIRCUITS.has(canon) ? 'ccw' : 'cw');
  const dirArrow = dir === 'ccw' ? '↺' : '↻';
  const dirLabel = dir === 'ccw' ? 'против часовой' : 'по часовой';
  const dirFull = dir === 'ccw' ? 'Против часовой стрелки' : 'По часовой стрелке';

  if (!path) {
    return `<div class="track-thumb track-img cal-track-wrap cal-track-empty" data-circuit-id="${esc(canon)}" title="${esc(cname)}: Нет данных">
      <span class="subtle" style="font-size:12px;font-weight:700">Нет данных</span>
    </div>`;
  }

  const outline = TRACK_OUTLINES[canon];
  const [s1, s2] = outline?.sectors || [];
  const measured = outline?.source && outline.path === path && 0 < s1 && s1 < s2 && s2 < 1000;
  const sectors = measured ? [s1, s2, 1000].map((end, i, ends) => {
    const start = ends[i - 1] || 0;
    const length = end - start;
    return `<path class="cal-sector s${i + 1}" d="${path}" pathLength="1000" stroke-dasharray="${length} ${1000 - length}" stroke-dashoffset="-${start}"/>`;
  }).join('') : '';

  return `<div class="track-thumb track-img cal-track-wrap${measured ? ' measured' : ''}" data-circuit-id="${esc(canon)}" data-direction="${dir}" title="${esc(cname)} · Направление: ${dirFull}">
    <svg class="cal-track-svg" viewBox="${esc(vb)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Контур трассы ${esc(cname)} (${dirFull})">
      ${sectors || `<path class="cal-track-glow" d="${path}"/>
      <path class="cal-track-base" d="${path}"/>
      <path class="cal-track-main" d="${path}"/>`}
    </svg>
    ${measured ? '<div class="cal-sector-key" aria-hidden="true"><b class="s1">S1</b><b class="s2">S2</b><b class="s3">S3</b></div>' : ''}
    <div class="cal-track-dir" data-dir="${dir}" aria-label="Направление движения: ${dirFull}">
      <span>${dirArrow} ${dirLabel}</span>
    </div>
  </div>`;
}

let _activeCalendarFilter = 'ALL';

function applyCalendarFilter(filterKey = _activeCalendarFilter) {
  _activeCalendarFilter = filterKey || 'ALL';
  const filterBar = document.getElementById('calendarFilters');
  if (filterBar) {
    filterBar.querySelectorAll('.cal-filter-btn').forEach(btn => {
      const isAct = btn.dataset.calFilter === _activeCalendarFilter;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
  }
  const listEl = document.getElementById('calendarList');
  if (!listEl) return;
  const cards = listEl.querySelectorAll('.race-card');
  let visibleCount = 0, foldedCount = 0;
  cards.forEach(card => {
    let match = true;
    if (_activeCalendarFilter === 'SPRINT') match = card.dataset.sprint === '1';
    else if (_activeCalendarFilter === 'NIGHT') match = card.dataset.night === '1';
    else if (_activeCalendarFilter === 'EUROPE') match = card.dataset.region === 'EUROPE';
    else if (_activeCalendarFilter === 'AMERICAS') match = card.dataset.region === 'AMERICAS';
    else if (_activeCalendarFilter === 'ASIA_ME') match = card.dataset.region === 'ASIA_ME';
    card.hidden = !match;
    card.style.display = match ? '' : 'none';
    if (match) {
      visibleCount++;
      if (listEl.classList.contains('hide-past') && card.classList.contains('done')) foldedCount++;
    }
  });
  let emptyFilterNote = listEl.querySelector('.cal-filter-empty');
  if (cards.length > 0 && visibleCount === foldedCount) {
    if (!emptyFilterNote) {
      emptyFilterNote = document.createElement('div');
      emptyFilterNote.className = 'empty cal-filter-empty';
      listEl.appendChild(emptyFilterNote);
    }
    emptyFilterNote.textContent = foldedCount
      ? 'Подходящие этапы находятся в разделе «Показать прошедшие».'
      : 'Нет этапов, соответствующих фильтру.';
    emptyFilterNote.hidden = false;
  } else if (emptyFilterNote) {
    emptyFilterNote.hidden = true;
  }
}
if (typeof window !== 'undefined') window.applyCalendarFilter = applyCalendarFilter;

function bindCalendarFilterBar(races = []) {
  const filterBar = document.getElementById('calendarFilters');
  if (!filterBar) return;
  const totalCount = races.length || 24;
  const sprintCount = races.filter(r => Boolean(r.Sprint)).length;
  const allBtn = filterBar.querySelector('[data-cal-filter="ALL"]');
  if (allBtn) allBtn.textContent = `Все (${totalCount})`;
  const sprintBtn = filterBar.querySelector('[data-cal-filter="SPRINT"]');
  if (sprintBtn) sprintBtn.textContent = `Спринты (${sprintCount})`;

  if (!filterBar.dataset.bound) {
    filterBar.dataset.bound = '1';
    filterBar.addEventListener('click', e => {
      const btn = e.target.closest('.cal-filter-btn');
      if (!btn) return;
      const filter = btn.dataset.calFilter || 'ALL';
      if (filter === _activeCalendarFilter) return;
      applyCalendarFilter(filter);
      Motion.enter($('#calendarList'), 0, 5, 145);
    });
  }
}

function renderCalendar(races) {
  const deferFn = typeof requestIdleCallback === 'function' ? cb => requestIdleCallback(cb, { timeout: 600 }) : cb => setTimeout(cb, 32);
  const currentCalSeason = Number(state.seasons?.calendar) || (races[0] ? Number(races[0].season) : CURRENT_SEASON);
  const mapSeason = Number(races[0]?.season) || currentCalSeason;
  const renderId = state.calendarRenderId = (state.calendarRenderId || 0) + 1;
  const isCurrent = () => state.calendarRenderId === renderId;
  deferFn(() => {
    if (!isCurrent()) return;
    renderSeasonMap(races, mapSeason, isCurrent).catch(() => {
      // The calendar cards still work when the site's secondary script is unavailable.
      if (isCurrent() && !$('#seasonMap svg')) $('#seasonMapCard').hidden = true;
    });
  });
  const now = Date.now();
  const nextIdx = races.findIndex(r => scheduleMoment(r) > now);
  const doneCount = races.filter(r => {
    const rSeason = Number(r.season || currentCalSeason);
    const hasKnownResults = Boolean(r.Results?.length || readSnapshot(`${rSeason}/${r.round}/results.json`));
    return (hasKnownResults || isRaceCompleted({ ...r, season: rSeason })) && scheduleMoment(r) <= now;
  }).length;
  const pct = races.length ? Math.round(doneCount / races.length * 100) : 0;
  PageMotif.stat('calendar', `${doneCount}/${races.length}`, 'этапов позади');

  const header = PageMotif.host('calendar');
  header.querySelector('.calendar-summary')?.remove();
  if (races.length) {
    header.insertAdjacentHTML('beforeend', `<div class="calendar-summary">
      <span class="ghost-year">${doneCount} из ${races.length}</span>
      <small>этапов завершено</small>
    </div>`);
  }
  $('#seasonProgress').innerHTML = `<div class="stat-grid" style="margin-bottom:18px">
    <div class="stat"><b>${doneCount} / ${races.length}</b><span>этапов завершено</span></div>
    <div class="stat"><b>${pct}%</b><span>прогресс сезона</span></div>
    <div class="stat"><b>${nextIdx >= 0 ? nextIdx + 1 : '—'}</b><span>следующий раунд</span></div>
  </div>`;

  bindCalendarFilterBar(races);

  $('#calendarList').innerHTML = races.length ? races.map((r, i) => {
    const t = scheduleMoment(r);
    const rSeason = Number(r.season || currentCalSeason);
    const hasKnownResults = Boolean(r.Results?.length || readSnapshot(`${rSeason}/${r.round}/results.json`));
    const past = (hasKnownResults || isRaceCompleted({ ...r, season: rSeason })) && Number.isFinite(t) && t <= now;
    const isNext = i === nextIdx;
    const isSprint = Boolean(r.Sprint);
    const isNight = isNightRace(r);
    const region = getCircuitRegion(r);
    const canon = resolveCanonicalCircuitId(r.Circuit);
    const dir = CCW_CIRCUITS.has(canon) ? 'ccw' : 'cw';
    const badge = (isNext
      ? '<span class="pill" style="color:var(--red2);border-color:var(--red)">СЛЕДУЮЩИЙ GP</span>'
      : past
        ? '<span class="pill" style="color:var(--green)">✓ Завершён</span>'
        : '<span class="pill">Предстоит</span>') +
      (isSprint ? ' <span class="pill sprint-pill" title="Уикенд со спринтом">Спринт</span>' : '') +
      (isNight ? ` <span class="pill night-pill" title="Ночная гонка">${uiIcon('moon')} Ночная</span>` : '');

    return `<article class="race-card ${past ? 'done' : ''} ${isNext ? 'next' : ''} stagger-item" style="--stagger-idx:${i}" data-race="${esc(r.round)}" data-season="${esc(rSeason)}" data-sprint="${isSprint ? '1' : '0'}" data-night="${isNight ? '1' : '0'}" data-region="${region}" data-direction="${dir}" data-circuit-id="${esc(canon)}" tabindex="0">
      ${calendarTrackContourHtml(r.Circuit, r.round)}
      <div class="race-round">${esc(r.round)}</div>
      <div class="race-info">
        <h3>${esc(ruGP(r.raceName))}</h3>
        <p>${esc(r.Circuit?.circuitName || 'Трасса')} · ${esc(r.Circuit?.Location?.locality || '')}, ${esc(ruCountry(r.Circuit?.Location?.country || ''))}</p>
        <p style="color:var(--red2);font-weight:700">${fmtSchedule(r)}</p>
      </div>
      <div class="race-badge">${badge}</div>
    </article>`;
  }).join('') : '<div class="empty"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:6px 0 0">Календарь для выбранного сезона временно недоступен.</p></div>';

  CalendarPast.apply(races.length && nextIdx > 0 ? $$('#calendarList .race-card.done').length : 0);
  applyCalendarFilter();
}

// Прошедшие этапы сезона свёрнуты под одну кнопку: открыв календарь, человек сразу видит ближайший этап.
// Выбор «показать» живёт до перезагрузки страницы.
const CalendarPast = {
  open: false,
  apply(n) {
    const list = $('#calendarList');
    if (!list) return;
    let btn = $('#calendarPastToggle');
    if (!n) { list.classList.remove('hide-past'); btn?.remove(); return; }
    if (!btn) {
      list.insertAdjacentHTML('beforebegin', '<button type="button" class="btn secondary cal-past-toggle" id="calendarPastToggle" aria-controls="calendarList"></button>');
      btn = $('#calendarPastToggle');
      btn.addEventListener('click', () => { this.open = !this.open; this.apply($$('#calendarList .race-card.done').length); applyCalendarFilter(); });
    }
    list.classList.toggle('hide-past', !this.open);
    btn.setAttribute('aria-expanded', String(this.open));
    btn.textContent = `${this.open ? 'Скрыть' : 'Показать'} прошедшие · ${n}`;
  }
};

function renderDrivers(list, season = state.season) {
  const q = ($('#driverSearch')?.value || '').trim().toLowerCase();
  const filtered = list.filter(x => {
    const n = driverName(x.Driver).toLowerCase();
    const id = (x.Driver.driverId || '').toLowerCase();
    const num = String(x.Driver.permanentNumber || '');
    return !q || n.includes(q) || id.includes(q) || num === q;
  });

  const maxPoints = Number(list[0]?.points) || 1;

  const grid = $('#driverGrid');
  ImageObserver.clear(grid);
  grid.innerHTML = filtered.length ? filtered.map((x, idx) => {
    const d = x.Driver;
    const initials = `${(d.givenName || '?')[0]}${(d.familyName || '?')[0]}`;
    const tName = x.Constructors?.[0]?.name || '—';
    const color = teamColor(tName);
    const pts = Number(x.points) || 0;
    const pct = Math.min(100, Math.max(0, pts / maxPoints * 100));

    return `<article class="driver-card stagger-item${Favs.has('driver', d.driverId) ? ' fav-row' : ''}" style="--stagger-idx:${idx};--team:${color};--ta:${teamPalette(tName).a}" data-driver="${esc(d.driverId)}" data-season="${esc(season)}" tabindex="0">
      <span class="driver-bignum" aria-hidden="true">${esc(d.permanentNumber || '')}</span>
      <div class="driver-top">
        <div class="avatar" data-code="${esc(d.code || '')}" data-wiki="${esc(d.url || '')}">${esc(initials)}</div>
        <div>
          <h3>${esc(driverName(d))}</h3>
          <p>${flagOf(d.nationality) ? `<span class="dp-flag">${flagOf(d.nationality)}</span> ` : ''}${esc(ruNat(d.nationality) || 'FIA')} · <span class="driver-num">#${esc(d.permanentNumber || '—')}</span></p>
        </div>
        <div class="driver-points">
          <b>${fmtNum(x.points)}</b>
          <small class="subtle">P${esc(x.position)}</small>
        </div>
      </div>
      <div class="mini-stats">
        <span class="mini-team"><i style="background:${color}"></i>${esc(tName)}</span>
        ${Number(x.wins) ? `<span>Победы: <b>${fmtNum(x.wins)}</b></span>` : ''}
        ${Favs.button('driver', d.driverId)}
      </div>
      <div class="progress"><i style="width:${pct.toFixed(1)}%;background:${color}"></i></div>
    </article>`;
  }).join('') : '<div class="empty">Пилоты не найдены по заданному фильтру.</div>';

  paintHeadshots();
  ImageObserver.observeAll(grid);
}

const TEAM_LOGO_SLUGS = {
  red_bull: 'redbullracing', haas: 'haasf1team', rb: 'racingbulls', aston_martin: 'astonmartin',
  sauber: 'kicksauber', alpine: 'alpine', audi: 'audi', cadillac: 'cadillac', ferrari: 'ferrari',
  mclaren: 'mclaren', mercedes: 'mercedes', williams: 'williams'
};
function teamLogoUrl(constructor, season) {
  let slug = TEAM_LOGO_SLUGS[constructor?.constructorId];
  if (!slug || !/^\d{4}$/.test(String(season))) return null;
  if (slug === 'kicksauber' && Number(season) >= 2026) slug = 'audi';
  return `https://media.formula1.com/image/upload/c_lfill,w_160/q_auto/v1740000001/common/f1/${season}/${slug}/${season}${slug}logowhite.webp`;
}
function teamMonogram(name) {
  const words = String(name || '').replace(/\bF1 Team\b/i, '').trim().split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : (words[0] || '?').slice(0, 2)).toUpperCase();
}
function teamLogoHtml(constructor, season) {
  const pal = teamPalette(constructor?.name);
  const url = teamLogoUrl(constructor, season);
  return `<span class="team-logo" style="--tp:${pal.p};--ts:${pal.s}" aria-hidden="true"><span class="team-mono">${esc(teamMonogram(constructor?.name))}</span>${url ? `<img src="${url}" alt="" width="160" height="160" loading="lazy" referrerpolicy="no-referrer" onload="this.parentNode.classList.add('has-img')" onerror="this.remove()">` : ''}</span>`;
}

const TeamLeaders = {
  KEY: 'f1tl:leaders2',
  TTL: 7 * 24 * 3600 * 1000,
  RETRY: 10 * 60 * 1000,  // a person whose photo lookup failed is asked again after 10 minutes, not after a week
  pending: new Map(),
  readAll() { try { return JSON.parse(safeStorage.get(this.KEY) || '{}') || {}; } catch { return {}; } },
  save(id, entry) {
    const all = this.readAll();
    all[id] = entry;
    try { safeStorage.set(this.KEY, JSON.stringify(all)); } catch {}
  },
  cached(id) {
    const hit = this.readAll()[id];
    if (!hit) return null;
    const ttl = hit.list?.some(x => x.title && !x.thumb) ? this.RETRY : this.TTL;
    return Date.now() - hit.ts < ttl ? hit : null;
  },
  parse(wikitext) {
    const src = String(wikitext || '');
    const m = /\n\s*\|\s*(?:team[ _])?principal(?:s|\(s\))?\s*=\s*/i.exec(src);
    if (!m) return [];
    let rest = src.slice(m.index + m[0].length)
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
    let body;
    if (/^\{\{/.test(rest)) {
      let depth = 0, i = 0;
      for (; i < rest.length; i++) {
        if (rest.startsWith('{{', i)) { depth++; i++; }
        else if (rest.startsWith('}}', i)) { depth--; i++; if (depth === 0) { i++; break; } }
      }
      body = rest.slice(0, i);
    } else {
      const end = rest.search(/\n\s*\|/);
      body = end < 0 ? rest.slice(0, 600) : rest.slice(0, end);
    }
    const text = body
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
      .replace(/\{\{\s*(?:plainlist|flatlist|unbulleted list|ubl)\s*\|/gi, '')
      .replace(/<\/?small>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/^\s*\*\s*/gm, '')
      .replace(/\}\}\s*$/, '');
    const out = [];
    text.split('\n').map(x => x.trim()).filter(Boolean).forEach(line => {
      const roleOnly = /^\(([^()]+)\)$/.exec(line);
      if (roleOnly) { if (out.length && !out[out.length - 1].role) out[out.length - 1].role = roleOnly[1].trim(); return; }
      const link = /\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/.exec(line);
      let name, title = null, rest2;
      if (link) {
        title = link[1].trim();
        name = (link[2] || link[1]).trim();
        rest2 = line.replace(link[0], '');
      } else {
        name = line.replace(/\s*\([^()]*\)\s*$/, '').trim();
        rest2 = line.slice(name.length);
      }
      name = name.replace(/\{\{[^}]*\}\}|<[^>]+>|'{2,3}/g, '').trim();
      if (!name || /^[\W\d_]+$/.test(name) || name.startsWith('{{')) return;
      const role = (/\(([^()]+)\)/.exec(rest2) || [])[1]?.trim() || '';
      if (!out.some(x => x.name === name)) out.push({ name, title, role });
    });
    return out;
  },
  roleRu(role) {
    const r = String(role || '').trim();
    if (!r) return '';
    let t = r.replace(/\bTeam Principal\b/gi, 'руководитель команды').replace(/\bChief Executive Officer\b|\bCEO\b/gi, 'CEO')
      .replace(/\bDeputy\b/gi, 'заместитель').replace(/\bChairman\b/gi, 'председатель').replace(/\bTeam Owner\b/gi, 'владелец команды')
      .replace(/\bRacing Director\b/gi, 'спортивный директор').replace(/\s*(?:&|and)\s*/gi, ' и ');
    t = t.replace(/заместитель\s+руководитель команды/i, 'заместитель руководителя');
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  pick(list, max = 3) {
    const isTp = x => /team principal/i.test(x.role) && !/deputy/i.test(x.role);
    const isCeo = x => /\bCEO\b|chief executive/i.test(x.role);
    const order = [...list.filter(isTp), ...list.filter(x => !isTp(x) && isCeo(x)), ...list.filter(x => !isTp(x) && !isCeo(x) && !/deputy|COO|racing director/i.test(x.role))];
    return order.slice(0, max);
  },
  async thumb(title) {
    if (!title) return null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
        if (r.ok) return (await r.json())?.thumbnail?.source || null;
      } catch { /* try once more */ }
      await new Promise(res => setTimeout(res, 700));
    }
    return null;
  },
  load(id) {
    const hit = this.cached(id);
    if (hit) return Promise.resolve(hit);
    if (this.pending.has(id)) return this.pending.get(id);
    const task = (async () => {
      const info = (await request(`constructors/${id}.json`)).data?.MRData?.ConstructorTable?.Constructors?.[0];
      const page = decodeURIComponent((info?.url || '').split('/wiki/')[1] || '');
      if (!page) throw new Error('no wiki page');
      const w = await fetch(`https://en.wikipedia.org/w/api.php?action=parse&format=json&prop=wikitext&section=0&redirects=1&origin=*&page=${encodeURIComponent(page)}`).then(r => (r.ok ? r.json() : null));
      if (!w?.parse) throw new Error('wikipedia unavailable');
      const people = this.pick(this.parse(w.parse.wikitext?.['*']), 3);
      for (const x of people) x.thumb = await this.thumb(x.title);
      const entry = { ts: Date.now(), page, list: people };
      this.save(id, entry);
      return entry;
    })();
    task.catch(() => this.pending.delete(id));
    this.pending.set(id, task);
    return task;
  },
  wikiHref(x) { return x.title ? `https://en.wikipedia.org/wiki/${encodeURIComponent(x.title.replace(/ /g, '_'))}` : ''; },
  photoHtml(x, cls, width = 500) {
    if (!x.thumb) return '';
    const big = width ? x.thumb.replace(/\/\d+px-/, `/${width}px-`) : '';
    const up = big ? ` data-b="${esc(big)}" onload="if(!this.dataset.u){this.dataset.u=1;var b=new Image();b.referrerPolicy='no-referrer';var t=this;b.onload=function(){t.src=b.src};b.src=this.dataset.b}"` : '';
    return `<img class="${cls}" src="${esc(x.thumb)}"${up} alt="" width="330" height="410" referrerpolicy="no-referrer" onerror="this.remove()">`;
  },
  chipHtml(x) {
    return `<div class="leader-chip${x.thumb ? ' has-photo' : ''}" title="По данным Википедии">${this.photoHtml(x, 'leader-bg', 0)}<span class="leader-tx"><b>${esc(x.name)}</b><small>${esc(this.roleRu(x.role) || 'Руководство')}</small></span></div>`;
  },
  portraitHtml(x, link = true) {
    const href = link ? this.wikiHref(x) : '';
    const ini = String(x.name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    const pic = x.thumb ? this.photoHtml(x, 'lp-av', 0) : '';
    const inner = `<span class="lp-av-box" aria-hidden="true"><span class="lp-mono">${esc(ini)}</span>${pic}</span><span class="lp-tx"><b>${esc(x.name)}</b><small>${esc(this.roleRu(x.role) || 'Руководство')}</small></span>`;
    return href
      ? `<a class="lp-chip" ${'href'}="${href}" target="_blank" rel="noopener noreferrer" title="По данным Википедии · открыть страницу">${inner}</a>`
      : `<div class="lp-chip" title="По данным Википедии">${inner}</div>`;
  },
  heroHtml(list) { return (list || []).slice(0, 2).map(x => this.portraitHtml(x)).join(''); }
};

async function fillTeamLeaders(season) {
  if (Number(season) !== CURRENT_SEASON || navigator.webdriver) return;
  const boxes = [...$$('#teamGrid [data-leaders]')];
  const token = fillTeamLeaders._t = (fillTeamLeaders._t || 0) + 1;
  await mapLimit(boxes, 2, async box => {
    const id = box.dataset.leaders;
    try {
      const entry = await TeamLeaders.load(id);
      if (token !== fillTeamLeaders._t || !box.isConnected) return;
      box.innerHTML = entry.list.slice(0, 2).map(x => TeamLeaders.portraitHtml(x, false)).join('');  // те же кружки, что в окне команды; без ссылки — нажатие открывает окно
    } catch { /* no network or no wiki data: the plate simply stays empty */ }
  });
}

const _roundDataCache = new Map();
function racesUpToToday(races) {
  const today = new Date().toISOString().slice(0, 10);
  return (races || []).filter(r => r?.date && r.date <= today);
}
function missingSnapshotRounds(season, races, kind) {
  return racesUpToToday(races).filter(r => !readSnapshot(`${season}/${r.round}/${kind}.json`)).length;
}
function loadSeasonRoundData(season, races, kind) {
  const key = `${season}:${kind}`;
  if (_roundDataCache.has(key)) return _roundDataCache.get(key);
  const task = (async () => {
    const list = racesUpToToday(races);
    const out = await mapLimit(list, 3, async race => {
      const path = `${season}/${race.round}/${kind}.json${kind === 'pitstops' ? '?limit=200' : ''}`;
      const res = readSnapshot(path) || await request(path);
      return { round: Number(race.round), raceName: race.raceName, date: race.date, race: readRaces(res.data)[0] || null };
    });
    return { rounds: out.filter(Boolean), failed: out.filter(x => !x).length, asked: list.length };
  })();
  task.catch(() => _roundDataCache.delete(key));
  _roundDataCache.set(key, task);
  return task;
}

function parseStopSeconds(v) {
  const txt = String(v ?? '').trim();
  if (!txt) return null;
  const parts = txt.split(':').map(Number);
  if (parts.length > 2 || parts.some(n => !Number.isFinite(n))) return null;
  const sec = parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0];
  return sec > 0 ? sec : null;
}
const PIT_MAX_NORMAL_SEC = 60;  // longer "stops" are red-flag waits or repairs, not pit-crew work
function medianOf(list) {
  const a = list.slice().sort((x, y) => x - y);
  if (!a.length) return null;
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}

function computePitRanking(resultRounds, pitRounds) {
  const results = new Map((resultRounds || []).map(x => [x.round, x]));
  const teams = {};
  let unmapped = 0, roundsUsed = 0;
  (pitRounds || []).forEach(pr => {
    const stops = pr.race?.PitStops;
    const rr = results.get(pr.round)?.race;
    if (!stops?.length || !rr?.Results?.length) return;
    roundsUsed++;
    const who = {};
    rr.Results.forEach(x => { who[x.Driver.driverId] = x; });
    stops.forEach(st => {
      const car = who[st.driverId];
      if (!car) { unmapped++; return; }
      const cid = car.Constructor.constructorId;
      const tm = teams[cid] = teams[cid] || { id: cid, name: car.Constructor.name, times: [], excluded: 0, best: null };
      const sec = parseStopSeconds(st.duration);
      if (sec === null || sec > PIT_MAX_NORMAL_SEC) { tm.excluded++; return; }
      tm.times.push(sec);
      if (!tm.best || sec < tm.best.sec) tm.best = { sec, round: pr.round, raceName: pr.raceName, driver: driverName(car.Driver), lap: st.lap };
    });
  });
  const rows = Object.values(teams).filter(x => x.times.length).map(x => ({
    id: x.id, name: x.name, count: x.times.length, excluded: x.excluded, best: x.best,
    median: medianOf(x.times), avg: x.times.reduce((a, b) => a + b, 0) / x.times.length
  })).sort((a, b) => a.median - b.median);
  rows.forEach((x, i) => { x.rank = i + 1; });
  const bestStop = rows.map(x => ({ ...x.best, team: x.name })).sort((a, b) => a.sec - b.sec)[0] || null;
  return { rows, unmapped, roundsUsed, bestStop, excluded: rows.reduce((a, x) => a + x.excluded, 0) };
}

function pitRankingHtml(pr, highlightId = null) {
  if (!pr.rows.length) return '<div class="empty">Нет данных о пит-стопах этого сезона.</div>';
  const lead = pr.rows[0].median;
  return `<div class="table-wrap"><table class="career-table pit-table">
    <thead><tr><th class="num">#</th><th>Команда</th><th class="num">Медиана, с</th><th class="num col-gap">Среднее, с</th><th class="num">Лучший, с</th><th class="num col-wins">Стопов</th></tr></thead>
    <tbody>${pr.rows.map(x => `<tr data-team="${esc(x.id)}" data-season="${esc(pr.season || '')}" tabindex="0" class="${x.id === highlightId ? 'champ-row' : ''}">
      <td class="num">${x.rank}</td>
      <td><div class="team-cell"><span class="team-livery-bar" style="background:${teamColor(x.name)}"></span>${esc(x.name)}</div></td>
      <td class="num"><b>${x.median.toFixed(2)}</b>${x.rank > 1 ? `<small class="delta down">+${(x.median - lead).toFixed(2)}</small>` : ''}</td>
      <td class="num col-gap">${x.avg.toFixed(2)}</td>
      <td class="num" title="${esc(`${x.best.driver} · круг ${x.best.lap} · ${x.best.raceName || ''}`)}">${x.best.sec.toFixed(2)}</td>
      <td class="num col-wins">${x.count}</td>
    </tr>`).join('')}</tbody></table></div>
    ${pr.bestStop ? `<p class="pit-best"><b>Быстрейший пит-стоп сезона:</b> ${pr.bestStop.sec.toFixed(3)} с — ${esc(pr.bestStop.driver)} (${esc(pr.bestStop.team)}), ${esc(pr.bestStop.raceName || '')}, круг ${esc(pr.bestStop.lap)}.</p>` : ''}
    <p class="subtle pit-note">Порядок по медиане стоянки <button type="button" class="info-tip" aria-label="Как считаются пит-стопы" aria-expanded="false"><span aria-hidden="true">i</span></button><span class="info-tip-body" hidden>Время — от въезда до выезда из пит-лейна, как его публикует Jolpica; у каждой трассы своя длина пит-лейна, но все команды ездят на одних и тех же трассах. Ранжируем по медиане: одна долгая стоянка её не искажает. Стоянки дольше ${PIT_MAX_NORMAL_SEC} с (красные флаги, ремонт, ${pr.excluded} шт.) в расчёт не входят. Учтено этапов: ${pr.roundsUsed}. Источник: Jolpica F1.</span></p>`;
}

async function buildPitRanking(season, races) {
  const [res, pit] = await Promise.all([loadSeasonRoundData(season, races, 'results'), loadSeasonRoundData(season, races, 'pitstops')]);
  const pr = computePitRanking(res.rounds.map(x => ({ ...x })), pit.rounds.map(x => ({ ...x })));
  pr.season = season;
  pr.failed = res.failed + pit.failed;
  return pr;
}

function pitFailNote(pr) {
  return pr.failed ? `<p class="subtle" style="font-size:12px;color:var(--amber, #ffb800)">Не удалось загрузить этапов: ${pr.failed}. Цифры могут быть неполными.</p>` : '';
}





const _teamHistoryCache = new Map();



async function renderTeamPitSection(season) {
  const box = $('#teamPitBox');
  if (!box) return;
  const token = ++renderTeamPitSection._t;
  const head = `<h3 class="dp-h" style="margin-top:28px">Пит-стопы команд · сезон ${season}</h3>`;
  if (Number(season) < 2012) { box.innerHTML = `${head}<div class="empty">Нет данных: пит-стопы публикуются с 2012 года.</div>`; return; }
  box.innerHTML = `${head}<div class="loading">Считаем пит-стопы сезона…</div>`;
  try {
    let races = Object.values(state.pageData).find(x => x?.season === Number(season) && x.b?.races?.length)?.b?.races;
    if (!races) races = readRaces((await request(`${season}.json`)).data);
    const missing = missingSnapshotRounds(season, races, 'pitstops') + missingSnapshotRounds(season, races, 'results');
    if (missing > 10 && !box.dataset.go) {
      box.innerHTML = `${head}<div class="empty">Для этого сезона данных во встроенном снимке нет, понадобится около ${missing} запросов к Jolpica.<br><button class="btn secondary sm" id="teamPitGo" style="margin-top:10px">Посчитать рейтинг</button></div>`;
      $('#teamPitGo')?.addEventListener('click', () => { box.dataset.go = '1'; renderTeamPitSection(season); });
      return;
    }
    const pr = await buildPitRanking(Number(season), races);
    if (token !== renderTeamPitSection._t || !box.isConnected) return;
    box.innerHTML = `${head}${pitFailNote(pr)}${pitRankingHtml(pr)}`;
  } catch {
    if (token === renderTeamPitSection._t && box.isConnected) box.innerHTML = `${head}<div class="empty">Не удалось загрузить пит-стопы: Jolpica не ответила.</div>`;
  }
}
renderTeamPitSection._t = 0;

function renderTeams(list, drivers = [], season = state.season) {
  const safeDrivers = Array.isArray(drivers) ? drivers : [];
  const safeList = Array.isArray(list) ? list : [];
  const grouped = safeList.map(x => {
    const id = x.Constructor?.constructorId;
    return {
      ...x,
      members: safeDrivers.filter(d => d.Constructors?.some(c => c.constructorId === id))
    };
  });

  $('#teamGrid').innerHTML = grouped.length ? grouped.map((x, idx) => {
    const color = teamColor(x.Constructor.name);
    return `<article class="team-card stagger-item${Favs.has('team', x.Constructor.constructorId) ? ' fav-row' : ''}" style="--stagger-idx:${idx};--team:${color}" data-team="${esc(x.Constructor.constructorId)}" data-season="${esc(season)}" tabindex="0">
      ${Favs.button('team', x.Constructor.constructorId)}
      <div class="team-head">
        ${teamLogoHtml(x.Constructor, season)}
        <div class="team-head-text">
          <div class="eyebrow">P${esc(x.position)} · ${esc(ruNat(x.Constructor.nationality) || 'F1')}</div>
          <h3>${esc(x.Constructor.name)}</h3>
        </div>
      </div>
      <div class="mini-stats">
        <span>Очки: <b>${fmtNum(x.points)}</b></span>
        ${Number(x.wins) ? `<span>Победы: <b>${fmtNum(x.wins)}</b></span>` : ''}
      </div>
      <p class="subtle" style="font-size:12px;margin:12px 0 0">
        ${x.members.map(d => `<b>${esc(driverName(d.Driver))}</b>${Number(d.points) ? ` (${fmtNum(d.points)})` : ''}`).join(' · ') || 'Состав не указан'}
      </p>
      ${Number(season) === CURRENT_SEASON ? `<div class="leaders" data-leaders="${esc(x.Constructor.constructorId)}">${(TeamLeaders.cached(x.Constructor.constructorId)?.list || []).slice(0, 2).map(l => TeamLeaders.chipHtml(l)).join('')}</div>` : ''}
    </article>`;
  }).join('') : '<div class="empty">Команды не найдены.</div>';
  if (grouped.length) { const pitBox = $('#teamPitBox'); if (pitBox) delete pitBox.dataset.go; fillTeamLeaders(season); renderTeamPitSection(season); }
  else if ($('#teamPitBox')) $('#teamPitBox').innerHTML = '';
}


function renderCircuitCatalog() {
  const q = ($('#circuitSearch')?.value || '').trim().toLowerCase();
  const season = Number($('#circuitSeasonFilter')?.value || 0);
  const country = $('#circuitCountryFilter')?.value || '';

  const entries = Object.entries(TRACK_REGISTRY).map(([id, x]) => ({ id, ...x })).filter(x => {
    const hay = `${x.name} ${x.locality} ${x.country} ${x.id}`.toLowerCase();
    return (!q || hay.includes(q)) &&
           (!season || (x.seasons || []).includes(season)) &&
           (!country || x.country === country);
  }).sort((a, b) => a.name.localeCompare(b.name, 'ru'));

  $('#circuitCatalog').innerHTML = entries.length ? entries.map((x, idx) => {
    const assetStatus = getCircuitAssetStatus(x.id);
    const badgeHtml = assetStatus.status === 'AVAILABLE'
      ? ''
      : assetStatus.status === 'FALLBACK'
      ? `<span class="pill pill-circuit-badge badge-fallback" style="color:var(--amber)">⚠ ЗАПАСНАЯ СХЕМА</span>`
      : `<span class="pill pill-circuit-badge badge-unavailable" style="color:var(--text-dim)">✕ НЕТ СХЕМЫ</span>`;

    return `<article class="track-catalog-card stagger-item" style="--stagger-idx:${idx}" data-circuit="${esc(x.id)}" tabindex="0">
      ${trackImg({ circuitId: x.id, circuitName: x.name })}
      <div>
        <h3>${esc(x.name)}</h3>
        <p class="subtle">${esc(x.locality)}, ${esc(x.country)}</p>
      </div>
      <div class="track-catalog-meta">
        <span class="pill">${x.turns} ${ruPlural(x.turns, ['поворот', 'поворота', 'поворотов'])} · ${x.lengthKm} км</span>
        ${badgeHtml}
      </div>
    </article>`;
  }).join('') : '<div class="empty">Автодромы не найдены по заданным критериям.</div>';
}

let lastModalFocus = null;
let lockedScrollY = 0;
let modalScrollRestoration = null;

function restoreModalHistoryScrollMode() {
  // Браузер восстанавливает прокрутку после popstate. До конца этого шага позицией управляет closeModal.
  requestAnimationFrame(() => {
    if (modalScrollRestoration !== null && !window._modalHistoryEntry) {
      history.scrollRestoration = modalScrollRestoration;
      modalScrollRestoration = null;
    }
  });
}

function pushModalHistoryEntry() {
  try {
    if (modalScrollRestoration === null) modalScrollRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    // Forward or an in-page deep link already moved to the detail URL.
    if (Deep.parse()) history.replaceState({ overlay: 'modal' }, '');
    else history.pushState({ overlay: 'modal' }, '');
    window._modalHistoryEntry = true;
  } catch {}
}

function destroyChartsIn(root) {
  if (!window.Chart) return;
  root.querySelectorAll('canvas').forEach(canvas => {
    const chart = Chart.getChart(canvas);
    if (!chart) return;
    chart.destroy();
    if (state.charts[canvas.id] === chart) delete state.charts[canvas.id];
  });
}

function releaseResponsiveImages(root) {
  // Clear the responsive image selection while the nodes are still attached.
  root.querySelectorAll('img[srcset]').forEach(img => {
    img.removeAttribute('src');
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
  });
}

function releaseModalContent(root) {
  destroyChartsIn(root);
  ImageObserver.clear(root);
  ChampionHall.stopBg(root.querySelector('.dp-hall'));
  releaseResponsiveImages(root);
}

function openModal(title, body, { dossier = false } = {}) {
  const modal = $('#modal');
  if (!modal) return;
  modal.classList.toggle('dossier', dossier);
  if (!window._modalHistoryEntry) {
    if (window._modalBackPending) window._modalPushAfterBack = true;
    else pushModalHistoryEntry();
  }

  if (window._modalAbortController) {
    try { window._modalAbortController.abort(); } catch(e) {}
  }
  window._modalAbortController = new AbortController();

  if (window.modalCountdownTimer) {
    clearInterval(window.modalCountdownTimer);
    window.modalCountdownTimer = null;
  }

  if (window._driverModalTimer) {
    clearTimeout(window._driverModalTimer);
    window._driverModalTimer = null;
  }

  const modalBody = $('#modalBody');
  releaseModalContent(modalBody);

  if (!modal.classList.contains('open')) {
    lastModalFocus = document.activeElement;
    lockedScrollY = window.pageYOffset || document.documentElement.scrollTop;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.width = '100%';
    document.body.classList.add('modal-open');
  }

  $('#modalTitle').innerHTML = title;
  modalBody.innerHTML = body;
  if (Deep.next && Date.now() - Deep.next.t < 6000) { Deep.mark(Deep.next.path); Deep.next = null; }
  const wasOpen = modal.classList.contains('open');
  modal.classList.add('open');
  if (!wasOpen) Motion.origin(modal);
  setTimeout(() => {
    $$('#modalBody .countup').forEach(el => {
      animateCountUp(el, el.dataset.val, 450);
    });
  }, 40);
  // с клавиатуры фокус на «×» (виден), после касания или клика — на само окно, без красного кольца на кнопке
  if (InputMode.keyboard) $('#modalClose').focus({ preventScroll: true });
  else { const box = $('#modalBox'); if (box) { box.setAttribute('tabindex', '-1'); box.focus({ preventScroll: true }); } }
  ImageObserver.observeAll(modalBody);

  if (window._modalFocusTrapHandler) {
    document.removeEventListener('keydown', window._modalFocusTrapHandler);
  }
  window._modalFocusTrapHandler = function(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    const all = Array.from(modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    const focusable = all.filter(el => el.offsetParent !== null || el.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!modal.contains(document.activeElement)) {
      first.focus();
      e.preventDefault();
      return;
    }
    if (e.shiftKey) {
      if (document.activeElement === first) {
        last.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  };
  document.addEventListener('keydown', window._modalFocusTrapHandler);
}

// Номер последнего открытого (или закрытого) окна: запоздалая перерисовка срабатывает, только если окно всё то же
const WinSeq = { n: 0, next() { return ++this.n; } };
function closeModal({ fromPopState = false } = {}) {
  WinSeq.next();
  const modal = $('#modal');
  if (!modal) return;
  Deep.next = null;
  if (Deep.RX.test(location.hash)) { syncHashWithTab(state.tab); Deep.sync(); }
  window._modalPushAfterBack = false;
  if (fromPopState) {
    window._modalHistoryEntry = false;
    restoreModalHistoryScrollMode();
  } else if (window._modalHistoryEntry) {
    window._modalHistoryEntry = false;
    window._modalBackPending = true;
    try { history.back(); } catch {}
  }

  if (window._modalAbortController) {
    try { window._modalAbortController.abort(); } catch(e) {}
    window._modalAbortController = null;
  }

  if (window._modalFocusTrapHandler) {
    document.removeEventListener('keydown', window._modalFocusTrapHandler);
    window._modalFocusTrapHandler = null;
  }

  if (window.modalCountdownTimer) {
    clearInterval(window.modalCountdownTimer);
    window.modalCountdownTimer = null;
  }

  if (window._driverModalTimer) {
    clearTimeout(window._driverModalTimer);
    window._driverModalTimer = null;
  }

  const mb = $('#modalBody');
  releaseModalContent(mb);

  modal.classList.remove('open', 'dossier');
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.width = '';
  document.body.classList.remove('modal-open');
  window.scrollTo({ top: lockedScrollY, behavior: 'instant' });

  if (mb) mb.innerHTML = '';
  const mt = $('#modalTitle');
  if (mt) mt.innerHTML = '';

  if (lastModalFocus && typeof lastModalFocus.focus === 'function') {
    try { lastModalFocus.focus({ preventScroll: true }); } catch(e) {}
  }
  lastModalFocus = null;
}

async function showCircuit(...args) { const self = showCircuit; await LazyMod.load(); if (showCircuit === self) throw new Error("showCircuit: second script missing"); return showCircuit(...args); }





// Результаты одного пилота по этапам сезона: архивные сезоны из снимка, текущий из сети (сеть в приоритете).
// Если для окна уже есть снимок, показываем его сразу и передаём уточнения сети в onFresh.
async function loadDriverSeasonRounds(season, driverId, signal = null, { onFresh = null } = {}) {
  const add = (map, rc, key, row) => {
    const entry = map.get(String(rc.round)) || { round: Number(rc.round), raceName: rc.raceName, date: rc.date };
    entry[key] = row;
    map.set(String(rc.round), entry);
  };
  const fromSnapshot = map => {
    const eps = getEmbeddedSnapshot()?.endpoints || {};
    Object.keys(eps).forEach(k => {
      const m = k.match(/^(\d{4})\/(\d+)\/(results|qualifying)\.json$/);
      if (!m || Number(m[1]) !== Number(season)) return;
      const key = m[3] === 'results' ? 'race' : 'qual';
      readRaces(eps[k]).forEach(rc => ((key === 'race' ? rc.Results : rc.QualifyingResults) || []).forEach(x => {
        if (x.Driver?.driverId === driverId) add(map, rc, key, x);
      }));
    });
    return map;
  };
  const fromNetwork = async fallback => {
    const map = new Map();
    const [res, qual] = await Promise.allSettled([
      request(`${season}/drivers/${driverId}/results.json?limit=100`, { signal }),
      request(`${season}/drivers/${driverId}/qualifying.json?limit=100`, { signal })
    ]);
    for (const [response, key, field] of [[res, 'race', 'Results'], [qual, 'qual', 'QualifyingResults']]) {
      const races = response.status === 'fulfilled' && response.value.data?.MRData?.RaceTable?.Races;
      if (Array.isArray(races)) {
        for (const rc of races) for (const row of rc[field] || []) add(map, rc, key, row);
      } else {
        for (const rc of fallback.values()) if (rc[key]) add(map, rc, key, rc[key]);
      }
    }
    return map;
  };
  if (!isLiveSeasonPath(String(season))) {
    const snap = fromSnapshot(new Map());
    return snap.size ? snap : fromNetwork(new Map());
  }
  const snap = fromSnapshot(new Map());
  // Сеть уточняет известные поля. Отказ одного из двух запросов не стирает квалификацию или гонку из снимка.
  const net = fromNetwork(snap);
  if (snap.size && onFresh) {
    net.then(rounds => { if (!signal?.aborted) onFresh(rounds); }).catch(() => {});
    return snap;
  }
  return net;
}



async function showDriver(...args) { const self = showDriver; await LazyMod.load(); if (showDriver === self) throw new Error("showDriver: second script missing"); return showDriver(...args); }

async function showTeam(...args) { const self = showTeam; await LazyMod.load(); if (showTeam === self) throw new Error("showTeam: second script missing"); return showTeam(...args); }

function renderWhyDidHeWin() {
  return '';
}



const HISTORICAL_STAGES = {
  1988: {
    12: {
      raceName: 'Italian Grand Prix',
      Circuit: { circuitId: 'monza', circuitName: 'Autodromo Nazionale Monza', Location: { locality: 'Monza', country: 'Italy' } },
      date: '1988-09-11',
      winner: {
        position: '1', points: '9', grid: '3', status: 'Finished',
        Driver: { driverId: 'berger', givenName: 'Gerhard', familyName: 'Berger', nationality: 'Austrian' },
        Constructor: { constructorId: 'ferrari', name: 'Ferrari' }
      }
    }
  },
  1994: {
    4: {
      raceName: 'Monaco Grand Prix',
      Circuit: { circuitId: 'monaco', circuitName: 'Circuit de Monaco', Location: { locality: 'Monte-Carlo', country: 'Monaco' } },
      date: '1994-05-15',
      winner: {
        position: '1', points: '10', grid: '1', status: 'Finished',
        Driver: { driverId: 'michael_schumacher', givenName: 'Michael', familyName: 'Schumacher', nationality: 'German' },
        Constructor: { constructorId: 'benetton', name: 'Benetton' }
      }
    }
  },
  2003: {
    1: {
      raceName: 'Australian Grand Prix',
      Circuit: { circuitId: 'albert_park', circuitName: 'Albert Park Grand Prix Circuit', Location: { locality: 'Melbourne', country: 'Australia' } },
      date: '2003-03-09',
      winner: {
        position: '1', points: '10', grid: '11', status: 'Finished',
        Driver: { driverId: 'coulthard', givenName: 'David', familyName: 'Coulthard', nationality: 'British' },
        Constructor: { constructorId: 'mclaren', name: 'McLaren' }
      }
    }
  },
  2004: {
    1: {
      raceName: 'Australian Grand Prix',
      Circuit: { circuitId: 'albert_park', circuitName: 'Albert Park Grand Prix Circuit', Location: { locality: 'Melbourne', country: 'Australia' } },
      date: '2004-03-07',
      winner: {
        position: '1', points: '10', grid: '1', status: 'Finished',
        Driver: { driverId: 'michael_schumacher', givenName: 'Michael', familyName: 'Schumacher', nationality: 'German' },
        Constructor: { constructorId: 'ferrari', name: 'Ferrari' }
      },
      fastest: {
        Driver: { driverId: 'michael_schumacher', givenName: 'Michael', familyName: 'Schumacher' },
        FastestLap: { lap: '29', Time: { time: '1:24.125' } }
      }
    }
  },
  2010: {
    1: {
      raceName: 'Bahrain Grand Prix',
      Circuit: { circuitId: 'bahrain', circuitName: 'Bahrain International Circuit', Location: { locality: 'Sakhir', country: 'Bahrain' } },
      date: '2010-03-14',
      winner: {
        position: '1', points: '25', grid: '3', status: 'Finished',
        Driver: { driverId: 'alonso', givenName: 'Fernando', familyName: 'Alonso', nationality: 'Spanish' },
        Constructor: { constructorId: 'ferrari', name: 'Ferrari' }
      },
      fastest: {
        Driver: { driverId: 'alonso', givenName: 'Fernando', familyName: 'Alonso' },
        FastestLap: { lap: '45', Time: { time: '1:58.287' } }
      }
    }
  },
  2011: {
    1: {
      raceName: 'Australian Grand Prix',
      Circuit: { circuitId: 'albert_park', circuitName: 'Albert Park Grand Prix Circuit', Location: { locality: 'Melbourne', country: 'Australia' } },
      date: '2011-03-27',
      winner: {
        position: '1', points: '25', grid: '1', status: 'Finished',
        Driver: { driverId: 'vettel', givenName: 'Sebastian', familyName: 'Vettel', nationality: 'German' },
        Constructor: { constructorId: 'red_bull', name: 'Red Bull' }
      },
      fastest: {
        Driver: { driverId: 'massa', givenName: 'Felipe', familyName: 'Massa' },
        FastestLap: { lap: '54', Time: { time: '1:28.947' } }
      }
    }
  },
  2014: {
    19: {
      raceName: 'Abu Dhabi Grand Prix',
      Circuit: { circuitId: 'yas_marina', circuitName: 'Yas Marina Circuit', Location: { locality: 'Abu Dhabi', country: 'UAE' } },
      date: '2014-11-23',
      winner: {
        position: '1', points: '50', grid: '2', status: 'Finished',
        Driver: { driverId: 'hamilton', givenName: 'Lewis', familyName: 'Hamilton', nationality: 'British' },
        Constructor: { constructorId: 'mercedes', name: 'Mercedes' }
      },
      fastest: {
        Driver: { driverId: 'ricciardo', givenName: 'Daniel', familyName: 'Ricciardo' },
        FastestLap: { lap: '50', Time: { time: '1:44.496' } }
      }
    }
  }
};

async function showRace(round, season = state.season) {
  const winSeq = WinSeq.next();
  const targetSeason = Number(season) || state.season;
  const races = state.pageData.calendar?.season === targetSeason ? state.pageData.calendar.b.races : state.calendar;
  const race = races?.find(r => Number(r.season) === targetSeason && String(r.round) === String(round)) ||
    readRaces(readSnapshot(`${targetSeason}.json`)?.data).find(r => String(r.round) === String(round));
  Deep.next = { path: `race/${targetSeason}/${round}`, t: Date.now() };
  openModal(`<h2>${esc(race ? ruGP(race.raceName) : `Этап ${round}`)}</h2><p class="subtle">Сезон ${targetSeason}${race ? ` · ${fmtSchedule(race)}` : ''}</p>`,
    '<div class="loading" role="status">Загрузка данных этапа…</div>');
  try {
    await loadRaceDetails(round, targetSeason, winSeq, race);
  } catch (err) {
    if (WinSeq.n !== winSeq) return;
    $('#modalBody').innerHTML = `<div class="error-box">Не удалось загрузить данные этапа. ${esc(err?.message || '')}</div>`;
  }
}

async function loadRaceDetails(...args) { const self = loadRaceDetails; await LazyMod.load(); if (loadRaceDetails === self) throw new Error("loadRaceDetails: second script missing"); return loadRaceDetails(...args); }

async function loadHome({ force = false, signal = null } = {}) {
  let cb = readCache(`bundle:${state.season}`, { allowStale: true })?.data;
  if (!cb) {
    const snapS = readSnapshot(`${state.season}/driverstandings.json`);
    const snapC = readSnapshot(`${state.season}/constructorstandings.json`);
    const snapR = readSnapshot(`${state.season}.json`);
    if (snapS?.data && snapC?.data && snapR?.data) {
      cb = {
        season: state.season,
        editions: {
          drivers: standingsEdition(snapS.data, 'snapshot', snapS.ts),
          teams: standingsEdition(snapC.data, 'snapshot', snapC.ts),
          races: dataEdition(snapR)
        },
        drivers: readDrivers(snapS.data),
        teams: readTeams(snapC.data),
        races: readRaces(snapR.data)
      };
    }
  }
  if (cb && !state.standings) {
    state.standings = cb;
    state.calendar = cb.races;
    state.pageData.home = { season: state.season, b: cb };
    setHeroTitle(state.season);
    showStandingsDates('home', cb, true);
    showDataEdition($('#nextEdition'), cb.editions?.races, '', true);
    showDataEdition($('#heroEdition'), cb.editions?.drivers, '', true);
    renderHeroSummary(cb);
    renderHeroFight(cb);
    if (cb.races?.length) {
      renderNext(cb.races);
      renderLastRace(cb.races);
    }
    if (cb.drivers?.length) $('#homeDrivers').innerHTML = renderDriverTable(cb.drivers, 5);
    if (cb.teams?.length) $('#homeTeams').innerHTML = renderTeamTable(cb.teams, state.season, 5);
    renderFavoriteCard();
    setTimeout(() => PosMoves.decorateAll(state.season), 0);
    setStatus('cached', 'КЭШ АКТУАЛЕН');
  }

  try {
    const b = await loadSeasonBundle(state.season, { force, signal });
    if (signal?.aborted) return;
    state.standings = b;
    state.calendar = b.races;
    state.pageData.home = { season: state.season, b };
    setHeroTitle(state.season);
    $('#homeDrivers').innerHTML = renderDriverTable(b.drivers, 5);
    $('#homeTeams').innerHTML = renderTeamTable(b.teams, state.season, 5);
    PosMoves.decorateAll(state.season);
    showStandingsDates('home', b);
    showDataEdition($('#nextEdition'), b.editions?.races);
    showDataEdition($('#heroEdition'), b.editions?.drivers);
    renderLastRace(b.races);
    if (state.tab === 'home') RaceChanges.render(state.season);
    renderNext(b.races);
    renderHeroSummary({ ...b, season: state.season });
    renderHeroFight({ ...b, season: state.season });
    renderFavoriteCard();
    Live.tick();
    Notify.tick();

    if (b.drivers?.length) {
      writeCache(`bundle:${state.season}`, b);
    }

    if ([b.drivers, b.teams, b.races].some(x => x?.source === 'snapshot' && x?.error)) {
      const snap = getEmbeddedSnapshot();
      const snapDate = snap?._metadata?.generatedAt ? fmtDate(new Date(snap._metadata.generatedAt).getTime()) : '2026-10-13';
      setStatus('snapshot', `ВСТРОЕННЫЙ СНЭПШОТ (СЕТЬ НЕДОСТУПНА) от ${snapDate}`);
      toast('Сеть недоступна. Отображены данные встроенного снэпшота.');
    } else if ([b.drivers, b.teams, b.races].some(rows => rows?.status === 'EMPTY')) {
      setStatus('delayed', 'ДАННЫЕ ЕЩЁ НЕ ОПУБЛИКОВАНЫ');
    } else if ([b.drivers, b.teams, b.races].every(rows => rows?.source === 'network')) {
      setStatus('updated', 'ОБНОВЛЕНО');
      const el = $('#syncTime');
      if (el) el.textContent = `Синхронизировано: ${fmtDate(Date.now())}`;
    } else if (b.drivers?.source === 'stale') {
      setStatus('offline', 'OFFLINE · ИЗ КЭША');
    } else if (b.drivers?.source === 'cache') {
      setStatus('cached', 'КЭШ АКТУАЛЕН');
    } else if (b.drivers?.source === 'none' || b.drivers?.source === 'error' || !b.drivers?.length) {
      setStatus('offline', 'ОФЛАЙН / НЕТ ДАННЫХ');
    } else {
      setStatus('cached', 'КЭШ');
    }
  } catch (err) {
    console.warn('loadHome network sync error:', err);
    if (!state.standings) {
      $('#homeDrivers').innerHTML = '<div class="empty">НЕТ ДАННЫХ · Сетевые данные чемпионата временно недоступны.<br><button class="btn secondary" style="margin-top:8px" onclick="loadHome({ force: true })">Повторить попытку</button></div>';
      $('#homeTeams').innerHTML = '<div class="empty">НЕТ ДАННЫХ</div>';
      $('#lastRace').innerHTML = '<div class="empty">НЕТ ДАННЫХ</div>';
      $('#nextName').textContent = 'Связь с сервером прервана';
      $('#nextMeta').textContent = 'Отображение автономного режима';
      setStatus('offline', 'OFFLINE · НЕТ ДАННЫХ');
    } else {
      setStatus('offline', 'OFFLINE · ИЗ КЭША');
      toast('Сетевая синхронизация недоступна. Отображаются сохранённые данные.');
    }
  }
}

function heroTrackSvg(canon, id = 'heroTrackPath', car = true, align = 'xMaxYMid') {
  const d = CIRCUIT_PATHS[canon];
  const vb = CIRCUIT_VIEWBOXES[canon] || '0 0 500 500';
  const sec = (typeof CIRCUIT_SECTORS !== 'undefined' && CIRCUIT_SECTORS[canon]) || {
    s1: { start: 0, end: 320, turns: 'T1–T4' },
    s2: { start: 320, end: 680, turns: 'T5–T9' },
    s3: { start: 680, end: 1000, turns: 'T10–T14' },
    drs: []
  };

  const s1Len = Math.max(0, sec.s1.end - sec.s1.start);
  const s2Len = Math.max(0, sec.s2.end - sec.s2.start);
  const s3Len = Math.max(0, sec.s3.end - sec.s3.start);

  const drsPaths = (sec.drs || []).map(z => {
    const len = Math.max(0, z.end - z.start);
    return `<path class="t-drs" data-drs="${z.id}" role="button" tabindex="0" aria-label="Зона DRS ${esc(z.id)}" d="${d}" pathLength="1000" stroke-dasharray="${len} ${1000 - len}" stroke-dashoffset="-${z.start}"/>`;
  }).join('');

  return `<svg viewBox="${vb}" preserveAspectRatio="${align} meet" class="pitwall-track-svg" role="group" aria-label="Схема трассы с секторами S1, S2, S3 и DRS-зонами">
    <path id="${id}" class="t-glow" d="${d}" pathLength="1"/>
    <path class="t-base" d="${d}" pathLength="1"/>
    <g class="t-sectors-layer">
      <path id="${id}_s1" class="t-sector s1" data-sector="1" role="button" tabindex="0" aria-label="Сектор 1: ${esc(sec.s1.turns)}" d="${d}" pathLength="1000" stroke-dasharray="${s1Len} ${1000 - s1Len}" stroke-dashoffset="-${sec.s1.start}"/>
      <path id="${id}_s2" class="t-sector s2" data-sector="2" role="button" tabindex="0" aria-label="Сектор 2: ${esc(sec.s2.turns)}" d="${d}" pathLength="1000" stroke-dasharray="${s2Len} ${1000 - s2Len}" stroke-dashoffset="-${sec.s2.start}"/>
      <path id="${id}_s3" class="t-sector s3" data-sector="3" role="button" tabindex="0" aria-label="Сектор 3: ${esc(sec.s3.turns)}" d="${d}" pathLength="1000" stroke-dasharray="${s3Len} ${1000 - s3Len}" stroke-dashoffset="-${sec.s3.start}"/>
    </g>
    <g class="t-drs-layer">${drsPaths}</g>
    ${car ? `<circle class="t-car" r="7"><animateMotion dur="4s" begin="indefinite" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".45 .05 .2 1"><mpath href="#${id}"/></animateMotion></circle>` : ''}
  </svg>`;
}

function initTrackSectorHover(trackBg, canon) {
  const legend = $('#heroSectorsLegend');
  const sec = (typeof CIRCUIT_SECTORS !== 'undefined' && CIRCUIT_SECTORS[canon]) || null;
  if (!trackBg || !legend || !sec) { if (legend) legend.innerHTML = ''; return; }

  let pinned = null;
  const drsCount = (sec.drs || []).length;
  legend.innerHTML = `
    <button type="button" class="sec-pill s1" data-sec="s1" aria-label="S1: ${esc(sec.s1.turns)}, сектор 1"><span class="dot"></span>S1: ${esc(sec.s1.turns)}</button>
    <button type="button" class="sec-pill s2" data-sec="s2" aria-label="S2: ${esc(sec.s2.turns)}, сектор 2"><span class="dot"></span>S2: ${esc(sec.s2.turns)}</button>
    <button type="button" class="sec-pill s3" data-sec="s3" aria-label="S3: ${esc(sec.s3.turns)}, сектор 3"><span class="dot"></span>S3: ${esc(sec.s3.turns)}</button>
    ${drsCount > 0 ? `<button type="button" class="sec-pill drs" data-sec="drs" aria-label="DRS: ${drsCount} ${drsCount === 1 ? 'зона' : (drsCount < 5 ? 'зоны' : 'зон')}${sec.drsYear ? `, по данным ${sec.drsYear} года` : ''}" title="${sec.drsYear ? `Зоны DRS по телеметрии OpenF1 ${sec.drsYear} года. С 2026 года DRS не применяется.` : 'Зоны DRS'}"><span class="dot"></span>DRS: ${drsCount} ${drsCount === 1 ? 'зона' : (drsCount < 5 ? 'зоны' : 'зон')}</button>` : ''}
  `;

  const applyFocus = (s) => {
    trackBg.classList.remove('sector-focus-s1', 'sector-focus-s2', 'sector-focus-s3', 'sector-focus-drs');
    legend.querySelectorAll('.sec-pill').forEach(p => p.classList.remove('active'));
    trackBg.querySelectorAll('.t-sector, .t-drs').forEach(p => p.classList.remove('active'));
    if (s) {
      trackBg.classList.add('sector-focus-' + s);
      legend.querySelector(`.sec-pill[data-sec="${s}"]`)?.classList.add('active');
      if (s === 'drs') trackBg.querySelectorAll('.t-drs').forEach(p => p.classList.add('active'));
      else trackBg.querySelector(`.t-sector.${s}`)?.classList.add('active');
    }
  };

  const togglePin = (s) => {
    pinned = (pinned === s) ? null : s;
    applyFocus(pinned);
  };

  legend.querySelectorAll('.sec-pill').forEach(btn => {
    const s = btn.dataset.sec;
    btn.onmouseenter = btn.onfocus = () => { if (!pinned) applyFocus(s); };
    btn.onmouseleave = btn.onblur = () => { applyFocus(pinned); };
    btn.onclick = () => togglePin(s);
  });

  trackBg.querySelectorAll('.t-sector').forEach(el => {
    const s = 's' + el.dataset.sector;
    el.onmouseenter = el.onfocus = () => { if (!pinned) applyFocus(s); };
    el.onmouseleave = el.onblur = () => { applyFocus(pinned); };
    el.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        togglePin(s);
      }
    };
  });

  trackBg.querySelectorAll('.t-drs').forEach(el => {
    el.onmouseenter = el.onfocus = () => { if (!pinned) applyFocus('drs'); };
    el.onmouseleave = el.onblur = () => { applyFocus(pinned); };
    el.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        togglePin('drs');
      }
    };
  });
}

const Deep = {
  next: null,
  RX: /^#(driver|team|race)\//,
  mark(path) { try { history.replaceState(history.state, '', '#' + path); } catch {} this.sync(); },
  sync() {
    const on = this.RX.test(location.hash);
    $('#modalLink')?.toggleAttribute('hidden', !on);
    $('#modalShare')?.toggleAttribute('hidden', !on);
  },
  parse(hash = location.hash) {
    const m = hash.replace(/^#/, '').split('/');
    if (m[0] === 'driver' && m[1]) return { kind: 'driver', id: decodeURIComponent(m[1]), season: Number(m[2]) || CURRENT_SEASON };
    if (m[0] === 'team' && m[1]) return { kind: 'team', id: decodeURIComponent(m[1]), season: Number(m[2]) || CURRENT_SEASON };
    if (m[0] === 'race' && m[1] && m[2]) return { kind: 'race', season: Number(m[1]), round: m[2] };
    return null;
  },
  open(d) {
    if (!d) return;
    if (d.kind === 'driver') showDriver(d.id, d.season);
    else if (d.kind === 'team') showTeam(d.id, d.season);
    else showRace(d.round, d.season);
  },
  fromPath() {
    if (!SITE) return null;
    const m = location.pathname.slice(SITE.base.length).split('/');
    if ((m[0] === 'drivers' || m[0] === 'teams') && m[1]) return { kind: m[0] === 'drivers' ? 'driver' : 'team', id: decodeURIComponent(m[1]), season: CURRENT_SEASON };
    return null;
  },
  pretty() {
    const d = this.parse();
    if (!SITE || !d || d.kind === 'race' || Number(d.season) !== Number(CURRENT_SEASON)) return location.href;
    const list = (SITE.pages && SITE.pages[d.kind]) || [];
    return list.includes(d.id) ? location.origin + SITE.base + (d.kind === 'driver' ? 'drivers/' : 'teams/') + encodeURIComponent(d.id) + '/' : location.href;
  },
  async copy() {
    const url = this.pretty();
    try { await navigator.clipboard.writeText(url); toast('Ссылка скопирована'); }
    catch { toast('Ссылка скопирована: ' + url); }
  }
};
document.addEventListener('click', e => {
  if (e.target.closest('#modalLink')) { e.stopPropagation(); Deep.copy(); }
  else if (e.target.closest('#modalShare')) { e.stopPropagation(); ShareCard.save(); }
});
window.addEventListener('hashchange', () => {
  const d = Deep.parse();
  if (d && !$('#modal')?.classList.contains('open')) Deep.open(d);
});

const ShareCard = {
  W: 1080, H: 1350,
  rgba(hex, a) {
    const n = parseInt(String(hex).replace('#', '').padEnd(6, '0').slice(0, 6), 16);
    return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${a})`;
  },
  wrap(g, text, maxW) {
    const out = []; let line = '';
    String(text || '').split(/\s+/).forEach(w => {
      const t = line ? line + ' ' + w : w;
      if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    });
    if (line) out.push(line);
    return out;
  },
  collect() {
    const body = $('#modalBody');
    if (!body) return null;
    const title = $('#modalTitle h2')?.textContent.trim() || '';
    const sub = $('#modalTitle p')?.textContent.trim() || '';
    const dp = body.querySelector('.dp');
    const accent = (dp && getComputedStyle(dp).getPropertyValue('--tp').trim()) || getComputedStyle(document.documentElement).getPropertyValue('--red').trim() || '#e10600';
    const stats = [...body.querySelectorAll('.stat-grid .stat')].slice(0, 6).map(x => [x.querySelector('b')?.textContent.trim() || '', x.querySelector('span')?.textContent.trim() || '']).filter(x => x[0]);
    const pods = [...body.querySelectorAll('.podium .pod')].map(x => ({
      pos: x.querySelector('.pod-num')?.textContent.trim(), name: x.querySelector('.pod-name')?.textContent.trim(),
      team: x.querySelector('small')?.textContent.trim(), gap: x.querySelector('.pod-gap')?.textContent.trim() || '',
      color: getComputedStyle(x).getPropertyValue('--tc').trim() || accent
    }));
    const svg = body.querySelector('#raceCircuitSvg');
    return { title, sub, accent, stats, pods, path: svg?.querySelector('path')?.getAttribute('d') || '', vb: svg?.getAttribute('viewBox') || '0 0 500 500', kind: pods.length ? 'race' : 'dossier' };
  },
  async draw() {
    const d = this.collect();
    if (!d) return null;
    try { await document.fonts?.ready; } catch {}
    const { W, H } = this;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const FONT = '"Exo 2", system-ui, -apple-system, "Segoe UI", sans-serif';
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0b0d10'); bg.addColorStop(1, '#161a20');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, 980);
    glow.addColorStop(0, this.rgba(d.accent, .5)); glow.addColorStop(1, this.rgba(d.accent, 0));
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = .06; g.strokeStyle = '#fff'; g.lineWidth = 2;
    for (let x = -H; x < W; x += 46) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + H, 0); g.stroke(); }
    g.restore();
    g.fillStyle = d.accent; g.fillRect(0, 0, 14, H);
    g.textBaseline = 'alphabetic';
    g.fillStyle = d.accent; g.font = `800 28px ${FONT}`;
    g.fillText('F1 TIMELINE 2.0', 70, 96);
    g.fillStyle = '#fff'; g.font = `900 92px ${FONT}`;
    let y = 210;
    this.wrap(g, d.title, W - 140).slice(0, 3).forEach(l => { g.fillText(l, 70, y); y += 100; });
    g.fillStyle = '#aeb8c6'; g.font = `600 34px ${FONT}`;
    this.wrap(g, d.sub, W - 140).slice(0, 2).forEach(l => { g.fillText(l, 70, y); y += 46; });
    y += 40;
    if (d.path) {
      const [vx, vy, vw, vh] = d.vb.split(/\s+/).map(Number);
      const sc = Math.min(330 / vw, 330 / vh);
      g.save(); g.translate(W - 90 - vw * sc, 380); g.scale(sc, sc); g.translate(-vx, -vy);
      const p2 = new Path2D(d.path);
      g.lineJoin = 'round'; g.lineCap = 'round';
      g.strokeStyle = this.rgba(d.accent, .28); g.lineWidth = 16 / sc * 1.0; g.stroke(p2);
      g.strokeStyle = d.accent; g.lineWidth = 5 / sc * 1.0; g.stroke(p2);
      g.restore();
    }
    if (d.kind === 'race' && d.pods.length === 3) {
      const base = 960, slot = (W - 140 - 40) / 3, heights = { 1: 330, 2: 260, 3: 210 };
      d.pods.forEach((p, i) => {
        const h = heights[p.pos] || 200, x = 70 + i * (slot + 20), top = base - h;
        const gr = g.createLinearGradient(0, top, 0, base);
        gr.addColorStop(0, this.rgba(p.color, .55)); gr.addColorStop(1, this.rgba(p.color, .12));
        g.fillStyle = gr; g.fillRect(x, top, slot, h);
        g.fillStyle = p.color; g.fillRect(x, top, slot, 8);
        g.fillStyle = this.rgba('#ffffff', .22); g.font = `900 italic 150px ${FONT}`; g.textAlign = 'right'; g.fillText(p.pos, x + slot - 14, top + 140);
        g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = `800 38px ${FONT}`; g.fillText(p.name || '', x + slot / 2, base - 86, slot - 20);
        g.fillStyle = '#aeb8c6'; g.font = `600 26px ${FONT}`; g.fillText(p.team || '', x + slot / 2, base - 48, slot - 20);
        g.fillStyle = '#fff'; g.font = `700 28px ${FONT}`; g.fillText(p.gap || '', x + slot / 2, base - 14, slot - 20);
        g.textAlign = 'left';
      });
      y = 1000;
    }
    const tiles = d.stats.slice(0, d.kind === 'race' ? 4 : 6);
    const cols = d.kind === 'race' ? 2 : 3, tw = (W - 140 - (cols - 1) * 24) / cols, th = d.kind === 'race' ? 100 : 168;
    let ty = d.kind === 'race' ? 1000 : Math.max(y, 560);
    tiles.forEach((t, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = 70 + col * (tw + 24), yy = ty + row * (th + 24);
      g.fillStyle = 'rgba(255,255,255,.06)'; g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2;
      g.beginPath(); g.roundRect ? g.roundRect(x, yy, tw, th, 22) : g.rect(x, yy, tw, th); g.fill(); g.stroke();
      g.fillStyle = d.kind === 'race' ? '#fff' : '#fff'; g.font = `900 ${d.kind === 'race' ? 34 : 66}px ${FONT}`;
      g.fillText(t[0].slice(0, 22), x + 26, yy + (d.kind === 'race' ? 50 : 92), tw - 40);
      g.fillStyle = '#aeb8c6'; g.font = `600 ${d.kind === 'race' ? 22 : 25}px ${FONT}`;
      g.fillText(t[1].slice(0, 30), x + 26, yy + (d.kind === 'race' ? 86 : 134), tw - 40);
    });
    g.fillStyle = '#7f8a99'; g.font = `600 26px ${FONT}`;
    g.fillText(`Данные: Jolpica F1 · ${new Date().toLocaleDateString('ru-RU')}`, 70, H - 56);
    return c;
  },
  async save() {
    const d = Deep.parse();
    if (d?.kind === 'race') return RaceShare.save(d.season, d.round);
    const c = await this.draw();
    if (!c) return;
    return this.deliver(c, ($('#modalTitle h2')?.textContent || 'f1').trim());
  },
  // на телефоне — меню «Поделиться», на компьютере — скачивание файла
  async deliver(c, title) {
    let blob = null;
    try { blob = await new Promise(res => c.toBlob(res, 'image/png')); } catch { blob = null; }
    if (!blob) { toast('Не удалось собрать картинку'); return; }
    const name = String(title || 'f1').replace(/[^\wА-Яа-яЁё]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() + '.png';
    const file = new File([blob], name, { type: 'image/png' });
    try {
      if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch { /* cancelled or unsupported: fall back to a download */ }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Картинка сохранена');
  }
};

// Картинка «итог гонки»: на мониторе квадрат 1080×1080, на телефоне вертикаль 1080×1350 (пост в соцсети).
// Всё из результатов этапа (снимок или Jolpica); фото пилотов с media.formula1.com (сервер разрешает CORS, картинка не «портится»).
const RaceShare = {
  FONT: '"Exo 2", system-ui, -apple-system, "Segoe UI", sans-serif',
  vertical() { return window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768; },
  photo(code) {
    const url = Headshots.url(code, 4);
    if (!url) return Promise.resolve(null);
    return new Promise(resolve => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      const t = setTimeout(() => resolve(null), 6000);
      img.onload = () => { clearTimeout(t); resolve(img); };
      img.onerror = () => { clearTimeout(t); resolve(null); };
      img.src = url + (url.includes('?') ? '&' : '?') + 'share=1';   // отдельный адрес: в кэше браузера могла лежать копия без CORS
    });
  },
  async data(season, round) {
    const path = `${season}/${round}/results.json`;
    const res = readSnapshot(path) || await request(path);
    const race = readRaces(res?.data)[0];
    const results = (race?.Results || []).slice().sort((a, b) => Number(a.position) - Number(b.position));
    if (!race || results.length < 3) return null;
    return { race, results };
  },
  async save(season, round) {
    try {
      await Headshots.ready(1500);
      const d = await this.data(season, round);
      if (!d) { toast('Результатов этого этапа пока нет'); return; }
      const c = await this.draw(d, this.vertical());
      return ShareCard.deliver(c, `${ruGP(d.race.raceName)} ${season}`);
    } catch { toast('Не удалось собрать картинку'); }
  },
  async draw({ race, results }, vertical) {
    try { await document.fonts?.ready; } catch {}
    const W = 1080, H = vertical ? 1350 : 1080, F = this.FONT, S = ShareCard;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const top3 = results.slice(0, 3);
    const col = r => teamColor(r?.Constructor?.name) || '#e10600';
    const win = col(top3[0]);
    const photos = await Promise.all(top3.map(r => this.photo(r.Driver?.code)));
    // фон: тёмный, свечение цвета команды победителя, тонкие диагонали
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0b0d10'); bg.addColorStop(1, '#14181f');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const glow = g.createRadialGradient(W * .5, H * .42, 0, W * .5, H * .42, W * .75);
    glow.addColorStop(0, S.rgba(win, .38)); glow.addColorStop(1, S.rgba(win, 0));
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = .05; g.strokeStyle = '#fff'; g.lineWidth = 2;
    for (let x = -H; x < W; x += 46) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + H, 0); g.stroke(); }
    g.restore();
    g.fillStyle = win; g.fillRect(0, 0, 12, H);
    // шапка
    g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    g.fillStyle = '#e10600'; g.font = `800 26px ${F}`; g.fillText('F1 TIMELINE', 64, 84);
    g.fillStyle = '#aeb8c6'; g.font = `700 26px ${F}`;
    g.fillText(`ЭТАП ${race.round} · СЕЗОН ${race.season}`.toUpperCase(), 64, 128);
    g.fillStyle = '#fff'; g.font = `900 ${vertical ? 84 : 76}px ${F}`;
    let y = vertical ? 222 : 206;
    S.wrap(g, ruGP(race.raceName).toUpperCase(), W - 128).slice(0, 2).forEach(l => { g.fillText(l, 64, y, W - 128); y += vertical ? 88 : 80; });
    g.fillStyle = '#aeb8c6'; g.font = `600 28px ${F}`;
    const when = race.date ? new Date(`${race.date}T12:00:00Z`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    g.fillText([race.Circuit?.circuitName, when].filter(Boolean).join(' · '), 64, y - (vertical ? 30 : 28), W - 128);
    // подиум: P2, P1, P3
    const base = vertical ? 930 : 860;
    const blockH = vertical ? { 1: 236, 2: 190, 3: 166 } : { 1: 200, 2: 160, 3: 140 };
    const photoH = vertical ? { 1: 330, 2: 280, 3: 260 } : { 1: 280, 2: 236, 3: 220 };
    const gap = 18, slot = (W - 128 - gap * 2) / 3;
    [1, 0, 2].forEach((idx, i) => {
      const r = top3[idx], pos = idx + 1, tc = col(r), x = 64 + i * (slot + gap), top = base - blockH[pos];
      const ph = photos[idx];
      if (ph) {
        const h = photoH[pos], w = h * (ph.naturalWidth / ph.naturalHeight || .8);
        g.save(); g.beginPath(); g.rect(x - 20, 0, slot + 40, top + 2); g.clip();
        g.drawImage(ph, x + slot / 2 - w / 2, top - h + 6, w, h);
        g.restore();
      } else {
        g.fillStyle = S.rgba(tc, .3); g.beginPath(); g.arc(x + slot / 2, top - 90, 70, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff'; g.font = `800 48px ${F}`; g.textAlign = 'center';
        g.fillText(`${(r.Driver?.givenName || '?')[0]}${(r.Driver?.familyName || '?')[0]}`, x + slot / 2, top - 74);
        g.textAlign = 'left';
      }
      const gr = g.createLinearGradient(0, top, 0, base);
      gr.addColorStop(0, S.rgba(tc, .6)); gr.addColorStop(1, S.rgba(tc, .14));
      g.fillStyle = gr; g.fillRect(x, top, slot, blockH[pos]);
      g.fillStyle = tc; g.fillRect(x, top, slot, 8);
      g.textAlign = 'center';
      g.fillStyle = 'rgba(255,255,255,.95)'; g.font = `900 italic ${pos === 1 ? 60 : 44}px ${F}`;
      g.fillText(String(pos), x + slot / 2, top + (pos === 1 ? 68 : 54));
      g.fillStyle = '#fff'; g.font = `800 ${vertical ? 34 : 30}px ${F}`;
      g.fillText((r.Driver?.familyName || '').toUpperCase(), x + slot / 2, base - (vertical ? 52 : 44), slot - 16);
      g.fillStyle = '#d7dee8'; g.font = `600 ${vertical ? 24 : 22}px ${F}`;
      const t = pos === 1 ? (r.Time?.time || '') : (r.Time?.time ? `+${String(r.Time.time).replace(/^\+/, '')}` : (r.status || ''));
      g.fillText(t, x + slot / 2, base - (vertical ? 18 : 14), slot - 16);
      g.textAlign = 'left';
    });
    // строка фактов: лучший круг и прорыв (только если они есть в результатах)
    const fl = results.find(r => String(r.FastestLap?.rank) === '1');
    const gain = results.filter(r => Number(r.grid) > 0 && /^\d+$/.test(String(r.positionText || r.position)))
      .map(r => ({ r, d: Number(r.grid) - Number(r.position) })).sort((a, b) => b.d - a.d)[0];
    const facts = [];
    if (fl?.FastestLap?.Time?.time) facts.push(['ЛУЧШИЙ КРУГ', `${fl.Driver?.familyName || ''} ${fl.FastestLap.Time.time}`]);
    if (gain && gain.d > 0) facts.push(['ПРОРЫВ', `${gain.r.Driver?.familyName || ''} +${gain.d} (с ${gain.r.grid}-го)`]);
    let fy = base + 34;
    if (facts.length) {
      const fw = (W - 128 - gap * (facts.length - 1)) / facts.length;
      facts.forEach(([k, v], i) => {
        const x = 64 + i * (fw + gap);
        g.fillStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.roundRect ? g.roundRect(x, fy, fw, 86, 16) : g.rect(x, fy, fw, 86); g.fill();
        g.fillStyle = '#9aa6b6'; g.font = `700 20px ${F}`; g.fillText(k, x + 22, fy + 32, fw - 40);
        g.fillStyle = '#fff'; g.font = `800 28px ${F}`; g.fillText(v, x + 22, fy + 68, fw - 40);
      });
      fy += 86 + 24;
    }
    // вертикаль: места с 4 по 10 в две колонки
    if (vertical) {
      const rest = results.slice(3, 10);
      const cw = (W - 128 - gap) / 2, rh = 44;
      rest.forEach((r, i) => {
        const cx = 64 + (i % 2) * (cw + gap), cy = fy + Math.floor(i / 2) * (rh + 8);
        g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(cx, cy, cw, rh);
        g.fillStyle = col(r); g.fillRect(cx, cy, 5, rh);
        g.fillStyle = '#9aa6b6'; g.font = `800 22px ${F}`; g.fillText(String(r.position), cx + 18, cy + 30);
        g.fillStyle = '#fff'; g.font = `700 24px ${F}`; g.fillText((r.Driver?.familyName || '').toUpperCase(), cx + 62, cy + 30, cw - 160);
        g.fillStyle = '#d7dee8'; g.font = `700 22px ${F}`; g.textAlign = 'right';
        g.fillText(`${fmtNum(r.points)} очк.`, cx + cw - 16, cy + 30); g.textAlign = 'left';
      });
    }
    g.fillStyle = '#7f8a99'; g.font = `600 22px ${F}`;
    const site = SITE ? (location.host + SITE.base).replace(/\/$/, '') : 'F1 Timeline';
    g.fillText(`${site} · данные: Jolpica F1`, 64, H - 44, W - 128);
    return c;
  }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-share-race]');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  RaceShare.save(Number(b.dataset.season), b.dataset.shareRace);
});

const FreshData = {
  snapshotRound() {
    const eps = getEmbeddedSnapshot()?.endpoints || {};
    let max = 0;
    Object.keys(eps).forEach(k => { const m = k.match(new RegExp(`^${CURRENT_SEASON}/(\\d+)/results\\.json$`)); if (m) max = Math.max(max, Number(m[1])); });
    return max;
  },
  async check() {
    if (navigator.webdriver || !navigator.onLine) return;
    try {
      const res = await request(`${CURRENT_SEASON}/last/results.json`);
      const race = readRaces(res.data)[0];
      const live = Number(race?.round);
      if (!live || live <= this.snapshotRound()) return;
      if (safeStorage.get('f1tl:freshSeen') === `${CURRENT_SEASON}-${live}`) return;
      this.show(race, live);
    } catch { /* offline or API busy: no notice */ }
  },
  show(race, live) {
    if ($('#freshNotice')) return;
    const el = document.createElement('div');
    el.id = 'freshNotice'; el.setAttribute('role', 'status');
    el.innerHTML = `<span>Вышли новые результаты: этап ${esc(live)} · <b>${esc(ruGP(race.raceName))}</b>. Сайт уже показывает их из сети, а в вашем файле они пока не сохранены.</span>
      <span class="fn-actions"><button class="btn sm" id="fnExport" type="button">Сохранить в файл</button><button class="btn secondary sm" id="fnClose" type="button" aria-label="Скрыть">×</button></span>`;
    const anchor = $('#fileProtocolNotice') || document.querySelector('header');
    anchor.insertAdjacentElement('afterend', el);
    $('#fnExport').addEventListener('click', () => { $('#exportHtmlBtn')?.click(); });
    $('#fnClose').addEventListener('click', () => { safeStorage.set('f1tl:freshSeen', `${CURRENT_SEASON}-${live}`); el.remove(); });
  }
};

const Accent = {
  on() { return safeStorage.get('f1tl:accent') !== '0'; },
  apply() {
    const root = document.documentElement;
    const clear = () => ['--red', '--red2', '--red-glow', '--on-red'].forEach(k => root.style.removeProperty(k));
    const id = Favs.list('team')[0];
    if (!id || !this.on()) { clear(); return; }
    const name = state.standings?.teams?.find(t => t.Constructor.constructorId === id)?.Constructor?.name || id.replace(/_/g, ' ');
    const pal = teamPalette(name);
    const light = root.getAttribute('data-theme') === 'light';
    root.style.setProperty('--red', pal.p);
    root.style.setProperty('--red2', light ? `color-mix(in srgb, ${pal.p} 72%, #000)` : `color-mix(in srgb, ${pal.p} 78%, #fff)`);
    root.style.setProperty('--red-glow', `color-mix(in srgb, ${pal.p} 35%, transparent)`);
    root.style.setProperty('--on-red', pal.tc);
  }
};
document.addEventListener('change', e => {
  if (!e.target.matches?.('[data-accent-toggle]')) return;
  safeStorage.set('f1tl:accent', e.target.checked ? '1' : '0');
  Accent.apply();
});


async function renderSeasonMap(...args) { const self = renderSeasonMap; await LazyMod.load(); if (renderSeasonMap === self) throw new Error("renderSeasonMap: second script missing"); return renderSeasonMap(...args); }


const SeasonMap = {
  LAT_TOP: 72, _rafId: null, _vbRaf: null, _currentRegion: 'world',
  REGIONS: {
    world: [0, 0, 1000, 500],
    europe: [432, 57, 180, 90],
    americas: [110, 50, 340, 350],
    asia: [570, 80, 380, 380]
  },
  xy(lat, lon) { return [(+lon + 180) * (25 / 9), (72 - +lat) * (125 / 31)]; },
  stopAnimation() {
    this._rafId = cancelAnimationFrame(this._rafId);
    this._vbRaf = cancelAnimationFrame(this._vbRaf);
  },
  setRegion(id, instant = false) {
    this._currentRegion = this.REGIONS[id] ? id : 'world';
    const target = this.REGIONS[this._currentRegion];
    $$('#seasonMapCard .sm-reg-btn').forEach(b => {
      const act = b.dataset.region === this._currentRegion;
      b.classList.toggle('active', act);
      b.setAttribute('aria-pressed', act);
    });
    const box = $('#seasonMap'), svg = box?.querySelector('svg');
    if (!svg) return;
    box.dataset.region = this._currentRegion;
    box.querySelector('.sm-tip').hidden = true;
    const [left, top, width, height] = target;
    svg.querySelectorAll('.sm-pin').forEach(pin => {
      const { e: x, f: y } = pin.transform.baseVal.getItem(0).matrix;
      const visible = x >= left && x <= left + width && y >= top && y <= top + height;
      pin.setAttribute('tabindex', visible ? '0' : '-1');
      if (visible) pin.removeAttribute('aria-hidden');
      else pin.setAttribute('aria-hidden', 'true');
    });
    cancelAnimationFrame(this._vbRaf);
    if (instant || Motion.reduced()) return void svg.setAttribute('viewBox', target.join(' '));
    const raw = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
    const from = raw.length === 4 && raw.every(Number.isFinite) ? raw : target;
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / 280);
      const ease = 1 - (1 - t) ** 3;
      svg.setAttribute('viewBox', t < 1 ? from.map((v, i) => (v + (target[i] - v) * ease).toFixed(1)).join(' ') : target.join(' '));
      this._vbRaf = t < 1 ? requestAnimationFrame(step) : null;
    };
    this._vbRaf = requestAnimationFrame(step);
  },
  bindControls() {
    const card = $('#seasonMapCard');
    if (!card || card.dataset.ctrlBound) return;
    card.dataset.ctrlBound = '1';
    card.addEventListener('click', e => {
      const b = e.target.closest('.sm-reg-btn');
      if (b) this.setRegion(b.dataset.region);
    });
  },
  animateFlightpath(box) {
    this.stopAnimation();
    if (!box) return;
    const arcs = Array.from(box.querySelectorAll('.sm-route.sm-arc'));
    if (!arcs.length) return;
    if (Motion.reduced()) {
      arcs.forEach(a => { a.style.strokeDashoffset = '0'; });
      return;
    }
    const start = performance.now(), duration = 1100;
    const nextArc = box.querySelector('.sm-route.sm-arc.next');
    const step = now => {
      if (!box.isConnected) { this._rafId = null; return; }
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - (1 - t) ** 3;
      arcs.forEach(a => {
        if (a.classList.contains('done')) a.style.strokeDashoffset = ((1 - ease) * 100).toFixed(2);
      });
      if (nextArc) nextArc.style.strokeDashoffset = -((now / 18) % 24).toFixed(2);
      if (t < 1) {
        this._rafId = requestAnimationFrame(step);
      } else {
        arcs.forEach(a => { if (a.classList.contains('done')) a.style.strokeDashoffset = '0'; });
        this._rafId = null;
      }
    };
    this._rafId = requestAnimationFrame(step);
  },
  render(races, season, getLand) {
    const card = $('#seasonMapCard'), box = $('#seasonMap');
    if (!card || !box) return;
    const pts = (races || []).map(r => ({ r, lat: r.Circuit?.Location?.lat, lon: r.Circuit?.Location?.long })).filter(x => Number.isFinite(+x.lat) && Number.isFinite(+x.lon));
    if (!pts.length) { card.hidden = true; return; }
    card.hidden = false;
    const now = Date.now();
    const nextIdx = pts.findIndex(x => scheduleMoment(x.r) > now);
    const key = JSON.stringify([season, nextIdx, pts.map(({ r, lat, lon }) =>
      [r.round, r.raceName, r.date, r.time, r.Circuit?.Location?.locality, r.Circuit?.Location?.country, lat, lon])]);
    if (box.dataset.key === key && box.querySelector('.sm-route.sm-arc')) return;
    box.dataset.key = key;
    const grid = [];
    for (let lon = -150; lon <= 150; lon += 30) { const [x] = this.xy(0, lon); grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="500"/><text x="${x + 3}" y="495">${lon}°</text>`); }
    for (let lat = -40; lat <= 60; lat += 20) { const [, y] = this.xy(lat, 0); grid.push(`<line x1="0" y1="${y}" x2="1000" y2="${y}"/><text x="4" y="${y - 3}">${lat}°</text>`); }
    const land = Object.values(getLand()).map(poly => `<polygon class="sm-land" points="${poly.map(([lon, lat]) => this.xy(Math.min(80, lat), lon).map(v => v.toFixed(1)).join(',')).join(' ')}"/>`).join('');
    const xy = pts.map(p => this.xy(p.lat, p.lon));
    const activeLegIdx = nextIdx > 0 ? nextIdx : (nextIdx === 0 && pts.length > 1 ? 1 : -1);
    const routeArcs = [];
    for (let i = 1; i < xy.length; i++) {
      const [x1, y1] = xy[i - 1], [x2, y2] = xy[i];
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const cx = (x1 + x2) / 2, cy = Math.max(10, (y1 + y2) / 2 - Math.min(68, Math.max(14, dist * 0.18)));
      let legState = 'done';
      if (activeLegIdx !== -1) {
        if (i === activeLegIdx) legState = 'next';
        else if (i > activeLegIdx || nextIdx === 0) legState = 'todo';
      }
      const dashAttrs = legState === 'done'
        ? 'pathLength="100" stroke-dasharray="100"'
        : legState === 'next'
          ? 'pathLength="100" stroke-dasharray="8 4"'
          : 'stroke-dasharray="5 5"';
      routeArcs.push(
        `<path class="sm-route sm-arc ${legState}" data-leg="${i}" data-from="${esc(pts[i - 1].r.round)}" data-to="${esc(pts[i].r.round)}" data-state="${legState}" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" ${dashAttrs}/>`
      );
    }
    const route = `<g class="sm-flightpath" role="group" aria-label="Логистический маршрут паддока">${routeArcs.join('')}</g>`;
    const pins = pts.map((p, i) => {
      const [x, y] = xy[i];
      const cls = i === nextIdx ? 'next' : scheduleMoment(p.r) <= now ? 'done' : 'todo';
      return `<g class="sm-pin ${cls}" style="--i:${i}" tabindex="0" role="button" data-race="${esc(p.r.round)}" data-season="${esc(season)}" data-name="${esc(ruGP(p.r.raceName))}" data-place="${esc((p.r.Circuit?.Location?.locality || '') + ', ' + ruCountry(p.r.Circuit?.Location?.country || ''))}" aria-label="${esc(ruGP(p.r.raceName))}, этап ${esc(p.r.round)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="pin-in">
        ${cls === 'next' ? '<circle class="ring" r="8.5"/>' : ''}<circle class="dot" r="4.5"/></g></g>`;
    }).join('');
    const targetVb = this.REGIONS[this._currentRegion] || this.REGIONS.world;
    box.dataset.region = this._currentRegion;
    box.innerHTML = `<svg viewBox="${targetVb.join(' ')}" role="group" aria-label="Карта этапов сезона ${esc(season)}"><g class="sm-grid">${grid.join('')}</g><g class="sm-lands">${land}</g>${route}${pins}</svg>
      <div class="sm-legend"><span><i style="background:var(--green,#30d158)"></i>пройденный маршрут</span><span><i style="background:var(--red2)"></i>текущий перелёт паддока</span><span><i style="border:1.5px dashed var(--muted)"></i>предстоящая логистика</span></div><div class="sm-tip" hidden></div>`;
    $('#seasonMapCaption').textContent = `${pts.length} ${ruPlural(pts.length, ['этап', 'этапа', 'этапов'])}`;
    box.classList.remove('draw');
    if (!Motion.reduced()) { void box.offsetWidth; box.classList.add('draw'); }
    this.animateFlightpath(box);
    this.setRegion(this._currentRegion, true);
    return true;
  }
};

const WeekendWeather = {
  valid(data) {
    const daily = data?.daily;
    return [daily?.weather_code?.[0], daily?.temperature_2m_max?.[0], daily?.temperature_2m_min?.[0]].every(Number.isFinite);
  },
  group(code) {
    if (code === 0) return 'sun';
    if (code <= 2) return 'partly';
    if (code === 3) return 'cloud';
    if (code === 45 || code === 48) return 'fog';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if (code >= 95) return 'storm';
    return 'cloud';
  },
  LABEL: { sun: 'ясно', partly: 'переменная облачность', cloud: 'пасмурно', fog: 'туман', rain: 'дождь', snow: 'снег', storm: 'гроза' },
  icon(group) {
    const sun = '<circle class="sun-core" cx="13" cy="13" r="5"/><g class="rays">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="13" y1="3" x2="13" y2="6" transform="rotate(${a} 13 13)"/>`).join('') + '</g>';
    const cloud = '<path class="cloud" d="M7 19.5a4 4 0 0 1-.4-8 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 18 19.5z"/>';
    const body = {
      sun,
      partly: '<g transform="translate(-3 -4) scale(.8)">' + sun + '</g>' + cloud.replace('d="', 'transform="translate(2 1)" d="'),
      cloud,
      fog: cloud + '<line class="drop" x1="6" y1="22" x2="20" y2="22"/><line class="drop" x1="9" y1="24.5" x2="17" y2="24.5"/>',
      rain: cloud + '<line class="drop" x1="9" y1="21" x2="8" y2="24"/><line class="drop" x1="13" y1="21" x2="12" y2="24"/><line class="drop" x1="17" y1="21" x2="16" y2="24"/>',
      snow: cloud + '<line class="flake" x1="9" y1="21.5" x2="9" y2="24.5"/><line class="flake" x1="13" y1="21.5" x2="13" y2="24.5"/><line class="flake" x1="17" y1="21.5" x2="17" y2="24.5"/>',
      storm: cloud + '<path class="bolt" d="M13.5 17 10 22.5h3l-1 4 4.5-6h-3z"/>'
    }[group] || cloud;
    return `<svg class="wx wx-play" viewBox="0 0 26 26" aria-hidden="true">${body}</svg>`;
  },
  paint(el, d, savedAt = null) {
    if (!el) return;
    const i = 0;
    const code = d?.daily?.weather_code?.[i];
    const tmax = d?.daily?.temperature_2m_max?.[i], tmin = d?.daily?.temperature_2m_min?.[i];
    if (code === undefined || code === null || tmax === undefined) { el.hidden = true; return; }
    const g = this.group(Number(code));
    const rain = d.daily.precipitation_probability_max?.[i];
    const wind = d.daily.wind_speed_10m_max?.[i];
    const parts = [`${Math.round(tmax)}° / ${Math.round(tmin)}°`];
    if (rain !== undefined && rain !== null) parts.push(`дождь ${Math.round(rain)}%`);
    if (wind !== undefined && wind !== null) parts.push(`ветер ${Math.round(wind)} км/ч`);
    el.innerHTML = `${this.icon(g)}<span>${esc(this.LABEL[g])}<small> · ${esc(parts.join(' · '))}</small></span>`;
    el.title = savedAt ? `Сохранённый прогноз Open-Meteo, получен ${new Date(savedAt).toLocaleString('ru-RU')}` : 'Прогноз на день гонки · Open-Meteo';
    el.hidden = false;
  },
  async load(race) {
    const el = $('#nextWeather');
    if (!el || !race?.date) { this.controller?.abort(); if (el) el.hidden = true; return; }
    const loc = race.Circuit?.Location;
    const days = (Date.parse(race.date) - Date.now()) / 86400000;
    if (!loc || !Number.isFinite(Number(loc.lat)) || !Number.isFinite(Number(loc.long)) ||
      days > 15 || days < -1 || navigator.webdriver) {
      this.controller?.abort();
      el.hidden = true;
      return;
    }
    const key = `wx:${race.date}:${loc.lat},${loc.long}`;
    if (this.key === key && this.controller && !this.controller.signal.aborted) return;
    this.controller?.abort();
    this.key = key;
    let saved = readCache(key);
    if (!saved) {
      try { saved = JSON.parse(safeStorage.get(`f1tl:${key}`) || 'null'); } catch {}
    }
    const usable = saved && this.valid(saved.data) && Date.now() - saved.ts < 12 * 3600000;
    if (usable && Date.now() - saved.ts < 30 * 60000) {
      this.paint(el, saved.data, saved.ts);
      return;
    }
    const controller = new AbortController();
    this.controller = controller;
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.long}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&start_date=${race.date}&end_date=${race.date}&timezone=auto`;
      const data = await DataGateway.network('meteo', url, { timeout: 5000, signal: controller.signal, background: true, retries: 0 });
      if (!this.valid(data)) throw new DataRequestError('Прогноз ещё не опубликован');
      const ts = Date.now();
      Health.recordData('meteo', ts);
      writeCache(key, data, { provider: 'meteo', receivedAt: ts, lastSuccessAt: ts });
      if (el.isConnected && this.key === key) this.paint(el, data);
    } catch (error) {
      if (!controller.signal.aborted && el.isConnected && this.key === key) this.paint(el, usable ? saved.data : null, saved?.ts);
    } finally {
      if (this.controller === controller) this.controller = null;
    }
  }
};


const PosHistory = {
  async load(season, onProgress) {
    const cur = (await request(`${season}/driverstandings.json`)).data?.MRData?.StandingsTable?.StandingsLists?.[0];
    const last = Number(cur?.round);
    if (!(last >= 2)) return null;
    const rounds = Array.from({ length: last }, (_, i) => i + 1);
    let done = 0;
    const lists = await mapLimit(rounds, 3, async r => {
      const l = (await request(`${season}/${r}/driverstandings.json`)).data?.MRData?.StandingsTable?.StandingsLists?.[0];
      done++; onProgress?.(done, last);
      return l;
    });
    return { last, lists, finalRows: cur.DriverStandings || [] };
  },
  async show(season) {
    const box = $('#posHistoryBox');
    if (!box) return;
    destroyChartsIn(box);
    box.innerHTML = '<div class="loading">Загружаем зачёт после каждого этапа… <span id="posHistoryN"></span></div>';
    const loading = box.firstElementChild;
    try {
      const data = await this.load(season, (d, t) => { const el = loading.querySelector('#posHistoryN'); if (el) el.textContent = `${d} из ${t}`; });
      if (box.firstElementChild !== loading || Number($('#standingsSeason')?.value) !== season) return;
      if (!data) { box.innerHTML = '<div class="empty">Для динамики нужно хотя бы два завершённых этапа.</div>'; return; }
      const failed = data.lists.filter(x => !x).length;
      const top = data.finalRows.slice(0, 8);
      const labels = data.lists.map((_, i) => String(i + 1));
      const seenColor = new Set();
      const datasets = top.map(row => {
        const id = row.Driver.driverId;
        const color = teamColor(row.Constructors?.[0]?.name);
        const second = seenColor.has(color);   // the second driver of a team is drawn dashed
        seenColor.add(color);
        return {
          label: row.Driver.familyName, borderDash: second ? [7, 4] : [], borderColor: color, backgroundColor: color, borderWidth: 2.4, pointRadius: 3, pointHoverRadius: 6, tension: .25, spanGaps: true,
          data: data.lists.map(l => { const r = l?.DriverStandings?.find(x => x.Driver.driverId === id); return r ? Number(r.position) : null; })
        };
      });
      await ChartLib.load();
      if (box.firstElementChild !== loading || Number($('#standingsSeason')?.value) !== season) return;
      box.innerHTML = `<div style="height:340px;position:relative"><canvas id="posHistoryChart"></canvas></div>${failed ? `<p class="subtle" style="font-size:12px;color:var(--amber,#ffb800)">Не удалось загрузить этапов: ${failed}.</p>` : ''}<p class="subtle" style="font-size:12px;margin:8px 0 0">Место в личном зачёте после каждого этапа, восемь лучших пилотов сезона. Подписи справа — финальное место; пунктир — второй пилот той же команды. Источник: Jolpica F1.</p>`;
      if (!PosHistory._registered && window.Chart?.register) { PosHistory._registered = true; Chart.register({
        id: 'endLabels',
        afterDatasetsDraw(chart) {
          if (!chart.options.plugins?.endLabels?.enabled) return;
          const g = chart.ctx; g.save(); g.font = '700 11px Inter, system-ui, sans-serif'; g.textBaseline = 'middle';
          chart.data.datasets.forEach((ds, i) => {
            const meta = chart.getDatasetMeta(i); const pts = meta.data.filter((pt, k) => ds.data[k] !== null);
            const pt = pts[pts.length - 1]; if (!pt) return;
            g.fillStyle = ds.borderColor; g.fillText(ds.label, pt.x + 8, pt.y);
          });
          g.restore();
        }
      }); }
      $('#posHistoryChart')?.setAttribute('role', 'img');
      $('#posHistoryChart')?.setAttribute('aria-label', `График мест в зачёте после каждого этапа: ${datasets.map(d => `${d.label} ${d.data.filter(Boolean).slice(-1)[0]}-е место`).join(', ')}`);
      drawChart('posHistoryChart', 'line', labels, datasets, {
        layout: { padding: { right: 78 } },
        scales: {
          x: { title: { display: true, text: 'Этап', color: '#8d98a7' }, ticks: { color: '#8d98a7' }, grid: { display: false } },
          y: { reverse: true, min: 1, max: Math.max(8, ...datasets.flatMap(d => d.data.filter(Boolean))) + 0.5, ticks: { stepSize: 1, color: '#8d98a7', callback: v => Number.isInteger(v) ? v : '' }, grid: { color: 'rgba(255,255,255,.08)' } }
        },
        plugins: { legend: { display: false }, endLabels: { enabled: true }, tooltip: { callbacks: { label: c => `${c.dataset.label}: ${c.parsed.y}-е место` } } }
      });
    } catch {
      if (box.firstElementChild !== loading) return;
      box.innerHTML = '<div class="empty">Не удалось загрузить зачёт по этапам: Jolpica не ответила.</div>';
    }
  }
};
document.addEventListener('click', e => { if (e.target.closest('#posHistoryGo')) { e.stopPropagation(); PosHistory.show(Number($('#standingsSeason')?.value) || CURRENT_SEASON); } });

const Replay = {
  timer: null, nodes: [], i: 0, paused: false,
  lapOf(n) { return Number((n.firstElementChild?.textContent.match(/Круг\s+(\d+)/) || [])[1]); },
  ui() { return { btn: $('#tlPlay'), bar: $('#tlBar'), lap: $('#tlLap'), list: $('#timelineList') }; },
  stop(showAll = true) {
    clearTimeout(this.timer);
    this.timer = null;
    const { list } = this.ui();
    if (showAll) list?.querySelectorAll('.rp-hide').forEach(n => n.classList.remove('rp-hide'));
  },
  label(state) {
    const { btn } = this.ui();
    if (!btn) return;
    btn.textContent = state === 'play' ? '⏸ Пауза' : state === 'pause' ? '▶ Продолжить' : state === 'done' ? '↺ Смотреть заново' : '▶ Воспроизвести гонку';
    btn.setAttribute('aria-pressed', String(state === 'play'));
  },
  toggle() {
    if (this.timer) { clearTimeout(this.timer); this.timer = null; this.paused = true; this.label('pause'); return; }
    if (this.paused && this.nodes.some(n => n.isConnected)) { this.paused = false; this.label('play'); this.tick(); return; }
    this.start();
  },
  start() {
    const { list, bar, lap } = this.ui();
    this.stop(false);
    this.nodes = [...(list?.querySelectorAll('.timeline-node') || [])];
    if (!this.nodes.length) return;
    this.nodes.forEach(n => { n.classList.remove('rp-in'); n.classList.add('rp-hide'); });
    this.i = 0;
    this.paused = false;
    if (bar) bar.style.width = '0%';
    if (lap) lap.textContent = 'Старт';
    this.label('play');
    this.timer = setTimeout(() => this.tick(), 350);
  },
  tick() {
    this.timer = null;
    const { bar, lap, list } = this.ui();
    if (!list) { this.stop(false); return; }
    if (!this.nodes[this.i] || !this.nodes[this.i].isConnected) {
      const fresh = [...list.querySelectorAll('.timeline-node')];
      if (!fresh.length) { this.stop(false); this.label('idle'); return; }
      this.nodes = fresh;
      fresh.forEach((x, k) => { if (k >= this.i) x.classList.add('rp-hide'); });
      this.label('play');
    }
    const n = this.nodes[this.i];
    if (!n) { this.label('done'); return; }
    n.classList.remove('rp-hide');
    n.classList.add('rp-in');
    const lapNo = this.lapOf(n);
    if (lap) lap.textContent = Number.isFinite(lapNo) ? `Круг ${lapNo}` : 'Старт';
    this.i++;
    if (bar) bar.style.width = `${(this.i / this.nodes.length * 100).toFixed(1)}%`;
    try { n.scrollIntoView({ block: 'nearest', behavior: Motion.reduced() ? 'auto' : 'smooth' }); } catch {}
    if (this.i >= this.nodes.length) { if (lap) lap.textContent = 'Финиш'; this.label('done'); this.paused = false; return; }
    const dt = Math.min(420, Math.max(40, 22000 / this.nodes.length));
    this.timer = setTimeout(() => this.tick(), dt);
  }
};
document.addEventListener('click', e => { if (e.target.closest('#tlPlay')) { e.stopPropagation(); Replay.toggle(); } });

const NAT_RU = { Dutch: 'Нидерланды', British: 'Великобритания', Monegasque: 'Монако', Australian: 'Австралия', Spanish: 'Испания', Mexican: 'Мексика', German: 'Германия', Thai: 'Таиланд', Finnish: 'Финляндия', Canadian: 'Канада', Japanese: 'Япония', French: 'Франция', Danish: 'Дания', Chinese: 'Китай', Italian: 'Италия', American: 'США', 'New Zealander': 'Новая Зеландия', Brazilian: 'Бразилия', Argentine: 'Аргентина', Argentinian: 'Аргентина', Austrian: 'Австрия', Swiss: 'Швейцария', Belgian: 'Бельгия', Swedish: 'Швеция', Russian: 'Россия', Polish: 'Польша', Hungarian: 'Венгрия', Indian: 'Индия', Venezuelan: 'Венесуэла', Colombian: 'Колумбия', Portuguese: 'Португалия', Irish: 'Ирландия', Czech: 'Чехия', Indonesian: 'Индонезия', Malaysian: 'Малайзия', Estonian: 'Эстония', Liechtensteiner: 'Лихтенштейн', Rhodesian: 'Родезия', 'South African': 'ЮАР', Uruguayan: 'Уругвай', Chilean: 'Чили', Turkish: 'Турция', Cadillac: 'США' };
const ruNat = n => NAT_RU[n] || n;

const GP_RU = {
  'Australian': ['Австралия', 'Австралии'], 'Chinese': ['Китай', 'Китая'], 'Japanese': ['Япония', 'Японии'], 'Bahrain': ['Бахрейн', 'Бахрейна'],
  'Saudi Arabian': ['Саудовская Аравия', 'Саудовской Аравии'], 'Miami': ['Майами', 'Майами'], 'Emilia Romagna': ['Эмилия-Романья', 'Эмилии-Романьи'],
  'Monaco': ['Монако', 'Монако'], 'Canadian': ['Канада', 'Канады'], 'Spanish': ['Испания', 'Испании'], 'Barcelona': ['Барселона', 'Барселоны'],
  'Austrian': ['Австрия', 'Австрии'], 'British': ['Великобритания', 'Великобритании'], 'Hungarian': ['Венгрия', 'Венгрии'], 'Belgian': ['Бельгия', 'Бельгии'],
  'Dutch': ['Нидерланды', 'Нидерландов'], 'Italian': ['Италия', 'Италии'], 'Azerbaijan': ['Азербайджан', 'Азербайджана'], 'Singapore': ['Сингапур', 'Сингапура'],
  'United States': ['США', 'США'], 'Mexico City': ['Мехико', 'Мехико'], 'Mexican': ['Мексика', 'Мексики'], 'São Paulo': ['Сан-Паулу', 'Сан-Паулу'], 'Sao Paulo': ['Сан-Паулу', 'Сан-Паулу'],
  'Brazilian': ['Бразилия', 'Бразилии'], 'Las Vegas': ['Лас-Вегас', 'Лас-Вегаса'], 'Qatar': ['Катар', 'Катара'], 'Abu Dhabi': ['Абу-Даби', 'Абу-Даби'],
  'Portuguese': ['Португалия', 'Португалии'], 'French': ['Франция', 'Франции'], 'German': ['Германия', 'Германии'], 'Russian': ['Россия', 'России'],
  'Turkish': ['Турция', 'Турции'], 'Malaysian': ['Малайзия', 'Малайзии'], 'Korean': ['Корея', 'Кореи'], 'Indian': ['Индия', 'Индии'], 'Styrian': ['Штирия', 'Штирии'],
  'Eifel': ['Айфель', 'Айфеля'], 'Tuscan': ['Тоскана', 'Тосканы'], 'Sakhir': ['Сахир', 'Сахира'], 'Madrid': ['Мадрид', 'Мадрида'], 'Argentine': ['Аргентина', 'Аргентины']
};
const COUNTRY_RU = { Australia: 'Австралия', China: 'Китай', Japan: 'Япония', Bahrain: 'Бахрейн', 'Saudi Arabia': 'Саудовская Аравия', USA: 'США', 'United States': 'США', Canada: 'Канада', Monaco: 'Монако', Spain: 'Испания', Austria: 'Австрия', UK: 'Великобритания', 'United Kingdom': 'Великобритания', Belgium: 'Бельгия', Hungary: 'Венгрия', Netherlands: 'Нидерланды', Italy: 'Италия', Azerbaijan: 'Азербайджан', Singapore: 'Сингапур', Mexico: 'Мексика', Brazil: 'Бразилия', Qatar: 'Катар', UAE: 'ОАЭ', 'United Arab Emirates': 'ОАЭ', Portugal: 'Португалия', France: 'Франция', Germany: 'Германия', Russia: 'Россия', Turkey: 'Турция', Malaysia: 'Малайзия', Korea: 'Корея', 'South Korea': 'Южная Корея', India: 'Индия', Argentina: 'Аргентина' };
function ruCountry(c) { return COUNTRY_RU[c] || c; }
function ruGP(name, short = false) {
  const m = /^(.+?) Grand Prix(?: in (.+))?$/.exec(String(name || ''));
  if (!m || !GP_RU[m[1]]) return name;
  const [nom, gen] = GP_RU[m[1]];
  if (short) {
    if (name === 'Bahrain Grand Prix in Malaysia') return 'Малайзия (Сепанг)';
    return m[2] ? `${nom} (${ruCountry(m[2])})` : nom;
  }
  return `Гран-при ${gen}${m[2] ? ` в ${ruCountry(m[2]) === m[2] ? m[2] : ruCountry(m[2]).replace(/я$/, 'и')}` : ''}`;
}

const PosMoves = {
  cache: new Map(),
  files: { driver: 'driverstandings.json', team: 'constructorstandings.json' },
  async load(season, kind) {
    const key = `${season}:${kind}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const task = (async () => {
      const file = this.files[kind];
      const cur = (await request(`${season}/${file}`)).data?.MRData?.StandingsTable?.StandingsLists?.[0];
      const round = Number(cur?.round);
      if (!cur || !(round >= 2)) return null;
      const prev = (await request(`${season}/${round - 1}/${file}`)).data?.MRData?.StandingsTable?.StandingsLists?.[0];
      if (!prev) return null;
      const rows = l => (kind === 'driver' ? l.DriverStandings : l.ConstructorStandings) || [];
      const idOf = x => (kind === 'driver' ? x.Driver.driverId : x.Constructor.constructorId);
      const toMap = l => new Map(rows(l).map(x => [idOf(x), Number(x.position)]));
      return { round, cur: toMap(cur), prev: toMap(prev) };
    })();
    task.catch(() => this.cache.delete(key));
    this.cache.set(key, task);
    return task;
  },
  mark(root, kind, data) {
    if (!root || !data) return;
    const attr = kind === 'driver' ? 'data-driver' : 'data-team';
    root.querySelectorAll(`tr[${attr}]`).forEach(tr => {
      const id = tr.getAttribute(attr);
      const now = data.cur.get(id), was = data.prev.get(id);
      const cell = tr.querySelector('td');
      if (!cell || !now || !was || cell.querySelector('.pos-move')) return;
      const d = was - now;
      if (!d) return;
      const el = document.createElement('small');
      el.className = `pos-move ${d > 0 ? 'up' : 'down'}`;
      el.textContent = `${d > 0 ? '▲' : '▼'}${Math.abs(d)}`;
      el.title = `После этапа ${data.round}: было ${was}-е место`;
      cell.appendChild(el);
    });
  },
  async decorateAll(season) {
    const targets = [['#homeDrivers', 'driver'], ['#driversTable', 'driver'], ['#historyTable', 'driver'], ['#homeTeams', 'team'], ['#constructorsTable', 'team'], ['#historyTeams', 'team']];
    for (const kind of ['driver', 'team']) {
      let data = null;
      try { data = await this.load(season, kind); } catch { data = null; }
      targets.filter(t => t[1] === kind).forEach(([sel]) => this.mark(document.querySelector(sel), kind, data));
    }
  }
};

// «Что изменилось после гонки»: зачёт после последнего этапа против зачёта после предыдущего (Jolpica, те же файлы, что у PosMoves)
const RaceChanges = {
  _t: 0,
  rows(list, kind) { return (kind === 'driver' ? list?.DriverStandings : list?.ConstructorStandings) || []; },
  async render(season) {
    const card = $('#raceChangesCard'), box = $('#raceChanges');
    if (!card || !box) return;
    const token = ++this._t;
    season = Number(season) || CURRENT_SEASON;
    try {
      const list = path => request(path).then(x => x.data?.MRData?.StandingsTable?.StandingsLists?.[0] || null);
      const curD = await list(`${season}/driverstandings.json`);
      const R = Number(curD?.round);
      if ($('#lastRace').dataset.watchKey !== `${season}-${R}` || !(R >= 2)) throw new Error('no previous round');
      const [prevD, curT, prevT, res] = await Promise.all([
        list(`${season}/${R - 1}/driverstandings.json`),
        list(`${season}/${R}/constructorstandings.json`).catch(() => null),
        list(`${season}/${R - 1}/constructorstandings.json`).catch(() => null),
        (async () => readSnapshot(`${season}/${R}/results.json`) || await request(`${season}/${R}/results.json`))().catch(() => null)
      ]);
      if (token !== this._t || !prevD) throw new Error('no data');
      const race = readRaces(res?.data)[0] || null;
      box.innerHTML = this.html({ season, R, curD, prevD, curT, prevT, race });
      card.hidden = false;
    } catch {
      if (token === this._t) { card.hidden = true; box.innerHTML = ''; }
    }
  },
  moves(cur, prev, kind) {
    const id = x => (kind === 'driver' ? x.Driver.driverId : x.Constructor.constructorId);
    const was = new Map(this.rows(prev, kind).map(x => [id(x), x]));
    return this.rows(cur, kind).map(x => {
      const p = was.get(id(x));
      return { x, now: Number(x.position), was: p ? Number(p.position) : null, gained: Number(x.points) - (p ? Number(p.points) : 0) };
    });
  },
  name(m, kind) { return kind === 'driver' ? (m.x.Driver.familyName || driverName(m.x.Driver)) : m.x.Constructor.name; },
  color(m, kind) { return teamColor(kind === 'driver' ? m.x.Constructors?.[0]?.name : m.x.Constructor?.name); },
  moverList(list, kind) {
    const moved = list.filter(m => m.was && m.was !== m.now).sort((a, b) => Math.abs(b.was - b.now) - Math.abs(a.was - a.now) || a.now - b.now).slice(0, 4);
    if (!moved.length) return '<p class="rc-none">Порядок не изменился</p>';
    return `<ul class="rc-list">${moved.map(m => {
      const d = m.was - m.now;
      return `<li style="--tc:${this.color(m, kind)}"><span class="rc-pos">P${m.now}</span><b>${esc(this.name(m, kind))}</b><span class="pos-move ${d > 0 ? 'up' : 'down'}" aria-label="${d > 0 ? 'поднялся' : 'опустился'} на ${Math.abs(d)}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}</span></li>`;
    }).join('')}</ul>`;
  },
  html({ season, R, curD, prevD, curT, prevT, race }) {
    const dm = this.moves(curD, prevD, 'driver');
    const tm = curT && prevT ? this.moves(curT, prevT, 'team') : [];
    const lead = (list) => { const r = this.rows(list, 'driver'); return r.length > 1 ? { a: r[0], gap: Number(r[0].points) - Number(r[1].points) } : null; };
    const L1 = lead(curD), L0 = lead(prevD);
    const sameLeader = L1 && L0 && L1.a.Driver.driverId === L0.a.Driver.driverId;
    const dGap = sameLeader ? L1.gap - L0.gap : null;
    const top = [...dm].sort((a, b) => b.gained - a.gained)[0];
    // прорыв гонки: старт против финиша, только классифицированные и не со старта из пит-лейна
    const gain = (race?.Results || []).filter(r => Number(r.grid) > 0 && /^\d+$/.test(String(r.positionText || r.position)))
      .map(r => ({ r, d: Number(r.grid) - Number(r.position) })).sort((a, b) => b.d - a.d)[0];
    const gp = race?.raceName ? ruGP(race.raceName) : `этапа ${R}`;
    const tiles = [];
    if (L1) tiles.push(`<div class="rc-tile"><span class="rc-k">Отрыв лидера</span><b class="rc-big">${fmtNum(L1.gap)}${dGap ? ` <small class="delta ${dGap > 0 ? 'up' : 'down'}">${dGap > 0 ? '+' : '−'}${fmtNum(Math.abs(dGap))}</small>` : ''}</b><span class="rc-sub">${esc(L1.a.Driver.familyName)}${sameLeader ? '' : ' — новый лидер'}</span></div>`);
    if (top && top.gained > 0) tiles.push(`<div class="rc-tile"><span class="rc-k">Больше всех очков</span><b class="rc-big">+${fmtNum(top.gained)}</b><span class="rc-sub">${esc(this.name(top, 'driver'))}</span></div>`);
    if (gain && gain.d > 0) tiles.push(`<div class="rc-tile"><span class="rc-k">Прорыв гонки</span><b class="rc-big">+${gain.d}</b><span class="rc-sub">${esc(gain.r.Driver?.familyName || '')}: с ${esc(gain.r.grid)}-го на ${esc(gain.r.position)}-е</span></div>`);
    return `<h2><span class="rc-title">Что изменилось после ${esc(gp)} <span class="cap">этап ${R}, сезон ${season}</span></span></h2>
      <div class="rc-grid">
        ${tiles.join('')}
        <div class="rc-col"><span class="rc-k">Пилоты</span>${this.moverList(dm, 'driver')}</div>
        ${tm.length ? `<div class="rc-col"><span class="rc-k">Команды</span>${this.moverList(tm, 'team')}</div>` : ''}
      </div>`;
  }
};

const PageMotif = {
  host(tab) { return document.querySelector(`#${tab} .page-head`); },
  set(tab, html, cls) {
    const h = this.host(tab);
    if (!h) return null;
    h.classList.add('has-motif');
    let m = h.querySelector(':scope > .motif');
    if (!m) { m = document.createElement('div'); m.setAttribute('aria-hidden', 'true'); h.appendChild(m); }
    m.className = 'motif ' + cls;
    m.innerHTML = html;
    return m;
  },
  stat(tab, big, caption) {
    if (big === null || big === undefined || big === '') return;
    this.set(tab, `<span class="ghost-year">${esc(big)}</span>${caption ? `<small>${esc(caption)}</small>` : ''}`, 'motif-year');
  },
  circuits() {
    const races = state.calendar || [];
    const known = r => { const c = r?.Circuit?.circuitId; return Boolean(c && CIRCUIT_PATHS[TRACK_ALIASES[c] || c]); };
    const pick = [nextRace(races), ...races.slice().reverse()].find(known);
    if (!pick) return;
    const cid = pick.Circuit.circuitId, canon = TRACK_ALIASES[cid] || cid;
    const h = this.host('circuits');
    if (h?.querySelector(':scope > .motif')?.dataset.circuit === canon) return;
    const decorativeSvg = heroTrackSvg(canon, 'motifTrackPath', false).replace(/\srole="button"\stabindex="0"/g, '');
    const m = this.set('circuits', decorativeSvg + `<small>${esc(pick.Circuit.circuitName || '')}</small>`, 'motif-track');
    if (m) { m.dataset.circuit = canon; if (!Motion.reduced()) { m.classList.remove('draw'); void m.offsetWidth; m.classList.add('draw'); } }
  },
  compare(sa, sb, colA, colB) {
    const code = d => String(d?.Driver?.code || d?.Driver?.familyName || '').slice(0, 3).toUpperCase();
    this.set('compare', `<span class="vs"><b style="--c:${colA}">${esc(code(sa))}</b><i>VS</i><b style="--c:${colB}">${esc(code(sb))}</b></span>`, 'motif-vs');
  },
  history(season, champ) {
    const who = champ ? `${season < CURRENT_SEASON ? uiIcon('trophy') + ' ' : ''}${esc(driverName(champ.Driver))}` : '';
    this.set('history', `<span class="ghost-year">${esc(season)}</span>${who ? `<small>${who}</small>` : ''}`, 'motif-year');
  }
};
// Ghost lap: a dot drives the measured outline at the pace of the real lap it was measured on. Each sector takes
// its real share of the lap time (OpenF1 sector times of the fastest qualifying lap); inside a sector the speed is
// even, because only the sector time is known. The replay is faster than life and says by how much.
const GhostLap = {
  SPEED: 8,
  autoDone: false,
  data(canon) {
    const o = typeof TRACK_OUTLINES !== 'undefined' ? TRACK_OUTLINES[canon] : null;
    const src = o && o.source;
    const t = src && src.sector_times;
    if (!Array.isArray(t) || t.length !== 3 || !t.every(v => Number(v) > 0) || !Array.isArray(o.sectors)) return null;
    return { times: t.map(Number), total: t.reduce((a, v) => a + Number(v), 0), bounds: [0, o.sectors[0] / 1000, o.sectors[1] / 1000, 1], driver: src.driver || null, year: src.year };
  },
  // OpenF1 writes the family name in capitals ("Lando NORRIS"): shown as a name ("Lando Norris")
  who(name) { return String(name || '').split(' ').map(w => w.length > 1 && w === w.toUpperCase() ? w[0] + w.slice(1).toLowerCase() : w).join(' '); },
  fmt(t) { const m = Math.floor(t / 60); return `${m}:${(t - m * 60).toFixed(3).padStart(6, '0')}`; },
  // where on the lap (0..1 of its length) the car is t seconds after the start
  at(d, t) {
    let from = 0;
    for (let k = 0; k < 3; k++) {
      if (t <= from + d.times[k] || k === 2) return { f: d.bounds[k] + (d.bounds[k + 1] - d.bounds[k]) * Math.min(1, Math.max(0, (t - from) / d.times[k])), sector: k + 1 };
      from += d.times[k];
    }
  },
  mount(hud, box, canon) {
    if (!hud || !box) return;
    this.stop(box);
    const d = this.data(canon);
    box._ghost = d ? { hud, canon } : null;
    if (!d) { hud.innerHTML = ''; return; }
    hud.innerHTML = `<button type="button" class="lap-btn" aria-label="Показать лучший круг квалификации на схеме">▶ Круг</button>
      <span class="lap-time">${this.fmt(d.total)}</span><span class="lap-splits"></span>
      <span class="lap-cap">Лучший круг квалификации ${esc(d.year)}${d.driver ? ' · ' + esc(this.who(d.driver)) : ''} · телеметрия OpenF1</span>`;
    hud.querySelector('.lap-btn').onclick = () => (box._ghostRun ? this.stop(box, true) : this.run(box));
  },
  stop(box, reset = false) {
    if (!box) return;
    clearTimeout(box._ghostCleanup);
    box._ghostCleanup = null;
    const run = box._ghostRun;
    if (run) { cancelAnimationFrame(run.raf); box._ghostRun = null; }
    box.querySelector('.t-ghost')?.remove();
    box.classList.remove('sector-focus-s1', 'sector-focus-s2', 'sector-focus-s3');
    const g = box._ghost;
    if (!g || !g.hud.isConnected) return;
    const btn = g.hud.querySelector('.lap-btn');
    if (btn) btn.textContent = '▶ Круг';
    if (reset) { const d = this.data(g.canon); if (d) { g.hud.querySelector('.lap-time').textContent = this.fmt(d.total); g.hud.querySelector('.lap-splits').textContent = ''; } }
  },
  run(box) {
    const g = box._ghost;
    const d = g && this.data(g.canon);
    const path = box.querySelector('path.t-base, path.track-base-path');
    const svg = path?.ownerSVGElement;
    if ((state.tab !== 'home' && box.id !== 'circuitViewport') || !d || !path || !svg || typeof path.getTotalLength !== 'function') return;
    this.stop(box);
    const len = path.getTotalLength();
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('class', 't-ghost');
    dot.setAttribute('r', '8');
    svg.appendChild(dot);
    const timeEl = g.hud.querySelector('.lap-time'), splitsEl = g.hud.querySelector('.lap-splits');
    g.hud.querySelector('.lap-btn').textContent = '■ Стоп';
    splitsEl.textContent = '';
    const t0 = performance.now();
    let shown = 0;
    const frame = now => {
      if (!box.isConnected || !dot.isConnected) { box._ghostRun = null; return; }
      const t = Math.min(d.total, (now - t0) / 1000 * this.SPEED);
      const pos = this.at(d, t);
      const pt = path.getPointAtLength(pos.f * len);
      dot.setAttribute('cx', pt.x.toFixed(1));
      dot.setAttribute('cy', pt.y.toFixed(1));
      box.classList.toggle('sector-focus-s1', pos.sector === 1);
      box.classList.toggle('sector-focus-s2', pos.sector === 2);
      box.classList.toggle('sector-focus-s3', pos.sector === 3);
      timeEl.textContent = this.fmt(t);
      const passed = t >= d.total ? 3 : pos.sector - 1;
      if (passed !== shown) {
        shown = passed;
        splitsEl.innerHTML = d.times.slice(0, passed).map((v, k) => `<b class="s${k + 1}">S${k + 1} ${v.toFixed(3)}</b>`).join('') + (passed === 3 ? `<i>показ ускорен ×${this.SPEED}</i>` : '');
      }
      if (t < d.total) { box._ghostRun.raf = requestAnimationFrame(frame); return; }
      box._ghostRun = null;
      box._ghostCleanup = setTimeout(() => this.stop(box), 1200);
    };
    box._ghostRun = { raf: requestAnimationFrame(frame) };
  },
  // the first time the map is shown the lap plays by itself, once
  auto(box) {
    if (this.autoDone || !box._ghost || navigator.webdriver) return false;
    this.autoDone = true;
    this.run(box);
    return true;
  }
};

function startTrackLap(box) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;  // static outline, no motion
  box.classList.remove('draw');
  void box.offsetWidth;  // restart the CSS animation
  box.classList.add('draw');
  const car = box.querySelector('.t-car');
  const anim = car?.querySelector('animateMotion');
  if (!anim || typeof anim.beginElement !== 'function') return;
  setTimeout(() => {
    if (state.tab !== 'home' || !box.isConnected || !car.isConnected) return;
    if (GhostLap.auto(box)) return;      // the real lap replaces the decorative run where it is known
    car.classList.add('on');
    try { anim.beginElement(); } catch {}
    setTimeout(() => car.classList.remove('on'), 4200);
  }, 2300);
}
function animateCount(el, to, prefix = '', ms = 1300) {
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !Number.isFinite(to)) { el.textContent = prefix + fmtNum(to); return; }
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / ms);
    el.textContent = prefix + fmtNum(Math.round(to * (1 - Math.pow(1 - k, 3))));
    if (k < 1 && el.isConnected) requestAnimationFrame(step);
    else if (el.isConnected) el.textContent = prefix + fmtNum(to);
  };
  requestAnimationFrame(step);
}

function setHeroTitle(season) {
  const h = $('#heroTitle');
  if (!h) return;
  const nextHtml = `<span class="sr-only">Формула‑1: </span>Сезон ${esc(season)}`;
  if (h.innerHTML !== nextHtml) h.innerHTML = nextHtml;
}

function renderHeroSummary(b) {
  const el = $('#heroCopy');
  if (!el || !b?.drivers?.length) return;
  try { ChampionHall.render(b); } catch (e) { console.warn('champion hall', e); }
  const races = b.races || [];
  const done = races.filter(r => isRaceCompleted({ ...r, season: r.season || b.season })).length;
  const [p1, p2] = b.drivers;
  const gap = p2 && [p1.points, p2.points].every(value => value != null && String(value).trim() !== '')
    ? Number(p1.points) - Number(p2.points) : NaN;
  const left = races.length - done;
  const maxLeft = left * 25 + races.slice(done).filter(r => r.Sprint).length * 8;
  const finished = done === races.length && races.length > 0;
  const finalRound = Math.max(0, ...races.map(r => Number(r.round) || 0));
  const final = finished && finalRound > 0 && b.editions?.drivers?.round >= finalRound;
  const team = b.teams?.[0];
  const gapBox = $('#heroGap');
  if (gapBox) {
    const gapLabel = final ? 'очк. итоговый отрыв' : 'очк. отрыв лидера';
    const nextGapHtml = (!finished || final) && Number.isFinite(gap)
      ? `<b data-val="${gap}">+${fmtNum(gap)}</b><span>${gapLabel}<small>${esc(p1.Driver.familyName)} над ${esc(p2.Driver.familyName)}</small></span>`
      : '';
    if (gapBox.dataset.shown !== String(gap) || gapBox.innerHTML !== nextGapHtml) {
      gapBox.innerHTML = nextGapHtml;
      if (gapBox.firstElementChild && gapBox.dataset.shown !== String(gap)) {
        gapBox.dataset.shown = String(gap);
        if (!final) animateCount(gapBox.querySelector('b'), gap, '+');
      }
    }
  }
  const nextCopy = finished
    ? [
        !final ? 'Итоговый зачёт пилотов ещё недоступен.' : '',
        final && team && b.editions?.teams?.round >= finalRound
          ? `Кубок конструкторов: <b>${esc(team.Constructor?.name)}</b>.`
          : 'Итоговый зачёт конструкторов ещё недоступен.'
      ].filter(Boolean).join(' ')
    : `Позади <b>${done}</b> из ${races.length} ${ruPlural(races.length, ['этапа', 'этапов', 'этапов'])}${left ? `, в розыгрыше ещё до ${maxLeft} ${ruPlural(maxLeft, ['очка', 'очков', 'очков'])}` : ''}${team ? ` · Кубок конструкторов: <b>${esc(team.Constructor?.name || '')}</b>` : ''}`;
  const norm = str => String(str || '').replace(/\s+/g, ' ').trim();
  if (norm(el.innerHTML) !== norm(nextCopy)) {
    el.innerHTML = nextCopy;
  }
}

// Title fight: points scored in races by the first three of the standings, round after round. Read from the race
// results the page already holds; sprint points are not in those results, and the caption says so.
function renderHeroFight(b) {
  renderTitleFight($('#heroFight'), b);
  // new round results reach the home chart first; the Standings panel for the same season is redrawn with them
  if ($('#standingsFight .hf-legend') && Number($('#standingsSeason')?.value) === Number(b?.season)) renderStandingsFight(b.season, state.standings?.season === Number(b.season) ? state.standings.drivers : b.drivers);
}



// Wall of champions: pointing at (or focusing) a year shows the champion's photo, the lead image of his English Wikipedia
// article. The article is found by name and kept only when Wikipedia describes it as a racing driver; otherwise no photo.
const ChampThumb = {
  cache: new Map(),
  async photo(drv) {
    const title = `${drv.givenName} ${drv.familyName}`.replace(/ /g, '_');
    if (this.cache.has(title)) return this.cache.get(title);
    const job = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`).then(r => (r.ok ? r.json() : null))
      .then(j => (j && j.type === 'standard' && /racing driver|formula one/i.test(j.description || j.extract || '') && j.thumbnail?.source ? j.thumbnail.source : null))
      .catch(() => null);
    this.cache.set(title, job);
    return job;
  },
  bind(box, list) {
    if (!box || navigator.onLine === false) return;
    let tip = document.getElementById('champThumb');
    if (!tip) { tip = document.createElement('div'); tip.id = 'champThumb'; tip.className = 'champ-thumb'; tip.hidden = true; tip.setAttribute('aria-hidden', 'true'); document.body.appendChild(tip); }
    const bySeason = {};
    list.forEach(x => { bySeason[x.season] = x; });
    const show = async btn => {
      const x = bySeason[btn.dataset.historySeason];
      if (!x) return;
      btn._want = true;
      const src = await this.photo(x.driver);
      if (!src || !btn._want || !btn.isConnected) return;
      const r = btn.getBoundingClientRect();
      tip.innerHTML = `<img src="${esc(src)}" alt="" referrerpolicy="no-referrer"><span>${esc(x.season)} · ${esc(x.driver.givenName)} ${esc(x.driver.familyName)}</span>`;
      tip.style.left = `${Math.min(window.innerWidth - 180, Math.max(8, r.left + r.width / 2 - 86))}px`;
      tip.style.top = `${Math.max(8, r.top - 214)}px`;
      tip.hidden = false;
    };
    const hide = btn => { btn._want = false; tip.hidden = true; };
    box.querySelectorAll('[data-history-season]').forEach(btn => {
      btn.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(btn); });
      btn.addEventListener('pointerleave', () => hide(btn));
      btn.addEventListener('focus', () => show(btn));
      btn.addEventListener('blur', () => hide(btn));
    });
    window.addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });
  }
};


function overlayKeydown(e, root, close) {
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    close();
  }
  if (e.key !== 'Tab') return;
  const items = root.querySelectorAll('input, button:not([disabled]), a[href]');
  const first = items[0], last = items[items.length - 1];
  if (document.activeElement === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
}

// "More" sheet on the phone: the page under it does not scroll, Esc and a swipe down close it
const MoreSheet = {
  el() { return $('#moreSheet'); },
  set(open) {
    const el = this.el();
    if (!el || el.classList.contains('open') === open) return;
    const trigger = this.trigger;
    const box = el.querySelector('.more-sheet-box');
    if (!open && el.contains(document.activeElement)) trigger?.focus({ preventScroll: true });
    el.classList.toggle('open', open);
    el.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('sheet-open', open);
    trigger?.setAttribute('aria-expanded', String(open));
    if (box) box.style.transform = '';
    if (open) box?.querySelector('a[href]')?.focus({ preventScroll: true });
  },
  toggle(trigger) {
    this.trigger = trigger;
    this.set(!this.el()?.classList.contains('open'));
  },
  close() { this.set(false); },
  init() {
    const el = this.el(), box = el?.querySelector('.more-sheet-box');
    if (!el || !box || el._init) return;
    el._init = true;
    $('#bottomMore')?.setAttribute('aria-expanded', 'false');
    $('#bottomMore')?.setAttribute('aria-controls', 'moreSheet');
    el.addEventListener('click', e => { if (e.target === el) this.close(); });
    el.addEventListener('keydown', e => overlayKeydown(e, el, () => this.close()));
    let y0 = null, dy = 0;
    box.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
    box.addEventListener('touchmove', e => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); box.style.transform = dy ? `translateY(${dy}px)` : ''; }, { passive: true });
    box.addEventListener('touchend', () => { if (y0 === null) return; y0 = null; if (dy > 60) this.close(); else box.style.transform = ''; });
  }
};


// Site only: the code of the windows and of the secondary tabs lives in a second file (scripts/build_site.py moves it,
// leaving small stubs in its place). It is fetched once the first screen is up, or at the first call of a stub.
// In the single file SITE is null and all the code is here, so nothing below runs.
const LazyMod = {
  _job: null,
  load() {
    if (!SITE?.lazy) return Promise.resolve(false);
    if (!this._job) {
      this._job = new Promise((ok, fail) => {
        const el = document.createElement('script');
        el.src = SITE.base + SITE.lazy;
        el.onload = () => ok(true);
        el.onerror = () => { this._job = null; el.remove(); fail(new Error('Не удалось загрузить часть сайта: проверьте сеть')); };
        document.head.appendChild(el);
      });
    }
    return this._job;
  }
};


const FeatureScreens = {
  moduleNames: { analytics: 'F1Analytics', 'on-this-day': 'F1Analytics', product: 'F1Product' },
  jobs: new Map(),
  styles: new Set(),
  load(kind) {
    const name = this.moduleNames[kind];
    const existing = this.jobs.get(kind);
    if (existing) return existing;
    const asset = SITE?.features?.[kind];
    if (!asset?.script) return Promise.resolve(window[name]);
    const job = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SITE.base + asset.script;
      script.onload = () => resolve(window[name]);
      script.onerror = () => {
        script.remove();
        this.jobs.delete(kind);
        reject(new Error('Не удалось загрузить раздел'));
      };
      if (asset.css && !this.styles.has(asset.css)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = SITE.base + asset.css;
        this.styles.add(asset.css);
        link.onerror = () => {
          this.styles.delete(asset.css);
          link.remove();
        };
        document.head.append(link);
      }
      document.head.append(script);
    });
    this.jobs.set(kind, job);
    return job;
  },
  showRetry(root, retry) {
    const message = document.createElement('p');
    message.className = 'subtle';
    message.textContent = 'Раздел временно недоступен.';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn secondary sm';
    button.textContent = 'Повторить';
    button.addEventListener('click', retry, { once: true });
    root.replaceChildren(message, button);
  },
  async mount(root, kind, method, options) {
    if (!root || options.signal?.aborted) return;
    if (!root.firstChild) {
      const loading = document.createElement('p');
      loading.className = 'subtle';
      loading.textContent = 'Загрузка…';
      root.append(loading);
    }
    try {
      const module = await this.load(kind);
      if (!options.signal?.aborted) await module[method](root, options);
    } catch (error) {
      if (!options.signal?.aborted) this.showRetry(root, () => this.mount(root, kind, method, options));
    }
  },
  async mountBattle(root, ctx, aId, bId, roundsA, roundsB, active) {
    try {
      const analytics = await this.load('analytics');
      if (active()) {
        analytics.battle(root, { season: ctx.season, aId, bId, roundsA, roundsB });
        root.dataset.comparePair = [ctx.season, aId, bId].join('/');
      }
    } catch (error) {
      if (active()) this.showRetry(root, () => this.mountBattle(root, ctx, aId, bId, roundsA, roundsB, active));
    }
  },
  enter(tab, signal) {
    if (tab === 'home') this.observeHome();
    if (tab === 'my') void this.mount($('#predictionsHost'), 'product', 'predictions', { signal });
    if (tab === 'history') void this.mount($('#historyOnThisDay'), 'on-this-day', 'onThisDay', { full: true, signal });
    if (tab === 'strategy') {
      void ChartLib.load();
      void this.mount($('#strategyHost'), 'analytics', 'strategy', { signal });
    }
    if (tab === 'news') this.paintNews(signal);
  },
  paintNews(signal) {
    const root = $('#newsHost');
    if (!root) return;
    this.newsController?.abort();
    if (safeStorage.get('f1tl:spoilerFree') === '1') {
      const message = document.createElement('p');
      message.className = 'empty';
      message.textContent = 'Лента скрыта в режиме без спойлеров. Настройку можно изменить в «Обзоре».';
      root.replaceChildren(message);
      return;
    }
    const controller = new AbortController();
    this.newsController = controller;
    if (signal?.aborted) controller.abort();
    signal?.addEventListener('abort', () => controller.abort(), { once: true, signal: controller.signal });
    void this.mount(root, 'product', 'news', { full: true, signal: controller.signal });
  },
  setSpoilers(enabled) {
    const block = $('#homeNewsBlock');
    if (block) block.hidden = enabled;
    if (enabled) {
      this.homeNewsController?.abort();
      this.homeNewsController = null;
      $('#homeNews')?.replaceChildren();
    }
    if (this.spoilers !== enabled && state.tab === 'news') this.paintNews(_currentTabAbortController?.signal);
    this.spoilers = enabled;
    if (state.tab === 'home') this.observeHome();
  },
  observeHome() {
    if (!this.observer) return;
    const history = $('#homeOnThisDay');
    if (history && !this.homeHistoryController) this.observer.observe(history.parentElement);
    const news = $('#homeNewsBlock');
    if (news && !news.hidden && !this.homeNewsController) this.observer.observe(news);
  },
  leaveHome() {
    this.observer?.disconnect();
    this.homeHistoryController?.abort();
    this.homeNewsController?.abort();
    this.homeHistoryController = this.homeNewsController = null;
  },
  init() {
    document.addEventListener('click', async event => {
      const link = event.target.closest?.('[data-feature-link]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      const tab = link.dataset.featureLink;
      await switchTab(tab);
      if (state.tab === tab && link.hasAttribute('data-prediction-link')) {
        $('#predictionPanel')?.scrollIntoView({ block: 'start' });
        $('#predictionPanel')?.focus({ preventScroll: true });
      }
    });
    this.observer = new IntersectionObserver(entries => {
      if (state.tab !== 'home' || document.hidden) return;
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.target.hidden) continue;
        this.observer.unobserve(entry.target);
        const controller = new AbortController();
        const signal = controller.signal;
        if (entry.target.id === 'homeNewsBlock') {
          this.homeNewsController = controller;
          void this.mount($('#homeNews'), 'product', 'news', { full: false, signal });
        } else {
          this.homeHistoryController = controller;
          void this.mount($('#homeOnThisDay'), 'on-this-day', 'onThisDay', { full: false, signal });
        }
      }
    });
    window.addEventListener('storage', event => {
      if (event.key === 'f1tl:spoilerFree' || event.key === null) syncHomeSpoilers();
    });
    document.addEventListener('visibilitychange', () => {
      if (state.tab !== 'home') return;
      if (document.hidden) this.leaveHome();
      else this.observeHome();
    });
    this.observeHome();
  }
};

// Длинные вкладки: кнопка «Наверх» после двух экранов прокрутки; повторное нажатие на открытую вкладку внизу тоже ведёт наверх
const ToTop = {
  init() {
    if (this._init) return;
    this._init = true;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'toTop'; b.className = 'to-top'; b.hidden = true;
    b.setAttribute('aria-label', 'Наверх');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(b);
    b.addEventListener('click', () => this.go());
    let tick = false;
    window.addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { tick = false; b.hidden = scrollY < innerHeight * 2 || document.body.classList.contains('modal-open'); });
    }, { passive: true });
    $('#bottomNav')?.addEventListener('click', e => {
      const a = e.target.closest('a[data-tab]');
      if (a && a.dataset.tab === state.tab && !(e.metaKey || e.ctrlKey || e.shiftKey) && scrollY > 0) this.go();
    }, true);
  },
  go() { window.scrollTo({ top: 0, behavior: Motion.reduced() ? 'auto' : 'smooth' }); }
};

// Один раз на телефоне: подсказка, что вкладки листаются свайпом вбок
const SwipeHint = {
  KEY: 'f1tl:swipeHint',
  init() {
    if (navigator.webdriver || !window.matchMedia?.('(pointer: coarse)').matches || safeStorage.get(this.KEY)) return;
    setTimeout(() => {
      if (document.body.classList.contains('modal-open')) return;
      toast('Подсказка: вкладки листаются свайпом влево и вправо');
      safeStorage.set(this.KEY, '1');
    }, 6000);
  }
};

// Окно гонки: выбранная вкладка окна прокручивается к середине полосы вкладок (их больше, чем влезает на телефоне)
document.addEventListener('click', e => {
  const t = e.target.closest?.('.modal-tab');
  if (t && t.parentElement?.scrollWidth > t.parentElement?.clientWidth) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
});

// Чем пользуется человек прямо сейчас: клавиатурой или касанием/мышью (от этого зависит, куда ставить фокус)
const InputMode = {
  keyboard: false,
  init() {
    document.addEventListener('keydown', e => { if (!e.metaKey && !e.ctrlKey && !e.altKey) this.keyboard = true; }, true);
    document.addEventListener('pointerdown', () => { this.keyboard = false; }, true);
  }
};

// Кнопка «i»: пояснения «как считается» и «откуда данные» не висят на экране, а открываются по нажатию.
// Монитор: блок рядом с кнопкой; телефон: шторка снизу. Закрывается Esc, крестиком и нажатием мимо.
// Текст берётся из соседнего <span class="info-tip-body" hidden> (разметка сайта, тексты API в ней уже через esc)
// или из атрибута data-tip (простой текст).
const InfoTip = {
  pop: null,
  btn: null,
  body(btn) {
    const next = btn.nextElementSibling;
    if (next?.classList.contains('info-tip-body')) return next.innerHTML;
    return esc(btn.dataset.tip || '');
  },
  make() {
    if (this.pop) return this.pop;
    const p = document.createElement('div');
    p.id = 'infoTipPop';
    p.className = 'info-pop';
    p.setAttribute('role', 'dialog');
    p.tabIndex = -1;
    // верхний слой браузера (popover): блок не обрезают окна и прокручиваемые контейнеры
    if ('popover' in HTMLElement.prototype) p.popover = 'manual'; else p.hidden = true;
    document.body.appendChild(p);
    return (this.pop = p);
  },
  isOpen() { return !!this.btn; },
  open(btn) {
    if (this.btn === btn) { this.close(true); return; }
    this.close();
    const p = this.make();
    const sheet = !!window.matchMedia?.('(pointer: coarse)').matches || innerWidth < 560;
    const title = btn.getAttribute('aria-label') || 'Пояснение';
    p.classList.toggle('as-sheet', sheet);
    p.setAttribute('aria-label', title);
    p.innerHTML = `<div class="info-pop-head"><b>${esc(title)}</b><button type="button" class="info-pop-close" aria-label="Закрыть">×</button></div><div class="info-pop-body">${this.body(btn)}</div>`;
    // внутри окна подсказка остаётся частью окна: так её видят экранные дикторы и ловушка фокуса
    const host = btn.closest('#modal') || document.body;
    if (p.parentElement !== host) host.appendChild(p);
    p.style.left = p.style.top = p.style.width = '';
    if (p.popover) p.showPopover(); else p.hidden = false;
    if (!sheet) this.place(btn, p);
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-controls', 'infoTipPop');
    this.btn = btn;
    p.focus({ preventScroll: true });
  },
  place(btn, p) {
    const r = btn.getBoundingClientRect(), w = Math.min(360, innerWidth - 24);
    p.style.width = `${w}px`;
    p.style.left = `${Math.max(12, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 12))}px`;
    const h = p.offsetHeight, below = r.bottom + 8;
    p.style.top = `${below + h > innerHeight - 12 && r.top - 8 - h > 12 ? r.top - 8 - h : below}px`;
  },
  close(returnFocus) {
    const p = this.pop, b = this.btn;
    if (!p || !b) return;
    if (p.popover) { try { p.hidePopover(); } catch {} } else p.hidden = true;
    b.setAttribute('aria-expanded', 'false');
    this.btn = null;
    if (returnFocus) b.focus({ preventScroll: true });
  },
  init() {
    if (this._init) return;
    this._init = true;
    // перехват на этапе погружения: нажатие на «i» внутри карточки не открывает саму карточку
    document.addEventListener('click', e => {
      const b = e.target.closest?.('.info-tip');
      if (b) { e.preventDefault(); e.stopPropagation(); this.open(b); return; }
      if (!this.btn) return;
      if (e.target.closest?.('.info-pop-close')) { this.close(true); return; }
      if (!this.pop.contains(e.target)) this.close();
    }, true);
    // Esc закрывает только подсказку, а не окно под ней
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this.btn) { e.preventDefault(); e.stopImmediatePropagation(); this.close(true); }
    }, true);
    // при прокрутке и смене размера блок едет за кнопкой; закрывается, только когда кнопка ушла с экрана
    const follow = e => {
      if (!this.btn || this.pop.classList.contains('as-sheet') || (e?.target && (e.target === this.pop || this.pop.contains?.(e.target)))) return;
      const r = this.btn.getBoundingClientRect();
      if (!this.btn.isConnected || r.bottom < 0 || r.top > innerHeight) this.close();
      else this.place(this.btn, this.pop);
    };
    window.addEventListener('resize', follow);
    document.addEventListener('scroll', follow, { passive: true, capture: true });
  }
};

// Site only: the calendar of the current season as a subscription (calendar.ics is rebuilt with the site, from Jolpica)
function initCalendarActions() {
  const exportButton = $('#calendarIcs');
  if (!exportButton || $('#calendarActionsToggle')) return;
  exportButton.insertAdjacentHTML('beforebegin', `
    <button type="button" class="btn secondary" id="calendarActionsToggle"
      aria-expanded="false" aria-controls="calendarIcs calendarSub">В мой календарь</button>`);
  const toggle = $('#calendarActionsToggle');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
}

const CalendarSub = {
  init() {
    const a = $('#calendarSub'), hint = $('#calendarSubHint');
    if (!a || !SITE || !/^https?:$/.test(location.protocol)) return;
    const https = new URL(SITE.base + 'calendar.ics', location.origin).href;
    a.href = https.replace(/^https?:/, 'webcal:');
    a.hidden = false;
    // как подписаться — под «i» рядом с кнопкой, а не абзацем под списком этапов
    if (!a.nextElementSibling?.classList.contains('info-tip')) {
      a.insertAdjacentHTML('afterend', `<button type="button" class="info-tip" aria-label="Как подписаться на календарь" aria-expanded="false"><span aria-hidden="true">i</span></button><span class="info-tip-body" hidden>На iPhone и Mac кнопка откроет «Календарь». В Google Календаре: «Другие календари» → «Добавить по URL» → <code>${esc(https)}</code>. Расписание обновляется вместе с сайтом.</span>`);
    }
    if (hint) hint.hidden = true;
  }
};

// Installed app open in the background: new race results are checked every 30 minutes, and a badge appears on the app
// icon when a new round is out; it goes as soon as the app is in front again. No push, no server: nothing runs when closed.
const AppBadge = {
  seen: 0,
  init() {
    if (!('setAppBadge' in navigator) || !window.matchMedia?.('(display-mode: standalone)').matches || navigator.webdriver) return;
    const check = async () => {
      if (!document.hidden || !navigator.onLine) return;
      try {
        const res = await request(`${CURRENT_SEASON}/last/results.json`, { force: true });
        const round = Number(readRaces(res.data)[0]?.round) || 0;
        if (!this.seen) this.seen = round;
        else if (round > this.seen) navigator.setAppBadge(round - this.seen).catch(() => {});
      } catch {}
    };
    request(`${CURRENT_SEASON}/last/results.json`).then(r => { this.seen = Number(readRaces(r.data)[0]?.round) || 0; }).catch(() => {});
    setInterval(check, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { navigator.clearAppBadge?.().catch(() => {}); request(`${CURRENT_SEASON}/last/results.json`).then(r => { this.seen = Number(readRaces(r.data)[0]?.round) || this.seen; }).catch(() => {}); }
    });
  }
};

// Phone: a horizontal swipe on the page goes to the neighbouring tab (TAB_ORDER). Not over tables, charts, maps, scrollable
// rows or form fields, and not while a window or the search is open; a mostly vertical move is a scroll, never a swipe.
// Перелёт фото: портрет из карточки списка (или логотип команды) летит в шапку открывшегося окна.
// Своя анимация (не View Transitions): окно рисуется после загрузки данных, а перелёт ждёт его и работает в любом браузере.
const PhotoFlight = {
  from: null,
  init() {
    document.addEventListener('click', e => {
      this.from = null;
      const card = e.target.closest?.('.team-card, tr[data-team]');
      if (!card || e.target.closest('.fav-btn')) { return; }
      const src = card.querySelector('.team-logo img');
      if (!src || !src.complete || !src.naturalWidth) { this.from = null; return; }
      const r = src.getBoundingClientRect();
      if (!r.width) return;
      this.from = { kind: 'team', src: src.currentSrc || src.src, rect: r, radius: getComputedStyle(src).borderRadius, t: Date.now() };
    }, true);
  }
};


// iPhone: окно-шторка закрывается свайпом вниз (когда оно прокручено к началу), а в приложении с экрана «Домой»
// свайп от левого края работает как «назад» (в самом Safari этот жест и так есть у браузера, поэтому там не включается)
const SheetSwipe = {
  standalone() { return window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true; },
  blocked(el) {
    return el.closest?.('.table-wrap, canvas, svg, input, select, textarea, [data-no-swipe], .modal-tabs')
      || [...(function* (e) { for (; e && e.id !== 'modalBox'; e = e.parentElement) yield e; })(el)].some(e => e.scrollWidth > e.clientWidth + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowX));
  },
  init() {
    if (!window.matchMedia?.('(pointer: coarse)').matches) return;
    const box = $('#modalBox');
    if (box) {
      let y0 = null, x0 = 0, dy = 0, t0 = 0, live = false;
      box.addEventListener('touchstart', e => {
        y0 = null; live = false;
        if (e.touches.length !== 1 || box.scrollTop > 0 || this.blocked(e.target)) return;
        y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; dy = 0; t0 = Date.now();
      }, { passive: true });
      box.addEventListener('touchmove', e => {
        if (y0 === null) return;
        const ny = e.touches[0].clientY - y0, nx = e.touches[0].clientX - x0;
        if (!live) {
          if (Math.abs(nx) > Math.abs(ny) || ny < 0 || box.scrollTop > 0) { if (Math.abs(nx) > 8 || ny < -8) y0 = null; return; }
          if (ny < 10) return;
          live = true;
        }
        dy = Math.max(0, ny);
        box.style.transition = 'none';
        box.style.transform = `translateY(${dy}px)`;
      }, { passive: true });
      const end = () => {
        if (y0 === null) return;
        y0 = null;
        const fast = dy > 50 && Date.now() - t0 < 300;
        box.style.transition = 'transform .22s ease';
        if (live && (dy > 120 || fast)) {
          box.style.transform = 'translateY(100%)';
          setTimeout(() => { closeModal(); box.style.transform = ''; box.style.transition = ''; }, 200);
        } else {
          box.style.transform = '';
          setTimeout(() => { box.style.transition = ''; }, 240);
        }
        live = false;
      };
      box.addEventListener('touchend', end, { passive: true });
      box.addEventListener('touchcancel', end, { passive: true });
    }
    if (!this.standalone()) return;
    let ex = null, ey = 0, et = 0;
    document.addEventListener('touchstart', e => {
      ex = e.touches.length === 1 && e.touches[0].clientX < 24 ? e.touches[0].clientX : null;
      if (ex !== null) { ey = e.touches[0].clientY; et = Date.now(); }
    }, { passive: true, capture: true });
    document.addEventListener('touchend', e => {
      if (ex === null) return;
      const t = e.changedTouches[0], dx = t.clientX - ex, dy = t.clientY - ey;
      ex = null;
      if (dx < 80 || Math.abs(dy) > dx * .6 || Date.now() - et > 700) return;
      if ($('#searchDialog')?.classList.contains('open')) closeSearch();
      else if (document.body.classList.contains('sheet-open')) MoreSheet.close();
      else if ($('#modal')?.classList.contains('open')) closeModal();
      else if (history.length > 1) history.back();
    }, { passive: true, capture: true });
  }
};

const TabSwipe = {
  init() {
    if (!window.matchMedia?.('(pointer: coarse)').matches) return;
    const main = $('#main');
    if (!main) return;
    let x0 = null, y0 = 0, t0 = 0;
    const blocked = el => el.closest?.('table, .table-wrap, canvas, svg, input, select, textarea, .hero-track, .champ-grid, .race-list, .modal, [data-no-swipe]')
      || [...(function* (e) { for (; e && e !== main; e = e.parentElement) yield e; })(el)].some(e => e.scrollWidth > e.clientWidth + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowX));
    main.addEventListener('touchstart', e => {
      if (e.touches.length !== 1 || document.body.classList.contains('modal-open') || document.body.classList.contains('sheet-open') || blocked(e.target)
          || (e.touches[0].clientX < 24 && SheetSwipe.standalone())) { x0 = null; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
    }, { passive: true });
    main.addEventListener('touchend', e => {
      if (x0 === null) return;
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2 || Date.now() - t0 > 600) return;
      const i = TAB_ORDER.indexOf(state.tab), next = TAB_ORDER[i + (dx < 0 ? 1 : -1)];
      if (next) switchTab(next);
    }, { passive: true });
  }
};

// ==== Champion hall ====
// The champion of a season, read from the data only: the title is settled when every round is run, or when the leader is
// ahead by more than the points still to be won (25 a race, 8 a sprint: the same rule as renderHeroSummary). No name or
// year is written here. Photos: on the site, the files made by scripts/build_champion_photos.py (free licences, with
// authors); in the single file, the lead image of the driver's Wikipedia article. No photo: a duotone in the team colour.
const ChampionHall = {
  // the dossier of the reigning champion gets the hall photos behind its header
  decorateDossier() {
    const bg = document.querySelector('#modal .dp-hall');
    const c = this.current();
    if (bg && c) this.paintBg(bg, c, teamColor(c.row.Constructors?.[0]?.name));
  },
  decide(b) {
    const races = b?.races || [], drivers = b?.drivers || [];
    if (drivers.length < 2 || !races.length) return null;
    const done = races.filter(r => isRaceCompleted({ ...r, season: r.season || b.season })).length;
    const round = Number(b.editions?.drivers?.round) || 0;
    const left = races.filter(race => !(Number(race.round) <= round));
    const maxLeft = left.length * 25 + left.filter(r => r.Sprint).length * 8;
    const [p1, p2] = drivers;
    if ([p1.points, p2.points].some(value => value == null || String(value).trim() === '')) return null;
    const gap = Number(p1.points) - Number(p2.points);
    const final = done === races.length && left.length === 0;
    if (!round || !Number.isFinite(gap) || (!final && !(gap > maxLeft))) return null;
    return { season: Number(b.season), final, row: p1, gap, done, total: races.length };
  },
  // podiums and poles only when every finished round is known; otherwise they are left out rather than undercounted
  extras(c) {
    const eps = getEmbeddedSnapshot()?.endpoints || {};
    const id = c.row.Driver.driverId;
    let podiums = 0, poles = 0, races = 0, quals = 0;
    for (let r = 1; r <= c.done; r++) {
      const res = TitleFightLive.got[`${c.season}/${r}`] || readRaces(eps[`${c.season}/${r}/results.json`])[0]?.Results;
      if (res?.length) { races++; const p = Number(res.find(x => x.Driver?.driverId === id)?.position); if (p >= 1 && p <= 3) podiums++; }
      const q = readRaces(eps[`${c.season}/${r}/qualifying.json`])[0]?.QualifyingResults;
      if (q?.length) { quals++; if (q.find(x => x.Driver?.driverId === id)?.position === '1') poles++; }
    }
    return { podiums: races === c.done ? podiums : null, poles: quals === c.done ? poles : null };
  },
  photos(season) {
    const set = SITE?.champions?.[season];
    if (!set?.photos?.length) return [];
    return set.photos.map(p => ({ src: `${SITE.base}${set.dir}${p.file}-1600.webp`, small: `${SITE.base}${set.dir}${p.file}-800.webp`, credit: `${p.author} · ${p.licence}`, link: p.source }));
  },
  async wikiPhoto(d) {
    if (!d?.url || navigator.onLine === false) return null;
    try {
      const title = decodeURIComponent(d.url.split('/wiki/')[1] || '');
      const data = state.imageCache.drivers.get(title) || await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`).then(r => (r.ok ? r.json() : null));
      if (!data?.thumbnail?.source) return null;
      state.imageCache.drivers.set(title, data);
      return { src: data.originalimage?.source || data.thumbnail.source, small: data.thumbnail.source, credit: 'Википедия', link: `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}` };
    } catch { return null; }
  },
  stopBg(bg) {
    if (!bg) return;
    clearInterval(bg._t);
    bg._t = null;
    bg._cancelFirst?.();
    bg._cancelFirst = null;
    releaseResponsiveImages(bg);
  },
  // the photo layer: duotone in the team colour, faded to the panel at the edges, slow cross-fade (one still frame under reduced motion)
  async paintBg(bg, c, col) {
    if (!bg) return;
    bg.style.setProperty('--hall-c', col);
    let list = this.photos(c.season);
    if (!list.length) { const w = await this.wikiPhoto(c.row.Driver); if (w) list = [w]; }
    if (!bg.isConnected) return;
    const credit = bg.parentElement?.querySelector('.hall-credit');
    if (credit) {
      const uniq = [...new Map(list.map(p => [p.credit, p])).values()];
      const links = uniq.map(p => `<a href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${esc(p.credit)}</a>`);
      // свои фото с Wikimedia Commons: авторы и лицензии одним нажатием; запасное фото Википедии — одна ссылка
      credit.innerHTML = !list.length ? ''
        : uniq.some(p => p.credit !== 'Википедия')
          ? `<button type="button" class="info-tip info-tip-text" aria-label="Фото: авторы и лицензии" aria-expanded="false">Фото: Wikimedia Commons <span aria-hidden="true">i</span></button><span class="info-tip-body" hidden>${links.join('<br>')}</span>`
          : `Фото: ${links.join(', ')}`;
    }
    const sig = list.map(p => p.src).join('|') || 'none';
    if (bg.dataset.sig === sig) return;
    bg.dataset.sig = sig;
    this.stopBg(bg);
    bg.innerHTML = list.map((p, i) => `<img data-src="${esc(p.src)}" data-srcset="${esc(p.small)} 800w, ${esc(p.src)} 1600w" sizes="(max-width: 860px) 100vw, 70vw" alt="" decoding="async"${i ? '' : ' class="on"'}>`).join('') + '<i class="hall-tint"></i>';
    const wake = img => { if (img && !img.src && img.dataset.src) { img.srcset = img.dataset.srcset; img.src = img.dataset.src; } };
    const first = () => {
      bg._cancelFirst = null;
      if (bg.isConnected) wake(bg.querySelector('img'));
    };
    const idle = () => {
      if ('requestIdleCallback' in window) {
        const id = requestIdleCallback(first, { timeout: 3000 });
        bg._cancelFirst = () => cancelIdleCallback(id);
      } else {
        const id = setTimeout(first, 800);
        bg._cancelFirst = () => clearTimeout(id);
      }
    };
    if (document.readyState === 'complete') idle();
    else {
      window.addEventListener('load', idle, { once: true });
      bg._cancelFirst = () => window.removeEventListener('load', idle);
    }
    bg.classList.toggle('has-photo', list.length > 0);
    if (list.length > 1 && !Motion.reduced()) {
      let k = 0;
      bg._t = setInterval(() => {
        if (!bg.isConnected) return clearInterval(bg._t);
        const imgs = bg.querySelectorAll('img');
        wake(imgs[(k + 2) % imgs.length]);
        imgs[k]?.classList.remove('on'); k = (k + 1) % imgs.length; wake(imgs[k]); imgs[k]?.classList.add('on');
      }, 9000);
    }
  },
  statsHtml(c) {
    const x = this.extras(c);
    const items = [[fmtNum(c.row.points), 'очков'], [fmtNum(c.row.wins), ruPlural(Number(c.row.wins), ['победа', 'победы', 'побед'])]];
    if (x.podiums !== null) items.push([fmtNum(x.podiums), ruPlural(x.podiums, ['подиум', 'подиума', 'подиумов'])]);
    if (x.poles !== null) items.push([fmtNum(x.poles), ruPlural(x.poles, ['поул', 'поула', 'поулов'])]);
    return `<div class="hall-stats">${items.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
  },
  label(c) { return `Чемпион мира ${c.season}${c.final ? '' : ' · решено математически'}`; },
  render(b) {
    const box = $('#championHall'), card = $('#seasonCard');
    if (!box || !card) return;
    const c = this.decide(b);
    card.classList.toggle('is-champion', Boolean(c));
    if (!c) { if (!box.hidden) { box.hidden = true; box.innerHTML = ''; } return; }
    const d = c.row.Driver, team = c.row.Constructors?.[0]?.name || '';
    const col = teamColor(team);
    const sig = `${c.season}:${c.final}:${c.row.points}:${c.row.wins}:${c.gap}:${c.done}`;
    if (box.dataset.sig !== sig) {
      box.dataset.sig = sig;
      box.style.setProperty('--hall-c', col);
      box.innerHTML = `<div class="eyebrow hall-eyebrow">${esc(this.label(c))}</div>
        <div class="hall-name"><span>${esc(d.givenName)}</span><b>${esc(d.familyName)}</b></div>
        <div class="hall-team">${esc(team)}${d.permanentNumber ? ` · <span class="hall-num">${esc(d.permanentNumber)}</span>` : ''}</div>
        ${this.statsHtml(c)}
        <div class="hall-foot"><button type="button" class="btn secondary" data-hall-driver="${esc(d.driverId)}">Личное дело чемпиона</button><small class="hall-credit"></small></div>`;
      box.querySelector('[data-hall-driver]').onclick = () => showDriver(d.driverId, c.season);
      box.hidden = false;
    }
    this.paintBg($('#hallBg'), c, col);
    this.plaque(c, col);
  },
  // History tab: one line on top, with the same photo layer
  plaque(c, col) {
    const el = $('#historyHall');
    if (!el) return;
    const d = c.row.Driver;
    const sig = `${c.season}:${c.final}:${c.row.points}`;
    if (el.dataset.sig === sig) return;
    el.dataset.sig = sig;
    el.style.setProperty('--hall-c', col);
    this.stopBg(el.querySelector('.hall-bg'));
    el.innerHTML = `<div class="hall-bg" aria-hidden="true"></div><div class="plaque-body"><div class="eyebrow">${esc(this.label(c))}</div>
      <div class="hall-name small"><span>${esc(d.givenName)}</span><b>${esc(d.familyName)}</b></div>
      <div class="hall-team">${esc(c.row.Constructors?.[0]?.name || '')} · ${fmtNum(c.row.points)} ${ruPlural(c.row.points, ['очко', 'очка', 'очков'])} · ${fmtNum(c.row.wins)} ${ruPlural(Number(c.row.wins), ['победа', 'победы', 'побед'])}</div><small class="hall-credit"></small></div>`;
    el.hidden = false;
    this.paintBg(el.querySelector('.hall-bg'), c, col);
  },
  // the settled title of the season on screen (state), or null
  current() {
    const st = state.standings;
    if (!st?.drivers?.length) return null;
    return this.decide({ ...st, season: st.season || state.season, races: st.races || state.calendar || [] });
  },
  // titles of a driver: champions.json, plus the current season when the data has settled it
  allTitles(driverId) {
    const years = this.titlesOf(driverId);
    const c = this.current();
    if (c && c.row.Driver.driverId === driverId && !years.includes(c.season)) years.push(c.season);
    return years.sort((a, b) => a - b);
  },
  // titles of a driver, from champions.json: [2008, 2014, ...]
  titlesOf(driverId) {
    const list = getEmbeddedSnapshot()?.endpoints?.['champions.json']?.drivers || [];
    return list.filter(x => x.driver?.driverId === driverId).map(x => Number(x.season)).sort((a, b) => a - b);
  }
};

// race results of finished rounds that the snapshot does not hold yet, fetched once per round: { 'season/round': Results[] }
const TitleFightLive = { got: {}, editions: {}, pending: new Set(), retryAt: new Map() };

function renderTitleFight(box, b, { n = 3, H = 120, interactive = false } = {}) {
  if (!box) return;
  const top = (b?.drivers || []).slice(0, n);
  const snapshot = getEmbeddedSnapshot();
  const eps = snapshot?.endpoints || {};
  const rx = new RegExp(`^${Number(b?.season)}/(\\d+)/results\\.json$`);
  const fromSnap = Object.keys(eps).map(k => (k.match(rx) || [])[1]).filter(Boolean).map(Number);
  const fromLive = Object.keys(TitleFightLive.got).filter(k => k.startsWith(`${Number(b?.season)}/`)).map(k => Number(k.split('/')[1]));
  const rounds = [...new Set([...fromSnap, ...fromLive])].sort((x, y) => x - y)
    .map(r => ({ r, res: TitleFightLive.got[`${Number(b.season)}/${r}`] || readRaces(eps[`${b.season}/${r}/results.json`])[0]?.Results || [] })).filter(x => x.res.length);
  if (box.id === 'heroFight') {
    const editions = rounds.map(({ r }) => TitleFightLive.editions[`${b.season}/${r}`] ||
      { source: 'snapshot', ts: Date.parse(snapshot?._metadata?.generatedAt) });
    const times = editions.map(item => item.ts).filter(ts => Number.isFinite(ts) && ts > 0);
    const source = editions.every(item => item.source === 'network') ? 'network' : 'snapshot';
    showDataEdition($('#fightEdition'), rounds.length >= 2 ? { source, ts: times.length ? Math.min(...times) : null } : null);
  }
  if (top.length < 2 || rounds.length < 2) {
    const html = `<div class="hf-head"><span class="eyebrow">Борьба за титул</span></div><p class="hf-none">Нет данных по этапам${b?.season ? ` сезона ${esc(b.season)}` : ''}: результаты гонок по этапам встроены с 2016 года.</p>`;
    if (box.innerHTML !== html) { box.innerHTML = html; box.dataset.sig = ''; }
    return;
  }
  const series = top.map(d => {
    let sum = 0;
    const pts = rounds.map(x => (sum += Number(x.res.find(q => q.Driver?.driverId === d.Driver.driverId)?.points) || 0));
    return { name: d.Driver.familyName, col: teamColor(d.Constructors?.[0]?.name), pts, total: sum };
  });
  series.forEach((x, i) => { x.mate = series.slice(0, i).some(y => y.col === x.col); });      // a teammate has the same colour: dashed line
  const W = 600, max = Math.max(1, ...series.map(x => x.total));
  const X = i => (i / (rounds.length - 1) * W).toFixed(1);
  const Y = v => (H - 4 - v / max * (H - 10)).toFixed(1);
  const races = b?.races || state.calendar || [];
  const done = races.filter(r => isRaceCompleted({ ...r, season: r.season || b?.season || state.season })).length;
  const lastRound = rounds[rounds.length - 1]?.r;
  // finished rounds missing from the chart: ask Jolpica for them (live season only) and redraw when they arrive
  const screen = box.id === 'heroFight' ? 'home' : 'standings';
  if (done > rounds.length && Number(b?.season) === Number(CURRENT_SEASON) &&
      state.tab === screen && !document.hidden && navigator.onLine !== false) {
    const have = new Set(rounds.map(x => x.r));
    const now = Date.now();
    for (let r = 1; r <= done; r++) {
      const key = `${Number(b.season)}/${r}`;
      if (have.has(r) || TitleFightLive.pending.has(key) || (TitleFightLive.retryAt.get(key) || 0) > now) continue;
      TitleFightLive.pending.add(key);
      TitleFightLive.retryAt.set(key, now + 5 * 60_000);
      request(`${b.season}/${r}/results.json`, { background: true, signal: _currentTabAbortController?.signal }).then(res => {
        const list = readRaces(res?.data)[0]?.Results || [];
        if (!list.length) return;
        TitleFightLive.got[key] = list;
        TitleFightLive.editions[key] = dataEdition(res);
        if (box.isConnected && state.tab === screen) { box.dataset.sig = ''; renderTitleFight(box, b, { n, H, interactive }); }
      }).catch(() => {}).finally(() => TitleFightLive.pending.delete(key));
    }
  }
  const note = (done > rounds.length && lastRound)
    ? `очки за гонки, без спринтов · данные по ${lastRound}-й этап`
    : 'очки за гонки по этапам, без спринтов';
  const sig = `${b?.season}:${n}:${rounds.length}:${done}:${series.map(x => `${x.name}=${x.total}`).join(',')}`;
  if (box.dataset.sig === sig) return;
  box.dataset.sig = sig;
  const label = `Очки за гонки после ${rounds.length} ${ruPlural(rounds.length, ['этапа', 'этапов', 'этапов'])}: ` + series.map(x => `${x.name} ${fmtNum(x.total)}`).join(', ');
  const legendItem = (x, i) => interactive
    ? `<button type="button" class="hf-key${x.mate ? ' hf-mate' : ''}" data-i="${i}" style="--c:${x.col}" aria-pressed="false"><i></i>${esc(x.name)} <b>${fmtNum(x.total)}</b></button>`
    : `<span${x.mate ? ' class="hf-mate"' : ''} style="--c:${x.col}"><i></i>${esc(x.name)} <b>${fmtNum(x.total)}</b></span>`;
  box.innerHTML = `<div class="hf-head"><span class="eyebrow">Борьба за титул${interactive ? ` · ${esc(b.season)}` : ''}</span><span class="hf-note">${note}</span></div>
    <svg class="hf-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(label)}" style="height:${H}px">
      ${[0.25, 0.5, 0.75].map(k => `<line class="hf-grid" x1="0" x2="${W}" y1="${(H * k).toFixed(1)}" y2="${(H * k).toFixed(1)}"/>`).join('')}
      ${series.map((x, i) => ({ x, i })).reverse().map(({ x, i }) => `<path data-i="${i}" class="${i === 0 ? 'hf-lead' : ''}${x.mate ? ' hf-mate' : ''}" style="stroke:${x.col}" d="M${x.pts.map((v, k) => `${X(k)} ${Y(v)}`).join('L')}"/>`).join('')}
    </svg>
    <div class="hf-axis"><span>этап ${rounds[0].r}</span>${interactive ? `<span>максимум ${fmtNum(max)} очк.</span>` : ''}<span>этап ${rounds[rounds.length - 1].r}</span></div>
    <div class="hf-legend">${series.map(legendItem).join('')}</div>`;
  if (!interactive) return;
  // one line at a time: pointing at a name (or focusing it) brings its line forward and dims the rest; a click keeps it
  let pinned = null;
  const focus = i => {
    box.classList.toggle('hf-focus', i !== null);
    box.querySelectorAll('.hf-chart path').forEach(p => p.classList.toggle('on', i !== null && p.dataset.i === String(i)));
    box.querySelectorAll('.hf-key').forEach(k => { k.classList.toggle('on', i !== null && k.dataset.i === String(i)); k.setAttribute('aria-pressed', String(pinned !== null && k.dataset.i === String(pinned))); });
  };
  box.querySelectorAll('.hf-key').forEach(k => {
    const i = Number(k.dataset.i);
    k.addEventListener('pointerenter', () => focus(i));
    k.addEventListener('pointerleave', () => focus(pinned));
    k.addEventListener('focus', () => focus(i));
    k.addEventListener('blur', () => focus(pinned));
    k.addEventListener('click', () => { pinned = pinned === i ? null : i; focus(pinned); });
  });
  box.querySelectorAll('.hf-chart path').forEach(p => {
    p.addEventListener('pointerenter', () => focus(Number(p.dataset.i)));
    p.addEventListener('pointerleave', () => focus(pinned));
  });
}

// Standings: the same chart, larger, for the selected season (top five). On the site an archive season arrives as its
// own file first; until then the chart says there is nothing to draw rather than guessing.
function renderStandingsFight(season, drivers) {
  const box = $('#standingsFight');
  if (!box || !drivers?.length) return;
  const draw = () => {
    if (Number($('#standingsSeason')?.value) !== Number(season)) return;
    renderTitleFight(box, { season, drivers, races: Number(season) === Number(state.season) ? (state.calendar || []) : [] }, { n: 5, H: 220, interactive: true });
  };
  draw();
  SnapshotStore.ensure(`${season}/1/results.json`).then(loaded => { if (loaded) { box.dataset.sig = ''; draw(); } });
}

function loadStandings(opts) { return loadStandingsPage(opts); }
function loadCalendar(opts) { return loadCalendarPage(opts); }

async function loadStandingsPage(...args) { const self = loadStandingsPage; await LazyMod.load(); if (loadStandingsPage === self) throw new Error("loadStandingsPage: second script missing"); return loadStandingsPage(...args); }

async function loadCalendarPage({ signal = null, force = false } = {}) {
  const season = Number($('#calendarSeason')?.value) || state.seasons?.calendar || CURRENT_SEASON;
  setPageSeason('calendar', season);
  const loadId = state.calendarLoadId = (state.calendarLoadId || 0) + 1;
  const active = () => !signal?.aborted && loadId === state.calendarLoadId && Number($('#calendarSeason').value) === season;
  const path = `${season}.json`;
  const previous = state.pageData.calendar;
  const stored = readCache(path, { allowStale: true });
  const saved = stored ? { ...stored, source: 'cache' } : readSnapshot(path);
  const initialRaces = previous?.season === season ? previous.b.races : readRaces(saved?.data);
  showDataEdition($('#calendarEdition'), initialRaces.length
    ? (previous?.season === season ? previous.b.editions?.races : dataEdition(saved)) : null, '', true);
  let signature;
  if (initialRaces.length) {
    renderCalendar(initialRaces);
    signature = JSON.stringify(initialRaces);
  } else {
    state.calendarRenderId = (state.calendarRenderId || 0) + 1;
    $('#seasonMapCard').hidden = true;
    $('#calendar .calendar-summary')?.remove();
    $('#seasonProgress').replaceChildren();
    $('#calendarPastToggle')?.remove();
    $('#calendarList').innerHTML = Skeletons.cards(6);
  }
  try {
    const result = await request(path, { signal, force });
    if (!active()) return;
    const races = readRaces(result.data);
    const edition = dataEdition(result);
    state.pageData.calendar = { season, b: { races, editions: { races: edition } } };
    showDataEdition($('#calendarEdition'), edition);
    if (JSON.stringify(races) !== signature) renderCalendar(races);
  } catch {
    if (!active() || initialRaces.length) return;
    $('#calendarList').innerHTML = '<div class="error-box">Не удалось загрузить календарь этапов. <button class="btn secondary" onclick="loadCalendarPage()">Повторить попытку</button></div>';
  }
}

async function loadCircuitsPage(...args) { const self = loadCircuitsPage; await LazyMod.load(); if (loadCircuitsPage === self) throw new Error("loadCircuitsPage: second script missing"); return loadCircuitsPage(...args); }

async function loadDriversPage({ signal = null } = {}) {
  const season = Number($('#driverSeason').value);
  setPageSeason('drivers', season);
  { const n = state.standings?.drivers?.length || readDrivers(readSnapshot(`${season}/driverstandings.json`)?.data).length; if (n) PageMotif.stat('drivers', n, `${ruPlural(n, ['пилот', 'пилота', 'пилотов'])} в сезоне ${season}`); }

  const fastDrivers = (state.standings?.season === season ? state.standings.drivers : null) ||
                      readDrivers(readSnapshot(`${season}/driverstandings.json`)?.data);
  state.driverPage = fastDrivers;
  if (fastDrivers.length) {
    renderDrivers(fastDrivers, season);
  } else {
    const grid = $('#driverGrid');
    ImageObserver.clear(grid);
    grid.innerHTML = Skeletons.cards(8);
  }
  try {
    const b = await loadSeasonBundle(season, { signal });
    if (signal?.aborted || Number($('#driverSeason').value) !== season) return;
    state.driverPage = b.drivers;
    state.pageData.drivers = { season, b };
    if (!fastDrivers.length || (fastDrivers !== b.drivers && JSON.stringify(fastDrivers) !== JSON.stringify(b.drivers))) {
      renderDrivers(b.drivers, season);
    }
  } catch {
    if (signal?.aborted) return;
    if (!$('#driverGrid .driver-card')) {
      $('#driverGrid').innerHTML = '<div class="error-box"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:8px 0 0">Не удалось загрузить пилотов сезона.</p><button class="btn secondary" style="margin-top:8px" onclick="loadDriversPage()">Повторить попытку</button></div>';
    }
  }
}

async function loadTeamsPage(...args) { const self = loadTeamsPage; await LazyMod.load(); if (loadTeamsPage === self) throw new Error("loadTeamsPage: second script missing"); return loadTeamsPage(...args); }

async function loadHistory(...args) { const self = loadHistory; await Promise.all([LazyMod.load(), ChartLib.load()]); if (loadHistory === self) throw new Error("loadHistory: second script missing"); return loadHistory(...args); }

let _currentTabAbortController = null;

async function switchTab(tab, { fromPopState = false } = {}) {
  const prevTab = state.tab;
  const dir = TAB_ORDER.indexOf(tab) - TAB_ORDER.indexOf(prevTab);
  requestAnimationFrame(() => Motion.panelRows(tab));
  setTimeout(() => Motion.reveal(tab), 700);
  setTimeout(() => Motion.reveal(tab), 2200);
  state.tab = tab;
  if (prevTab === 'home' && tab !== 'home') FeatureScreens.leaveHome();
  if (tab !== 'home') { Live.controller?.abort(); Live.prefetch?.abort(); WeekendWeather.controller?.abort(); }
  if (prevTab === 'home' && tab !== 'home') {
    stopCountdown();
    GhostLap.stop($('#nextTrack'), true);
  } else if (prevTab !== 'home' && tab === 'home' && countdownTarget !== null) {
    startCountdown(countdownTarget);
  }
  setTimeout(() => ProvBar.render(tab), 0);
  state._tabGeneration = (state._tabGeneration || 0) + 1;
  const gen = state._tabGeneration;

  if (_currentTabAbortController) {
    try { _currentTabAbortController.abort(); } catch {}
  }
  _currentTabAbortController = new AbortController();
  const tabSignal = _currentTabAbortController.signal;
  FeatureScreens.enter(tab, tabSignal);

  // The destination is interactive immediately. Only the incoming panel moves.
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === tab));
  setStatus($('#status')?.dataset.state);
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (prevTab !== tab) {
    Motion.entry?.cancel();
    if (prevTab && document.body.dataset.booted && !fromPopState) {
      Motion.enter(document.getElementById(tab), 10 * Math.sign(dir), 0, 180);
    }
  }

  if (gen === state._tabGeneration) {
    $$('#nav [data-tab], #bottomNav [data-tab], #moreSheet [data-tab]').forEach(link => {
      const selected = link.dataset.tab === tab;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    const secondaryTabs = ['circuits', 'teams', 'compare', 'my', 'history', 'news', 'strategy'];
    const isSecondary = secondaryTabs.includes(tab);
    const tabNames = { home: 'Обзор', standings: 'Турнир', calendar: 'Календарь', circuits: 'Трассы', drivers: 'Пилоты', teams: 'Команды', compare: 'Сравнение', my: 'Моё', history: 'История', news: 'Новости', strategy: 'Strategy Lab' };
    for (const id of ['#bottomMore', '#desktopMore']) $(id)?.classList.toggle('active', isSecondary);
    if (!fromPopState) syncHashWithTab(tab);
    document.title = `${tabNames[tab] || 'Обзор'} · F1 Timeline 2.0`;
    const pageH1 = $('#pageH1');
    if (pageH1) {
      pageH1.hidden = tab === 'home';
      pageH1.textContent = tab === 'home' ? '' : `${tabNames[tab] || ''} · F1 Timeline`;
    }
    const heroH1 = $('#heroTitle');
    if (heroH1) heroH1.hidden = tab !== 'home';
  }
  const tabDesc = {
    home: 'Формула‑1: отрыв лидера, обратный отсчёт до ближайшей сессии, прогноз погоды и расписание.',
    standings: 'Личный и командный зачёты Формулы‑1, гонка за очками и динамика мест по этапам.',
    calendar: 'Календарь сезона Формулы‑1 с картой этапов и временем сессий в вашем часовом поясе.',
    circuits: 'Каталог автодромов Формулы‑1: схемы, рекорды круга, история Гран-при и телеметрия.',
    drivers: 'Пилоты Формулы‑1 сезона: личные дела, радар профиля, карьера и результаты этапов.',
    teams: 'Команды Формулы‑1: логотипы, руководство, личные дела, пит-стопы и история.',
    compare: 'Сравнение двух пилотов Формулы‑1: очки, квалификации, финиши и дуэли по этапам.',
    my: 'Избранные пилоты и команды, просмотренные гонки и личная статистика.',
    history: 'Все чемпионы мира Формулы‑1 с 1950 года и итоговые таблицы любого сезона.',
    news: 'Новости Формулы-1 с указанием источников и ссылками на оригинальные публикации.',
    strategy: 'Шины, пит-стопы, позиции и гоночный темп по кругам прошедших Гран-при.'
  };
  document.querySelector('meta[name="description"]')?.setAttribute('content', tabDesc[tab] || tabDesc.home);
  NavMotion.update(true);

  if (tab === 'home') await loadHome({ signal: tabSignal });
  else if (tab === 'standings') await loadStandingsPage({ signal: tabSignal });
  else if (tab === 'calendar') await loadCalendarPage({ signal: tabSignal });
  else if (tab === 'circuits') await loadCircuitsPage();
  else if (tab === 'drivers') await loadDriversPage({ signal: tabSignal });
  else if (tab === 'teams') await loadTeamsPage({ signal: tabSignal });
  else if (tab === 'compare') await loadComparePage({ signal: tabSignal });
  else if (tab === 'my') await loadMyPage();
  else if (tab === 'history') await loadHistory({ signal: tabSignal });

  if (state._tabGeneration !== gen || state.tab !== tab) return;
}

let _lastRefreshClick = 0;
async function refreshAll() {
  const now = Date.now();
  const diff = now - _lastRefreshClick;
  if (_lastRefreshClick > 0 && diff < 30000) {
    const remaining = Math.ceil((30000 - diff) / 1000);
    toast(`Обновление ограничено: подождите ${remaining} сек. перед повторной попыткой.`);
    return;
  }
  _lastRefreshClick = now;
  setStatus('', 'СИНХРОНИЗАЦИЯ');
  try {
    await loadHome({ force: true });

    if (state.tab === 'standings') {
      await loadStandingsPage({ force: true });
    } else if (state.tab === 'calendar') {
      await loadCalendarPage({ force: true });
    } else if (state.tab === 'drivers') {
      const s = Number($('#driverSeason').value) || state.season;
      const b = await loadSeasonBundle(s, { force: true });
      state.driverPage = b.drivers;
      renderDrivers(b.drivers, s);
    } else if (state.tab === 'teams') {
      const s = Number($('#teamSeason').value) || state.season;
      const b = await loadSeasonBundle(s, { force: true });
      renderTeams(b.teams || b.constructors, b.drivers || [], s);
    } else if (state.tab === 'circuits') {
      await loadCircuitsPage();
    } else if (state.tab === 'history') {
      await loadHistory();
    }

    toast('Проверка обновлений завершена');
  } catch (err) {
    console.error('refreshAll error:', err);
    setStatus('error', 'ОШИБКА ОБНОВЛЕНИЯ');
    toast('Не удалось обновить данные. Проверьте сеть.');
  }
}

async function exportUpdatedHtmlFile(...args) { const self = exportUpdatedHtmlFile; await LazyMod.load(); if (exportUpdatedHtmlFile === self) throw new Error("exportUpdatedHtmlFile: second script missing"); return exportUpdatedHtmlFile(...args); }

function initExportModal() {
  const exportBtn = $('#exportHtmlBtn') || $('#exportBtn');
  const exportModal = $('#exportModal');
  const closeBtn = $('#exportModalClose');
  const cancelBtn = $('#exportModalCancelBtn');
  const downloadBtn = $('#exportModalDownloadBtn');

  if (!exportModal) return;

  async function openModal() {
    exportModal.style.display = 'block';
    const snap = getEmbeddedSnapshot();
    const snapCount = snap?.endpoints ? Object.keys(snap.endpoints).length : 0;
    let idbCount = 0;
    if (typeof f1IdbStore !== 'undefined' && f1IdbStore.count) {
      idbCount = await f1IdbStore.count();
    }
    const statEmbedded = $('#exportStatEmbedded');
    if (statEmbedded) statEmbedded.textContent = `${snapCount} эндпоинтов`;
    const statIdb = $('#exportStatIdb');
    if (statIdb) statIdb.textContent = `${idbCount} записей`;
    const statTotal = $('#exportStatTotal');
    if (statTotal) statTotal.textContent = `${snapCount + idbCount} эндпоинтов (оценочно)`;
  }

  function closeModal() {
    exportModal.style.display = 'none';
  }

  exportBtn?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  cancelBtn?.addEventListener('click', closeModal);
  exportModal.addEventListener('click', (e) => {
    if (e.target.id === 'exportModal') closeModal();
  });

  downloadBtn?.addEventListener('click', async () => {
    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Экспортирую…';
    try {
      await exportUpdatedHtmlFile();
      closeModal();
    } finally {
      downloadBtn.disabled = false;
      downloadBtn.textContent = 'Скачать обновлённый HTML';
    }
  });
}

function initEvents() {
  $('#nav')?.addEventListener('click', e => {
    const more = e.target.closest('#desktopMore');
    if (more) { MoreSheet.toggle(more); return; }
    const btn = e.target.closest('a[data-tab], button[data-tab]');
    if (!btn) return;
    if (btn.tagName === 'A') { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); }   // plain click: no page jump, the tab is switched in place; Ctrl/Cmd-click opens the tab address in a new window
    switchTab(btn.dataset.tab);
  });

  $$('[data-go]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.go)));

  $('#refreshBtn')?.addEventListener('click', refreshAll);
  initExportModal();
  $('#themeBtn')?.addEventListener('click', () => {
    if (!Motion.reduced()) { document.documentElement.classList.add('theme-fade'); setTimeout(() => document.documentElement.classList.remove('theme-fade'), 500); }
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? '' : 'light';
    document.documentElement.setAttribute('data-theme', current);
    safeStorage.set('f1theme', current || 'dark');
    safeStorage.set('f1tl:theme', current || 'dark');
    setTimeout(() => Accent.apply(), 0);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', current === 'light' ? '#f4f6f9' : '#08090b');
    updateChartsTheme();
  });
  const savedTheme = safeStorage.get('f1theme') || safeStorage.get('f1tl:theme');
  const sysLight = window.matchMedia && !navigator.webdriver ? window.matchMedia('(prefers-color-scheme: light)') : null;
  const applyTheme = light => {
    document.documentElement.setAttribute('data-theme', light ? 'light' : '');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f6f9' : '#08090b');
  };
  if (savedTheme === 'light' || (!savedTheme && sysLight?.matches)) applyTheme(true);
  // no choice of their own: the page follows the system setting when it changes
  sysLight?.addEventListener?.('change', e => { if (!safeStorage.get('f1theme') && !safeStorage.get('f1tl:theme')) { applyTheme(e.matches); setTimeout(() => Accent.apply(), 0); updateChartsTheme(); } });
  try {
    const savedSeasons = JSON.parse(safeStorage.get('f1tl:seasons') || 'null');
    if (savedSeasons && typeof savedSeasons === 'object') {
      Object.keys(savedSeasons).forEach(k => {
        const v = Number(savedSeasons[k]);
        if (v >= 1950 && v <= CURRENT_SEASON) state.seasons[k] = v;
      });
    }
  } catch {}

  $('#standingsSeason')?.addEventListener('change', () => loadStandingsPage());
  $('#calendarSeason')?.addEventListener('change', () => loadCalendarPage({ signal: _currentTabAbortController?.signal }));
  $('#weekendCalendarLink').addEventListener('click', async e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const { season, round } = e.currentTarget.dataset;
    if (season) $('#calendarSeason').value = season;
    applyCalendarFilter('ALL');
    await switchTab('calendar');
    if (state.tab !== 'calendar' || $('#calendarSeason').value !== season) return;
    const card = $$('#calendarList .race-card').find(el => el.dataset.race === round);
    if (!card) return;
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: 'center' });
  });

  $('#circuitSearch')?.addEventListener('input', renderCircuitCatalog);
  $('#circuitSeasonFilter')?.addEventListener('change', renderCircuitCatalog);
  $('#circuitCountryFilter')?.addEventListener('change', renderCircuitCatalog);

  $('#driverSearch')?.addEventListener('input', () => renderDrivers(state.driverPage || [], pageSeason('drivers')));
  $('#driverSeason')?.addEventListener('change', loadDriversPage);

  $('#teamSeason')?.addEventListener('change', loadTeamsPage);

  $('#historySeason')?.addEventListener('change', () => loadHistory());

  $('#compareSeason')?.addEventListener('change', () => loadComparePage());
  $('#compareA')?.addEventListener('change', () => renderComparison());
  $('#compareB')?.addEventListener('change', () => renderComparison());
  $('#mySeason')?.addEventListener('change', () => loadMyPage({ stats: false }));
  $('#compareSwap')?.addEventListener('click', () => {
    const a = $('#compareA').value;
    $('#compareA').value = $('#compareB').value;
    $('#compareB').value = a;
    renderComparison();
  });
  $('#calendarIcs')?.addEventListener('click', () => exportCalendarIcs());
  InputMode.init();
  ToTop.init();
  SwipeHint.init();
  InfoTip.init();
  initCalendarActions();
  CalendarSub.init();
  AppBadge.init();
  TabSwipe.init();
  SheetSwipe.init();
  PhotoFlight.init();
  SeasonMap.bindControls();
  const track = $('#homeScene .scene-track');
  const mobileLayout = matchMedia('(max-width: 860px)');
  const placeTrack = () => (mobileLayout.matches ? $('#mobileTrack') : $('#homeScene')).append(track);
  placeTrack();
  mobileLayout.addEventListener('change', placeTrack);
  syncHomeSpoilers();
  $('#spoilerFree').addEventListener('change', e => {
    safeStorage.set('f1tl:spoilerFree', e.target.checked ? '1' : '0');
    syncHomeSpoilers();
  });

  $('#modalClose')?.addEventListener('click', closeModal);
  $('#modal')?.addEventListener('click', e => {
    if (e.target.id === 'modal') closeModal();
  });

  document.addEventListener('click', e => {
    const fav = e.target.closest('.fav-btn');
    if (fav) {
      e.stopPropagation();
      const on = Favs.toggle(fav.dataset.fav, fav.dataset.id);
      toast(on ? 'Добавлено в избранное' : 'Убрано из избранного');
      return;
    }
    const watch = e.target.closest('[data-watch]');
    if (watch) {
      e.stopPropagation();
      const on = Watch.toggle(watch.dataset.watch);
      if (on && watch.closest('.spoiler-gate')) $('#lastRace [data-race]')?.focus();
      toast(on ? 'Гонка отмечена как просмотренная' : 'Отметка снята');
      return;
    }
    const c = e.target.closest('[data-circuit]');
    const t = e.target.closest('[data-team]');
    const d = e.target.closest('[data-driver]');
    const r = e.target.closest('[data-race]');

    if (c) {
      showCircuit(c.dataset.circuit);
    } else if (r) {
      showRace(r.dataset.race, Number(r.dataset.season) || state.season);
    } else if (d) {
      showDriver(d.dataset.driver, Number(d.dataset.season) || state.season);
    } else if (t) {
      showTeam(t.dataset.team, Number(t.dataset.season) || state.season);
    }
  });

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, select, textarea')) return;

    const modalOpen = $('#modal')?.classList.contains('open');
    if (e.key === 'Escape' && modalOpen) {
      closeModal();
      return;
    }
    if (modalOpen) return; // Prevent tab switching when dialog is open

    const tabMap = {
      '1': 'home',
      '2': 'standings',
      '3': 'calendar',
      '4': 'circuits',
      '5': 'drivers',
      '6': 'teams',
      '7': 'compare',
      '8': 'my',
      '9': 'history'
    };

    if (tabMap[e.key]) switchTab(tabMap[e.key]);
    if (e.key.toLowerCase() === 't') $('#themeBtn')?.click();

    const target = e.target.closest?.('[role="button"], [data-race], [data-driver], [data-team], [data-circuit]');
    if (target && !e.target.closest('.fav-btn') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      if (typeof target.click === 'function') target.click();
    }
  });

  window.addEventListener('offline', () => setStatus('offline', 'OFFLINE'));
  window.addEventListener('online', () => {
    setStatus('', 'СИНХРОНИЗАЦИЯ');
    refreshAll();
  });
}

function initFileProtocolNotice() {
  if (!IS_FILE_PROTOCOL) return;
  const banner = document.getElementById('fileProtocolNotice');
  if (!banner) return;
  banner.style.display = 'flex';
  const closeBtn = banner.querySelector('.banner-close-btn');
  if (closeBtn) {
    closeBtn.onclick = () => {
      banner.style.display = 'none';
    };
  }
}





const DRIVER_CANONICAL_MAP = {
  'max_verstappen': 'verstappen',
  'verstappen': 'verstappen',
  'arvid_lindblad': 'lindblad',
  'lindblad': 'lindblad',
  'kevin_magnussen': 'magnussen',
  'magnussen': 'magnussen',
  'kimi_antonelli': 'antonelli',
  'andrea_kimi_antonelli': 'antonelli',
  'carlos_sainz': 'sainz',
  'sainz': 'sainz',
  'charles_leclerc': 'leclerc',
  'leclerc': 'leclerc',
  'lewis_hamilton': 'hamilton',
  'hamilton': 'hamilton',
  'george_russell': 'russell',
  'russell': 'russell',
  'lando_norris': 'norris',
  'norris': 'norris',
  'oscar_piastri': 'piastri',
  'piastri': 'piastri',
  'fernando_alonso': 'alonso',
  'alonso': 'alonso',
  'lance_stroll': 'stroll',
  'stroll': 'stroll',
  'esteban_ocon': 'ocon',
  'ocon': 'ocon',
  'pierre_gasly': 'gasly',
  'gasly': 'gasly',
  'alexander_albon': 'albon',
  'albon': 'albon',
  'yuki_tsunoda': 'tsunoda',
  'tsunoda': 'tsunoda',
  'nico_hulkenberg': 'hulkenberg',
  'hulkenberg': 'hulkenberg',
  'liam_lawson': 'lawson',
  'lawson': 'lawson',
  'franco_colapinto': 'colapinto',
  'colapinto': 'colapinto',
  'oliver_bearman': 'bearman',
  'bearman': 'bearman',
  'isack_hadjar': 'hadjar',
  'hadjar': 'hadjar',
  'gabriel_bortoleto': 'bortoleto',
  'bortoleto': 'bortoleto',
  'jack_doohan': 'doohan',
  'doohan': 'doohan',
  'valtteri_bottas': 'bottas',
  'bottas': 'bottas',
  'guanyu_zhou': 'zhou',
  'zhou': 'zhou',
  'logan_sargeant': 'sargeant',
  'sargeant': 'sargeant',
  'daniel_ricciardo': 'ricciardo',
  'ricciardo': 'ricciardo',
  'sergio_perez': 'perez',
  'perez': 'perez',
  'romain_grosjean': 'grosjean',
  'grosjean': 'grosjean',
  'nicholas_latifi': 'latifi',
  'latifi': 'latifi',
  'daniil_kvyat': 'kvyat',
  'kvyat': 'kvyat',
  'mick_schumacher': 'mick_schumacher',
  'nyck_de_vries': 'de_vries',
  'de_vries': 'de_vries',
  'robert_kubica': 'kubica',
  'kubica': 'kubica',
  'nikita_mazepin': 'mazepin',
  'mazepin': 'mazepin',
  'kimi_raikkonen': 'raikkonen',
  'raikkonen': 'raikkonen',
  'sebastian_vettel': 'vettel',
  'vettel': 'vettel',
  'antonio_giovinazzi': 'giovinazzi',
  'giovinazzi': 'giovinazzi',
  'marcus_ericsson': 'ericsson',
  'ericsson': 'ericsson',
  'sergey_sirotkin': 'sirotkin',
  'sirotkin': 'sirotkin',
  'stoffel_vandoorne': 'vandoorne',
  'vandoorne': 'vandoorne'
};

function normalizeDriverId(id) {
  if (!id) return '';
  const clean = String(id).trim().toLowerCase();
  return DRIVER_CANONICAL_MAP[clean] || clean;
}

function buildDriverCareerProgression(snapshot) {
  const seasons = [];
  for (let y = CONFIG.seasonStart; y <= CURRENT_SEASON; y++) seasons.push(y);
  const careerMap = {};

  seasons.forEach(season => {
    const key = `${season}/driverstandings.json`;
    const payload = snapshot?.endpoints?.[key] || readCache(key, { allowStale: true })?.data;
    const standings = readDrivers(payload);
    standings.forEach(d => {
      const rawId = d.Driver?.driverId || '';
      const canonId = normalizeDriverId(rawId);
      if (!canonId) return;

      if (!careerMap[canonId]) careerMap[canonId] = {};
      careerMap[canonId][season] = {
        season,
        pos: Number(d.position) || null,
        pts: parseFloat(d.points) || 0,
        wins: Number(d.wins) || 0,
        team: d.Constructors?.[0]?.name || ''
      };
    });
  });

  const progression = {};
  Object.entries(careerMap).forEach(([driverId, seasonMap]) => {
    const activeYears = Object.keys(seasonMap).map(Number).sort((a, b) => a - b);
    if (!activeYears.length) return;
    const firstYear = activeYears[0];
    const lastYear = activeYears[activeYears.length - 1];

    const history = [];
    for (let y = firstYear; y <= lastYear; y++) {
      if (seasonMap[y]) {
        history.push(seasonMap[y]);
      } else {
        history.push({
          season: y,
          pos: null,
          pts: null,
          wins: null,
          team: 'Sabbatical',
          note: 'NO F1 SEASON'
        });
      }
    }

    progression[driverId] = history;
    if (driverId === 'verstappen') progression['max_verstappen'] = history;
    if (driverId === 'lindblad') progression['arvid_lindblad'] = history;
    if (driverId === 'magnussen') progression['kevin_magnussen'] = history;
    if (driverId === 'antonelli') progression['kimi_antonelli'] = history;
    if (driverId === 'antonelli') progression['andrea_kimi_antonelli'] = history;
  });

  if (typeof DRIVER_CANONICAL_MAP !== 'undefined') {
    Object.entries(DRIVER_CANONICAL_MAP).forEach(([alias, canon]) => {
      if (progression[canon] && !progression[alias]) {
        progression[alias] = progression[canon];
      } else if (progression[alias] && !progression[canon]) {
        progression[canon] = progression[alias];
      }
    });
  }

  return progression;
}

const DRIVER_CAREER_PROGRESSION = buildDriverCareerProgression(getEmbeddedSnapshot());


function prewarmSnapshotBundles() {
  try {
    getEmbeddedSnapshot();
    [2024, 2025, 2023].forEach(y => {
      if (!readCache(`bundle:${y}`, { allowStale: true })?.data) {
        const sS = readSnapshot(`${y}/driverstandings.json`);
        const sC = readSnapshot(`${y}/constructorstandings.json`);
        const sR = readSnapshot(`${y}.json`);
        if (sS?.data && sC?.data && sR?.data) {
          writeCache(`bundle:${y}`, {
            season: y,
            editions: { drivers: standingsEdition(sS.data, sS.source), teams: standingsEdition(sC.data, sC.source) },
            drivers: readDrivers(sS.data),
            teams: readTeams(sC.data),
            races: readRaces(sR.data)
          });
        }
      }
    });
  } catch(e) {}
}












async function loadLapPositions(...args) { const self = loadLapPositions; await LazyMod.load(); if (loadLapPositions === self) throw new Error("loadLapPositions: second script missing"); return loadLapPositions(...args); }
if (typeof window !== 'undefined') window.loadLapPositions = loadLapPositions;









// «Сравнить с…» из личного дела: окно закрывается, «Сравнение» открывается с этим пилотом и напарником

async function loadComparePage(...args) { const self = loadComparePage; await Promise.all([LazyMod.load(), ChartLib.load()]); if (loadComparePage === self) throw new Error("loadComparePage: second script missing"); return loadComparePage(...args); }

async function renderComparison(...args) { const self = renderComparison; await LazyMod.load(); if (renderComparison === self) throw new Error("renderComparison: second script missing"); return renderComparison(...args); }




async function exportCalendarIcs(...args) { const self = exportCalendarIcs; await LazyMod.load(); if (exportCalendarIcs === self) throw new Error("exportCalendarIcs: second script missing"); return exportCalendarIcs(...args); }

// Where the numbers on each tab come from. The text is static on purpose (it names the services the tab really calls);
// the dot and the date come from the last service check and from the embedded snapshot, never invented.
const ProvBar = {
  LINES: {
    home: 'Отрыв лидера, последняя и следующая гонка: <b>Jolpica F1</b>. Погода на уикенд: <b>Open-Meteo</b> (прогноз только на 15 дней вперёд). Данные завершённых сессий: <b>OpenF1</b>.',
    standings: 'Личный и командный зачёты, динамика мест по этапам: <b>Jolpica F1</b>. Пересчёт идёт по результатам этапов.',
    calendar: 'Календарь и результаты этапов: <b>Jolpica F1</b>. Прогноз погоды: <b>Open-Meteo</b>. Время сессий показано в вашем часовом поясе.',
    circuits: 'Результаты и история Гран-при: <b>Jolpica F1</b>. Для трасс с 2023 года контуры, направление, границы секторов, перепад высот и зоны DRS измерены по телеметрии <b>OpenF1</b> на лучшем круге квалификации (зоны DRS по данным 2025 года: с 2026 года DRS не применяется). Рекорды круга и описания трасс записаны в сайт как справочные данные. Семь архивных контуров без телеметрии: <a href="https://github.com/bacinger/f1-circuits">Tomislav Bacinger · f1-circuits</a> (MIT). Для них не измерены высоты и границы секторов.',
    drivers: 'Результаты, очки и карьера: <b>Jolpica F1</b>. Фото пилотов: <b>OpenF1</b> и <b>Wikipedia</b>. Радар профиля считается из результатов этапов.',
    teams: 'Результаты и пит-стопы: <b>Jolpica F1</b>. Руководство команд: <b>Wikipedia</b> (инфобокс). Логотипы: <b>formula1.com</b>. Нет поля в источнике: «Нет данных».',
    compare: 'Очки, квалификации и финиши двух пилотов: <b>Jolpica F1</b>. Сравнение считается из результатов этапов, оценок и прогнозов нет.',
    my: 'Прогнозы, избранное и отметки просмотренных гонок хранятся в этом браузере. Расписание и классификации: <b>Jolpica F1</b>.',
    history: 'Чемпионы мира и итоговые таблицы с 1950 года: <b>Jolpica F1</b> (архив Ergast). Источники отдельных исторических событий указаны в подборке.',
    strategy: 'Шины, темп и позиции: <b>OpenF1</b>. Классификация и доступные времена остановок и кругов: <b>Jolpica F1</b>. Покрытие указано для каждой гонки.'
  },
  freshness() {
    let snap = '';
    try {
      const g = getEmbeddedSnapshot()?._metadata?.generatedAt;
      if (g) snap = fmtDate(new Date(g).getTime());
    } catch {}
    const j = Health.state?.jolpica;
    const time = j?.ts ? new Date(j.ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : '';
    if (!j) return { level: 'unknown', short: 'проверка сети…', text: `Проверка сети… Встроенный снимок${snap ? ` от ${snap}` : ''}.` };
    if (!j.ok) return { level: 'down', short: `источник недоступен, данные из снимка${snap ? ` от ${snap}` : ''}`, text: `Jolpica недоступна (проверка в ${time}): показаны данные из встроенного снимка${snap ? ` от ${snap}` : ''}, они могли устареть.` };
    return { level: Health.level('jolpica'), short: `проверено в ${time}`, text: `Источник доступен (проверка в ${time}). Встроенный снимок${snap ? ` от ${snap}` : ''} нужен для работы без сети.` };
  },
  render(tab) {
    try {
      const info = document.getElementById('editionLog');
      if (!info) return;
      const panel = document.getElementById(tab);
      const names = {nextEdition:'Календарь', heroEdition:'Лидер', fightEdition:'Борьба за титул',
        lastRaceEdition:'Последняя гонка', calendarEdition:'Календарь'};
      const log = new Map();
      for (const row of panel?.querySelectorAll('.standing-asof:not(:empty)') || []) {
        const name = names[row.id] || (row.dataset.asof?.endsWith('teams') ? 'Команды' : 'Пилоты');
        const txt = row.title ? row.textContent + ' (' + row.title.split(': ').slice(1).join(': ') + ')' : row.textContent;
        log.set(txt, [...(log.get(txt) || []), name]);
      }
      info.innerHTML = (this.LINES[tab] || '') + Array.from(log, ([txt,names]) =>
        '<div>' + esc(names.join(', ') + ': ' + txt) + '</div>').join('');
    } catch {}
  }
};

// Keep detailed provenance and secondary links within one keyboard-accessible disclosure.
{
  const allNews = document.querySelector('#homeNewsBlock [data-feature-link="news"]');
  if (allNews) allNews.textContent = 'Все новости';
  const foot = document.querySelector('footer');
  const help = document.createElement('details');
  help.className = 'source-tools';
  help.innerHTML = '<summary>Данные и помощь</summary><div id="editionLog"></div>';
  const links = document.querySelector('.feature-brief .feature-links');
  if (links) help.append(links);
  const old = foot.firstElementChild;
  if (old) help.append(old);
  const credit = document.createElement('p');
  credit.innerHTML = 'Архивные фото, кадрирование в карточках: <a href="https://commons.wikimedia.org/wiki/File:MJXKPW_240117_SF_F1_FVasseur_Red_PR_AN_076161-1920x0_YRHUGH_%28close-up%29.jpg">Вассёр, 2024 · Race Service for Ferrari Spa / Danyele</a> и <a href="https://commons.wikimedia.org/wiki/File:2025_Japan_GP_-_Aston_Martin_-_Fernando_Alonso_-_FP1.jpg">Aston Martin, 2025 · Liauzh</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.';
  help.append(credit);
  foot.append(help);
  help.addEventListener('toggle', () => { if (help.open) ProvBar.render(state.tab); });
  new MutationObserver(() => { if (help.open) ProvBar.render(state.tab); })
    .observe(document.getElementById('main'), {subtree:true, childList:true});
}

const PWA = {
  reg: null,
  asked: false,
  init() {
    if (!SITE) return;
    try {
      // ссылка встаёт в общий ряд ссылок подвала (без точки-разделителя: на телефоне ряд переносится)
      const foot = document.querySelector('footer .footer-links') || document.querySelector('footer div > div');
      if (foot && !foot.querySelector('.offline-dl')) foot.insertAdjacentHTML('beforeend', `<a class="offline-dl" href="${SITE.base}f1_timeline.html" download>Скачать офлайн-версию (один файл)</a>`);
    } catch {}
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(SITE.base + 'sw.js', { scope: SITE.base }).then(reg => {
        this.reg = reg;
        if (reg.waiting && navigator.serviceWorker.controller) this.offerUpdate();
        reg.addEventListener('updatefound', () => {
          const fresh = reg.installing;
          if (fresh) fresh.addEventListener('statechange', () => { if (fresh.state === 'installed' && navigator.serviceWorker.controller) this.offerUpdate(); });
        });
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
      }).catch(e => console.warn('service worker', e));
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (this.asked) { this.asked = false; location.reload(); } });
    }
    setTimeout(() => this.iosHint(), 4000);
  },
  bar(id, html) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.className = 'pwa-bar';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    return el;
  },
  offerUpdate() {
    const el = this.bar('pwaUpdate', '<span>Доступна новая версия сайта.</span><button class="btn sm" type="button" data-act="go">Обновить</button><button class="btn secondary sm" type="button" data-act="x" aria-label="Скрыть">Позже</button>');
    el.onclick = e => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'go') { this.asked = true; (this.reg && this.reg.waiting) ? this.reg.waiting.postMessage('skipWaiting') : location.reload(); }
      if (act) el.remove();
    };
  },
  isStandalone() { return Boolean(navigator.standalone) || matchMedia('(display-mode: standalone)').matches; },
  iosHint() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!ios || this.isStandalone() || safeStorage.get('f1:pwaHint')) return;
    const el = this.bar('pwaHint', '<span><b>Как приложение на iPhone:</b> в Safari нажмите «Поделиться», затем «На экран „Домой“». Сайт будет открываться с иконки и работать без сети.</span><button class="btn sm" type="button" data-act="x">Понятно</button>');
    el.onclick = e => { if (e.target.closest('[data-act]')) { safeStorage.set('f1:pwaHint', '1'); el.remove(); } };
  }
};

const TAB_ORDER = ['home', 'standings', 'calendar', 'circuits', 'drivers', 'teams', 'compare', 'my', 'history', 'news', 'strategy'];

function syncHashWithTab(tab) {
  if (SITE) {
    const path = SITE.base + (tab === 'home' ? '' : tab + '/');
    const keepHash = Deep.RX.test(location.hash) ? location.hash : '';
    if (location.pathname !== path || (location.hash && !keepHash)) {
      const overlay = document.getElementById('modal')?.classList.contains('open') || document.getElementById('searchDialog')?.classList.contains('open');
      try { if (overlay || !document.body?.dataset.booted) history.replaceState(history.state, '', path + location.search + keepHash); else history.pushState({ tab }, '', path); } catch {}
    }
    return;
  }
  const hash = tab === 'home' ? '' : `#${tab}`;
  if (location.hash !== hash) {
    // a tab opened by the user is a real history step (Back returns to the previous tab); while a window or search is open the entry is only replaced so their own history logic stays intact
    const overlay = document.getElementById('modal')?.classList.contains('open') || document.getElementById('searchDialog')?.classList.contains('open');
    const url = hash || location.pathname + location.search;
    try { if (overlay || !document.body?.dataset.booted) history.replaceState(history.state, '', url); else history.pushState({ tab }, '', url); } catch {}
  }
}

function tabFromHash() {
  const tab = location.hash.replace('#', '');
  if (TAB_ORDER.includes(tab)) return tab;
  if (SITE) {
    const seg = location.pathname.slice(SITE.base.length).split('/')[0];
    if (TAB_ORDER.includes(seg)) return seg;
  }
  return null;
}

const DRIVER_SEARCH_RU = {
  albon: 'Александр Албон', alonso: 'Фернандо Алонсо', antonelli: 'Кими Антонелли',
  bearman: 'Оливер Берман', bortoleto: 'Габриэл Бортолето Габриэль Бортолето',
  bottas: 'Валттери Боттас', camara: 'Рафаэл Камара Рафаэль Камара',
  colapinto: 'Франко Колапинто', gasly: 'Пьер Гасли', hadjar: 'Исак Хаджар',
  hamilton: 'Льюис Хэмилтон Льюис Хемилтон', hirakawa: 'Рё Хиракава',
  hulkenberg: 'Нико Хюлькенберг', lawson: 'Лиам Лоусон', leclerc: 'Шарль Леклер',
  lindblad: 'Арвид Линдблад', norris: 'Ландо Норрис', ocon: 'Эстебан Окон',
  perez: 'Серхио Перес', piastri: 'Оскар Пиастри', russell: 'Джордж Расселл Джордж Рассел',
  sainz: 'Карлос Сайнс', stroll: 'Лэнс Стролл Ланс Стролл',
  tsunoda: 'Юки Цунода', max_verstappen: 'Макс Ферстаппен Макс Верстаппен'
};

function normalizeSearch(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}

function buildSearchIndex() {
  const items = [];
  const seen = new Set();
  const push = item => {
    if (seen.has(item.key)) return;
    seen.add(item.key);
    item.searchText = normalizeSearch(`${item.title} ${item.sub} ${item.alias || ''}`);
    items.push(item);
  };
  (state.standings?.drivers || []).forEach(d => push({
    key: `d:${d.Driver.driverId}`, kind: 'Пилот', title: driverName(d.Driver),
    sub: `${d.Constructors?.[0]?.name || ''} · P${d.position} · ${fmtNum(d.points)} очк.`,
    alias: DRIVER_SEARCH_RU[d.Driver.driverId],
    open: () => showDriver(d.Driver.driverId, state.season)
  }));
  (state.standings?.teams || []).forEach(t => push({
    key: `t:${t.Constructor.constructorId}`, kind: 'Команда', title: t.Constructor.name,
    sub: `P${t.position} · ${fmtNum(t.points)} очк.`,
    open: () => showTeam(t.Constructor.constructorId, state.season)
  }));
  (state.calendar || []).forEach(r => push({
    key: `r:${r.round}`, kind: 'Гран-при', title: r.raceName,
    sub: `Раунд ${r.round} · ${r.Circuit?.Location?.locality || ''} · ${fmtSchedule(r)}`,
    open: () => showRace(r.round, Number(r.season) || state.season)
  }));
  Object.entries(TRACK_REGISTRY).forEach(([id, t]) => push({
    key: `c:${id}`, kind: 'Трасса', title: t.name, sub: `${t.locality || ''}, ${t.country || ''}`,
    open: () => showCircuit(id)
  }));
  TAB_ORDER.forEach(tab => {
    const btn = $(`#nav :is(button,a)[data-tab="${tab}"], #moreSheet a[data-tab="${tab}"]`);
    if (btn) push({ key: `p:${tab}`, kind: 'Раздел', title: btn.textContent.replace(/\[\d\]/, '').trim(), sub: 'Перейти в раздел', open: () => switchTab(tab) });
  });
  return items;
}

let searchReturnFocus, searchAfterBack;

function openSearch() {
  const dlg = $('#searchDialog');
  if (!dlg || dlg.classList.contains('open') || searchAfterBack) return;
  MoreSheet.close();
  searchReturnFocus = document.activeElement;
  dlg.classList.add('open');
  dlg.setAttribute('aria-hidden', 'false');
  const input = $('#searchInput');
  input.value = '';
  state._searchIndex = buildSearchIndex();
  renderSearchResults('');
  input.focus();
  history.pushState({ overlay: 'search' }, '');
}

function closeSearch(fromPopState = false, onClose = null) {
  const dlg = $('#searchDialog');
  if (!dlg?.classList.contains('open')) return;
  const trigger = searchReturnFocus;
  searchReturnFocus = null;
  if (dlg.contains(document.activeElement)) document.activeElement.blur();
  dlg.classList.remove('open');
  dlg.setAttribute('aria-hidden', 'true');
  const finish = () => {
    (trigger?.getClientRects().length && trigger !== document.body ? trigger : $('#searchBtn'))?.focus({ preventScroll: true });
    onClose?.();
  };
  if (!fromPopState && history.state?.overlay === 'search') {
    searchAfterBack = finish;
    history.back();
  } else if (fromPopState) {
    setTimeout(finish, 0);
  } else finish();
}

function renderSearchResults(q) {
  const box = $('#searchResults');
  const query = normalizeSearch(q);
  const list = [];
  for (const item of state._searchIndex || []) {
    if (item.searchText.includes(query)) list.push(item);
    if (list.length === 30) break;
  }
  state._searchActive = 0;
  box.innerHTML = list.length ? list.map((x, i) => `
    <button class="search-item ${i === 0 ? 'active' : ''}" data-idx="${i}">
      <span class="search-kind">${esc(x.kind)}</span>
      <span class="search-text"><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span>
    </button>`).join('') : '<div class="empty">Ничего не найдено</div>';
  state._searchList = list;
}

function pickSearchResult(idx) {
  const item = state._searchList?.[idx];
  if (!item) return;
  closeSearch(false, item.open);
}

function initNavigation() {
  $('#searchBtn')?.addEventListener('click', openSearch);
  $('#searchDialog')?.addEventListener('click', e => { if (e.target.id === 'searchDialog') closeSearch(); });
  $('#searchDialog')?.addEventListener('keydown', e => overlayKeydown(e, e.currentTarget, closeSearch));
  $('#searchResults')?.addEventListener('click', e => {
    const item = e.target.closest('.search-item');
    if (item) pickSearchResult(Number(item.dataset.idx));
  });
  $('#searchInput')?.addEventListener('input', e => renderSearchResults(e.target.value));
  $('#searchInput')?.addEventListener('keydown', e => {
    const items = $$('#searchResults .search-item');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      state._searchActive = Math.max(0, Math.min(items.length - 1, (state._searchActive || 0) + (e.key === 'ArrowDown' ? 1 : -1)));
      items.forEach((it, i) => it.classList.toggle('active', i === state._searchActive));
      items[state._searchActive]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pickSearchResult(state._searchActive || 0);
    }
  });
  document.addEventListener('keydown', e => {
    const typing = e.target.matches?.('input, select, textarea');
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
      e.preventDefault();
      openSearch();
    }
  });

  $('#bottomNav')?.addEventListener('click', e => {
    const btn = e.target.closest('a[data-tab], button');
    if (!btn) return;
    if (btn.tagName === 'A') { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); }
    if (btn.dataset.tab) switchTab(btn.dataset.tab);
    else if (btn.id === 'bottomMore') MoreSheet.toggle(btn);
    else if (btn.id === 'bottomSearch') openSearch();
  });
  $('#moreSheet')?.addEventListener('click', e => {
    const btn = e.target.closest('a[data-tab], button[data-tab]');
    if (btn && btn.tagName === 'A') { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); }
    if (btn) switchTab(btn.dataset.tab);
    MoreSheet.close();
  });
  MoreSheet.init();

  window.addEventListener('popstate', () => {
    if (searchAfterBack) {
      const finish = searchAfterBack;
      searchAfterBack = null;
      setTimeout(finish, 0);
      return;
    }
    if (window._modalBackPending) {
      window._modalBackPending = false;
      restoreModalHistoryScrollMode();
      if (window._modalPushAfterBack) {
        window._modalPushAfterBack = false;
        if ($('#modal')?.classList.contains('open')) pushModalHistoryEntry();
      }
      return;
    }
    if ($('#searchDialog')?.classList.contains('open')) closeSearch(true);
    if ($('#modal')?.classList.contains('open')) closeModal({ fromPopState: true });
    const tab = tabFromHash() || 'home';
    if (tab !== state.tab) switchTab(tab, { fromPopState: true });
  });
}

const Health = {
  services: {
    jolpica: { label: 'Jolpica F1', what: 'результаты, зачёты, календарь' },
    openf1: { label: 'OpenF1', what: 'шины, позиции, телеметрия, флаги' },
    meteo: { label: 'Open-Meteo', what: 'прогноз погоды', probe: 'https://api.open-meteo.com/v1/forecast?latitude=0&longitude=0&current=temperature_2m' }
  },
  state: {},
  mark(name, ok, info = {}) {
    const old = this.state[name] || {};
    const ts = Date.now();
    this.state[name] = { ...old, ok, ts, lastSuccessAt: ok && info.data !== false ? ts : old.lastSuccessAt, ms: info.ms ?? old.ms ?? null, error: ok ? null : String(info.error || 'нет ответа') };
    this.paint();
  },
  recordData(name, ts) {
    this.state[name].lastSuccessAt = ts;
    this.paint();
  },
  pending(name, delta) {
    const old = this.state[name] || {};
    this.state[name] = { ...old, pending: Math.max(0, (old.pending || 0) + delta) };
    this.paint();
  },
  async check(name, background = false, signal) {
    const options = { background, signal };
    try {
      if (name === 'jolpica') await request('seasons.json?limit=1', { ...options, force: true, retries: 0 });
      else if (name === 'openf1') {
        const slot = Live.find();
        if (background && slot && Date.now() >= slot.start && Date.now() < slot.end) return;
        await openF1GetResult('sessions?session_key=latest', { ...options, fresh: true });
      }
      else {
        const data = await DataGateway.network(name, this.services[name].probe, { ...options, timeout: 8000, retries: 0 });
        if (data?.current) this.recordData(name, Date.now());
      }
    } catch { /* The gateway reports provider failures. */ }
  },
  async checkAll({ background = false } = {}) {
    if (document.hidden || navigator.onLine === false || this.controller) return;
    const controller = new AbortController();
    this.controller = controller;
    try {
      const due = name => !background || Date.now() - (this.state[name]?.ts || 0) >= 5 * 60000;
      await Promise.all(Object.keys(this.services).filter(due).map(name => this.check(name, background, controller.signal)));
    } finally {
      this.controller = null;
      if ($('#healthPop')?.classList.contains('open')) this.render();
    }
  },
  level(name) {
    const s = this.state[name];
    if (navigator.onLine === false || s?.ok === false) return 'down';
    if (!s?.ok) return 'unknown';
    return s.ms > 2500 ? 'slow' : 'ok';
  },
  paint() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = null;
      $$('#healthDots i').forEach(i => { i.dataset.level = this.level(i.dataset.svc); });
      try { ProvBar.render(state.tab || 'home'); } catch {}
    });
  },
  render() {
    const box = $('#healthPop');
    if (!box) return;
    const rows = Object.entries(this.services).map(([name, svc]) => {
      const s = this.state[name];
      const level = this.level(name);
      const text = navigator.onLine === false ? 'Офлайн' : s?.pending ? 'Обновляется' : s?.ok === false
        ? `Источник временно недоступен (${s.error})`
        : s?.ok ? `Доступен${s.ms ? ` · ответ ${s.ms} мс` : ''}` : 'Ещё не проверялся';
      const last = s?.lastSuccessAt ? new Date(s.lastSuccessAt).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }) : null;
      return `<div class="health-row"><i class="health-dot" data-level="${level}"></i><div><b>${svc.label}</b><small>${svc.what}</small></div><span class="health-text" data-level="${level}">${esc(text)}${last ? `<br>Последний успешный ответ: ${esc(last)}` : ''}</span></div>`;
    }).join('');
    box.innerHTML = `
      <div class="health-head">Состояние источников данных</div>
      ${rows}
      <p class="health-note">При сбоях используются последние сохранённые данные, если они доступны. Открытый доступ OpenF1 обновляется после сессии.</p>
      <button class="btn secondary sm" id="healthRecheck"${navigator.onLine === false ? ' disabled' : ''}>Проверить сейчас</button>`;
    $('#healthRecheck')?.addEventListener('click', async event => {
      event.stopPropagation();
      event.target.disabled = true;
      event.target.textContent = 'Проверяем…';
      await this.checkAll();
    });
  },
  toggle(force) {
    const box = $('#healthPop');
    if (!box) return;
    const open = force ?? !box.classList.contains('open');
    box.classList.toggle('open', open);
    if (open) this.render();
  },
  init() {
    $('#status')?.addEventListener('click', event => { event.stopPropagation(); this.toggle(); });
    document.addEventListener('click', event => { if (!event.target.closest('#healthPop, #status')) this.toggle(false); });
    const run = () => this.checkAll({ background: true });
    if (!navigator.webdriver) setInterval(run, 10 * 60000);
    window.addEventListener('online', () => { this.paint(); run(); });
    window.addEventListener('offline', () => { this.controller?.abort(); this.paint(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.controller?.abort();
      else if (!navigator.webdriver) run();
    });
  }
};

const Favs = {
  key: 'f1tl:favs',
  read() {
    let f = {};
    try { f = JSON.parse(safeStorage.get(this.key) || '{}') || {}; } catch {}
    ['driver', 'team'].forEach(k => {
      const v = f[k];
      f[k] = Array.isArray(v) ? v.filter(Boolean) : (v ? [v] : []);
    });
    return f;
  },
  list(kind) { return this.read()[kind] || []; },
  has(kind, id) { return Boolean(id) && this.list(kind).includes(id); },
  toggle(kind, id) {
    const f = this.read();
    const list = f[kind] || [];
    const on = !list.includes(id);
    f[kind] = on ? [...list, id] : list.filter(x => x !== id);
    try { safeStorage.set(this.key, JSON.stringify(f)); } catch {}
    document.documentElement.classList.toggle('has-favs', Boolean(f.driver.length || f.team.length));
    this.apply();
    Accent.apply();
    if (on && !Motion.reduced()) $$(`.fav-btn[data-fav="${kind}"]`).filter(b => b.dataset.id === id).forEach(b => { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 600); });
    return on;
  },
  glyph(kind, id) { return this.has(kind, id) ? '★' : '☆'; },
  button(kind, id, large = false) {
    const on = this.has(kind, id);
    return `<button type="button" class="fav-btn${large ? ' lg' : ''}${on ? ' on' : ''}" data-fav="${kind}" data-id="${esc(id)}" aria-pressed="${on}" title="${on ? 'Убрать из избранного' : 'Добавить в избранное'}" aria-label="${on ? 'Убрать из избранного' : 'Добавить в избранное'}">${on ? '★' : '☆'}</button>`;
  },
  apply() {
    $$('.fav-btn').forEach(b => {
      const on = this.has(b.dataset.fav, b.dataset.id);
      b.classList.toggle('on', on);
      b.textContent = on ? '★' : '☆';
      b.setAttribute('aria-pressed', String(on));
      b.title = on ? 'Убрать из избранного' : 'Добавить в избранное';
      b.setAttribute('aria-label', b.title);
    });
    $$('[data-driver]:not(.fav-btn)').forEach(el => el.classList.toggle('fav-row', this.has('driver', el.dataset.driver)));
    $$('[data-team]:not(.fav-btn)').forEach(el => el.classList.toggle('fav-row', this.has('team', el.dataset.team)));
    renderFavoriteCard();
  }
};

try {
  const fold0 = document.getElementById('weekendFold');
  fold0.open = safeStorage.get('f1tl:foldOpen') === '1';
  fold0.addEventListener('toggle', () => safeStorage.set('f1tl:foldOpen', fold0.open ? '1' : '0'));
} catch {}
try { const f0 = Favs.read(); document.documentElement.classList.toggle('has-favs', Boolean(f0.driver.length || f0.team.length)); } catch {}

// адреса картинок, которые уже показаны: при перерисовке окна фото сразу видно, без нового проявления
const LoadedImgs = new Set();
const Motion = {
  last: null,
  preference: window.matchMedia('(prefers-reduced-motion: reduce)'),
  reduced() { return this.preference.matches; },
  entry: null,
  enter(node, x, y, duration) {
    if (!node?.animate || this.reduced()) return;
    this.entry?.cancel();
    const animation = node.animate([
      { opacity: .68, transform: `translate3d(${x}px, ${y}px, 0)` },
      { opacity: 1, transform: 'none' }
    ], { duration, easing: 'cubic-bezier(.2,.7,.25,1)' });
    this.entry = animation;
    animation.onfinish = animation.oncancel = () => {
      if (this.entry === animation) this.entry = null;
    };
  },
  init() {
    this.preference.addEventListener?.('change', () => {
      if (this.reduced()) this.entry?.cancel();
    });
    document.addEventListener('load', e => { const t = e.target; if (t && t.tagName === 'IMG') { t.classList.add('loaded'); LoadedImgs.add(t.getAttribute('src')); } }, true);
    document.addEventListener('pointerdown', e => {
      this.last = { x: e.clientX, y: e.clientY, t: Date.now() };
    }, true);
    if (this.reduced()) return;
    const main = document.querySelector('main');
    if (main && 'MutationObserver' in window) {
      new MutationObserver(muts => {
        for (const m of muts) {
          m.addedNodes.forEach(n => {
            if (n.nodeType !== 1) return;
            const wraps = n.matches?.('.table-wrap') ? [n] : [...(n.querySelectorAll?.('.table-wrap') || [])];
            wraps.forEach(w => {
              if (w.classList.contains('live-table') || w.closest('.live-table') || !w.querySelector('tbody tr')) return;
              const host = w.parentElement;
              const panel = w.closest('.panel');
              if (!host || host.dataset.rowsSeen || (panel && !panel.classList.contains('active'))) return;
              this.animateRows(w, host);
            });
          });
        }
      }).observe(main, { childList: true, subtree: true });
    }
    this.pending = new Set();
    let queued = false;
    const check = () => {
      queued = false;
      const vh = window.innerHeight * 0.94;
      this.pending.forEach(el => {
        if (!el.isConnected) { this.pending.delete(el); return; }
        if (el.getBoundingClientRect().top < vh) { el.classList.add('rv-in'); this.pending.delete(el); setTimeout(() => el.classList.remove('rv', 'rv-in'), 700); }
      });
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    this.queue = queue;
    document.addEventListener('change', e => {
      if (!e.target.matches?.('select[id$="Season"]')) return;
      e.target.closest('.panel')?.querySelectorAll('[data-rows-seen]').forEach(h => delete h.dataset.rowsSeen);
    });
    setTimeout(() => this.reveal('home'), 1200);
    setTimeout(() => this.reveal('home'), 3000);
  },
  animateRows(w, host) {
    host.dataset.rowsSeen = '1';
    w.classList.add('rows-animate');
    setTimeout(() => w.classList.remove('rows-animate'), 900);
  },
  panelRows(panelId) {
    if (this.reduced()) return;
    document.getElementById(panelId)?.querySelectorAll('.table-wrap').forEach(w => {
      if (w.classList.contains('live-table') || w.closest('.live-table') || !w.querySelector('tbody tr')) return;
      const host = w.parentElement;
      if (host && !host.dataset.rowsSeen) this.animateRows(w, host);
    });
  },
  reveal(panelId) {
    if (this.reduced() || !this.pending) return;
    const panel = document.getElementById(panelId);
    if (!panel) return;
    const vh = window.innerHeight;
    panel.querySelectorAll(':scope > .card, :scope > .weekend-fold, :scope > .grid > .card, :scope > .grid > section').forEach(el => {
      if (el.classList.contains('rv') || el.classList.contains('rv-done') || el.hidden) return;
      if (el.getBoundingClientRect().top > vh) { el.classList.add('rv'); this.pending.add(el); }
    });
    this.queue();
  },
  origin(modal) {
    const box = document.getElementById('modalBox');
    if (!box) return;
    const m = this.last;
    if (m && Date.now() - m.t < 1500) {
      const r = box.getBoundingClientRect();
      const ox = Math.min(100, Math.max(0, (m.x - r.left) / Math.max(1, r.width) * 100));
      const oy = Math.min(100, Math.max(0, (m.y - r.top) / Math.max(1, r.height) * 100));
      box.style.setProperty('--mo-x', ox.toFixed(1) + '%');
      box.style.setProperty('--mo-y', oy.toFixed(1) + '%');
    } else {
      box.style.removeProperty('--mo-x');
      box.style.removeProperty('--mo-y');
    }
  }
};
Motion.init();

setTimeout(() => { try { Accent.apply(); } catch {} }, 0);

async function renderFavoriteCard() {
  for (const box of $$('#favCard, #myFavCard')) await renderFavInto(box);
}

async function renderFavInto(box) {
  if (!box) return;
  const f = Favs.read();
  const b = state.standings;
  const drivers = f.driver.map(id => b?.drivers?.find(d => d.Driver.driverId === id)).filter(Boolean);
  const teams = f.team.map(id => b?.teams?.find(t => t.Constructor.constructorId === id)).filter(Boolean);
  if (!drivers.length && !teams.length) {
    box.innerHTML = `<div class="fav-empty"><p><b>Ваши пилоты и команды</b> <span class="subtle">их очки и последний результат</span></p>
      <button class="btn secondary sm" data-go="drivers">☆ Выбрать пилотов</button></div>`;
    box.querySelector('[data-go]')?.addEventListener('click', () => switchTab('drivers'));
    return;
  }
  const parts = [];
  drivers.forEach(driver => {
    const color = teamColor(driver.Constructors?.[0]?.name);
    parts.push(`<div class="fav-item" style="--team:${color}" data-driver="${esc(driver.Driver.driverId)}" data-season="${state.season}" role="button" tabindex="0">
      <div class="fav-main"><b>${esc(driverName(driver.Driver))}</b><small>${esc(driver.Constructors?.[0]?.name || '')}</small></div>
      <div class="fav-nums"><span><b>P${esc(driver.position)}</b><small>место</small></span><span><b>${fmtNum(driver.points)}</b><small>очков</small></span><span><b>${fmtNum(driver.wins)}</b><small>побед</small></span></div>
      <div class="fav-last"><small class="subtle">Результат последней гонки…</small></div>
    </div>`);
  });
  teams.forEach(team => {
    const color = teamColor(team.Constructor.name);
    parts.push(`<div class="fav-item" style="--team:${color}" data-team="${esc(team.Constructor.constructorId)}" data-season="${state.season}" role="button" tabindex="0">
      <div class="fav-main"><b>${esc(team.Constructor.name)}</b><small>Кубок конструкторов</small></div>
      <div class="fav-nums"><span><b>P${esc(team.position)}</b><small>место</small></span><span><b>${fmtNum(team.points)}</b><small>очков</small></span><span><b>${fmtNum(team.wins)}</b><small>побед</small></span></div>
    </div>`);
  });
  box.innerHTML = `<h2>Моё избранное</h2><div class="fav-grid">${parts.join('')}</div>${teams.length ? `<label class="accent-toggle"><input type="checkbox" data-accent-toggle ${Accent.on() ? 'checked' : ''}> Цвета моей команды на всём сайте</label>` : ''}`;
  for (const driver of drivers) {
    try {
      const rounds = await loadDriverSeasonRounds(state.season, driver.Driver.driverId);
      const last = [...rounds.values()].filter(x => x.race).sort((a, c) => c.round - a.round)[0];
      const el = [...box.querySelectorAll('.fav-item[data-driver]')].find(x => x.dataset.driver === driver.Driver.driverId)?.querySelector('.fav-last');
      if (el?.isConnected) {
        el.innerHTML = last
          ? `<small class="subtle">${esc(last.raceName)}</small><b>${isActualDnf(last.race.status) ? 'Сход' : `P${esc(last.race.position)}`}</b><small class="subtle">старт P${esc(last.race.grid || '—')} · +${esc(last.race.points || 0)} очк.</small>`
          : '<small class="subtle">В этом сезоне гонок ещё не было</small>';
      }
    } catch {}
  }
}

const SESSION_DEFS = [
  ['FirstPractice', '1-я тренировка', 60],
  ['SecondPractice', '2-я тренировка', 60],
  ['ThirdPractice', '3-я тренировка', 60],
  ['SprintQualifying', 'Спринт-квалификация', 60],
  ['SprintShootout', 'Спринт-квалификация', 60],
  ['Sprint', 'Спринт', 60],
  ['Qualifying', 'Квалификация', 70]
];

function weekendSessions(races) {
  const out = [];
  (races || []).forEach(race => {
    SESSION_DEFS.forEach(([key, label, mins]) => {
      const s = race[key];
      if (s?.date && s?.time) {
        const start = Date.parse(`${s.date}T${s.time}`);
        if (Number.isFinite(start)) out.push({ race, key, label, start, end: start + mins * 60000, kind: key === 'Sprint' ? 'race' : key.includes('Qualifying') || key === 'SprintShootout' ? 'quali' : 'practice' });
      }
    });
    if (race.date && race.time) {
      const start = Date.parse(`${race.date}T${race.time}`);
      if (Number.isFinite(start)) out.push({ race, key: 'Race', label: 'Гонка', start, end: start + 150 * 60000, kind: 'race' });
    }
  });
  return out.sort((a, b) => a.start - b.start);
}

const Live = {
  current: null,
  forced: false,
  controller: null,
  nextCheck: 0,
  lastData: null,

  find(now = Date.now()) {
    const sessions = weekendSessions(state.calendar);
    // Prefer the active/upcoming slot to the result of an earlier session on the same day.
    return sessions.find(s => now >= s.start - 10 * 60000 && now < s.end)
      || sessions.filter(s => now >= s.end && now < s.end + 6 * 3600000).at(-1) || null;
  },

  init() {
    this.forced = new URLSearchParams(location.search).get('live') === 'latest';
    this.tick();
    setInterval(() => this.tick(), 30000);
    window.addEventListener('online', () => { this.nextCheck = 0; this.tick(); });
    window.addEventListener('offline', () => { this.controller?.abort(); this.nextCheck = 0; this.tick(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { this.controller?.abort(); this.prefetch?.abort(); WeekendWeather.controller?.abort(); }
      else this.tick();
    });
  },

  permitted() {
    return state.tab === 'home' && !document.hidden && !document.documentElement.classList.contains('mask-home');
  },

  tick() {
    const card = $('#liveCard');
    if (!card) return;
    if (!this.permitted()) {
      this.controller?.abort();
      if (state.tab === 'home' && !document.hidden) this.prepare();
      else this.prefetch?.abort();
      return;
    }
    const session = this.forced ? { id: 'preview', label: 'Последняя сессия (режим просмотра)', preview: true } : this.find();
    if (session && !session.id) session.id = `${session.race.season ?? state.season}/${session.race.round}/${session.key}/${session.start}`;
    if (this.current?.id !== session?.id) {
      this.controller?.abort();
      this.current = session;
      this.nextCheck = 0;
      this.lastData = null;
      card.replaceChildren();
    }
    card.hidden = !session;
    if (!session) { this.prepare(); return; }
    if (Date.now() >= this.nextCheck) this.refresh();
  },

  prepare() {
    if (navigator.onLine === false || this.prefetch) return;
    const now = Date.now();
    const sessions = weekendSessions(state.calendar);
    const next = sessions.find(session => session.start > now && session.start - now < 24 * 3600000);
    if (!next || now - (this.preparedAt || 0) < 60 * 60000) return;
    const controller = new AbortController();
    this.prefetch = controller;
    this.preparedAt = now;
    const season = Number(next.race.season || state.season);
    const options = { signal: controller.signal, background: true };
    const previous = sessions.filter(session => session.race.round === next.race.round && session.end <= now).at(-1);
    const archive = async () => {
      if (season < OPENF1_FIRST_SEASON) return;
      const rows = await openF1Get(`sessions?year=${season}`, null, options);
      if (previous) {
        const meta = matchOpenF1Session(rows, season, previous.race, previous.key, previous.start);
        if (meta) await openF1Get(`drivers?session_key=${meta.session_key}`, null, { ...options, season });
      }
    };
    Promise.allSettled([request(`${season}.json`, options), archive()]).finally(() => { this.prefetch = null; });
  },

  async fetchData(session, signal) {
    const options = { signal, background: true, priority: true };
    const season = Number(session.race?.season || state.season);
    const meta = session.preview
      ? (await openF1Get('sessions?session_key=latest', null, { ...options, fresh: !this.lastData }))[0]
      : await findOpenF1Session(season, session.race, session.key, { ...options, start: session.start });
    const end = Date.parse(meta?.date_end);
    if (!meta || !Number.isFinite(end) || end > Date.now()) return null;
    const key = Number(meta.session_key);
    if (!Number.isInteger(key) || key <= 0) return null;
    const since = new Date(end - 30 * 60000).toISOString();
    const isRace = /^race$|^sprint$/i.test(meta.session_name || session.key);
    const query = fields => fields.map(([field, filter]) => [field, `${field}?session_key=${key}${filter || ''}`]);
    const queries = query([
      ['drivers'], ['race_control'], ['weather', `&date>=${since}`], ['stints'],
      ['laps', isRace ? `&date_start>=${since}` : ''],
      ...(isRace ? [['position', `&date>=${since}`], ['intervals', `&date>=${since}`]] : [])
    ]);
    const results = await Promise.allSettled(queries.map(([, path]) => openF1GetResult(path, { ...options, season: meta.year || season, maxAge: 2 * 3600000 })));
    if (signal.aborted) throw cancelledRequest();
    const last = this.lastData?.key === key ? this.lastData : null;
    const data = { meta, key, isRace, drivers: [], rc: [], weather: [], stints: [], laps: [], positions: [], intervals: [], fields: {}, unavailable: [] };
    const aliases = { race_control: 'rc', position: 'positions' };
    results.forEach((result, index) => {
      const field = aliases[queries[index][0]] || queries[index][0];
      const value = result.value;
      if (result.status === 'fulfilled' && value.data.length) {
        data[field] = value.data;
        data.fields[field] = value;
      } else if (last?.fields[field]) {
        data[field] = last[field];
        data.fields[field] = { ...last.fields[field], freshness: 'stale' };
      } else if (result.status === 'rejected') data.unavailable.push(field);
    });
    const fields = Object.values(data.fields);
    if (!fields.length && results.every(result => result.status === 'rejected')) throw results[0].reason;
    if (!fields.length) return null;
    data.updatedAt = Math.max(...fields.map(field => field.lastSuccessAt || 0));
    data.freshness = data.unavailable.length || fields.every(field => field.freshness === 'stale' || field.freshness === 'offline') ? 'saved' : 'delayed';
    return data;
  },

  model(data) {
    const byNum = {};
    data.drivers.forEach(d => { byNum[d.driver_number] = d; });
    const latest = (rows, field) => {
      const m = {};
      rows.forEach(r => { if (!m[r.driver_number] || r.date > m[r.driver_number].date) m[r.driver_number] = r; });
      return m;
    };
    const lastPos = latest(data.positions);
    const lastInt = latest(data.intervals);
    const curLap = Math.max(0, ...data.laps.map(l => l.lap_number || 0));
    const lastStint = {};
    data.stints.forEach(s => { if (!lastStint[s.driver_number] || s.stint_number > lastStint[s.driver_number].stint_number) lastStint[s.driver_number] = s; });
    let rows;
    if (data.isRace) {
      rows = Object.values(lastPos).sort((a, b) => a.position - b.position).map(p => ({
        pos: p.position, num: p.driver_number, interval: lastInt[p.driver_number]?.interval, gap: lastInt[p.driver_number]?.gap_to_leader
      }));
    } else {
      const best = {};
      data.laps.forEach(l => { if (l.lap_duration && (!best[l.driver_number] || l.lap_duration < best[l.driver_number])) best[l.driver_number] = l.lap_duration; });
      const sorted = Object.entries(best).sort((a, b) => a[1] - b[1]);
      rows = sorted.map(([num, t], i) => ({ pos: i + 1, num: Number(num), best: t, gapBest: t - sorted[0][1] }));
    }
    rows.forEach(r => {
      const d = byNum[r.num] || {};
      r.acronym = d.name_acronym || `#${r.num}`;
      r.name = d.broadcast_name || r.acronym;
      r.colour = d.team_colour ? `#${d.team_colour}` : '#888';
      const st = lastStint[r.num];
      if (st) {
        r.compound = st.compound;
        r.age = Number(st.tyre_age_at_start || 0) + Math.max(0, (curLap || st.lap_end || st.lap_start) - st.lap_start);
      }
    });
    const flags = data.rc.filter(m => m.category !== 'Drs' && m.category !== 'SessionStatus' && m.flag !== 'BLUE' && m.flag !== 'CLEAR' && m.flag !== 'GREEN')
      .slice(-5).reverse();
    const status = data.rc.filter(m => m.category === 'SessionStatus').slice(-1)[0]?.message;
    const w = data.weather.slice(-1)[0];
    return { rows, curLap, flags, status, weather: w, isRace: data.isRace };
  },

  render(session, data) {
    const card = $('#liveCard');
    if (!card) return;
    card.classList.remove('quiet');
    const m = this.model(data);
    const favs = Favs.list('driver');
    const favNums = new Set(data.drivers.filter(d => d.name_acronym && state.standings?.drivers?.some(s => favs.includes(s.Driver.driverId) && s.Driver.code === d.name_acronym)).map(d => d.driver_number));
    const comp = { SOFT: 'S', MEDIUM: 'M', HARD: 'H', INTERMEDIATE: 'I', WET: 'W' };
    const fmtLap = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(3).padStart(6, '0')}`;
    const fmtGap = v => v === null || v === undefined ? '—' : typeof v === 'number' ? `+${v.toFixed(1)}` : String(v);
    const table = m.rows.length ? `<div class="table-wrap live-table"><table>
      <thead><tr><th>#</th><th>Пилот</th>${m.isRace ? '<th class="num">До лидера</th><th class="num col-gap">Интервал</th>' : '<th class="num">Лучший круг</th><th class="num col-gap">Отрыв</th>'}<th class="num">Шины</th></tr></thead>
      <tbody>${m.rows.slice(0, 12).map(r => `<tr class="${favNums.has(r.num) ? 'fav-row' : ''}">
        <td><span class="pos-badge ${r.pos <= 3 ? 'p' + r.pos : ''}">${r.pos}</span></td>
        <td><div class="team-cell"><span class="team-livery-bar" style="background:${r.colour}"></span><b>${esc(r.acronym)}</b></div></td>
        ${m.isRace
          ? `<td class="num">${r.pos === 1 ? 'Лидер' : fmtGap(r.gap)}</td><td class="num gap-cell col-gap">${r.pos === 1 ? '' : fmtGap(r.interval)}</td>`
          : `<td class="num">${fmtLap(r.best)}</td><td class="num gap-cell col-gap">${r.gapBest ? '+' + r.gapBest.toFixed(3) : ''}</td>`}
        <td class="num">${r.compound ? `<span class="tyre-chip stint-compound-${r.compound === 'INTERMEDIATE' ? 'inter' : String(r.compound).toLowerCase()}">${comp[r.compound] || '?'}${Number.isFinite(r.age) ? ` · ${r.age}` : ''}</span>` : '—'}</td>
      </tr>`).join('')}</tbody></table></div>`
      : '<p class="subtle" style="margin:0">Данных о позициях пока нет.</p>';
    const flags = m.flags.length ? `<ul class="live-flags">${m.flags.map(f => `<li><small>${new Date(f.date).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}${f.lap_number ? ` · круг ${f.lap_number}` : ''}</small> ${esc(f.message)}</li>`).join('')}</ul>` : '<p class="subtle" style="margin:0">Нет доступных сообщений дирекции гонки.</p>';
    const w = m.weather;
    const status = { saved: 'Последние сохранённые данные', offline: 'Офлайн', delayed: 'Данные с задержкой' }[data.freshness];
    const detail = [m.isRace && m.curLap ? `круг ${m.curLap}` : '', m.status].filter(Boolean).join(' · ');
    card.innerHTML = this.head(session, status, detail) + `
      <div class="live-grid">
        <div>${table}</div>
        <div>
          <h3 class="h4">Дирекция гонки</h3>${flags}
          ${w ? `<h3 class="h4">Трасса</h3><div class="live-weather"><span><b>${Number(w.track_temperature).toFixed(0)}°</b><small>асфальт</small></span><span><b>${Number(w.air_temperature).toFixed(0)}°</b><small>воздух</small></span><span><b>${w.rainfall ? 'дождь' : 'сухо'}</b><small>осадки</small></span><span><b>${Number(w.wind_speed).toFixed(0)}</b><small>ветер м/с</small></span></div>` : ''}
        </div>
      </div>
      <p class="live-foot">OpenF1${data.updatedAt ? ` · последние полученные данные ${new Date(data.updatedAt).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })}` : ''}${data.unavailable?.length ? ' · часть данных недоступна' : ''}${Object.values(data.fields || {}).some(field => field.freshness === 'stale') ? ' · часть данных из кэша' : ''}</p>`;
  },

  head(session, label, detail = '') {
    const title = session.preview ? session.label : `${ruGP(session.race.raceName || '')} · ${session.label}`;
    return `<div class="live-head">
      <span class="live-pill preview">${esc(label)}</span>
      <h2>${esc(title)}</h2>
      <span class="live-extra">${esc(detail)}</span>
    </div>`;
  },

  notice(session, label, message) {
    const card = $('#liveCard');
    if (!card) return;
    card.classList.add('quiet');
    card.innerHTML = this.head(session, label) + `<p class="subtle" style="margin:0">${esc(message)}</p>`;
  },

  async refresh() {
    if (this.controller || !this.current || !this.permitted()) return;
    const session = this.current;
    const now = Date.now();
    const offline = navigator.onLine === false;
    if (offline && this.lastData) {
      this.render(session, { ...this.lastData, freshness: 'offline' });
      this.nextCheck = now + 5 * 60000;
      return;
    }
    if (!session.preview && now < session.end) {
      if (offline) this.notice(session, 'Офлайн', 'Расписание доступно в календаре.');
      else this.notice(session, 'Данные с задержкой', 'Бесплатный OpenF1 публикует данные после сессии. Расписание и сохранённые результаты доступны в календаре.');
      this.nextCheck = session.end;
      return;
    }
    this.nextCheck = now + 5 * 60000;
    const controller = new AbortController();
    this.controller = controller;
    if (!this.lastData && !offline) this.notice(session, 'Обновляется', 'Проверяем, опубликованы ли данные сессии.');
    // Classification and OpenF1 data have independent publication times and failure modes.
    const path = { Race: 'results', Qualifying: 'qualifying', Sprint: 'sprint' }[session.key];
    let classification;
    if (!offline && path && !session.classificationSeen) {
      const season = session.race.season || state.season;
      classification = request(`${season}/${session.race.round}/${path}.json`, { signal: controller.signal, force: true, background: true, priority: true })
        .then(result => {
          if (controller.signal.aborted || this.current !== session || result.status !== 'NETWORK') return;
          session.classificationSeen = true;
          if (session.key === 'Race') renderLastRace(state.calendar);
        }).catch(() => {});
    }
    try {
      const data = await this.fetchData(session, controller.signal);
      if (this.current !== session || controller.signal.aborted || !this.permitted()) return;
      if (data) {
        this.lastData = data;
        if (data.freshness === 'delayed' && (data.isRace ? data.positions.length : data.laps.length)) {
          this.nextCheck = session.preview ? Infinity : now + 30 * 60000;
        }
        this.render(session, offline ? { ...data, freshness: 'offline' } : data);
      } else if (offline) this.notice(session, 'Офлайн', 'На этом устройстве пока нет сохранённых данных сессии.');
      else if (this.lastData) this.render(session, { ...this.lastData, freshness: 'saved' });
      else this.notice(session, 'Данные с задержкой', 'Данные сессии ещё не опубликованы. Следующая проверка через несколько минут.');
    } catch (error) {
      if (controller.signal.aborted || this.current !== session) return;
      if (this.lastData) this.render(session, { ...this.lastData, freshness: 'saved' });
      else if (offline) this.notice(session, 'Офлайн', 'На этом устройстве пока нет сохранённых данных сессии.');
      else this.notice(session, 'Источник временно недоступен', 'OpenF1 не ответил на запрос этой сессии. Следующая проверка через несколько минут.');
    } finally {
      await classification;
      this.controller = null;
    }
  }
};

const Notify = {
  key: 'f1tl:notify',
  doneKey: 'f1tl:notified',
  enabled() { return safeStorage.get(this.key) === '1'; },
  done() { try { return JSON.parse(safeStorage.get(this.doneKey) || '[]'); } catch { return []; } },
  markDone(id) {
    const list = this.done().slice(-60);
    list.push(id);
    try { safeStorage.set(this.doneKey, JSON.stringify(list)); } catch {}
  },
  paintButton() {
    const b = $('#notifyBtn');
    if (!b) return;
    const on = this.enabled();
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    b.title = on ? 'Уведомления включены (работают, пока сайт открыт)' : 'Включить уведомления о сессиях и итогах гонок';
  },
  async toggle() {
    if (this.enabled()) {
      safeStorage.set(this.key, '0');
      this.paintButton();
      toast('Уведомления выключены');
      return;
    }
    safeStorage.set(this.key, '1');
    this.paintButton();
    let perm = 'unsupported';
    if ('Notification' in window) {
      try { perm = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission; } catch { perm = 'denied'; }
    }
    toast(perm === 'granted'
      ? 'Уведомления включены: за 30 минут до сессий и сразу после финиша гонки. Работают, пока вкладка открыта.'
      : 'Системные уведомления недоступны в этом браузере — напоминания будут появляться внутри страницы, пока сайт открыт.');
    this.tick();
  },
  send(title, body) {
    toast(`${title}${body ? ' — ' + body : ''}`);
    if ('Notification' in window && Notification.permission === 'granted') {
      try { new Notification(title, { body, tag: title }); } catch {}
    }
  },
  async tick() {
    if (!this.enabled() || !state.calendar?.length) return;
    const now = Date.now();
    const done = this.done();
    weekendSessions(state.calendar).forEach(s => {
      const id = `${s.race.season}-${s.race.round}-${s.key}-pre`;
      const left = s.start - now;
      if (left > 0 && left <= 31 * 60000 && !done.includes(id)) {
        this.markDone(id);
        const when = new Date(s.start).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        this.send(`${s.race.raceName}: ${s.label.toLowerCase()} в ${when}`, `старт через ${Math.max(1, Math.round(left / 60000))} мин`);
      }
    });
    const race = state.calendar.find(r => {
      const t = scheduleMoment(r);
      return Number.isFinite(t) && now > t + 2 * 3600000 && now < t + 16 * 3600000;
    });
    if (race) {
      const id = `${race.season}-${race.round}-post`;
      if (!done.includes(id) && !this._postBusy) {
        this._postBusy = true;
        try {
          const res = await request(`${race.season}/${race.round}/results.json`, { force: true });
          const r = readRaces(res.data)[0]?.Results || [];
          if (r.length) {
            this.markDone(id);
            const fl = findOfficialFastestLap(r);
            const favIds = Favs.list('driver');
            const mine = r.filter(x => favIds.includes(x.Driver.driverId));
            this.send(`${race.raceName}: итоги`,
              `1. ${driverName(r[0].Driver)} · 2. ${driverName(r[1]?.Driver)} · 3. ${driverName(r[2]?.Driver)}` +
              (fl ? ` · быстрый круг: ${driverName(fl.Driver)}` : '') +
              mine.map(x => ` · ${driverName(x.Driver)}: ${isActualDnf(x.status) ? 'сход' : 'P' + x.position}`).join(''));
            loadHome({ force: true }).catch(() => {});
          }
        } catch {}
        this._postBusy = false;
      }
    }
  },
  init() {
    $('#notifyBtn')?.addEventListener('click', () => this.toggle());
    this.paintButton();
    setTimeout(() => this.tick(), 4000);
    setInterval(() => this.tick(), 60000);
  }
};

function initExtras() {
  if (!navigator.webdriver) {
    // список фото уже есть (из памяти или из страницы): рисуем сразу; нет — просим у OpenF1, не дожидаясь простоя
    if (Headshots.map) Headshots.load(); else setTimeout(() => Headshots.load(), 300);
  }
  Health.init();
  Notify.init();
  Live.init();
  renderFavoriteCard();
}

const Headshots = {
  map: null,
  ts: 0,
  pending: null,
  url(code, size = 4) {
    const base = this.map?.[String(code || '').toUpperCase()];
    return base ? base.replace('/1col/', `/${size}col/`) : null;
  },
  // без сети: свежий из двух списков — сохранённый в браузере или вписанный в страницу при сборке сайта (SITE.headshots)
  prime() {
    let saved = null;
    try { saved = JSON.parse(safeStorage.get('f1tl:headshots') || 'null'); } catch {}
    const baked = SITE?.headshots;
    const best = [saved, baked].filter(x => x?.map && Object.keys(x.map).length).sort((x, y) => (y.ts || 0) - (x.ts || 0))[0];
    if (best && !this.map) { this.map = { ...best.map }; this.ts = Number(best.ts) || 0; }
    return Boolean(this.map);
  },
  load() {
    if (!this.pending) {
      const had = this.prime();
      if (had) paintHeadshots();
      if (had && Date.now() - this.ts < 24 * 3600 * 1000) {
        this.pending = Promise.resolve(this.map);
        return this.pending;
      }
      // списка нет или ему больше суток: старый показываем сразу, новый берём у OpenF1 в фоне
      const net = openF1Get('drivers?session_key=latest', d => ({ name_acronym: d.name_acronym, headshot_url: d.headshot_url }), { fresh: true })
        .then(rows => {
          const fresh = {};
          rows.forEach(r => { if (r.name_acronym && r.headshot_url) fresh[r.name_acronym] = r.headshot_url; });
          if (!Object.keys(fresh).length) return this.map || {};
          this.map = { ...(this.map || {}), ...fresh };
          this.ts = Date.now();
          try { safeStorage.set('f1tl:headshots', JSON.stringify({ ts: this.ts, map: this.map })); } catch {}
          paintHeadshots();
          return this.map;
        })
        .catch(() => { if (!had) this.pending = null; return this.map || {}; });  // a rate limit must not disable photos for the whole session
      this.pending = had ? Promise.resolve(this.map) : net;
    }
    return this.pending;
  },
  ready(ms = 1500) {
    return Promise.race([this.load(), new Promise(r => setTimeout(() => r(this.map || {}), ms))]);
  }
};
// список фото известен до первой отрисовки списков: портреты сразу на месте, без ожидания OpenF1
try { Headshots.prime(); } catch {}



function paintHeadshots() {
  if (!Headshots.map) return;
  $$('.avatar[data-code]').forEach(el => {
    if (el.dataset.photo) return;
    const url = Headshots.url(el.dataset.code, 2);
    if (!url) return;
    el.dataset.photo = '1';
    ImageObserver.instance?.unobserve(el);
    el.removeAttribute('data-wiki');
    el.classList.add('has-photo');
    const fallback = [...el.childNodes];
    const img = new Image(64, 64);
    img.alt = '';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => { el.replaceChildren(...fallback); el.classList.remove('has-photo'); };
    img.src = url;
    el.replaceChildren(img);
  });
}

const TEAM_PALETTES = {
  mercedes: { p: '#27f4d2', s: '#06332e', a: '#c8d0d4' },
  ferrari: { p: '#e80020', s: '#3d0009', a: '#fff200' },
  'red bull': { p: '#3671c6', s: '#0b1c38', a: '#ffc906' },
  mclaren: { p: '#ff8000', s: '#3d1d00', a: '#47c7fc' },
  'racing bulls': { p: '#6692ff', s: '#111b3d', a: '#e6edff' },
  'rb f1': { p: '#6692ff', s: '#111b3d', a: '#e6edff' },
  alphatauri: { p: '#5e8faa', s: '#101f29', a: '#e7eef2' },
  'toro rosso': { p: '#469bff', s: '#0c2340', a: '#e10600' },
  alpine: { p: '#0093cc', s: '#012a3d', a: '#ff87bc' },
  renault: { p: '#ffd800', s: '#3a3000', a: '#111111' },
  haas: { p: '#b6babd', s: '#1c1e20', a: '#e10600' },
  audi: { p: '#c9ccd1', s: '#1c1e23', a: '#e4002b' },
  williams: { p: '#64c4ff', s: '#0a2140', a: '#1868db' },
  'aston martin': { p: '#229971', s: '#06281e', a: '#cedc00' },
  'racing point': { p: '#f596c8', s: '#3d1a2f', a: '#ffffff' },
  cadillac: { p: '#c4a747', s: '#1d1808', a: '#ffffff' },
  sauber: { p: '#52e252', s: '#082b08', a: '#ffffff' },
  'alfa romeo': { p: '#c8102e', s: '#3a0610', a: '#ffffff' }
};

function readableOn(hex) {
  const n = parseInt(String(hex).replace('#', ''), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.58 ? '#0b0d10' : '#ffffff';
}

function teamPalette(name) {
  const lower = String(name || '').toLowerCase();
  const hit = Object.entries(TEAM_PALETTES).find(([k]) => lower.includes(k));
  const base = hit ? hit[1] : { p: teamColor(name), s: '#14171c', a: '#c4cfdb' };
  return { ...base, tc: readableOn(base.p) };
}

const NATION_FLAGS = {
  Dutch: '🇳🇱', British: '🇬🇧', Monegasque: '🇲🇨', Australian: '🇦🇺', Spanish: '🇪🇸', Mexican: '🇲🇽', German: '🇩🇪', Thai: '🇹🇭',
  Finnish: '🇫🇮', Canadian: '🇨🇦', Japanese: '🇯🇵', French: '🇫🇷', Danish: '🇩🇰', Chinese: '🇨🇳', Italian: '🇮🇹', American: '🇺🇸',
  'New Zealander': '🇳🇿', Brazilian: '🇧🇷', Argentine: '🇦🇷', Argentinian: '🇦🇷', Austrian: '🇦🇹', Swiss: '🇨🇭', Belgian: '🇧🇪', Swedish: '🇸🇪',
  Russian: '🇷🇺', Polish: '🇵🇱', Indonesian: '🇮🇩', Venezuelan: '🇻🇪', Colombian: '🇨🇴', Portuguese: '🇵🇹', Hungarian: '🇭🇺', Irish: '🇮🇪',
  'South African': '🇿🇦', Uruguayan: '🇺🇾', Chilean: '🇨🇱', Malaysian: '🇲🇾', Czech: '🇨🇿', Estonian: '🇪🇪', Emirati: '🇦🇪', Indian: '🇮🇳'
};
const flagOf = nat => NATION_FLAGS[nat] || '';

// Форма слова после числа: 1 этап, 2 этапа, 5 этапов. Дробное число (12,5) — как «2–4»: «12,5 очка»
function ruPlural(n, [one, few, many]) {
  n = Math.abs(Number(n) || 0);
  if (!Number.isInteger(n)) return few;
  const m10 = n % 10, m100 = n % 100;
  return m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? few : many;
}


async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      try { out[i] = await fn(items[i], i); } catch { out[i] = null; }
    }
  }));
  return out;
}

const _traitCache = new Map();
const _traitStats = new Map();

const _careerCache = new Map();


// Значки сильных сторон пилота (линии 24×24, цвет берут от текста)
const TRAIT_ICONS = {
  poles: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/>',
  wins: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
  fastest: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  gain: '<path d="M7 17 17 7M9 7h8v8"/>',
  points: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  reliab: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'
};



const Watch = {
  key: 'f1tl:watched',
  read() { try { return JSON.parse(safeStorage.get(this.key) || '{}') || {}; } catch { return {}; } },
  has(id) { return Boolean(this.read()[id]); },
  toggle(id) {
    const w = this.read();
    if (w[id]) delete w[id]; else w[id] = Date.now();
    try { safeStorage.set(this.key, JSON.stringify(w)); } catch {}
    this.paint(w);
    syncHomeSpoilers();
    if (w[id] && !Motion.reduced()) $$(`[data-watch="${id}"]`).forEach(b => { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 500); });
    if (state.tab === 'my') loadMyPage({ checklist: false });
    return Boolean(w[id]);
  },
  button(season, round) {
    const id = `${season}-${round}`;
    const on = this.has(id);
    return `<button type="button" class="btn secondary sm watch-btn${on ? ' on' : ''}" data-watch="${id}" aria-pressed="${on}">${on ? '✓ Смотрел(а)' : 'Я смотрел(а) эту гонку'}</button>`;
  },
  paint(watched = this.read()) {
    $$('[data-watch]').forEach(b => {
      const on = Boolean(watched[b.dataset.watch]);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
      if (b.classList.contains('watch-btn')) {
        const label = on ? '✓ Смотрел(а)' : 'Я смотрел(а) эту гонку';
        if (b.textContent !== label) b.textContent = label;
      }
    });
  }
};

async function loadMyPage(...args) { const self = loadMyPage; await LazyMod.load(); if (loadMyPage === self) throw new Error("loadMyPage: second script missing"); return loadMyPage(...args); }



const TL_LABELS = { OVERTAKE: 'ОБГОН', PENALTY: 'ШТРАФ', INVESTIGATION: 'РАЗБОР', STEWARD: 'СТЮАРДЫ', DELETED: 'КРУГ УДАЛЁН' };
const tlLabel = type => TL_LABELS[type] || String(type).replace('_', ' ');

function stewardEvents(messages, driversByNum = {}) {
  const out = [];
  messages.forEach(m => {
    const text = String(m.message || '');
    const up = text.toUpperCase();
    let type = null, title = '';
    const car = (up.match(/CARS? (\d+) \(([A-Z]{3})\)/) || [])[2];
    if (/TIME PENALTY|DRIVE.?THROUGH|STOP.?GO/.test(up) && /PENALTY|DRIVE|STOP/.test(up) && up.includes('FIA STEWARDS')) { type = 'PENALTY'; title = `Штраф${car ? ': ' + car : ''}`; }
    else if (up.includes('UNDER INVESTIGATION')) { type = 'INVESTIGATION'; title = `Инцидент разбирается${car ? ': ' + car : ''}`; }
    else if (/NO FURTHER (ACTION|INVESTIGATION)/.test(up)) { type = 'STEWARD'; title = 'Без наказания'; }
    else if (/DELETED/.test(up) && /TRACK LIMITS/.test(up)) { type = 'DELETED'; title = `Время аннулировано${car ? ': ' + car : ''} · трек-лимиты`; }
    if (!type) return;
    const lap = Number.isFinite(Number(m.lap_number)) && m.lap_number !== null ? Number(m.lap_number) : Number((up.match(/ LAP (\d+)/) || [])[1]) || null;
    out.push({
      lap,
      type,
      badge: type === 'PENALTY' ? 't-badge-pen' : type === 'INVESTIGATION' ? 't-badge-inv' : 't-badge-steward',
      title,
      desc: text.replace(/\s*\(\d{1,2}:\d{2}:\d{2}\)\s*$/, '').replace(/ \d{1,2}:\d{2}:\d{2}$/, ''),
      turn: null, progress: null, locationStatus: 'UNAVAILABLE'
    });
  });
  return out;
}


(async () => {
  initEvents();
  initNavigation();
  FeatureScreens.init();
  initExtras();
  if (!window.f1TrackValidation && typeof validateCircuitSystem === 'function') {
    try { window.f1TrackValidation = validateCircuitSystem(false); } catch (e) {}
  }
  initFileProtocolNotice();
  PWA.init();
  NavMotion.init();
  fillSeasons();
  const startTab = tabFromHash();
  const startDeep = Deep.parse() || Deep.fromPath();
  if (startDeep) { try { history.replaceState(null, '', SITE ? SITE.base + (startTab && startTab !== 'home' ? startTab + '/' : '') : location.pathname + location.search); } catch {} }   // Back must lead to a clean address
  if (startTab && startTab !== 'home') switchTab(startTab);
  document.body.dataset.booted = '1';
  // pointing at a secondary tab or a card fetches the code of the windows ahead of the click (fast connections only)
  if (SITE?.lazy && !navigator.connection?.saveData) {
    const preloadOnHover = e => {
      if (e.pointerType === 'touch' || !e.target.closest?.('[data-tab], .driver-card, .team-card, .race-card, .track-catalog-card')) return;
      document.removeEventListener('pointerover', preloadOnHover);
      LazyMod.load().catch(() => {});
    };
    document.addEventListener('pointerover', preloadOnHover, { passive: true });
  }
  await loadHome();
  if (startDeep) Deep.open(startDeep);
  const runIdle = typeof requestIdleCallback !== 'undefined' ? cb => requestIdleCallback(cb, { timeout: 1500 }) : cb => setTimeout(cb, 120);
  runIdle(async () => {
    try { await syncIdbToSnapshot(); } catch {}
    try { window.f1TrackValidation = typeof validateCircuitSystem === 'function' ? validateCircuitSystem(false) : null; } catch {}
    prewarmSnapshotBundles();
  });
  setTimeout(() => FreshData.check(), 2500);
})();
