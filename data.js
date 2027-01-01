// id: [name, aisle, unit, price Rp per kg (g) or per piece (pc), protein g per 100 g or per piece]
// Prices are estimates for Bandung, 1 Jan 2027. Editable inside the app.
const ING = {
 ayam:["Chicken, halal","Protein","g",40000,18], telur:["Eggs","Protein","pc",1750,6.5], sapi:["Beef, halal","Protein","g",145000,21],
 tempe:["Tempe","Protein","g",16000,19], tahu:["Tofu (tahu)","Protein","g",14000,9], kembung:["Ikan kembung","Protein","g",44000,13],
 lele:["Lele","Protein","g",32000,11], tongkol:["Ikan tongkol","Protein","g",38000,17], udang:["Shrimp","Protein","g",95000,18],
 kacang:["Peanuts","Protein","g",34000,25], oncom:["Oncom","Protein","g",18000,13],
 jagung:["Sweet corn","Vegetables","pc",4000,4], kangkung:["Kangkung","Vegetables","g",12000,2.6], bayam:["Bayam (spinach)","Vegetables","g",14000,2.9],
 wortel:["Carrot","Vegetables","g",18000,1], kol:["Cabbage","Vegetables","g",12000,1.3], buncis:["Green beans","Vegetables","g",20000,1.8],
 kacangpj:["Long beans","Vegetables","g",18000,2.8], tauge:["Bean sprouts","Vegetables","g",12000,3], timun:["Cucumber","Vegetables","g",12000,.7],
 kemangi:["Kemangi (lemon basil)","Vegetables","g",30000,3], terong:["Eggplant","Vegetables","g",14000,1], labu:["Labu siam (chayote)","Vegetables","g",10000,.8],
 kentang:["Potato","Vegetables","g",18000,2], tomat:["Tomato","Vegetables","g",16000,.9], daunb:["Spring onion","Vegetables","g",24000,1.8],
 brokoli:["Broccoli","Vegetables","g",35000,2.8], sawi:["Sawi (mustard greens)","Vegetables","g",14000,1.5],
 bmerah:["Shallots","Spices","g",40000,0], bputih:["Garlic","Spices","g",40000,0], cabai:["Red chili","Spices","g",75000,0],
 rawit:["Bird's eye chili","Spices","g",100000,0], kunyit:["Turmeric","Spices","g",20000,0], jahe:["Ginger","Spices","g",35000,0],
 lengkuas:["Galangal","Spices","g",20000,0], serai:["Lemongrass","Spices","pc",500,0], kencur:["Kencur","Spices","g",50000,0],
 salam:["Salam + lime leaves","Spices","pc",200,0], asam:["Tamarind","Spices","g",30000,0], ketumbar:["Coriander seed","Spices","g",60000,0],
 beras:["Rice","Pantry","g",15500,7], minyak:["Cooking oil","Pantry","g",21000,0], santan:["Coconut milk","Pantry","g",40000,2],
 kecap:["Sweet soy sauce (halal label)","Pantry","g",36000,0], saus:["Oyster sauce (halal label)","Pantry","g",45000,0],
 gula:["Palm sugar","Pantry","g",28000,0], garam:["Salt","Pantry","g",12000,0], tepung:["Wheat flour","Pantry","g",12000,10],
 tberas:["Rice flour","Pantry","g",16000,6], terasi:["Terasi (shrimp paste)","Pantry","g",80000,0], kelapa:["Grated coconut","Pantry","g",25000,3]
};

// Amounts serve 2 people. type: p=protein, v=vegetable, s=snack. b=suits breakfast. w=Wikipedia titles for the photo.
const R = [];
function add(id,name,en,type,mins,tags,w,ing,steps){R.push({id,name,en,type,mins,tags,w,ing,steps:steps.split("|")})}
add("ayamgoreng","Ayam goreng kuning","Turmeric fried chicken","p",45,["Sundanese"],["id:Ayam goreng","en:Ayam goreng"],
 {ayam:300,bputih:12,bmerah:20,kunyit:8,ketumbar:3,serai:1,salam:3,garam:5,minyak:40},
 "Blend shallot, garlic, turmeric and coriander with a little water.|Simmer chicken with the paste, lemongrass, leaves, salt and 200 ml water, covered, until cooked through and nearly dry, about 25 minutes.|Fry in hot oil until golden, 3–4 minutes each side.");
