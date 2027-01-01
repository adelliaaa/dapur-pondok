// id: [name, aisle, unit, price Rp per kg (g) or per piece (pc), protein g per 100 g or per piece]
// Prices are estimates for Bandung, 1 Jan 2027. Editable inside the app.
const ING = {
 ayam:["Ayam (halal)","Protein","g",40000,18], telur:["Telur","Protein","pc",1750,6.5], sapi:["Daging sapi (halal)","Protein","g",145000,21],
 tempe:["Tempe","Protein","g",16000,19], tahu:["Tahu","Protein","g",14000,9], kembung:["Ikan kembung","Protein","g",44000,13],
 lele:["Lele","Protein","g",32000,11], tongkol:["Ikan tongkol","Protein","g",38000,17], udang:["Udang","Protein","g",95000,18],
 kacang:["Kacang tanah","Protein","g",34000,25], oncom:["Oncom","Protein","g",18000,13],
 jagung:["Jagung manis","Vegetables","pc",4000,4], kangkung:["Kangkung","Vegetables","g",12000,2.6], bayam:["Bayam","Vegetables","g",14000,2.9],
 wortel:["Wortel","Vegetables","g",18000,1], kol:["Kol","Vegetables","g",12000,1.3], buncis:["Buncis","Vegetables","g",20000,1.8],
 kacangpj:["Kacang panjang","Vegetables","g",18000,2.8], tauge:["Tauge","Vegetables","g",12000,3], timun:["Timun","Vegetables","g",12000,.7],
 kemangi:["Kemangi","Vegetables","g",30000,3], terong:["Terong","Vegetables","g",14000,1], labu:["Labu siam","Vegetables","g",10000,.8],
 kentang:["Kentang","Vegetables","g",18000,2], tomat:["Tomat","Vegetables","g",16000,.9], daunb:["Daun bawang","Vegetables","g",24000,1.8],
 brokoli:["Brokoli","Vegetables","g",35000,2.8], sawi:["Sawi","Vegetables","g",14000,1.5],
 bmerah:["Bawang merah","Spices","g",40000,0], bputih:["Bawang putih","Spices","g",40000,0], cabai:["Cabai merah","Spices","g",75000,0],
 rawit:["Cabai rawit","Spices","g",100000,0], kunyit:["Kunyit","Spices","g",20000,0], jahe:["Jahe","Spices","g",35000,0],
 lengkuas:["Lengkuas","Spices","g",20000,0], serai:["Serai","Spices","pc",500,0], kencur:["Kencur","Spices","g",50000,0],
 salam:["Daun salam dan daun jeruk","Spices","pc",200,0], asam:["Asam jawa","Spices","g",30000,0], ketumbar:["Ketumbar","Spices","g",60000,0],
 beras:["Beras","Pantry","g",15500,7], minyak:["Minyak goreng","Pantry","g",21000,0], santan:["Santan","Pantry","g",40000,2],
 kecap:["Kecap manis (label halal)","Pantry","g",36000,0], saus:["Saus tiram (label halal)","Pantry","g",45000,0],
 gula:["Gula merah","Pantry","g",28000,0], garam:["Garam","Pantry","g",12000,0], tepung:["Tepung terigu","Pantry","g",12000,10],
 tberas:["Tepung beras","Pantry","g",16000,6], terasi:["Terasi","Pantry","g",80000,0], kelapa:["Kelapa parut","Pantry","g",25000,3]
};

// Amounts serve 2 people. type: p=protein, v=vegetable, s=snack. b=suits breakfast. w=Wikipedia titles for the photo.
const R = [];
function add(id,name,en,type,mins,tags,w,ing,steps){R.push({id,name,en,type,mins,tags,w,ing,steps:steps.split("|")})}
add("ayamgoreng","Ayam goreng kuning","Ayam goreng bumbu kuning","p",45,["Sundanese"],["id:Ayam goreng","en:Ayam goreng"],
 {ayam:300,bputih:12,bmerah:20,kunyit:8,ketumbar:3,serai:1,salam:3,garam:5,minyak:40},
 "Haluskan bawang merah, bawang putih, kunyit, dan ketumbar dengan sedikit air.|Ungkep ayam bersama bumbu, serai, daun, garam, dan 200 ml air dengan panci tertutup sekitar 25 menit sampai matang dan hampir kering.|Goreng dalam minyak panas 3–4 menit tiap sisi sampai keemasan.");
