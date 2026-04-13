// BasketStats Pro - Scripting Logic
// 180 jugadores (30 por liga × 6 competiciones). Promedios PTS/REB/AST orientativos (2024-25).

const players = [
    // ==================== NBA (30 jugadores) ====================
    { nombre: "Shai Gilgeous-Alexander", equipo: "Oklahoma City Thunder", liga: "NBA", posicion: "Base", pts: 32.7, reb: 5.0, ast: 6.4 },
    { nombre: "Giannis Antetokounmpo", equipo: "Milwaukee Bucks", liga: "NBA", posicion: "Ala-Pívot", pts: 30.4, reb: 11.9, ast: 6.5 },
    { nombre: "Nikola Jokić", equipo: "Denver Nuggets", liga: "NBA", posicion: "Pívot", pts: 29.6, reb: 12.7, ast: 10.2 },
    { nombre: "Luka Dončić", equipo: "Los Angeles Lakers", liga: "NBA", posicion: "Base", pts: 28.1, reb: 8.3, ast: 7.8 },
    { nombre: "Anthony Edwards", equipo: "Minnesota Timberwolves", liga: "NBA", posicion: "Escolta", pts: 27.4, reb: 5.7, ast: 4.5 },
    { nombre: "Jayson Tatum", equipo: "Boston Celtics", liga: "NBA", posicion: "Alero", pts: 26.9, reb: 8.8, ast: 5.8 },
    { nombre: "Kevin Durant", equipo: "Phoenix Suns", liga: "NBA", posicion: "Alero", pts: 27.1, reb: 6.6, ast: 5.0 },
    { nombre: "Stephen Curry", equipo: "Golden State Warriors", liga: "NBA", posicion: "Base", pts: 26.5, reb: 4.5, ast: 5.0 },
    { nombre: "LeBron James", equipo: "Los Angeles Lakers", liga: "NBA", posicion: "Alero", pts: 25.7, reb: 7.3, ast: 8.3 },
    { nombre: "Donovan Mitchell", equipo: "Cleveland Cavaliers", liga: "NBA", posicion: "Escolta", pts: 24.8, reb: 4.5, ast: 5.4 },
    { nombre: "Joel Embiid", equipo: "Philadelphia 76ers", liga: "NBA", posicion: "Pívot", pts: 24.6, reb: 9.9, ast: 4.8 },
    { nombre: "Anthony Davis", equipo: "Los Angeles Lakers", liga: "NBA", posicion: "Pívot", pts: 24.7, reb: 12.6, ast: 3.5 },
    { nombre: "Devin Booker", equipo: "Phoenix Suns", liga: "NBA", posicion: "Escolta", pts: 25.8, reb: 4.2, ast: 6.8 },
    { nombre: "Domantas Sabonis", equipo: "Sacramento Kings", liga: "NBA", posicion: "Pívot", pts: 19.4, reb: 13.9, ast: 8.2 },
    { nombre: "Tyrese Maxey", equipo: "Philadelphia 76ers", liga: "NBA", posicion: "Base", pts: 26.5, reb: 3.7, ast: 5.9 },
    { nombre: "James Harden", equipo: "Los Angeles Clippers", liga: "NBA", posicion: "Base", pts: 21.2, reb: 5.8, ast: 9.1 },
    { nombre: "Bam Adebayo", equipo: "Miami Heat", liga: "NBA", posicion: "Pívot", pts: 20.4, reb: 9.9, ast: 3.6 },
    { nombre: "Jimmy Butler", equipo: "Miami Heat", liga: "NBA", posicion: "Alero", pts: 20.8, reb: 5.3, ast: 5.0 },
    { nombre: "Trae Young", equipo: "Atlanta Hawks", liga: "NBA", posicion: "Base", pts: 25.7, reb: 2.8, ast: 10.8 },
    { nombre: "LaMelo Ball", equipo: "Charlotte Hornets", liga: "NBA", posicion: "Base", pts: 23.9, reb: 5.1, ast: 8.0 },
    { nombre: "Zion Williamson", equipo: "New Orleans Pelicans", liga: "NBA", posicion: "Ala-Pívot", pts: 22.9, reb: 5.8, ast: 5.0 },
    { nombre: "Victor Wembanyama", equipo: "San Antonio Spurs", liga: "NBA", posicion: "Pívot", pts: 21.4, reb: 10.6, ast: 3.9 },
    { nombre: "Chet Holmgren", equipo: "Oklahoma City Thunder", liga: "NBA", posicion: "Pívot", pts: 16.5, reb: 7.9, ast: 2.4 },
    { nombre: "Tyrese Haliburton", equipo: "Indiana Pacers", liga: "NBA", posicion: "Base", pts: 20.1, reb: 3.9, ast: 10.9 },
    { nombre: "Pascal Siakam", equipo: "Indiana Pacers", liga: "NBA", posicion: "Ala-Pívot", pts: 21.7, reb: 7.1, ast: 4.3 },
    { nombre: "Jalen Brunson", equipo: "New York Knicks", liga: "NBA", posicion: "Base", pts: 28.7, reb: 3.6, ast: 6.7 },
    { nombre: "Kawhi Leonard", equipo: "Los Angeles Clippers", liga: "NBA", posicion: "Alero", pts: 23.7, reb: 6.1, ast: 3.6 },
    { nombre: "Paul George", equipo: "Philadelphia 76ers", liga: "NBA", posicion: "Alero", pts: 22.6, reb: 5.2, ast: 3.5 },
    { nombre: "De'Aaron Fox", equipo: "San Antonio Spurs", liga: "NBA", posicion: "Base", pts: 24.5, reb: 4.6, ast: 6.1 },
    { nombre: "Damian Lillard", equipo: "Milwaukee Bucks", liga: "NBA", posicion: "Base", pts: 24.3, reb: 4.4, ast: 7.0 },

    // ==================== Euroliga (30 jugadores) ====================
    { nombre: "Kendrick Nunn", equipo: "Panathinaikos", liga: "Euroliga", posicion: "Base", pts: 21.1, reb: 3.6, ast: 4.3 },
    { nombre: "Sasha Vezenkov", equipo: "Olympiacos", liga: "Euroliga", posicion: "Ala-Pívot", pts: 20.2, reb: 6.8, ast: 1.9 },
    { nombre: "T.J. Shorts", equipo: "Paris Basketball", liga: "Euroliga", posicion: "Base", pts: 18.7, reb: 2.8, ast: 7.5 },
    { nombre: "Carsen Edwards", equipo: "Bayern Munich", liga: "Euroliga", posicion: "Escolta", pts: 19.6, reb: 2.6, ast: 2.9 },
    { nombre: "Nigel Hayes-Davis", equipo: "Fenerbahçe", liga: "Euroliga", posicion: "Alero", pts: 16.7, reb: 5.3, ast: 1.7 },
    { nombre: "Mike James", equipo: "AS Monaco", liga: "Euroliga", posicion: "Base", pts: 15.1, reb: 3.5, ast: 5.1 },
    { nombre: "Nikola Mirotic", equipo: "Barcelona", liga: "Euroliga", posicion: "Ala-Pívot", pts: 17.7, reb: 5.2, ast: 1.1 },
    { nombre: "Shane Larkin", equipo: "Anadolu Efes", liga: "Euroliga", posicion: "Base", pts: 14.5, reb: 2.8, ast: 4.6 },
    { nombre: "Walter Tavares", equipo: "Real Madrid", liga: "Euroliga", posicion: "Pívot", pts: 9.2, reb: 7.1, ast: 1.2 },
    { nombre: "Mario Hezonja", equipo: "Real Madrid", liga: "Euroliga", posicion: "Alero", pts: 14.1, reb: 4.1, ast: 2.2 },
    { nombre: "Wade Baldwin IV", equipo: "Maccabi Tel Aviv", liga: "Euroliga", posicion: "Base", pts: 15.9, reb: 3.7, ast: 5.0 },
    { nombre: "Chima Moneke", equipo: "Baskonia", liga: "Euroliga", posicion: "Ala-Pívot", pts: 13.2, reb: 6.3, ast: 1.9 },
    { nombre: "Lorenzo Brown", equipo: "Panathinaikos", liga: "Euroliga", posicion: "Base", pts: 12.9, reb: 3.2, ast: 5.9 },
    { nombre: "Kevin Punter", equipo: "Partizan", liga: "Euroliga", posicion: "Escolta", pts: 16.2, reb: 2.5, ast: 3.1 },
    { nombre: "Will Clyburn", equipo: "Crvena Zvezda", liga: "Euroliga", posicion: "Alero", pts: 14.5, reb: 4.2, ast: 2.2 },
    { nombre: "Tomas Satoransky", equipo: "Barcelona", liga: "Euroliga", posicion: "Base", pts: 9.2, reb: 3.7, ast: 4.9 },
    { nombre: "Kostas Sloukas", equipo: "Panathinaikos", liga: "Euroliga", posicion: "Base", pts: 11.8, reb: 2.9, ast: 5.2 },
    { nombre: "Dzanan Musa", equipo: "Real Madrid", liga: "Euroliga", posicion: "Alero", pts: 13.6, reb: 3.2, ast: 2.5 },
    { nombre: "Markus Howard", equipo: "Baskonia", liga: "Euroliga", posicion: "Escolta", pts: 18.0, reb: 2.5, ast: 3.1 },
    { nombre: "Keenan Evans", equipo: "Zalgiris Kaunas", liga: "Euroliga", posicion: "Base", pts: 14.1, reb: 2.9, ast: 4.8 },
    { nombre: "Johnathan Motley", equipo: "Fenerbahçe", liga: "Euroliga", posicion: "Pívot", pts: 13.4, reb: 5.6, ast: 1.8 },
    { nombre: "Darius Thompson", equipo: "ASVEL", liga: "Euroliga", posicion: "Base", pts: 11.9, reb: 3.2, ast: 5.7 },
    { nombre: "Alpha Diallo", equipo: "AS Monaco", liga: "Euroliga", posicion: "Alero", pts: 12.4, reb: 5.2, ast: 2.3 },
    { nombre: "Nick Calathes", equipo: "Fenerbahçe", liga: "Euroliga", posicion: "Base", pts: 8.5, reb: 4.1, ast: 6.1 },
    { nombre: "Kostas Papanikolaou", equipo: "Olympiacos", liga: "Euroliga", posicion: "Alero", pts: 9.5, reb: 4.2, ast: 2.2 },
    { nombre: "Sergio Rodriguez", equipo: "Real Madrid", liga: "Euroliga", posicion: "Base", pts: 7.8, reb: 2.1, ast: 4.5 },
    { nombre: "Maodo Lo", equipo: "ALBA Berlin", liga: "Euroliga", posicion: "Base", pts: 11.5, reb: 2.6, ast: 3.9 },
    { nombre: "Johannes Voigtmann", equipo: "Bayern Munich", liga: "Euroliga", posicion: "Pívot", pts: 8.9, reb: 5.4, ast: 2.4 },
    { nombre: "Shabazz Napier", equipo: "Olimpia Milano", liga: "Euroliga", posicion: "Base", pts: 14.2, reb: 3.1, ast: 4.6 },
    { nombre: "Jabari Parker", equipo: "Barcelona", liga: "Euroliga", posicion: "Ala-Pívot", pts: 10.5, reb: 4.4, ast: 1.5 },

    // ==================== ACB (30 jugadores) ====================
    { nombre: "Jerrick Harding", equipo: "MoraBanc Andorra", liga: "ACB", posicion: "Base", pts: 20.3, reb: 3.1, ast: 4.2 },
    { nombre: "Walter Tavares", equipo: "Real Madrid", liga: "ACB", posicion: "Pívot", pts: 11.5, reb: 8.1, ast: 1.5 },
    { nombre: "Marcelinho Huertas", equipo: "Lenovo Tenerife", liga: "ACB", posicion: "Base", pts: 13.2, reb: 2.5, ast: 7.1 },
    { nombre: "Derrick Alston Jr.", equipo: "Joventut Badalona", liga: "ACB", posicion: "Alero", pts: 17.3, reb: 4.5, ast: 2.1 },
    { nombre: "Giorgi Shermadini", equipo: "Lenovo Tenerife", liga: "ACB", posicion: "Pívot", pts: 14.8, reb: 6.2, ast: 1.1 },
    { nombre: "Kendrick Perry", equipo: "Unicaja", liga: "ACB", posicion: "Base", pts: 15.7, reb: 3.1, ast: 4.2 },
    { nombre: "Dzanan Musa", equipo: "Real Madrid", liga: "ACB", posicion: "Alero", pts: 15.1, reb: 3.2, ast: 2.5 },
    { nombre: "Nicolás Laprovíttola", equipo: "Barcelona", liga: "ACB", posicion: "Base", pts: 12.5, reb: 2.2, ast: 4.9 },
    { nombre: "Chima Moneke", equipo: "Baskonia", liga: "ACB", posicion: "Ala-Pívot", pts: 13.8, reb: 6.1, ast: 1.4 },
    { nombre: "Ante Tomić", equipo: "Joventut Badalona", liga: "ACB", posicion: "Pívot", pts: 11.5, reb: 7.2, ast: 2.5 },
    { nombre: "Tyson Pérez", equipo: "Dreamland Gran Canaria", liga: "ACB", posicion: "Ala-Pívot", pts: 12.8, reb: 6.4, ast: 2.2 },
    { nombre: "Joel Parra", equipo: "Barcelona", liga: "ACB", posicion: "Alero", pts: 9.5, reb: 4.1, ast: 1.4 },
    { nombre: "Alberto Abalde", equipo: "Baskonia", liga: "ACB", posicion: "Alero", pts: 8.9, reb: 3.5, ast: 2.4 },
    { nombre: "Markus Howard", equipo: "Baskonia", liga: "ACB", posicion: "Escolta", pts: 17.9, reb: 2.3, ast: 2.9 },
    { nombre: "Daulton Hommes", equipo: "Joventut Badalona", liga: "ACB", posicion: "Alero", pts: 13.6, reb: 4.2, ast: 1.5 },
    { nombre: "Tadas Sedekerskis", equipo: "Baskonia", liga: "ACB", posicion: "Ala-Pívot", pts: 8.4, reb: 5.9, ast: 2.2 },
    { nombre: "Semi Ojeleye", equipo: "Barcelona", liga: "ACB", posicion: "Ala-Pívot", pts: 9.8, reb: 4.3, ast: 0.8 },
    { nombre: "Kassius Robertson", equipo: "Unicaja", liga: "ACB", posicion: "Escolta", pts: 12.7, reb: 2.1, ast: 2.5 },
    { nombre: "Trevion Williams", equipo: "Unicaja", liga: "ACB", posicion: "Pívot", pts: 10.2, reb: 6.9, ast: 3.1 },
    { nombre: "Jaron Blossomgame", equipo: "Dreamland Gran Canaria", liga: "ACB", posicion: "Ala-Pívot", pts: 11.4, reb: 5.5, ast: 1.2 },
    { nombre: "Sylvain Francisco", equipo: "MoraBanc Andorra", liga: "ACB", posicion: "Base", pts: 14.6, reb: 2.9, ast: 5.3 },
    { nombre: "Shannon Evans", equipo: "UCAM Murcia", liga: "ACB", posicion: "Base", pts: 15.1, reb: 2.7, ast: 4.8 },
    { nombre: "Matt Mobley", equipo: "Basquet Girona", liga: "ACB", posicion: "Escolta", pts: 12.9, reb: 3.3, ast: 2.9 },
    { nombre: "Tyler Kalinoski", equipo: "Valencia Basket", liga: "ACB", posicion: "Escolta", pts: 10.5, reb: 3.8, ast: 2.4 },
    { nombre: "Joe Thomasson", equipo: "Río Breogán", liga: "ACB", posicion: "Base", pts: 11.7, reb: 2.9, ast: 4.4 },
    { nombre: "Vladimir Brodziansky", equipo: "Baxi Manresa", liga: "ACB", posicion: "Pívot", pts: 13.1, reb: 5.8, ast: 1.3 },
    { nombre: "Dejan Kravic", equipo: "UCAM Murcia", liga: "ACB", posicion: "Pívot", pts: 9.4, reb: 5.7, ast: 1.1 },
    { nombre: "Jaime Pradilla", equipo: "Valencia Basket", liga: "ACB", posicion: "Ala-Pívot", pts: 8.8, reb: 4.9, ast: 1.6 },
    { nombre: "Yankuba Sima", equipo: "Monbus Obradoiro", liga: "ACB", posicion: "Pívot", pts: 8.2, reb: 5.1, ast: 0.7 },
    { nombre: "Simon Birgander", equipo: "Baxi Manresa", liga: "ACB", posicion: "Pívot", pts: 9.5, reb: 6.2, ast: 0.9 },

    // ==================== BSL Turca (30 jugadores) ====================
    { nombre: "Hugo Besson", equipo: "Manisa Basket", liga: "BSL", posicion: "Base", pts: 18.5, reb: 4.2, ast: 5.1 },
    { nombre: "Marcquise Reed", equipo: "Tofaş", liga: "BSL", posicion: "Escolta", pts: 18.1, reb: 4.5, ast: 4.8 },
    { nombre: "Yannick Franke", equipo: "Onvo Büyükçekmece", liga: "BSL", posicion: "Alero", pts: 18.0, reb: 3.8, ast: 3.5 },
    { nombre: "Jordan Nwora", equipo: "Anadolu Efes", liga: "BSL", posicion: "Alero", pts: 18.6, reb: 6.2, ast: 2.1 },
    { nombre: "Scottie Wilbekin", equipo: "Fenerbahçe", liga: "BSL", posicion: "Base", pts: 16.2, reb: 2.8, ast: 4.0 },
    { nombre: "Johnathan Motley", equipo: "Fenerbahçe", liga: "BSL", posicion: "Pívot", pts: 15.5, reb: 6.0, ast: 1.5 },
    { nombre: "James Webb III", equipo: "Karşıyaka", liga: "BSL", posicion: "Ala-Pívot", pts: 15.8, reb: 7.2, ast: 1.8 },
    { nombre: "Angel Delgado", equipo: "Galatasaray", liga: "BSL", posicion: "Pívot", pts: 12.4, reb: 8.2, ast: 2.0 },
    { nombre: "D.J. Kennedy", equipo: "Karşıyaka", liga: "BSL", posicion: "Alero", pts: 14.5, reb: 5.5, ast: 3.2 },
    { nombre: "Okben Ulubay", equipo: "Anadolu Efes", liga: "BSL", posicion: "Alero", pts: 10.9, reb: 4.7, ast: 2.5 },
    { nombre: "Vasilije Micić", equipo: "Anadolu Efes", liga: "BSL", posicion: "Base", pts: 13.8, reb: 2.9, ast: 5.6 },
    { nombre: "Tyler Dorsey", equipo: "Fenerbahçe", liga: "BSL", posicion: "Escolta", pts: 11.5, reb: 2.8, ast: 2.2 },
    { nombre: "Derek Willis", equipo: "Bahçeşehir Koleji", liga: "BSL", posicion: "Ala-Pívot", pts: 12.3, reb: 5.9, ast: 1.5 },
    { nombre: "Sam Dekker", equipo: "Anadolu Efes", liga: "BSL", posicion: "Alero", pts: 11.2, reb: 4.7, ast: 1.9 },
    { nombre: "Markel Brown", equipo: "Galatasaray", liga: "BSL", posicion: "Escolta", pts: 14.2, reb: 4.1, ast: 3.3 },
    { nombre: "Raymar Morgan", equipo: "Tofaş", liga: "BSL", posicion: "Ala-Pívot", pts: 13.3, reb: 5.8, ast: 1.8 },
    { nombre: "Petr Cornelie", equipo: "Fenerbahçe", liga: "BSL", posicion: "Pívot", pts: 8.9, reb: 5.2, ast: 1.1 },
    { nombre: "Achille Polonara", equipo: "Fenerbahçe", liga: "BSL", posicion: "Ala-Pívot", pts: 8.5, reb: 5.1, ast: 1.5 },
    { nombre: "Dyshawn Pierre", equipo: "Fenerbahçe", liga: "BSL", posicion: "Alero", pts: 9.2, reb: 4.3, ast: 2.0 },
    { nombre: "Johnathan Williams", equipo: "Bahçeşehir Koleji", liga: "BSL", posicion: "Pívot", pts: 11.7, reb: 7.5, ast: 1.2 },
    { nombre: "Devon Hall", equipo: "Beşiktaş", liga: "BSL", posicion: "Escolta", pts: 11.4, reb: 3.9, ast: 3.8 },
    { nombre: "Amath M'Baye", equipo: "Galatasaray", liga: "BSL", posicion: "Ala-Pívot", pts: 12.9, reb: 5.2, ast: 1.5 },
    { nombre: "Tonye Jekiri", equipo: "Fenerbahçe", liga: "BSL", posicion: "Pívot", pts: 7.2, reb: 5.8, ast: 1.1 },
    { nombre: "Tyrique Jones", equipo: "Pınar Karşıyaka", liga: "BSL", posicion: "Pívot", pts: 11.6, reb: 8.3, ast: 1.2 },
    { nombre: "Jehyve Floyd", equipo: "Merkezefendi Bld.", liga: "BSL", posicion: "Ala-Pívot", pts: 9.8, reb: 5.6, ast: 1.9 },
    { nombre: "Muhammed Baygül", equipo: "Tofaş", liga: "BSL", posicion: "Base", pts: 10.4, reb: 2.5, ast: 4.3 },
    { nombre: "Sean Kilpatrick", equipo: "Türk Telekom", liga: "BSL", posicion: "Escolta", pts: 15.2, reb: 3.2, ast: 2.4 },
    { nombre: "Jaleen Smith", equipo: "Bursaspor", liga: "BSL", posicion: "Base", pts: 13.5, reb: 3.5, ast: 4.9 },
    { nombre: "Tarik Black", equipo: "Anadolu Efes", liga: "BSL", posicion: "Pívot", pts: 7.8, reb: 5.5, ast: 0.8 },
    { nombre: "Devin Williams", equipo: "Fenerbahçe", liga: "BSL", posicion: "Ala-Pívot", pts: 9.4, reb: 5.0, ast: 1.1 },

    // ==================== VTB United League (30 jugadores) ====================
    { nombre: "Dwayne Bacon", equipo: "Zenit St. Petersburg", liga: "VTB", posicion: "Alero", pts: 22.1, reb: 5.3, ast: 3.8 },
    { nombre: "Melo Trimble", equipo: "CSKA Moscow", liga: "VTB", posicion: "Base", pts: 18.5, reb: 4.2, ast: 6.5 },
    { nombre: "Jalen Reynolds", equipo: "UNICS Kazan", liga: "VTB", posicion: "Pívot", pts: 17.8, reb: 8.5, ast: 2.2 },
    { nombre: "Xavier Moon", equipo: "Zenit St. Petersburg", liga: "VTB", posicion: "Base", pts: 16.9, reb: 5.5, ast: 7.8 },
    { nombre: "Markell Johnson", equipo: "Astana", liga: "VTB", posicion: "Base", pts: 15.5, reb: 4.2, ast: 8.5 },
    { nombre: "Casper Ware", equipo: "Lokomotiv Kuban", liga: "VTB", posicion: "Base", pts: 17.2, reb: 2.5, ast: 5.2 },
    { nombre: "DeVaughn Akoon-Purcell", equipo: "UNICS Kazan", liga: "VTB", posicion: "Escolta", pts: 16.4, reb: 5.1, ast: 3.2 },
    { nombre: "Jordan Loyd", equipo: "Zenit St. Petersburg", liga: "VTB", posicion: "Escolta", pts: 15.8, reb: 4.1, ast: 4.5 },
    { nombre: "Nikita Mikhailovskii", equipo: "CSKA Moscow", liga: "VTB", posicion: "Alero", pts: 15.3, reb: 4.7, ast: 2.1 },
    { nombre: "Alexey Shved", equipo: "CSKA Moscow", liga: "VTB", posicion: "Escolta", pts: 14.8, reb: 3.5, ast: 5.5 },
    { nombre: "Mario Hezonja", equipo: "UNICS Kazan", liga: "VTB", posicion: "Alero", pts: 14.1, reb: 4.2, ast: 2.3 },
    { nombre: "Nikita Kurbanov", equipo: "CSKA Moscow", liga: "VTB", posicion: "Alero", pts: 7.2, reb: 4.1, ast: 1.9 },
    { nombre: "Andrey Vorontsevich", equipo: "CSKA Moscow", liga: "VTB", posicion: "Ala-Pívot", pts: 6.9, reb: 3.9, ast: 1.4 },
    { nombre: "Nikola Milutinov", equipo: "Zenit St. Petersburg", liga: "VTB", posicion: "Pívot", pts: 11.4, reb: 7.2, ast: 1.3 },
    { nombre: "Arturas Gudaitis", equipo: "Lokomotiv Kuban", liga: "VTB", posicion: "Pívot", pts: 10.5, reb: 6.5, ast: 0.9 },
    { nombre: "Darius Thompson", equipo: "UNICS Kazan", liga: "VTB", posicion: "Base", pts: 11.8, reb: 3.2, ast: 5.5 },
    { nombre: "Will Cummings", equipo: "Parma", liga: "VTB", posicion: "Base", pts: 13.2, reb: 3.0, ast: 4.8 },
    { nombre: "Joe Ragland", equipo: "Nizhny Novgorod", liga: "VTB", posicion: "Base", pts: 10.9, reb: 3.1, ast: 6.2 },
    { nombre: "Tim Abromaitis", equipo: "CSKA Moscow", liga: "VTB", posicion: "Ala-Pívot", pts: 8.9, reb: 4.5, ast: 1.2 },
    { nombre: "Stefan Moody", equipo: "Enisey", liga: "VTB", posicion: "Base", pts: 16.1, reb: 2.8, ast: 4.1 },
    { nombre: "Dmitry Kulagin", equipo: "MBA-MAI", liga: "VTB", posicion: "Escolta", pts: 12.3, reb: 3.7, ast: 2.9 },
    { nombre: "Sergey Karasev", equipo: "Lokomotiv Kuban", liga: "VTB", posicion: "Alero", pts: 10.2, reb: 3.5, ast: 2.0 },
    { nombre: "Anton Astapkovich", equipo: "Zenit St. Petersburg", liga: "VTB", posicion: "Alero", pts: 8.7, reb: 3.2, ast: 1.5 },
    { nombre: "Evgeny Voronov", equipo: "UNICS Kazan", liga: "VTB", posicion: "Escolta", pts: 7.5, reb: 2.5, ast: 1.8 },
    { nombre: "Semen Antonov", equipo: "Khimki", liga: "VTB", posicion: "Ala-Pívot", pts: 6.8, reb: 3.9, ast: 1.2 },
    { nombre: "Andrey Desiatnikov", equipo: "Samara", liga: "VTB", posicion: "Pívot", pts: 8.2, reb: 5.1, ast: 0.7 },
    { nombre: "Stanislav Ilnitskiy", equipo: "Uralmash", liga: "VTB", posicion: "Ala-Pívot", pts: 7.9, reb: 4.3, ast: 1.1 },
    { nombre: "Vitaly Fridzon", equipo: "Nizhny Novgorod", liga: "VTB", posicion: "Escolta", pts: 6.5, reb: 2.1, ast: 1.4 },
    { nombre: "Evgeny Baburin", equipo: "Zenit St. Petersburg", liga: "VTB", posicion: "Escolta", pts: 5.9, reb: 2.3, ast: 1.1 },
    { nombre: "Mikhail Kulagin", equipo: "CSKA Moscow", liga: "VTB", posicion: "Base", pts: 9.1, reb: 2.2, ast: 3.3 },

    // ==================== LNB Pro A (30 jugadores) ====================
    { nombre: "T.J. Shorts", equipo: "Paris Basketball", liga: "LNB Pro A", posicion: "Base", pts: 18.5, reb: 3.1, ast: 7.9 },
    { nombre: "Nadir Hifi", equipo: "Paris Basketball", liga: "LNB Pro A", posicion: "Escolta", pts: 17.2, reb: 3.5, ast: 4.5 },
    { nombre: "Mike James", equipo: "AS Monaco", liga: "LNB Pro A", posicion: "Base", pts: 16.4, reb: 3.8, ast: 5.2 },
    { nombre: "Elie Okobo", equipo: "ASVEL", liga: "LNB Pro A", posicion: "Base", pts: 15.9, reb: 3.2, ast: 6.1 },
    { nombre: "Matt Morgan", equipo: "ASVEL", liga: "LNB Pro A", posicion: "Escolta", pts: 15.0, reb: 2.8, ast: 4.5 },
    { nombre: "Nick Johnson", equipo: "Saint-Quentin", liga: "LNB Pro A", posicion: "Base", pts: 14.8, reb: 4.2, ast: 6.4 },
    { nombre: "Alpha Diallo", equipo: "AS Monaco", liga: "LNB Pro A", posicion: "Alero", pts: 14.2, reb: 5.8, ast: 3.2 },
    { nombre: "Marcus Keene", equipo: "Strasbourg", liga: "LNB Pro A", posicion: "Base", pts: 16.5, reb: 3.0, ast: 6.0 },
    { nombre: "John Brown III", equipo: "Strasbourg", liga: "LNB Pro A", posicion: "Ala-Pívot", pts: 13.5, reb: 6.8, ast: 2.5 },
    { nombre: "Youssoupha Fall", equipo: "Metropolitans 92", liga: "LNB Pro A", posicion: "Pívot", pts: 12.5, reb: 8.5, ast: 1.2 },
    { nombre: "Retin Obasohan", equipo: "Le Mans Sarthe", liga: "LNB Pro A", posicion: "Base", pts: 13.1, reb: 3.2, ast: 5.1 },
    { nombre: "Jaron Blossomgame", equipo: "JDA Dijon", liga: "LNB Pro A", posicion: "Ala-Pívot", pts: 12.8, reb: 6.2, ast: 1.5 },
    { nombre: "Bonzie Colson", equipo: "ASVEL", liga: "LNB Pro A", posicion: "Ala-Pívot", pts: 11.9, reb: 5.5, ast: 1.2 },
    { nombre: "David Lighty", equipo: "ASVEL", liga: "LNB Pro A", posicion: "Alero", pts: 9.5, reb: 3.3, ast: 2.4 },
    { nombre: "William Howard", equipo: "AS Monaco", liga: "LNB Pro A", posicion: "Alero", pts: 10.2, reb: 4.1, ast: 1.8 },
    { nombre: "Jacques Alingue", equipo: "SIG Strasbourg", liga: "LNB Pro A", posicion: "Pívot", pts: 7.5, reb: 5.9, ast: 1.5 },
    { nombre: "Isiaha Mike", equipo: "Metropolitans 92", liga: "LNB Pro A", posicion: "Alero", pts: 12.4, reb: 5.1, ast: 1.7 },
    { nombre: "Tyrone Wallace", equipo: "AS Monaco", liga: "LNB Pro A", posicion: "Escolta", pts: 11.3, reb: 3.3, ast: 2.8 },
    { nombre: "Gabe York", equipo: "Cholet Basket", liga: "LNB Pro A", posicion: "Escolta", pts: 15.8, reb: 2.9, ast: 3.4 },
    { nombre: "Norris Cole", equipo: "AS Monaco", liga: "LNB Pro A", posicion: "Base", pts: 9.8, reb: 2.1, ast: 3.9 },
    { nombre: "Justin Robinson", equipo: "Paris Basketball", liga: "LNB Pro A", posicion: "Base", pts: 12.7, reb: 2.8, ast: 5.2 },
    { nombre: "John Jenkins", equipo: "AS Monaco", liga: "LNB Pro A", posicion: "Escolta", pts: 11.5, reb: 2.4, ast: 1.9 },
    { nombre: "Obi Emegano", equipo: "Élan Béarnais", liga: "LNB Pro A", posicion: "Alero", pts: 13.9, reb: 4.2, ast: 2.1 },
    { nombre: "Zach Lofton", equipo: "JL Bourg", liga: "LNB Pro A", posicion: "Escolta", pts: 14.5, reb: 3.1, ast: 2.5 },
    { nombre: "Chris Johnson", equipo: "Limoges CSP", liga: "LNB Pro A", posicion: "Alero", pts: 11.2, reb: 4.5, ast: 1.5 },
    { nombre: "D.J. Seeley", equipo: "BCM Gravelines", liga: "LNB Pro A", posicion: "Escolta", pts: 12.3, reb: 3.1, ast: 3.2 },
    { nombre: "Marcus Foster", equipo: "SIG Strasbourg", liga: "LNB Pro A", posicion: "Escolta", pts: 14.1, reb: 3.5, ast: 2.8 },
    { nombre: "Jordan McRae", equipo: "JDA Dijon", liga: "LNB Pro A", posicion: "Alero", pts: 13.4, reb: 4.2, ast: 2.2 },
    { nombre: "JaJuan Johnson", equipo: "Le Mans Sarthe", liga: "LNB Pro A", posicion: "Pívot", pts: 12.9, reb: 6.1, ast: 1.1 },
    { nombre: "Amine Noua", equipo: "Élan Chalon", liga: "LNB Pro A", posicion: "Ala-Pívot", pts: 11.7, reb: 5.2, ast: 1.4 }
];