add("ayambakar","Ayam bakar kecap","Sweet soy grilled chicken","p",45,[],["id:Ayam bakar","en:Ayam bakar"],
 {ayam:300,kecap:30,bmerah:25,bputih:12,ketumbar:3,gula:8,garam:4,minyak:10},
 "Blend shallot, garlic and coriander, then fry until fragrant.|Add chicken, palm sugar, salt and 200 ml water. Simmer until cooked through, about 25 minutes.|Brush with kecap and oil, then grill or pan-sear until charred at the edges.");
add("ayamgeprek","Ayam geprek","Smashed crispy chicken","p",35,[],["id:Ayam geprek","en:Ayam geprek"],
 {ayam:300,tepung:80,tberas:20,bputih:12,rawit:15,garam:5,minyak:80},
 "Rub chicken pieces with half the garlic and salt.|Dip in thin flour batter, then in dry flour mixed with rice flour.|Fry over medium heat until cooked through, about 12 minutes.|Pound chili, garlic and salt, pour on a spoon of hot oil, and smash the chicken into it.");
add("sotoayam","Soto ayam","Turmeric chicken soup","p",50,[],["id:Soto ayam","en:Soto ayam"],
 {ayam:250,telur:2,tauge:80,kol:80,daunb:15,bmerah:20,bputih:12,kunyit:8,jahe:6,serai:2,salam:3,garam:7,minyak:15},
 "Boil chicken in 1 litre of water. Boil the eggs separately.|Blend shallot, garlic, turmeric and ginger, fry with lemongrass and leaves, then add to the broth.|Simmer 25 minutes, lift out the chicken, fry briefly and shred.|Fill bowls with cabbage, sprouts, chicken and egg, then ladle over the broth.");
add("opor","Opor ayam","Chicken in coconut milk","p",50,[],["id:Opor ayam","en:Opor ayam"],
 {ayam:300,santan:120,bmerah:25,bputih:12,ketumbar:4,lengkuas:10,serai:1,salam:4,garam:6,minyak:15},
 "Blend shallot, garlic and coriander, and fry with galangal, lemongrass and leaves.|Add chicken and turn until it changes colour.|Add 250 ml water and simmer 25 minutes.|Stir in coconut milk and cook gently 10 minutes without boiling hard.");
add("rendang","Rendang sapi","Slow-cooked beef","p",180,[],["id:Rendang","en:Rendang"],
 {sapi:250,santan:250,cabai:40,bmerah:40,bputih:16,jahe:8,lengkuas:15,serai:2,salam:5,garam:7},
 "Blend chili, shallot, garlic and ginger.|Bring coconut milk, paste, galangal, lemongrass and leaves to a simmer, stirring.|Add beef and cook on low, stirring now and then, about 2½ hours until dark and nearly dry.");
add("semur","Semur daging","Beef in sweet soy","p",90,[],["id:Semur","en:Semur (Indonesian stew)"],
 {sapi:200,kentang:200,kecap:40,bmerah:30,bputih:12,tomat:60,jahe:5,garam:4,minyak:15},
 "Fry sliced shallot, garlic and ginger.|Add beef and brown it.|Add kecap, tomato, salt and 500 ml water. Simmer covered 60 minutes.|Add potato and cook until tender and the sauce thickens.");
add("telurbalado","Telur balado","Eggs in chili sauce","p",30,["b"],["id:Telur balado","id:Balado","en:Balado"],
 {telur:4,cabai:40,bmerah:25,bputih:8,tomat:60,gula:5,garam:4,minyak:30},
 "Boil the eggs 9 minutes and peel.|Fry them briefly until the skin blisters.|Coarsely pound chili, shallot, garlic and tomato, and fry until the oil separates.|Add sugar, salt and eggs, and coat well.");