add("ayambakar","Ayam bakar kecap","Ayam bakar bumbu kecap","p",45,[],["id:Ayam bakar","en:Ayam bakar"],
 {ayam:300,kecap:30,bmerah:25,bputih:12,ketumbar:3,gula:8,garam:4,minyak:10},
 "Haluskan bawang merah, bawang putih, dan ketumbar, lalu tumis sampai harum.|Masukkan ayam, gula merah, garam, dan 200 ml air. Ungkep sekitar 25 menit sampai matang.|Olesi kecap dan minyak, lalu bakar sampai pinggirnya kecokelatan.");
add("ayamgeprek","Ayam geprek","Ayam tepung dengan sambal bawang","p",35,[],["id:Ayam geprek","en:Ayam geprek"],
 {ayam:300,tepung:80,tberas:20,bputih:12,rawit:15,garam:5,minyak:80},
 "Lumuri ayam dengan setengah bawang putih dan garam.|Celupkan ke adonan tepung encer, lalu gulingkan ke tepung terigu campur tepung beras.|Goreng dengan api sedang sekitar 12 menit sampai matang.|Ulek cabai, bawang putih, dan garam, siram sesendok minyak panas, lalu geprek ayamnya.");
add("sotoayam","Soto ayam","Sup ayam kuah kuning","p",50,[],["id:Soto ayam","en:Soto ayam"],
 {ayam:250,telur:2,tauge:80,kol:80,daunb:15,bmerah:20,bputih:12,kunyit:8,jahe:6,serai:2,salam:3,garam:7,minyak:15},
 "Rebus ayam dalam 1 liter air. Rebus telur terpisah.|Haluskan bawang merah, bawang putih, kunyit, dan jahe, tumis dengan serai dan daun, lalu masukkan ke kaldu.|Masak 25 menit, angkat ayam, goreng sebentar, lalu suwir.|Tata kol, tauge, ayam, dan telur di mangkuk, lalu siram kuah.");
add("opor","Opor ayam","Ayam kuah santan","p",50,[],["id:Opor ayam","en:Opor ayam"],
 {ayam:300,santan:120,bmerah:25,bputih:12,ketumbar:4,lengkuas:10,serai:1,salam:4,garam:6,minyak:15},
 "Haluskan bawang merah, bawang putih, dan ketumbar, tumis bersama lengkuas, serai, dan daun.|Masukkan ayam, aduk sampai berubah warna.|Tambahkan 250 ml air, masak 25 menit.|Tuang santan, masak pelan 10 menit tanpa mendidih keras.");
add("rendang","Rendang sapi","Daging masak bumbu santan","p",180,[],["id:Rendang","en:Rendang"],
 {sapi:250,santan:250,cabai:40,bmerah:40,bputih:16,jahe:8,lengkuas:15,serai:2,salam:5,garam:7},
 "Haluskan cabai, bawang merah, bawang putih, dan jahe.|Panaskan santan, bumbu, lengkuas, serai, dan daun sambil diaduk.|Masukkan daging, masak api kecil sambil sesekali diaduk sekitar 2½ jam sampai gelap dan hampir kering.");
add("semur","Semur daging","Daging kuah kecap","p",90,[],["id:Semur","en:Semur (Indonesian stew)"],
 {sapi:200,kentang:200,kecap:40,bmerah:30,bputih:12,tomat:60,jahe:5,garam:4,minyak:15},
 "Tumis irisan bawang merah, bawang putih, dan jahe.|Masukkan daging, aduk sampai berubah warna.|Tambahkan kecap, tomat, garam, dan 500 ml air. Masak tertutup 60 menit.|Masukkan kentang, masak sampai empuk dan kuah mengental.");
add("telurbalado","Telur balado","Telur dengan sambal balado","p",30,["b"],["id:Telur balado","id:Balado","en:Balado"],
 {telur:4,cabai:40,bmerah:25,bputih:8,tomat:60,gula:5,garam:4,minyak:30},
 "Rebus telur 9 menit lalu kupas.|Goreng sebentar sampai berkulit.|Ulek kasar cabai, bawang merah, bawang putih, dan tomat, tumis sampai keluar minyak.|Masukkan gula, garam, dan telur, aduk sampai terbalut.");