const LEAGUE_BADGE_CLASS = {
    NBA: "liga-nba",
    Euroliga: "liga-euroliga",
    ACB: "liga-acb",
    BSL: "liga-bsl",
    VTB: "liga-vtb",
    "LNB Pro A": "liga-lnb"
};

let currentSort = { column: null, ascending: true };
let searchTerm = "";
let currentLeague = "all";

function formatStat(n) {
    return typeof n === "number" ? n.toFixed(1) : n;
}

function leagueBadgeClass(liga) {
    return LEAGUE_BADGE_CLASS[liga] || "liga-euroliga";
}

function updateResultsMeta(count) {
    const el = document.getElementById("rowVisible");
    if (el) el.textContent = String(count);
}

function updateSortHeaders() {
    document.querySelectorAll("th[data-sort]").forEach(th => {
        th.classList.remove("is-sorted");
        const icon = th.querySelector("i");
        if (icon) icon.setAttribute("data-lucide", "chevrons-up-down");
        
        const col = th.getAttribute("data-sort");
        if (currentSort.column === col) {
            th.classList.add("is-sorted");
            if (icon) icon.setAttribute("data-lucide", currentSort.ascending ? "chevron-up" : "chevron-down");
        }
    });
    if (window.lucide) lucide.createIcons();
}

