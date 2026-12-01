/* Spots touristiques d'été : pour chaque département, les 6 communes qui ont le plus de lits touristiques marchands
   (chambres d'hôtel x2 + emplacements de camping x3 + lits des autres hébergements collectifs : résidences, villages vacances),
   parmi les communes où ces lits représentent au moins 20 % de la population (pour écarter les grandes villes d'affaires).
   Source : INSEE, Capacité des communes en hébergement touristique 2025 (au 1er janvier 2025) ; coordonnées geo.api.gouv.fr.
   C33 : toutes les communes côtières de Gironde (océan + Bassin d'Arcachon, hors estuaire), même calcul de lits.
   Format : dép:nom,lits,lon×100,lat×100;... */
window.TOURISME=`01:Montrevel-en-Bresse,1662,511,4633;Pont-de-Vaux,1154,493,4644;Thoissey,840,480,4617;Lélex,602,593,4629;Parcieux,570,483,4592;Pont-d'Ain,570,535,4606
02:Chamouille,4498,367,4947;Berny-Rivière,1980,315,4941;Ressons-le-Long,465,315,4938
03:Néris-les-Bains,754,268,4630;Saint-Victor,608,261,4639;Bourbon-l'Archambault,541,304,4658;Saint-Bonnet-Tronçais,411,270,4667
04:Gréoux-les-Bains,6145,586,4376;Castellane,5659,649,4385;Moustiers-Sainte-Marie,2607,623,4384;Allos,2039,663,4427;Méolans-Revel,1873,650,4437;Uvernet-Fours,1678,667,4432
05:Les Orres,3919,658,4449;Montgenèvre,3558,672,4494;Orcières,3457,635,4468;Chorges,3255,629,4455;Embrun,2943,648,4458;La Salle-les-Alpes,2611,657,4496
06:Mandelieu-la-Napoule,5293,692,4353;Opio,2384,701,4366;La Colle-sur-Loup,1951,710,4369;Isola,1767,708,4419;Saint-Étienne-de-Tinée,1224,693,4426;Saint-Jean-Cap-Ferrat,648,733,4369
07:Vallon-Pont-d'Arc,8381,440,4440;Ruoms,4451,435,4445;Sampzon,4059,433,4441;Berrias-et-Casteljau,3265,421,4438;Rosières,2797,426,4449;Grospierres,2587,429,4439
08:Les Mazures,852,464,4990;Signy-le-Petit,684,429,4992;Haulmé,681,479,4986;Buzancy,351,497,4942;Chatel-Chéhéry,300,495,4928
09:Ax-les-Thermes,2580,182,4268;Tarascon-sur-Ariège,760,160,4285;Alliat,738,158,4282;Oust,589,124,4286;Seix,554,115,4282;Savignac-les-Ormeaux,510,178,4268
10:Mesnil-Saint-Père,1218,434,4825;Dienville,717,451,4833;Saint-Hilaire-sous-Romilly,624,366,4850;Géraudot,618,432,4830;Buchères,446,411,4824;Barberey-Saint-Sulpice,370,401,4833
11:Fleury,7070,318,4321;Leucate,5147,302,4291;Gruissan,4458,309,4310;Port-la-Nouvelle,2586,304,4302;Sigean,1571,298,4303;La Palme,939,299,4297
12:Millau,5156,312,4410;Saint Geniez d'Olt et d'Aubrac,2050,301,4451;Mostuéjouls,1845,318,4423;Nant,1759,329,4402;Salles-Curan,1524,278,4416;Canet-de-Salars,1350,274,4424
13:Saintes-Maries-de-la-Mer,5797,444,4350;Mallemort,2804,518,4373;Carry-le-Rouet,2571,516,4335;Saint-Rémy-de-Provence,2423,485,4378;Cassis,1628,555,4322;La Roque-d'Anthéron,1329,532,4372
14:Deauville,3581,8,4935;Merville-Franceville-Plage,2991,-20,4927;Houlgate,2792,-7,4930;Ouistreham,2341,-26,4927;Port-en-Bessin-Huppain,2268,-77,4934;Trouville-sur-Mer,2159,10,4937
15:Vic-sur-Cère,1224,263,4497;Laveissière,1017,278,4510;Saint-Gérons,930,221,4494;Neuvéglise-sur-Truyère,830,298,4494;Pleaux,827,226,4515;Chaudes-Aigues,765,301,4484
16:Pressignac,489,74,4582;Eymouthiers,444,55,4565;Condac,309,23,4603
17:Les Mathes,24752,-118,4571;Dolus-d'Oléron,15741,-126,4591;Saint-Georges-d'Oléron,15268,-131,4597;Le Bois-Plage-en-Ré,7490,-138,4618;La Tremblade,7324,-117,4575;Saint-Georges-de-Didonne,7140,-99,4559
18:Châteauneuf-sur-Cher,516,234,4687;Le Subdray,484,230,4702;Neuvy-sur-Barangeon,448,226,4733;Bannay,409,288,4738;Saint-Satur,304,286,4735
19:Neuvic,1895,225,4536;Monceaux-sur-Dordogne,1755,189,4507;Beaulieu-sur-Dordogne,1555,183,4500;Beynat,964,172,4513;Collonges-la-Rouge,929,165,4506;Égletons,904,203,4542
21:Vandenesse-en-Auxois,660,462,4722;Arnay-le-Duc,633,449,4712;Pontailler-sur-Saône,576,542,4730;Santenay,553,469,4692;Savigny-lès-Beaune,510,480,4708;Saulieu,484,423,4728
22:Erquy,6042,-246,4862;Saint-Cast-le-Guildo,5354,-225,4861;Perros-Guirec,4191,-348,4884;Fréhel,3598,-237,4863;Pleumeur-Bodou,2318,-354,4879;Trébeurden,1445,-357,4877
23:Royère-de-Vassivière,951,190,4583;Boussac-Bourg,795,222,4637;Chéniers,540,182,4635;Saint-Oradoux-de-Chirouze,396,233,4573
24:Sarlat-la-Canéda,3604,120,4491;Les Eyzies,2636,104,4494;Boulazac Isle Manoire,2489,79,4514;Vitrac,1939,123,4485;Le Bugue,1936,92,4492;Saint-Avit-de-Vialard,1863,86,4495
25:Malbuisson,1061,631,4680;Huanne-Montmartin,960,634,4743;Bonnal,816,636,4751;Les Hôpitaux-Neufs,381,640,4678;Chalezeule,353,607,4726;Chapelle-des-Bois,312,611,4660
26:Die,2631,539,4475;Châteauneuf-de-Galaure,1593,496,4523;Châtillon-en-Diois,1431,554,4473;Buis-les-Baronnies,1395,528,4427;Vinsobres,1158,505,4434;Châteaudouble,1044,511,4490
27:Les Barils,4272,82,4873;Ivry-la-Bataille,1404,145,4888;Poses,903,124,4930;Le Bosc du Theil,852,85,4922;Les Trois Lacs,660,133,4921;Boulleville,560,39,4937
28:Brou,700,116,4822;Villiers-le-Morhier,498,158,4862;Fontaine-Simon,333,99,4851
29:Fouesnant,8743,-404,4784;Bénodet,6624,-407,4788;La Forêt-Fouesnant,4523,-396,4792;Névez,4513,-377,4781;Crozon,4143,-447,4824;Clohars-Carnoët,4101,-357,4780
2A:Porto-Vecchio,18831,927,4158;Bonifacio,6800,920,4142;Grosseto-Prugna,5259,888,4189;Zonza,5113,927,4171;Olmeto,4901,890,4171;Ota,2962,874,4225
2B:Calvi,9047,876,4255;Ghisonaccia,5870,942,4205;Linguizzetta,4119,950,4221;Belgodère,3455,902,4261;Saint-Florent,3324,928,4269;San-Nicolao,2693,951,4237
30:Le Grau-du-Roi,21296,417,4351;Anduze,3891,398,4405;Aigues-Mortes,3002,416,4355;Saint-Privat-de-Champclos,2391,436,4427;Méjannes-le-Clap,2386,436,4423;Remoulins,1831,456,4394
31:Bagnères-de-Luchon,1610,63,4275;Saint-Mamet,1150,63,4277;Labège,1100,152,4354;Moustajon,780,59,4281;Montréjeau,669,56,4309;Boulogne-sur-Gesse,504,65,4329
32:Lectoure,1661,65,4395;Cazaubon,1151,-3,4393;Eauze,927,11,4386;Marciac,880,15,4352;Thoux,555,99,4368;Roquelaure,540,59,4372
33:Vendays-Montalivet,18224,-110,4534;Lège-Cap-Ferret,11165,-117,4475;Lacanau,10648,-110,4499;Carcans,10280,-104,4508;Soulac-sur-Mer,9343,-107,4551;Grayan-et-l'Hôpital,8958,-111,4543
34:Agde,33797,348,4331;Vias,22762,339,4331;Sérignan,15202,330,4327;Vendres,11226,323,4326;Marseillan,10316,356,4335;La Grande-Motte,7976,407,4357
35:Cancale,3275,-186,4869;Saint-Briac-sur-Mer,2081,-213,4862;Saint-Coulomb,2058,-192,4868;Epiniac,1995,-170,4850;Saint-Lunaire,1358,-210,4862;Saint-Jouan-des-Guérets,1157,-197,4860
36:Éguzon-Chantôme,821,157,4643;Saint-Plantaire,479,165,4643;Luzeret,450,139,4655;Saint-Gaultier,436,143,4665;Mézières-en-Brenne,428,126,4681
37:Chinon,1712,24,4717;Azay-le-Rideau,1526,46,4727;Sainte-Catherine-de-Fierbois,1194,68,4716;Trogues,1173,51,4711;Richelieu,824,31,4701;Parçay-Meslay,584,74,4745
38:Les Deux Alpes,8955,613,4499;Huez,6338,608,4510;Le Bourg-d'Oisans,2827,603,4504;Autrans-Méaudre en Vercors,2156,554,4517;Vaujany,1866,610,4519;Oz,1591,608,4513
39:Clairvaux-les-Lacs,3074,576,4656;Marigny,1041,578,4668;Ounans,966,566,4699;Maisod,768,569,4648;Parcey,716,548,4702;Patornay,636,571,4659
40:Biscarrosse,16459,-115,4441;Messanges,11623,-136,4381;Vielle-Saint-Girons,9375,-132,4394;Moliets-et-Maa,8699,-136,4386;Seignosse,8579,-139,4371;Mimizan,7499,-123,4420
41:Chaumont-sur-Tharonne,4056,192,4762;Pierrefitte-sur-Sauldre,1755,213,4753;Veuzain-sur-Loire,1486,115,4751;Muides-sur-Loire,1336,153,4767;Saint-Aignan,1172,134,4725;Suèvres,1061,146,4769
42:Usson-en-Forez,411,394,4538;Saint-Pierre-de-Bœuf,348,474,4538;Saint-Germain-Laval,345,401,4583;Saint-Jean-la-Vêtre,324,379,4578
43:La Chaise-Dieu,969,369,4532;Langeac,823,348,4508;Vorey,761,391,4519;Tence,644,430,4512;Le Chambon-sur-Lignon,636,433,4505;Alleyras,611,368,4491
44:Pornic,6540,-206,4713;La Baule-Escoublac,5285,-236,4729;Pornichet,4946,-232,4726;Piriac-sur-Mer,3922,-254,4738;Saint-Michel-Chef-Chef,3898,-212,4717;Guérande,3501,-241,4734
45:Poilly-lez-Gien,1311,259,4766;Sigloy,525,222,4784;Vieilles-Maisons-sur-Joudry,417,244,4788;Combreux,363,230,4796;Saint-Père-sur-Loire,315,238,4778
46:Rocamadour,2128,163,4482;Souillac,1872,147,4491;Duravel,990,109,4452;Saint Géry-Vers,959,158,4449;Gourdon,890,137,4474;Padirac,842,176,4485
47:Beauziac,1962,3,4432;Rives,1314,74,4466;Barbaste,808,24,4416;Tournon-d'Agenais,767,99,4439;Saint-Étienne-de-Villeréal,588,76,4461;Monflanquin,552,76,4451
48:Gorges du Tarn Causses,2169,346,4436;Meyrueis,1610,346,4417;Florac Trois Rivières,1560,363,4432;Massegros Causses Gorges,1532,321,4431;Mont Lozère et Goulet,1036,375,4451;Langogne,983,383,4472
49:Varennes-sur-Loire,765,4,4725;Montsoreau,388,6,4721
50:Agon-Coutainville,2355,-158,4903;Barneville-Carteret,1975,-178,4938;Saint-Germain-sur-Ay,1817,-161,4923;Sainte-Mère-Église,1684,-130,4942;Port-Bail-sur-Mer,1666,-169,4934;Saint-Jean-de-la-Rivière,1641,-174,4937
51:Sainte-Marie-du-Lac-Nuisement,410,477,4860;Châtillon-sur-Broué,369,470,4855;Giffaumont-Champaubert,360,475,4856;Saint-Martin-sur-le-Pré,352,435,4899;Arrigny,336,469,4860
52:Éclaron-Braucourt-Sainte-Livière,984,483,4857;Bourbonne-les-Bains,680,574,4794;Thonnance-les-Moulins,618,532,4842;Peigney,596,537,4788;Bourg,450,531,4779;Villegusien-le-Lac,382,532,4774
54:Houdemont,574,617,4864;Jaulny,324,589,4897;Villey-le-Sec,300,598,4866
55:Doulcon,1269,516,4939;Nonsard-Lamarche,1008,576,4894;Fresnes-en-Woëvre,600,564,4910;Dun-sur-Meuse,310,520,4938
56:Carnac,9650,-307,4760;Sarzeau,7147,-276,4753;Quiberon,6173,-311,4748;Pénestin,5276,-246,4747;Erdeven,4692,-316,4764;Saint-Pierre-Quiberon,4600,-315,4753
57:Hattigny,5272,696,4863;Mittersheim,1656,694,4886;Baerenthal,1338,752,4897;Langatte,1311,696,4876;Grostenquin,1269,674,4898;Philippsbourg,1198,756,4899
58:Montsauche-les-Settons,1281,404,4722;Saint-Honoré-les-Bains,669,386,4690;Moux-en-Morvan,616,413,4717;Gimouille,454,309,4694;Luzy,408,399,4680;Tazilly,405,392,4676
59:Bray-Dunes,4968,253,5107;Eppe-Sauvage,1521,416,5011;Zuydcoote,1224,249,5106;Ghyvelde,1158,252,5103;Uxem,666,249,5103;Aubigny-au-Bac,639,317,5027
60:Saint-Leu-d'Esserent,1273,241,4922;Plailly,898,257,4911;Vineuil-Saint-Firmin,830,250,4921;Chiry-Ourscamp,318,297,4953;Carlepont,309,302,4952
61:Bagnoles de l'Orne Normandie,2143,-42,4857;Longny les Villages,684,80,4854
62:Rang-du-Fliers,5829,165,5042;Berck,5671,158,5041;Camiers,5352,161,5056;Le Touquet-Paris-Plage,3192,161,5051;Cucq,2690,161,5049;Merlimont,2045,161,5045
63:Besse-et-Saint-Anastaise,4085,291,4550;Murol,2665,291,4559;Mont-Dore,2366,281,4557;La Bourboule,1988,275,4558;Chambon-sur-Lac,1581,287,4556;Châtel-Guyon,1550,306,4592
64:Saint-Jean-de-Luz,9070,-163,4339;Bidart,8077,-158,4344;Biarritz,7061,-156,4347;Urrugne,6321,-170,4335;Hendaye,5947,-176,4336;Saint-Pée-sur-Nivelle,1757,-156,4335
65:Lourdes,20781,-8,4311;Saint-Lary-Soulan,3488,27,4275;Cauterets,3099,-14,4287;Bagnères-de-Bigorre,2484,13,4297;Germ,2448,44,4277;Luz-Saint-Sauveur,1809,2,4284
66:Argelès-sur-Mer,45309,302,4253;Le Barcarès,13931,303,4281;Saint-Cyprien,8635,301,4262;Canet-en-Roussillon,8187,300,4268;Torreilles,7318,301,4276;Sainte-Marie-la-Mer,4693,302,4273
67:Seltz,1303,809,4890;Boofzheim,1053,768,4833;Ottrott,750,736,4845;Lembach,690,776,4901;Oberbronn,681,759,4894;Lauterbourg,524,819,4896
68:Munster,1306,713,4805;Ribeauvillé,1303,729,4821;Eguisheim,1272,730,4804;Luttenbach-près-Munster,1197,712,4801;Kaysersberg Vignoble,998,728,4815;Riquewihr,932,727,4818
69:Dardilly,1954,475,4581;Colombier-Saugnieu,1184,511,4572;Condrieu,814,475,4547;Cublize,684,439,4602;Pomeys,351,445,4565;Fleurie,307,469,4620
70:Villersexel,356,643,4756;Mélisey,327,656,4776
71:Sancé,999,483,4634;Crêches-sur-Saône,722,479,4624;Chaintré,562,477,4626;Gigny-sur-Saône,480,494,4665;Bragny-sur-Saône,462,503,4692;Champagnat,456,537,4648
72:Sillé-le-Guillaume,1006,-13,4819;Saint-Saturnin,896,18,4806;Marçon,750,53,4770;Sillé-le-Philippe,402,35,4811;Tuffé Val de la Chéronne,360,52,4812;Mansigné,358,13,4775
73:Les Belleville,19922,651,4536;La Plagne Tarentaise,14935,670,4557;Bourg-Saint-Maurice,14405,676,4566;Tignes,11167,696,4547;Val-Cenis,9648,689,4528;Val-d'Isère,5775,702,4542
74:Chamonix-Mont-Blanc,9909,693,4593;Morzine,8606,674,4617;Arâches-la-Frasse,7469,666,4603;Samoëns,5527,676,4608;Megève,3593,662,4584;La Clusaz,3523,647,4590
76:Hautot-sur-Mer,1293,104,4990;Le Tréport,1279,138,5005;Saint-Aubin-sur-Scie,1108,108,4989;Yport,1066,32,4973;Criel-sur-Mer,994,132,5002;Forges-les-Eaux,959,156,4961
77:Bailly-Romainvilliers,9779,282,4885;Coupvray,6184,279,4889;Chessy,4664,277,4887;Magny-le-Hongre,4270,282,4887;Serris,2852,279,4885;Hermé,1851,335,4849
78:Mousseaux-sur-Seine,351,165,4905
79:Coulon,536,-58,4634;Saint-Hilaire-la-Palud,420,-71,4627
80:Quend,9269,161,5032;Fort-Mahon-Plage,5086,158,5035;Le Crotoy,4160,162,5025;Cayeux-sur-Mer,2832,152,5018;Saint-Quentin-en-Tourmont,2208,158,5028;Saint-Valery-sur-Somme,1925,163,5017
81:Nages,1087,276,4366;Trébas,554,249,4396;Rivières,532,197,4391;Castelnau-de-Montmiral,466,179,4399;Livers-Cazelles,387,200,4405;Maurens-Scopont,351,181,4360
82:Saint-Antonin-Noble-Val,888,173,4415;Monclar-de-Quercy,711,158,4399;Caylus,363,177,4425;Montricoux,330,162,4411
83:Fréjus,25487,678,4346;Hyères,20755,624,4311;Saint-Raphaël,12454,685,4346;Grimaud,9983,651,4328;Ramatuelle,8493,664,4321;Roquebrune-sur-Argens,8332,665,4343
84:Bédoin,2549,523,4413;Vaison-la-Romaine,2267,506,4424;Malaucène,1287,516,4418;Gordes,1267,520,4391;Saint-Saturnin-lès-Apt,1252,536,4396;Mornas,953,474,4420
85:Saint-Jean-de-Monts,24681,-205,4680;Saint-Hilaire-de-Riez,20524,-198,4675;Les Sables-d'Olonne,17059,-176,4653;La Tranche-sur-Mer,15087,-142,4636;Longeville-sur-Mer,7330,-148,4641;Bretignolles-sur-Mer,6106,-187,4663
86:Chasseneuil-du-Poitou,4988,36,4665;Morton,4422,-1,4710;La Roche-Posay,2088,81,4678;Beaumont Saint-Cyr,707,46,4673;Dienné,417,54,4644;Moncontour,363,0,4688
87:Marval,459,80,4564;Saint-Pardoux-le-Lac,423,125,4606;Nedde,414,183,4572;Peyrat-le-Château,391,178,4582
88:Xonrupt-Longemer,3588,696,4807;Corcieux,2634,688,4817;Gérardmer,2577,685,4807;La Bresse,2505,692,4802;Granges-Aumontzey,1230,682,4813;Bussang,905,688,4789
89:Saint-Fargeau,444,308,4765;Sauvigny-le-Bois,422,396,4751;Vézelay,421,371,4745;Saint-Sauveur-en-Puisaye,357,320,4764
90:Leval,330,699,4773
91:Saint-Chéron,1773,212,4855;Bouray-sur-Juine,596,230,4851;Mondeville,570,242,4849
94:Rungis,2790,235,4875
95:Roissy-en-France,16634,252,4900;Nesles-la-Vallée,1179,217,4913;Saint-Witz,1152,255,4908;Grisy-les-Plâtres,510,205,4913;Amenucourt,306,165,4911
C33:Le Verdon-sur-Mer,2795,-108,4555;Soulac-sur-Mer,9343,-107,4551;Grayan-et-l'Hôpital,8958,-111,4543;Vensac,1617,-108,4540;Vendays-Montalivet,18224,-110,4534;Naujac-sur-Mer,2292,-106,4526;Hourtin,8023,-105,4518;Carcans,10280,-104,4508;Lacanau,10648,-110,4499;Le Porge,4464,-114,4486;Lège-Cap-Ferret,11165,-117,4475;Arès,3325,-108,4480;Andernos-les-Bains,3031,-108,4475;Lanton,2283,-98,4477;Audenge,600,-95,4471;Biganos,291,-96,4466;Le Teich,1448,-102,4458;Gujan-Mestras,1988,-108,4458;La Teste-de-Buch,7282,-118,4459;Arcachon,3558,-117,4465`;