add("dadar","Telur dadar daun bawang","Omelet daun bawang","p",10,["b"],["id:Telur dadar","en:Omelette"],
 {telur:4,daunb:20,bmerah:15,cabai:8,garam:3,minyak:15},
 "Kocok telur dengan irisan daun bawang, bawang merah, cabai, dan garam.|Panaskan minyak, tuang, masak sampai pinggirnya garing.|Balik dan masak 1 menit lagi.");
add("orakarik","Orak-arik telur sayur","Telur orak-arik dengan sayur","p",15,["b"],["en:Scrambled eggs","id:Telur orak-arik"],
 {telur:4,wortel:60,kol:80,bputih:8,garam:3,minyak:10},
 "Tumis bawang putih, lalu wortel iris tipis 2 menit.|Masukkan kol dan sedikit air sampai setengah layu.|Sisihkan, orak-arik telur, campur semua, lalu bumbui.");
add("pepes","Pepes ikan kemangi","Ikan kukus bumbu dalam daun pisang","p",50,["Sundanese"],["id:Pepes","en:Pepes"],
 {kembung:350,kemangi:30,tomat:60,bmerah:30,bputih:12,cabai:20,kunyit:8,serai:2,salam:4,garam:6},
 "Bersihkan ikan. Haluskan bawang merah, bawang putih, cabai, kunyit, dan garam.|Lumuri ikan, beri kemangi, tomat, serai, dan daun.|Bungkus daun pisang, kukus 30 menit.|Panggang bungkusan di wajan kering 5 menit. Daun pisang bisa dibeli di pasar, atau pakai kertas baking.");
add("lele","Pecel lele","Lele goreng dengan sambal","p",30,[],["id:Pecel lele","en:Pecel lele"],
 {lele:400,bputih:12,kunyit:6,ketumbar:3,cabai:25,rawit:8,tomat:80,terasi:4,gula:4,garam:6,kemangi:15,timun:100,minyak:60},
 "Lumuri lele dengan bawang putih, kunyit, ketumbar, dan garam halus, diamkan 10 menit.|Goreng sampai garing.|Goreng cabai, tomat, dan terasi, lalu ulek dengan gula dan garam.|Sajikan dengan timun dan kemangi.");
add("tongkol","Tongkol suwir pedas","Tongkol suwir bumbu pedas","p",35,["b"],["id:Ikan tongkol","en:Mackerel tuna"],
 {tongkol:300,cabai:25,rawit:8,bmerah:30,bputih:12,serai:1,salam:3,kemangi:20,garam:5,minyak:20},
 "Kukus atau rebus ikan sampai matang, suwir dan buang tulangnya.|Tumis irisan cabai, bawang merah, bawang putih, serai, dan daun.|Masukkan ikan dan garam, masak sampai agak kering. Aduk kemangi.");
add("udang","Udang saus tiram","Udang tumis saus tiram","p",20,[],["id:Udang saus tiram","en:Shrimp"],
 {udang:250,saus:25,bputih:12,daunb:20,cabai:10,minyak:15},
 "Kupas dan bersihkan udang.|Tumis bawang putih dan cabai, masukkan udang sampai berubah warna.|Tambahkan saus tiram, sedikit air, dan daun bawang. Angkat begitu saus meresap.");
add("orek","Orek tempe","Tempe manis pedas","p",20,["b"],["id:Orek tempe","id:Tempe","en:Tempeh"],
 {tempe:250,kecap:25,bmerah:20,bputih:8,cabai:15,lengkuas:8,gula:8,garam:3,minyak:30},
 "Potong tempe kecil memanjang, goreng sampai agak kering.|Tumis bawang merah, bawang putih, cabai, dan lengkuas.|Tambahkan kecap, gula, garam, dan sedikit air, lalu aduk tempe sampai mengkilap.");
add("mendoan","Tempe mendoan","Tempe goreng tepung setengah matang","s",20,[],["id:Mendoan","en:Mendoan"],
 {tempe:200,tepung:70,tberas:20,daunb:15,ketumbar:2,kencur:4,bputih:6,garam:4,minyak:60},
 "Iris tempe tipis.|Haluskan bawang putih, ketumbar, kencur, dan garam, kocok dengan kedua tepung, daun bawang, dan air.|Celupkan lalu goreng sebentar di minyak panas supaya tetap lembut.");