/**
 * Smart Filter Parser
 * Detects keywords for League, Position, and Range comparisons.
 */
function parseSmartFilter(text) {
    const filters = {
        leagues: [],
        positions: [],
        ranges: [],
        query: ""
    };

    if (!text) return filters;

    let remaining = text;

    // Detect Leagues
    const leagueKeywords = ["nba", "euroliga", "acb", "bsl", "vtb", "lnb"];
    leagueKeywords.forEach(l => {
        const regex = new RegExp(l, "gi");
        if (regex.test(remaining)) {
            filters.leagues.push(l.toUpperCase());
            remaining = remaining.replace(regex, "");
        }
    });

    // Detect Positions
    const posKeywords = ["base", "escolta", "alero", "ala-pívot", "pívot", "pivot"];
    posKeywords.forEach(p => {
        const regex = new RegExp(p, "gi");
        if (regex.test(remaining)) {
            filters.positions.push(p === "pivot" ? "Pívot" : p.charAt(0).toUpperCase() + p.slice(1));
            remaining = remaining.replace(regex, "");
        }
    });

    // Detect Ranges: (pts|reb|ast) (>|<|=) (\d+)
    const rangeRegex = /(pts|reb|ast)\s*([><=])\s*(\d+(\.\d+)?)/gi;
    let match;
    while ((match = rangeRegex.exec(text)) !== null) {
        filters.ranges.push({
            stat: match[1].toLowerCase(),
            op: match[2],
            val: parseFloat(match[3])
        });
        remaining = remaining.replace(match[0], "");
    }

    // Remaining text is the name/team query
    filters.query = remaining.trim();
    
    return filters;
}