add("dadar","Telur dadar daun bawang","Spring onion omelette","p",10,["b"],["id:Telur dadar","en:Omelette"],
 {telur:4,daunb:20,bmerah:15,cabai:8,garam:3,minyak:15},
 "Beat the eggs with sliced spring onion, shallot, chili and salt.|Heat the oil well, pour in, and cook until the edges crisp.|Flip and cook 1 minute more.");
add("orakarik","Orak-arik telur sayur","Scrambled eggs and vegetables","p",15,["b"],["en:Scrambled eggs","id:Telur orak-arik"],
 {telur:4,wortel:60,kol:80,bputih:8,garam:3,minyak:10},
 "Fry garlic, then thin carrot for 2 minutes.|Add cabbage and a splash of water until just soft.|Push aside, scramble the eggs, then mix and season.");
add("pepes","Pepes ikan kemangi","Steamed spiced fish in banana leaf","p",50,["Sundanese"],["id:Pepes","en:Pepes"],
 {kembung:350,kemangi:30,tomat:60,bmerah:30,bputih:12,cabai:20,kunyit:8,serai:2,salam:4,garam:6},
 "Clean the fish. Blend shallot, garlic, chili, turmeric and salt.|Coat the fish and top with kemangi, tomato, lemongrass and leaves.|Wrap in banana leaf and steam 30 minutes.|Char the parcel on a dry pan for 5 minutes. Buy banana leaf at the market, or use baking paper.");
add("lele","Pecel lele","Fried catfish with sambal","p",30,[],["id:Pecel lele","en:Pecel lele"],
 {lele:400,bputih:12,kunyit:6,ketumbar:3,cabai:25,rawit:8,tomat:80,terasi:4,gula:4,garam:6,kemangi:15,timun:100,minyak:60},
 "Marinate the fish with pounded garlic, turmeric, coriander and salt for 10 minutes.|Fry until crisp.|Fry chili, tomato and terasi, then pound with sugar and salt.|Serve with cucumber and kemangi.");
add("tongkol","Tongkol suwir pedas","Spicy shredded tuna","p",35,["b"],["id:Ikan tongkol","en:Mackerel tuna"],
 {tongkol:300,cabai:25,rawit:8,bmerah:30,bputih:12,serai:1,salam:3,kemangi:20,garam:5,minyak:20},
 "Steam or boil the fish until cooked, then shred and remove bones.|Fry sliced chili, shallot, garlic, lemongrass and leaves.|Add fish and salt and cook until fairly dry. Stir in kemangi.");
add("udang","Udang saus tiram","Shrimp in oyster sauce","p",20,[],["id:Udang saus tiram","en:Shrimp"],
 {udang:250,saus:25,bputih:12,daunb:20,cabai:10,minyak:15},
 "Peel and devein the shrimp.|Fry garlic and chili, add shrimp and cook until pink.|Add oyster sauce, a splash of water and spring onion. Stop as soon as the sauce coats.");
add("orek","Orek tempe","Sweet and spicy tempe","p",20,["b"],["id:Orek tempe","id:Tempe","en:Tempeh"],
 {tempe:250,kecap:25,bmerah:20,bputih:8,cabai:15,lengkuas:8,gula:8,garam:3,minyak:30},
 "Cut tempe into small sticks and fry until firm.|Fry shallot, garlic, chili and galangal.|Add kecap, sugar, salt and a splash of water, then toss in the tempe until glossy.");
add("mendoan","Tempe mendoan","Soft-fried battered tempe","s",20,[],["id:Mendoan","en:Mendoan"],
 {tempe:200,tepung:70,tberas:20,daunb:15,ketumbar:2,kencur:4,bputih:6,garam:4,minyak:60},
 "Slice tempe thinly.|Pound garlic, coriander, kencur and salt, and whisk with both flours, spring onion and water.|Dip and fry in hot oil briefly, so it stays soft.");