add("pepestahu","Pepes tahu","Tahu kukus bumbu dalam daun pisang","p",40,["Sundanese"],["id:Pepes tahu","id:Pepes","en:Pepes"],
 {tahu:300,telur:1,kemangi:20,bmerah:20,bputih:8,cabai:12,kunyit:4,garam:4,salam:2},
 "Hancurkan tahu.|Campur bumbu halus, telur, kemangi, dan daun.|Bungkus daun pisang, kukus 25 menit, lalu panggang sebentar.");
add("tahutelur","Tahu telur","Telur tahu garing dengan bumbu kacang","p",25,[],["id:Tahu telur","en:Tahu telur"],
 {tahu:250,telur:3,tauge:60,kacang:40,kecap:20,bputih:6,rawit:5,garam:3,minyak:40},
 "Potong dadu tahu dan goreng sebentar.|Tuang telur kocok bergaram, masak kedua sisi.|Ulek kacang goreng, bawang putih, dan cabai, encerkan dengan kecap dan air.|Beri tauge dan siram bumbu.");
add("tumisoncom","Tumis oncom leunca","Oncom tumis khas Sunda","p",20,["Sundanese","b"],["id:Oncom","en:Oncom"],
 {oncom:250,kemangi:20,daunb:15,bmerah:25,bputih:8,cabai:15,kencur:5,gula:4,garam:4,minyak:20},
 "Hancurkan oncom.|Tumis bawang merah, bawang putih, cabai, dan kencur yang sudah diulek.|Masukkan oncom, gula, garam, dan sedikit air. Terakhir beri kemangi dan daun bawang. Tambahkan leunca kalau ada di warung.");
add("asem","Sayur asem","Sayur kuah asam segar","v",35,["Sundanese"],["id:Sayur asem","en:Sayur asem"],
 {jagung:1,labu:150,kacangpj:80,kacang:30,asam:15,bmerah:20,bputih:8,cabai:10,terasi:3,gula:12,salam:3,lengkuas:8,garam:6},
 "Didihkan 900 ml air dengan daun dan lengkuas.|Masukkan bawang merah, bawang putih, cabai, dan terasi yang sudah diulek.|Masukkan jagung dan kacang, masak 10 menit, lalu labu siam dan kacang panjang.|Bumbui dengan asam jawa, gula, dan garam.");
add("lodeh","Sayur lodeh","Sayur kuah santan","v",35,[],["id:Sayur lodeh","en:Sayur lodeh"],
 {labu:150,terong:120,kacangpj:60,santan:80,bmerah:20,bputih:8,cabai:10,lengkuas:8,salam:3,garam:6},
 "Didihkan 500 ml air dengan bumbu ulek (bawang merah, bawang putih, cabai), lengkuas, dan daun.|Masukkan labu siam, lalu terong dan kacang panjang.|Tuang santan, masak pelan sampai empuk.");
add("sop","Sayur sop","Sup sayur bening","v",25,[],["id:Sayur sop","en:Sayur sop"],
 {wortel:100,kentang:120,kol:100,buncis:60,daunb:15,tomat:50,bputih:10,garam:6,minyak:8},
 "Tumis bawang putih sampai harum, masukkan ke 800 ml air mendidih.|Masak wortel dan kentang 8 menit.|Tambahkan buncis, lalu kol, tomat, daun bawang, dan garam.");
add("bening","Sayur bening bayam","Sayur bayam dan jagung","v",15,["b"],["id:Sayur bening","id:Bayam","en:Sayur bayam"],
 {bayam:200,jagung:1,bmerah:20,kencur:4,gula:4,garam:5},
 "Didihkan 700 ml air dengan irisan bawang merah dan kencur geprek.|Masukkan jagung, masak 7 menit.|Tambahkan bayam, gula, dan garam, masak 1 menit.");
add("kangkung","Tumis kangkung","Kangkung tumis terasi","v",10,[],["id:Tumis kangkung","id:Kangkung","en:Water spinach"],
 {kangkung:250,bmerah:15,bputih:12,cabai:10,saus:15,terasi:3,minyak:15},
 "Cuci dan potong kangkung.|Tumis bawang merah, bawang putih, cabai, dan terasi dengan api besar.|Masukkan batang, lalu daun dan saus tiram. Aduk 2 menit.");