function updateActiveFilterChips(filters) {
    const container = document.getElementById("activeFilters");
    if (!container) return;
    container.innerHTML = "";

    const addChip = (label) => {
        const chip = document.createElement("span");
        chip.className = "filter-chip";
        chip.innerHTML = `<span>${label}</span>`;
        container.appendChild(chip);
    };

    filters.leagues.forEach(l => addChip(`Liga: ${l}`));
    filters.positions.forEach(p => addChip(`Pos: ${p}`));
    filters.ranges.forEach(r => addChip(`${r.stat.toUpperCase()} ${r.op} ${r.val}`));
    
    if (currentLeague !== "all") addChip(`Liga: ${currentLeague}`);
}

function renderTable() {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    const filters = parseSmartFilter(searchTerm);
    updateActiveFilterChips(filters);

    let filteredData = players.filter(player => {
        // Global League Select
        if (currentLeague !== "all" && player.liga !== currentLeague) return false;

        // Smart League Filter
        if (filters.leagues.length > 0 && !filters.leagues.some(l => player.liga.toUpperCase().includes(l))) return false;

        // Smart Position Filter
        if (filters.positions.length > 0 && !filters.positions.some(p => player.posicion.toLowerCase().includes(p.toLowerCase()))) return false;

        // Range Filters
        for (const r of filters.ranges) {
            const playerVal = player[r.stat];
            if (r.op === ">" && !(playerVal > r.val)) return false;
            if (r.op === "<" && !(playerVal < r.val)) return false;
            if (r.op === "=" && !(playerVal === r.val)) return false;
        }

        // Search Query (Name or Team)
        if (filters.query) {
            const q = filters.query.toLowerCase();
            return player.nombre.toLowerCase().includes(q) || player.equipo.toLowerCase().includes(q);
        }

        return true;
    });

    if (currentSort.column) {
        filteredData.sort((a, b) => {
            let valA = a[currentSort.column];
            let valB = b[currentSort.column];
            if (typeof valA === "string") {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }
            if (valA < valB) return currentSort.ascending ? -1 : 1;
            if (valA > valB) return currentSort.ascending ? 1 : -1;
            return 0;
        });
    }

    updateResultsMeta(filteredData.length);
    updateSortHeaders();

    if (filteredData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 3rem; color: var(--color-muted);">
                    No se encontraron jugadores con los filtros aplicados.
                </td>
            </tr>`;
        return;
    }

    filteredData.forEach((player, idx) => {
        const row = document.createElement("tr");
        row.style.animation = `fadeIn 0.3s ease forwards ${Math.min(idx * 0.02, 0.5)}s`;
        row.style.opacity = "0";
        const badge = leagueBadgeClass(player.liga);
        row.innerHTML = `
            <td class="td-name">${player.nombre}</td>
            <td>${player.equipo}</td>
            <td><span class="liga-badge ${badge}">${player.liga}</span></td>
            <td>${player.posicion}</td>
            <td class="td-stat"><span class="stat-pill stat-pts">${formatStat(player.pts)}</span></td>
            <td class="td-stat"><span class="stat-pill stat-reb">${formatStat(player.reb)}</span></td>
            <td class="td-stat"><span class="stat-pill stat-ast">${formatStat(player.ast)}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function setupSorting() {
    const headers = document.querySelectorAll("th[data-sort]");
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const column = header.getAttribute("data-sort");
            if (currentSort.column === column) {
                currentSort.ascending = !currentSort.ascending;
            } else {
                currentSort.column = column;
                currentSort.ascending = true;
            }
            renderTable();
        });
    });
}

function setupFilters() {
    const leagueSelect = document.getElementById("leagueFilter");
    if (leagueSelect) {
        leagueSelect.addEventListener("change", (e) => {
            currentLeague = e.target.value;
            renderTable();
        });
    }

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchTerm = e.target.value;
            renderTable();
        });
    }

    const resetBtn = document.getElementById("resetFilter");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            if (leagueSelect) leagueSelect.value = "all";
            if (searchInput) searchInput.value = "";
            currentLeague = "all";
            searchTerm = "";
            renderTable();
        });
    }
}

function init() {
    renderTable();
    setupSorting();
    setupFilters();
}

document.addEventListener("DOMContentLoaded", init);