add("pepestahu","Pepes tahu","Steamed spiced tofu parcels","p",40,["Sundanese"],["id:Pepes tahu","id:Pepes","en:Pepes"],
 {tahu:300,telur:1,kemangi:20,bmerah:20,bputih:8,cabai:12,kunyit:4,garam:4,salam:2},
 "Mash the tofu.|Mix in blended spices, egg, kemangi and leaves.|Wrap in banana leaf and steam 25 minutes, then char briefly.");
add("tahutelur","Tahu telur","Crispy tofu omelette with peanut sauce","p",25,[],["id:Tahu telur","en:Tahu telur"],
 {tahu:250,telur:3,tauge:60,kacang:40,kecap:20,bputih:6,rawit:5,garam:3,minyak:40},
 "Dice the tofu and fry lightly.|Pour beaten salted egg over and cook both sides.|Pound fried peanuts, garlic and chili, and loosen with kecap and water.|Top with sprouts and sauce.");
add("tumisoncom","Tumis oncom leunca","Sundanese oncom stir-fry","p",20,["Sundanese","b"],["id:Oncom","en:Oncom"],
 {oncom:250,kemangi:20,daunb:15,bmerah:25,bputih:8,cabai:15,kencur:5,gula:4,garam:4,minyak:20},
 "Crumble the oncom.|Fry pounded shallot, garlic, chili and kencur.|Add oncom, sugar, salt and a splash of water. Finish with kemangi and spring onion. Add leunca if your seller has it.");
add("asem","Sayur asem","Sour tamarind vegetable soup","v",35,["Sundanese"],["id:Sayur asem","en:Sayur asem"],
 {jagung:1,labu:150,kacangpj:80,kacang:30,asam:15,bmerah:20,bputih:8,cabai:10,terasi:3,gula:12,salam:3,lengkuas:8,garam:6},
 "Bring 900 ml water to a boil with leaves and galangal.|Add pounded shallot, garlic, chili and terasi.|Add corn and peanuts, cook 10 minutes, then chayote and long beans.|Season with tamarind, sugar and salt.");
add("lodeh","Sayur lodeh","Vegetables in coconut milk","v",35,[],["id:Sayur lodeh","en:Sayur lodeh"],
 {labu:150,terong:120,kacangpj:60,santan:80,bmerah:20,bputih:8,cabai:10,lengkuas:8,salam:3,garam:6},
 "Boil 500 ml water with pounded shallot, garlic and chili, galangal and leaves.|Add chayote, then eggplant and beans.|Pour in coconut milk and simmer gently until tender.");
add("sop","Sayur sop","Clear vegetable soup","v",25,[],["id:Sayur sop","en:Sayur sop"],
 {wortel:100,kentang:120,kol:100,buncis:60,daunb:15,tomat:50,bputih:10,garam:6,minyak:8},
 "Fry garlic until fragrant and add to 800 ml boiling water.|Cook carrot and potato 8 minutes.|Add beans, then cabbage, tomato, spring onion and salt.");
add("bening","Sayur bening bayam","Clear spinach and corn soup","v",15,["b"],["id:Sayur bening","id:Bayam","en:Sayur bayam"],
 {bayam:200,jagung:1,bmerah:20,kencur:4,gula:4,garam:5},
 "Boil 700 ml water with sliced shallot and bruised kencur.|Add corn and cook 7 minutes.|Add spinach, sugar and salt, and cook 1 minute.");
add("kangkung","Tumis kangkung","Stir-fried water spinach","v",10,[],["id:Tumis kangkung","id:Kangkung","en:Water spinach"],
 {kangkung:250,bmerah:15,bputih:12,cabai:10,saus:15,terasi:3,minyak:15},
 "Wash and trim the kangkung.|Fry shallot, garlic, chili and terasi on high heat.|Add stems, then leaves and oyster sauce. Toss 2 minutes.");