add("capcay","Capcay","Tumis aneka sayur","v",20,[],["id:Cap cai","id:Capcai","en:Cap cai"],
 {brokoli:100,wortel:80,sawi:100,kol:80,bputih:12,saus:20,tepung:8,garam:3,minyak:15},
 "Tumis bawang putih, lalu wortel dan brokoli dengan sedikit air.|Masukkan kol dan sawi.|Bumbui, kentalkan dengan tepung yang dilarutkan dalam sedikit air.");
add("karedok","Karedok","Sayur mentah bumbu kacang","v",20,["Sundanese"],["id:Karedok","en:Karedok"],
 {kol:80,tauge:80,timun:100,kacangpj:60,kemangi:20,kacang:70,kencur:6,bputih:4,rawit:6,gula:15,asam:8,garam:4,minyak:15},
 "Cuci sayur sampai benar-benar bersih, iris tipis.|Goreng kacang tanah.|Ulek kencur, bawang putih, cabai, dan garam, lalu kacang, gula, dan air asam.|Aduk dan langsung makan.");
add("gado","Gado-gado","Sayur rebus bumbu kacang","v",35,[],["id:Gado-gado","en:Gado-gado"],
 {kol:80,tauge:80,kacangpj:60,kentang:120,bayam:80,kacang:70,santan:30,bputih:6,cabai:10,gula:12,kecap:10,garam:4,minyak:15},
 "Rebus kentang. Rebus sebentar sayur lainnya.|Goreng kacang, haluskan dengan bawang putih, cabai, gula, dan garam.|Masak bumbu dengan santan dan kecap.|Tata sayur lalu siram.");
add("urap","Urap sayur","Sayur dengan kelapa berbumbu","v",30,[],["id:Urap","en:Urap"],
 {bayam:100,kacangpj:80,tauge:80,kelapa:80,bputih:8,cabai:10,kencur:5,gula:6,salam:3,garam:4},
 "Rebus sayur sebentar, tiriskan.|Ulek bawang putih, cabai, kencur, gula, dan garam.|Kukus kelapa bersama bumbu dan daun 10 menit.|Aduk menjelang disajikan.");
add("terongbalado","Terong balado","Terong dengan sambal balado","v",25,[],["id:Terong balado","id:Balado","en:Balado"],
 {terong:300,cabai:30,bmerah:25,bputih:8,tomat:60,gula:5,garam:4,minyak:30},
 "Potong terong, goreng atau kukus sampai lunak.|Tumis cabai, bawang merah, bawang putih, dan tomat yang sudah diulek.|Bumbui lalu siramkan ke terong.");
add("bakwan","Bakwan jagung","Gorengan jagung renyah","s",30,[],["id:Bakwan jagung","id:Bakwan","en:Perkedel jagung","en:Bakwan"],
 {jagung:2,tepung:80,tberas:20,telur:1,daunb:20,bmerah:15,bputih:8,ketumbar:2,garam:4,minyak:60},
 "Sisir jagung, tumbuk kasar sekitar setengahnya.|Campur dengan kedua tepung, telur, daun bawang, bawang merah, bawang putih, dan ketumbar halus, garam, serta sedikit air.|Goreng sesendok demi sesendok sekitar 3 menit tiap sisi sampai keemasan.");
add("perkedel","Perkedel kentang","Kentang goreng bentuk bulat","s",40,[],["id:Perkedel","en:Perkedel"],
 {kentang:300,telur:1,daunb:15,bmerah:20,bputih:8,garam:4,minyak:60},
 "Iris dan goreng atau kukus kentang, lalu haluskan.|Campur bawang merah dan bawang putih goreng, daun bawang, dan garam.|Bentuk, celupkan ke telur kocok, goreng sampai keemasan.");
add("nasgor","Nasi goreng","Nasi goreng telur dan ayam","p",15,["b","rice"],["id:Nasi goreng","en:Nasi goreng"],
 {beras:150,telur:3,ayam:80,kecap:20,bmerah:20,bputih:8,cabai:10,daunb:10,garam:3,minyak:20},
 "Pakai nasi dingin sisa semalam (dari takaran beras ini).|Tumis bawang merah, bawang putih, dan cabai ulek, lalu ayam potong dadu sampai matang.|Orak-arik telur di dalamnya.|Masukkan nasi, kecap, garam, dan daun bawang, aduk dengan api besar.");