add("capcay","Capcay","Mixed vegetable stir-fry","v",20,[],["id:Cap cai","id:Capcai","en:Cap cai"],
 {brokoli:100,wortel:80,sawi:100,kol:80,bputih:12,saus:20,tepung:8,garam:3,minyak:15},
 "Fry garlic, then carrot and broccoli with a splash of water.|Add cabbage and mustard greens.|Season, and thicken with flour stirred into a little water.");
add("karedok","Karedok","Raw vegetables with peanut sauce","v",20,["Sundanese"],["id:Karedok","en:Karedok"],
 {kol:80,tauge:80,timun:100,kacangpj:60,kemangi:20,kacang:70,kencur:6,bputih:4,rawit:6,gula:15,asam:8,garam:4,minyak:15},
 "Wash the vegetables very well and slice thinly.|Fry the peanuts.|Pound kencur, garlic, chili and salt, then the peanuts, sugar and tamarind water.|Toss and eat right away.");
add("gado","Gado-gado","Blanched vegetables with peanut sauce","v",35,[],["id:Gado-gado","en:Gado-gado"],
 {kol:80,tauge:80,kacangpj:60,kentang:120,bayam:80,kacang:70,santan:30,bputih:6,cabai:10,gula:12,kecap:10,garam:4,minyak:15},
 "Boil the potato. Blanch the other vegetables.|Fry peanuts, then blend with garlic, chili, sugar and salt.|Simmer the sauce with coconut milk and kecap.|Arrange and pour over.");
add("urap","Urap sayur","Vegetables with spiced coconut","v",30,[],["id:Urap","en:Urap"],
 {bayam:100,kacangpj:80,tauge:80,kelapa:80,bputih:8,cabai:10,kencur:5,gula:6,salam:3,garam:4},
 "Blanch the vegetables and drain well.|Pound garlic, chili, kencur, sugar and salt.|Steam the coconut with the paste and leaves for 10 minutes.|Toss together just before eating.");
add("terongbalado","Terong balado","Eggplant in chili sauce","v",25,[],["id:Terong balado","id:Balado","en:Balado"],
 {terong:300,cabai:30,bmerah:25,bputih:8,tomat:60,gula:5,garam:4,minyak:30},
 "Cut the eggplant and fry or steam until soft.|Fry pounded chili, shallot, garlic and tomato.|Season and spoon over the eggplant.");
add("bakwan","Bakwan jagung","Corn fritters","s",30,[],["id:Bakwan jagung","id:Bakwan","en:Perkedel jagung","en:Bakwan"],
 {jagung:2,tepung:80,tberas:20,telur:1,daunb:20,bmerah:15,bputih:8,ketumbar:2,garam:4,minyak:60},
 "Cut the kernels off and crush about half of them.|Mix with flours, egg, spring onion, pounded shallot, garlic, coriander, salt and a little water.|Drop spoonfuls into hot oil and fry until golden, about 3 minutes a side.");
add("perkedel","Perkedel kentang","Potato patties","s",40,[],["id:Perkedel","en:Perkedel"],
 {kentang:300,telur:1,daunb:15,bmerah:20,bputih:8,garam:4,minyak:60},
 "Slice and fry or steam the potato, then mash.|Mix in fried shallot and garlic, spring onion and salt.|Shape, dip in beaten egg and fry until golden.");
add("nasgor","Nasi goreng","Fried rice with egg","p",15,["b","rice"],["id:Nasi goreng","en:Nasi goreng"],
 {beras:150,telur:3,ayam:80,kecap:20,bmerah:20,bputih:8,cabai:10,daunb:10,garam:3,minyak:20},
 "Use cold cooked rice from the night before (this amount of raw rice).|Fry pounded shallot, garlic and chili, then the diced chicken until cooked.|Scramble in the eggs.|Add rice, kecap, salt and spring onion, and toss on high heat.");
