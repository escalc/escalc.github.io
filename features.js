"use strict";
const bikeSpecs=[{"id":"SPROCKET","ja":"スプロケット","en":"Sprockets","fields":[["変更前 F 歯数","Old front teeth","15"],["変更前 R 歯数","Old rear teeth","45"],["変更後 F 歯数","New front teeth","14"],["変更後 R 歯数","New rear teeth","45"]],"noteJa":"タイヤ径・他の減速比が同じ場合。","noteEn":"Assumes unchanged tire and other ratios."},{"id":"TIRE","ja":"タイヤ寸法","en":"Tire size","fields":[["変更前 幅 mm","Old width mm","120"],["変更前 扁平率 %","Old aspect %","70"],["変更前 リム inch","Old rim inch","17"],["変更後 幅 mm","New width mm","120"],["変更後 扁平率 %","New aspect %","80"],["変更後 リム inch","New rim inch","17"]],"noteJa":"呼び寸法による理論値。装着可否・速度計補正は保証しません。","noteEn":"Nominal dimensions only; not a fitment or speedometer approval."},{"id":"SAG","ja":"サグ","en":"Sag","fields":[["0G 全伸長 mm","Unloaded full extension mm","600"],["1G 車重 mm","Bike-only length mm","575"],["乗車1G mm","Rider-loaded length mm","545"]],"noteJa":"同じ測定点・測定方向で測る。適正値は整備書を参照。","noteEn":"Use the same points and direction; consult the manual for targets."},{"id":"SPRING","ja":"ばね荷重","en":"Spring force","fields":[["ばね定数 N/mm","Spring rate N/mm","80"],["プリロード mm","Preload mm","5"],["追加圧縮 mm","Additional compression mm","10"]],"noteJa":"線形ばねの軸方向荷重。リンク比・摩擦は含まない。","noteEn":"Linear axial spring load; excludes linkage and friction."},{"id":"SHIM","ja":"バルブシム","en":"Valve shim","fields":[["旧シム厚 mm","Old shim thickness mm","2.50"],["指定隙間 最小 mm","Specified min clearance mm","0.15"],["指定隙間 最大 mm","Specified max clearance mm","0.25"],["実測隙間 mm","Measured clearance mm","0.30"]],"noteJa":"直動式の計算例。実際のシム刻み・測定条件・交換手順は整備書に従い、交換後必ず実測。","noteEn":"Direct-acting shim calculation only. Follow service manual and remeasure after installation."},{"id":"CHAIN","ja":"チェーン伸び","en":"Chain elongation","fields":[["ピッチ mm (例 520=15.875)","Pitch mm (e.g. 520=15.875)","15.875"],["ピン間の区間数","Number of pin intervals","20"],["実測長 mm","Measured length mm","320"]],"noteJa":"ピン21本なら区間20。測定荷重・交換限度は整備書を参照。","noteEn":"21 pins span 20 intervals. Follow manual for measuring load and wear limit."},{"id":"MIX","ja":"混合燃料","en":"Premix","fields":[["ガソリン量 L","Gasoline volume L","5"],["ガソリン:オイル (X:1)","Gasoline:oil (X:1)","50"]],"noteJa":"指定の混合比を整備書で確認。ガソリンに追加する油量。","noteEn":"Use specified ratio; oil added to the entered gasoline."},{"id":"ENGINE","ja":"排気量","en":"Displacement","fields":[["ボア mm","Bore mm","70"],["ストローク mm","Stroke mm","60"],["気筒数","Cylinders","1"]],"noteJa":"同じボア・ストロークの気筒を仮定。","noteEn":"Assumes identical cylinders."},{"id":"COMPRESSION","ja":"圧縮比","en":"Compression ratio","fields":[["ボア mm","Bore mm","70"],["ストローク mm","Stroke mm","60"],["上死点の総隙間容積 cc","Total TDC clearance cc","25"]],"noteJa":"幾何学的圧縮比。実効圧縮比ではありません。","noteEn":"Geometric ratio, not effective compression ratio."},{"id":"FUEL","ja":"燃費","en":"Fuel economy","fields":[["走行距離 km","Distance km","250"],["給油量 L","Fuel used L","10"]],"noteJa":"同じ走行区間の消費燃料を入力。","noteEn":"Enter fuel consumed over the measured distance."},{"id":"BATTERY","ja":"バッテリー","en":"Battery","fields":[["公称電圧 V","Nominal voltage V","12"],["容量 Ah","Capacity Ah","6"],["消費電力 W","Load W","12"]],"noteJa":"理想値。放電特性・始動余力・変換損失は含みません。","noteEn":"Ideal only; excludes discharge characteristics, starting reserve and losses."}];
const animalWords=[["🐯","トラ","tiger","tigre","tigre","Tiger","tigre","tigre","बाघ","호랑이","老虎","老虎"],["🐕","いぬ","dog","chien","perro","Hund","cane","cachorro","कुत्ता","개","狗","狗"],["🐱","ねこ","cat","chat","gato","Katze","gatto","gato","बिल्ली","고양이","貓","猫"],["🐘","ぞう","elephant","éléphant","elefante","Elefant","elefante","elefante","हाथी","코끼리","大象","大象"],["🐇","うさぎ","rabbit","lapin","conejo","Kaninchen","coniglio","coelho","खरगोश","토끼","兔子","兔子"],["🐟","さかな","fish","poisson","pez","Fisch","pesce","peixe","मछली","물고기","魚","鱼"],["🐢","かめ","turtle","tortue","tortuga","Schildkröte","tartaruga","tartaruga","कछुआ","거북이","烏龜","乌龟"],["🐦","とり","bird","oiseau","pájaro","Vogel","uccello","pássaro","पक्षी","새","鳥","鸟"],["🐎","うま","horse","cheval","caballo","Pferd","cavallo","cavalo","घोड़ा","말","馬","马"],["🐒","さる","monkey","singe","mono","Affe","scimmia","macaco","बंदर","원숭이","猴子","猴子"],["🦁","ライオン","lion","lion","león","Löwe","leone","leão","शेर","사자","獅子","狮子"],["🐸","かえる","frog","grenouille","rana","Frosch","rana","sapo","मेंढक","개구리","青蛙","青蛙"],["🐼","パンダ","panda","panda","panda","Panda","panda","panda","पांडा","판다","熊貓","熊猫"],["🦒","キリン","giraffe","girafe","jirafa","Giraffe","giraffa","girafa","जिराफ़","기린","長頸鹿","长颈鹿"],["🐧","ペンギン","penguin","manchot","pingüino","Pinguin","pinguino","pinguim","पेंगुइन","펭귄","企鵝","企鹅"],["🐬","イルカ","dolphin","dauphin","delfín","Delfin","delfino","golfinho","डॉल्फ़िन","돌고래","海豚","海豚"],["🐖","ブタ","pig","cochon","cerdo","Schwein","maiale","porco","सूअर","돼지","豬","猪"],["🐓","ニワトリ","chicken","poule","gallina","Huhn","gallina","galinha","मुर्गी","닭","雞","鸡"]];
const glyphs={"0":[0,0,28,34,65,65,67,69,73,81,97,65,34,28,0,0],"1":[0,0,8,24,40,8,8,8,8,8,8,8,8,62,0,0],"2":[0,0,28,34,65,1,2,4,8,16,32,64,64,127,0,0],"3":[0,0,28,34,65,1,2,28,2,1,1,65,34,28,0,0],"4":[0,0,4,12,20,20,36,36,68,68,127,4,4,4,0,0],"5":[0,0,127,64,64,64,92,98,1,1,1,1,66,60,0,0],"6":[0,0,28,34,64,64,64,92,98,65,65,65,34,28,0,0],"7":[0,0,127,1,2,2,4,4,8,8,16,16,32,32,0,0],"8":[0,0,28,34,65,65,34,28,34,65,65,65,34,28,0,0],"9":[0,0,28,34,65,65,65,35,29,1,1,1,34,28,0,0],"E":[0,0,127,64,64,64,64,126,64,64,64,64,127,0,0,0],"C":[0,0,28,34,65,64,64,64,64,64,65,34,28,0,0,0],"e":[0,0,0,0,0,28,34,65,127,64,65,34,28,0,0,0],"s":[0,0,0,0,0,62,65,64,62,1,1,65,62,0,0,0],"a":[0,0,0,0,0,60,66,2,62,66,66,70,58,0,0,0],"l":[0,0,24,8,8,8,8,8,8,8,8,8,8,0,0,0],"c":[0,0,0,0,0,28,34,65,64,64,65,34,28,0,0,0],"o":[0,0,0,0,0,28,34,65,65,65,65,34,28,0,0,0],"r":[0,0,0,0,0,44,50,32,32,32,32,32,32,0,0,0],",":[0,0,0,0,0,0,0,0,0,0,24,24,8,16,0,0],"-":[0,0,0,0,0,0,0,127,0,0,0,0,0,0,0,0],"+":[0,0,0,0,8,8,8,127,8,8,8,0,0,0,0,0],"=":[0,0,0,0,0,0,127,0,127,0,0,0,0,0,0,0],"(":[0,0,2,4,4,8,8,8,8,8,4,4,2,0,0,0],")":[0,0,32,16,16,8,8,8,8,8,16,16,32,0,0,0],"/":[0,0,0,0,1,2,4,8,16,32,64,0,0,0,0,0],"*":[0,0,0,0,0,8,42,28,42,8,0,0,0,0,0,0]," ":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],".":[0,0,0,0,0,0,0,0,0,0,0,24,24,0,0,0],"×":[0,0,0,0,65,34,20,8,20,34,65,0,0,0,0,0],"÷":[0,0,0,0,8,8,0,127,0,8,8,0,0,0,0,0],"√":[0,0,0,7,4,4,8,8,8,16,16,80,32,0,0,0],"│":[0,0,8,8,8,8,8,8,8,8,8,8,8,0,0,0]};
const groupTranslations={"radix":["進数","Number bases","Zahlensysteme","Bases","Bases","Basi numeriche","Bases","संख्या आधार","진법","進位"],"currency":["通貨","Currency","Währung","Devises","Moneda","Valuta","Moeda","मुद्रा","통화","貨幣"],"shoe":["靴","Shoes","Schuhe","Chaussures","Calzado","Scarpe","Calçado","जूते","신발","鞋"],"clothing":["服","Clothes","Kleidung","Vêtements","Ropa","Abbigliamento","Roupa","कपड़े","의류","服裝"],"glove":["グローブ","Gloves","Handschuhe","Gants","Guantes","Guanti","Luvas","दस्ताने","장갑","手套"],"torque":["締付トルク","Torque","Drehmoment","Couple","Par","Coppia","Torque","बल आघूर्ण","토크","扭矩"],"spring":["ばね定数","Spring rate","Federrate","Raideur","Rigidez","Rigidezza","Rigidez","स्प्रिंग दर","스프링 상수","彈簧剛度"],"power":["出力","Power","Leistung","Puissance","Potencia","Potenza","Potência","शक्ति","출력","功率"],"kinematic":["動粘度","Kinematic viscosity","Kinem. Viskosität","Viscosité cin.","Viscosidad cin.","Viscosità cin.","Viscosidade cin.","गतिज श्यानता","동점도","運動黏度"],"dynamic":["粘度","Dynamic viscosity","Dyn. Viskosität","Viscosité dyn.","Viscosidad din.","Viscosità din.","Viscosidade din.","गतिशील श्यानता","점도","動力黏度"],"speed":["速度","Speed","Geschwindigkeit","Vitesse","Velocidad","Velocità","Velocidade","गति","속도","速度"],"area":["面積","Area","Fläche","Surface","Área","Area","Área","क्षेत्रफल","면적","面積"],"angle":["角度","Angle","Winkel","Angle","Ángulo","Angolo","Ângulo","कोण","각도","角度"],"pressure":["圧力","Pressure","Druck","Pression","Presión","Pressione","Pressão","दबाव","압력","壓力"],"concentration":["濃度","Concentration","Konzentration","Concentration","Concentración","Concentrazione","Concentração","सांद्रता","농도","濃度"],"length":["長さ","Length","Länge","Longueur","Longitud","Lunghezza","Comprimento","लंबाई","길이","長度"],"volume":["体積・容量","Volume","Volumen","Volume","Volumen","Volume","Volume","आयतन","부피","體積與容量"],"force":["力","Force","Kraft","Force","Fuerza","Forza","Força","बल","힘","力"],"flow":["流量","Flow rate","Durchfluss","Débit","Caudal","Portata","Vazão","प्रवाह","유량","流量"],"temperature":["温度","Temperature","Temperatur","Température","Temperatura","Temperatura","Temperatura","तापमान","온도","溫度"],"mass":["質量","Mass","Masse","Masse","Masa","Massa","Massa","द्रव्यमान","질량","質量"]};
const unitWords={"ja":{"N·m":"ニュートンメートル","kgf·m":"キログラム重メートル","kgf·cm":"キログラム重センチメートル","lbf·ft":"ポンド重フィート","lbf·in":"ポンド重インチ","N/mm":"ニュートン毎ミリメートル","N/m":"ニュートン毎メートル","kgf/mm":"キログラム重毎ミリメートル","kgf/cm":"キログラム重毎センチメートル","lbf/in":"ポンド重毎インチ","W":"ワット","kW":"キロワット","PS":"仏馬力","hp":"英馬力","mm²/s":"平方ミリメートル毎秒","cSt":"センチストークス","m²/s":"平方メートル毎秒","St":"ストークス","mPa·s":"ミリパスカル秒","cP":"センチポアズ","Pa·s":"パスカル秒","P":"ポアズ","km/h":"キロメートル毎時","mph":"マイル毎時","m/s":"メートル毎秒","kn":"ノット","cm²":"平方センチメートル","m²":"平方メートル","km²":"平方キロメートル","ft²":"平方フィート","坪 (JP)":"坪","ha":"ヘクタール","acre":"エーカー","°":"度","rad":"ラジアン","cc":"シーシー","in³":"立方インチ","km/L":"キロメートル毎リットル","L/100km":"リットル毎百キロメートル","mpg (US)":"米ガロン毎マイル","mpg (UK)":"英ガロン毎マイル","%":"パーセント","rpm":"回転毎分","h":"時間","Wh":"ワット時","Ah":"アンペア時","V":"ボルト","Pa":"パスカル","kPa":"キロパスカル","MPa":"メガパスカル","bar":"バール","mbar":"ミリバール","hPa":"ヘクトパスカル","atm":"気圧","Torr":"トル","mTorr":"ミリトル","mmHg":"ミリメートル水銀柱","mmH₂O":"ミリメートル水柱","cmH₂O":"センチメートル水柱","inH₂O":"インチ水柱","kgf/cm²":"キログラム重毎平方センチメートル","psi":"ピーエスアイ","ppmv":"ピーピーエム","ppbv":"ピーピービー","vol%":"体積パーセント","mol/mol":"モル毎モル","N":"ニュートン","kN":"キロニュートン","kgf":"キログラム重","lbf":"ポンド重","L/min":"リットル毎分","mL/min":"ミリリットル毎分","L/s":"リットル毎秒","m³/h":"立方メートル毎時","m³/s":"立方メートル毎秒","℃":"度","℉":"華氏 度","K":"ケルビン","mg":"ミリグラム","g":"グラム","kg":"キログラム","µg":"マイクログラム","lb":"ポンド","mm":"ミリメートル","cm":"センチメートル","m":"メートル","km":"キロメートル","in":"インチ","ft":"フィート","yd":"ヤード","mi":"マイル","尺 (JP)":"尺","寸 (JP)":"寸","mL":"ミリリットル","L":"リットル","m³":"立方メートル","gal (US)":"米ガロン","gal (UK)":"英ガロン","qt (US)":"米クォート","qt (UK)":"英クォート","pt (US)":"米パイント","pt (UK)":"英パイント","fl oz (US)":"米液量オンス","fl oz (UK)":"英液量オンス","oz":"オンス","t":"トン"},"en":{"N·m":"newton meters","kgf·m":"kilogram force meters","kgf·cm":"kilogram force centimeters","lbf·ft":"pound force feet","lbf·in":"pound force inches","N/mm":"newtons per millimeter","N/m":"newtons per meter","kgf/mm":"kilogram force per millimeter","kgf/cm":"kilogram force per centimeter","lbf/in":"pound force per inch","W":"watts","kW":"kilowatts","PS":"metric horsepower","hp":"mechanical horsepower","mm²/s":"square millimeters per second","cSt":"centistokes","m²/s":"square meters per second","St":"stokes","mPa·s":"millipascal seconds","cP":"centipoise","Pa·s":"pascal seconds","P":"poise","km/h":"kilometers per hour","mph":"miles per hour","m/s":"meters per second","kn":"knots","cm²":"square centimeters","m²":"square meters","km²":"square kilometers","ft²":"square feet","坪 (JP)":"Japanese tsubo","ha":"hectares","acre":"acres","°":"degrees","rad":"radians","cc":"cubic centimeters","in³":"cubic inches","km/L":"kilometers per liter","L/100km":"liters per hundred kilometers","mpg (US)":"miles per US gallon","mpg (UK)":"miles per imperial gallon","%":"percent","rpm":"revolutions per minute","h":"hours","Wh":"watt hours","Ah":"ampere hours","V":"volts","Pa":"pascals","kPa":"kilopascals","MPa":"megapascals","bar":"bar","mbar":"millibar","hPa":"hectopascals","atm":"atmospheres","Torr":"torr","mTorr":"millitorr","mmHg":"millimeters of mercury","mmH₂O":"millimeters of water","cmH₂O":"centimeters of water","inH₂O":"inches of water","kgf/cm²":"kilogram force per square centimeter","psi":"P S I","ppmv":"parts per million","ppbv":"parts per billion","vol%":"volume percent","mol/mol":"moles per mole","N":"newtons","kN":"kilonewtons","kgf":"kilogram force","lbf":"pound force","L/min":"liters per minute","mL/min":"milliliters per minute","L/s":"liters per second","m³/h":"cubic meters per hour","m³/s":"cubic meters per second","℃":"degrees Celsius","℉":"degrees Fahrenheit","K":"kelvin","mg":"milligrams","g":"grams","kg":"kilograms","µg":"micrograms","lb":"pounds","mm":"millimeters","cm":"centimeters","m":"meters","km":"kilometers","in":"inches","ft":"feet","yd":"yards","mi":"miles","尺 (JP)":"Japanese shaku","寸 (JP)":"Japanese sun","mL":"milliliters","L":"liters","m³":"cubic meters","gal (US)":"US gallons","gal (UK)":"imperial gallons","qt (US)":"US quarts","qt (UK)":"imperial quarts","pt (US)":"US pints","pt (UK)":"imperial pints","fl oz (US)":"US fluid ounces","fl oz (UK)":"imperial fluid ounces","oz":"ounces","t":"metric tonnes"},"de":{"mm":"Millimeter","cm":"Zentimeter","m":"Meter","km":"Kilometer","in":"Zoll","ft":"Fuß","yd":"Yard","mi":"Meilen","尺 (JP)":"japanische Shaku","寸 (JP)":"japanische Sun","mL":"Milliliter","L":"Liter","m³":"Kubikmeter","gal (US)":"US Gallonen","gal (UK)":"britische Gallonen","qt (US)":"US Quart","qt (UK)":"britische Quart","pt (US)":"US Pint","pt (UK)":"britische Pint","fl oz (US)":"US Flüssigunzen","fl oz (UK)":"britische Flüssigunzen","oz":"Unzen","t":"Tonnen","Pa":"Pascal","kPa":"Kilopascal","℃":"Grad Celsius","℉":"Grad Fahrenheit","K":"Kelvin","g":"Gramm","kg":"Kilogramm","mg":"Milligramm","L/min":"Liter pro Minute"},"fr":{"mm":"millimètres","cm":"centimètres","m":"mètres","km":"kilomètres","in":"pouces","ft":"pieds","yd":"yards","mi":"miles","尺 (JP)":"shaku japonais","寸 (JP)":"sun japonais","mL":"millilitres","L":"litres","m³":"mètres cubes","gal (US)":"gallons américains","gal (UK)":"gallons impériaux","qt (US)":"quarts américains","qt (UK)":"quarts impériaux","pt (US)":"pintes américaines","pt (UK)":"pintes impériales","fl oz (US)":"onces liquides américaines","fl oz (UK)":"onces liquides impériales","oz":"onces","t":"tonnes","Pa":"pascals","kPa":"kilopascals","℃":"degrés Celsius","℉":"degrés Fahrenheit","K":"kelvins","g":"grammes","kg":"kilogrammes","mg":"milligrammes","L/min":"litres par minute"},"es":{"mm":"milímetros","cm":"centímetros","m":"metros","km":"kilómetros","in":"pulgadas","ft":"pies","yd":"yardas","mi":"millas","尺 (JP)":"shaku japonés","寸 (JP)":"sun japonés","mL":"mililitros","L":"litros","m³":"metros cúbicos","gal (US)":"galones estadounidenses","gal (UK)":"galones imperiales","qt (US)":"cuartos estadounidenses","qt (UK)":"cuartos imperiales","pt (US)":"pintas estadounidenses","pt (UK)":"pintas imperiales","fl oz (US)":"onzas líquidas estadounidenses","fl oz (UK)":"onzas líquidas imperiales","oz":"onzas","t":"toneladas","Pa":"pascales","kPa":"kilopascales","℃":"grados Celsius","℉":"grados Fahrenheit","K":"kelvin","g":"gramos","kg":"kilogramos","mg":"miligramos","L/min":"litros por minuto"},"it":{"mm":"millimetri","cm":"centimetri","m":"metri","km":"chilometri","in":"pollici","ft":"piedi","yd":"iarde","mi":"miglia","尺 (JP)":"shaku giapponesi","寸 (JP)":"sun giapponesi","mL":"millilitri","L":"litri","m³":"metri cubi","gal (US)":"galloni americani","gal (UK)":"galloni imperiali","qt (US)":"quarti americani","qt (UK)":"quarti imperiali","pt (US)":"pinte americane","pt (UK)":"pinte imperiali","fl oz (US)":"once liquide americane","fl oz (UK)":"once liquide imperiali","oz":"once","t":"tonnellate","Pa":"pascal","kPa":"chilopascal","℃":"gradi Celsius","℉":"gradi Fahrenheit","K":"kelvin","g":"grammi","kg":"chilogrammi","mg":"milligrammi","L/min":"litri al minuto"},"pt":{"mm":"milímetros","cm":"centímetros","m":"metros","km":"quilômetros","in":"polegadas","ft":"pés","yd":"jardas","mi":"milhas","尺 (JP)":"shaku japonês","寸 (JP)":"sun japonês","mL":"mililitros","L":"litros","m³":"metros cúbicos","gal (US)":"galões americanos","gal (UK)":"galões imperiais","qt (US)":"quartos americanos","qt (UK)":"quartos imperiais","pt (US)":"pintas americanas","pt (UK)":"pintas imperiais","fl oz (US)":"onças fluidas americanas","fl oz (UK)":"onças fluidas imperiais","oz":"onças","t":"toneladas","Pa":"pascais","kPa":"quilopascais","℃":"graus Celsius","℉":"graus Fahrenheit","K":"kelvin","g":"gramas","kg":"quilogramas","mg":"miligramas","L/min":"litros por minuto"},"hi":{"mm":"मिलीमीटर","cm":"सेंटीमीटर","m":"मीटर","km":"किलोमीटर","in":"इंच","ft":"फुट","yd":"यार्ड","mi":"मील","尺 (JP)":"जापानी शाकु","寸 (JP)":"जापानी सुन","mL":"मिलीलीटर","L":"लीटर","m³":"घन मीटर","gal (US)":"अमेरिकी गैलन","gal (UK)":"ब्रिटिश गैलन","qt (US)":"अमेरिकी क्वार्ट","qt (UK)":"ब्रिटिश क्वार्ट","pt (US)":"अमेरिकी पाइंट","pt (UK)":"ब्रिटिश पाइंट","fl oz (US)":"अमेरिकी द्रव औंस","fl oz (UK)":"ब्रिटिश द्रव औंस","oz":"औंस","t":"मीट्रिक टन","Pa":"पास्कल","kPa":"किलोपास्कल","℃":"डिग्री सेल्सियस","℉":"डिग्री फ़ारेनहाइट","g":"ग्राम","kg":"किलोग्राम","mg":"मिलीग्राम"},"ko":{"mm":"밀리미터","cm":"센티미터","m":"미터","km":"킬로미터","in":"인치","ft":"피트","yd":"야드","mi":"마일","尺 (JP)":"일본 척","寸 (JP)":"일본 촌","mL":"밀리리터","L":"리터","m³":"세제곱미터","gal (US)":"미국 갤런","gal (UK)":"영국 갤런","qt (US)":"미국 쿼트","qt (UK)":"영국 쿼트","pt (US)":"미국 파인트","pt (UK)":"영국 파인트","fl oz (US)":"미국 액량 온스","fl oz (UK)":"영국 액량 온스","oz":"온스","t":"톤","Pa":"파스칼","kPa":"킬로파스칼","℃":"섭씨","℉":"화씨","K":"켈빈","g":"그램","kg":"킬로그램","mg":"밀리그램","L/min":"분당 리터"},"zh":{"mm":"毫米","cm":"公分","m":"公尺","km":"公里","in":"英吋","ft":"英尺","yd":"碼","mi":"英里","尺 (JP)":"日本尺","寸 (JP)":"日本寸","mL":"毫升","L":"公升","m³":"立方公尺","gal (US)":"美制加侖","gal (UK)":"英制加侖","qt (US)":"美制夸脫","qt (UK)":"英制夸脫","pt (US)":"美制品脫","pt (UK)":"英制品脫","fl oz (US)":"美制液量盎司","fl oz (UK)":"英制液量盎司","oz":"盎司","t":"公噸","Pa":"帕斯卡","kPa":"千帕","℃":"攝氏度","℉":"華氏度","K":"開爾文","g":"克","kg":"公斤","mg":"毫克","L/min":"每分鐘公升"}};
const langOrder=["ja","en","de","fr","es","it","pt","hi","ko","zh"];
const tabTranslations={ja:["バイク","服","動物"],en:["Bike","Clothes","Animals"],de:["Motorrad","Kleidung","Tiere"],fr:["Moto","Vêtements","Animaux"],es:["Moto","Ropa","Animales"],it:["Moto","Abiti","Animali"],pt:["Moto","Roupas","Animais"],hi:["बाइक","कपड़े","जानवर"],ko:["바이크","의류","동물"],zh:["機車","服裝","動物"]};
// Seven UI languages. English phrases are stable lookup keys.
const uiTranslations={
 "Language":["Sprache","Langue","Idioma","언어","語言","Idioma"],
 "Currency": [
  "Währung",
  "Devise",
  "Moneda",
  "통화",
  "貨幣",
  "Moeda"
 ],
 "Normal": [
  "Normalfenster",
  "Fenêtre normale",
  "Ventana normal",
  "일반 창",
  "一般視窗",
  "Janela normal"
 ],
 "Compact": [
  "Kleines Fenster",
  "Petite fenêtre",
  "Ventana pequeña",
  "작은 창",
  "小視窗",
  "Janela pequena"
 ],
 "Return to normal window": [
  "Zum normalen Fenster",
  "Revenir à la fenêtre normale",
  "Volver a la ventana normal",
  "일반 창으로 복귀",
  "返回一般視窗",
  "Voltar à janela normal"
 ],
 "Open calculator-sized window": [
  "Taschenrechnerfenster öffnen",
  "Ouvrir la petite fenêtre",
  "Abrir ventana de calculadora",
  "계산기 크기 창 열기",
  "開啟計算機大小的視窗",
  "Abrir janela do tamanho da calculadora"
 ],
 "Popup blocked. Check browser settings.": [
  "Popup blockiert. Browsereinstellungen prüfen.",
  "Fenêtre bloquée. Vérifiez le navigateur.",
  "Ventana bloqueada. Revise el navegador.",
  "팝업이 차단되었습니다. 브라우저 설정을 확인하세요.",
  "彈出視窗遭封鎖，請檢查瀏覽器設定。",
  "Janela bloqueada. Verifique as configurações do navegador."
 ],
 "Expression: swipe left or right to move cursor": [
  "Ausdruck: zum Bewegen des Cursors wischen",
  "Expression : balayer pour déplacer le curseur",
  "Expresión: deslice para mover el cursor",
  "수식: 좌우로 밀어 커서 이동",
  "算式：左右滑動移動游標",
  "Expressão: deslize para mover o cursor"
 ],
 "Enable speech": [
  "Sprachausgabe einschalten",
  "Activer la voix",
  "Activar voz",
  "음성 켜기",
  "開啟語音",
  "Ativar voz"
 ],
 "Mute speech": [
  "Sprachausgabe stummschalten",
  "Couper la voix",
  "Silenciar voz",
  "음성 끄기",
  "關閉語音",
  "Silenciar voz"
 ],
 "About EsCalc": [
  "Über EsCalc",
  "À propos d’EsCalc",
  "Acerca de EsCalc",
  "EsCalc 정보",
  "關於 EsCalc",
  "Sobre o EsCalc"
 ],
 "Close": [
  "Schließen",
  "Fermer",
  "Cerrar",
  "닫기",
  "關閉",
  "Fechar"
 ],
 "Calculator accepts up to 11 digits.": [
  "Rechner akzeptiert bis zu 11 Ziffern.",
  "La calculatrice accepte jusqu’à 11 chiffres.",
  "La calculadora admite hasta 11 dígitos.",
  "계산기는 최대 11자리 정수를 지원합니다.",
  "計算機支援最多 11 位整數。",
  "A calculadora aceita inteiros de até 11 dígitos."
 ],
 "Signed integer, 256-bit magnitude; not two’s complement.": [
  "Vorzeichenbehaftete Ganzzahl, 256 Bit Betrag; kein Zweierkomplement.",
  "Entier signé, magnitude sur 256 bits ; pas de complément à deux.",
  "Entero con signo, magnitud de 256 bits; no complemento a dos.",
  "부호 있는 정수, 256비트 크기. 2의 보수 아님.",
  "帶符號整數，256 位元大小，非二補數。",
  "Inteiro com sinal, magnitude de 256 bits; não é complemento de dois."
 ],
 "Tap an animal to hear its name": [
  "Tier antippen, um seinen Namen zu hören",
  "Touchez un animal pour entendre son nom",
  "Toca un animal para escuchar su nombre",
  "동물을 누르면 이름을 읽어 줍니다",
  "點選動物即可聆聽名稱",
  "Toque em um animal para ouvir seu nome"
 ],
 "Japanese shaku and sun use the kanejaku standard.": [
  "Japanische Shaku und Sun nach Kanejaku.",
  "Shaku et sun japonais selon le kanejaku.",
  "Shaku y sun japoneses según el kanejaku.",
  "일본 척·촌은 가네자쿠 기준입니다.",
  "日本尺及寸採曲尺標準。",
  "Shaku e sun japoneses seguem o padrão kanejaku."
 ],
 "US and UK liquid units are distinct.": [
  "US- und britische Flüssigkeitsmaße unterscheiden sich.",
  "Les unités liquides US et britanniques diffèrent.",
  "Las unidades líquidas de EE. UU. y Reino Unido son distintas.",
  "미국과 영국의 액량 단위는 다릅니다.",
  "美制與英制液量單位不同。",
  "As unidades de volume dos EUA e do Reino Unido são diferentes."
 ],
 "Same pressure reference only; does not convert gauge to absolute pressure. Water-column units are conventional.": [
  "Gleicher Druckbezug; keine Umrechnung von Relativ- in Absolutdruck. Konventionelle Wassersäuleneinheiten.",
  "Même référence de pression ; pas de conversion relative/absolue. Unités conventionnelles de colonne d’eau.",
  "Misma referencia; no convierte presión manométrica a absoluta. Unidades convencionales de columna de agua.",
  "같은 압력 기준만 적용하며 게이지압과 절대압은 변환하지 않습니다. 수주 단위는 관용값입니다.",
  "僅適用相同壓力基準，不轉換表壓與絕對壓力。水柱單位採慣用值。",
  "A mesma referência de pressão; não converte pressão manométrica em absoluta. Unidades de coluna de água convencionais."
 ],
 "Gas volume / mole fractions, not mass concentration.": [
  "Gasvolumen- oder Molenbruch, keine Massenkonzentration.",
  "Fractions volumiques ou molaires, pas de concentration massique.",
  "Fracciones volumétricas o molares, no concentración másica.",
  "기체 부피비·몰분율이며 질량 농도가 아닙니다.",
  "氣體體積比或莫耳分率，非質量濃度。",
  "Frações de volume ou molares de gás, não concentração em massa."
 ],
 "kgf and lbf are force, not mass.": [
  "kgf und lbf sind Kraft-, keine Masseneinheiten.",
  "kgf et lbf sont des forces, pas des masses.",
  "kgf y lbf son fuerzas, no masas.",
  "kgf와 lbf는 힘의 단위이며 질량 단위가 아닙니다.",
  "kgf 與 lbf 是力的單位，非質量。",
  "kgf e lbf são unidades de força, não de massa."
 ],
 "Same gas temperature and pressure; no conversion to standard flow.": [
  "Gleiche Gastemperatur und gleicher Druck; keine Normvolumenstrom-Umrechnung.",
  "Même température et pression du gaz ; pas de débit normalisé.",
  "Misma temperatura y presión del gas; sin caudal normalizado.",
  "같은 기체 온도·압력 조건이며 표준 유량 변환은 하지 않습니다.",
  "相同氣體溫度及壓力，不換算標準流量。",
  "Mesma temperatura e pressão do gás; sem conversão para vazão padrão."
 ],
 "Temperature scale conversion.": [
  "Temperaturskalen umrechnen.",
  "Conversion d’échelles de température.",
  "Conversión de escalas de temperatura.",
  "온도 단위 변환.",
  "溫標換算。",
  "Conversão de escalas de temperatura."
 ],
 "Mass, not force.": [
  "Masse, nicht Kraft.",
  "Masse, pas force.",
  "Masa, no fuerza.",
  "질량이며 힘이 아닙니다.",
  "質量，非力。",
  "Massa, não força."
 ],
 "Sprockets": [
  "Kettenräder",
  "Pignons",
  "Piñones",
  "스프로킷",
  "鏈輪",
  "Engrenagens de transmissão"
 ],
 "Old front teeth": [
  "Zähne vorn alt",
  "Dents avant initiales",
  "Dientes delanteros antes",
  "변경 전 앞쪽 톱니 수",
  "原前齒數",
  "Dentes dianteiros anteriores"
 ],
 "Old rear teeth": [
  "Zähne hinten alt",
  "Dents arrière initiales",
  "Dientes traseros antes",
  "변경 전 뒤쪽 톱니 수",
  "原後齒數",
  "Dentes traseiros anteriores"
 ],
 "New front teeth": [
  "Zähne vorn neu",
  "Dents avant nouvelles",
  "Dientes delanteros nuevos",
  "변경 후 앞쪽 톱니 수",
  "新前齒數",
  "Dentes dianteiros novos"
 ],
 "New rear teeth": [
  "Zähne hinten neu",
  "Dents arrière nouvelles",
  "Dientes traseros nuevos",
  "변경 후 뒤쪽 톱니 수",
  "新後齒數",
  "Dentes traseiros novos"
 ],
 "Assumes unchanged tire and other ratios.": [
  "Reifen und übrige Übersetzungen unverändert.",
  "Pneu et autres rapports inchangés.",
  "Neumático y demás relaciones sin cambios.",
  "타이어 및 다른 감속비가 같다고 가정합니다.",
  "假設輪胎及其他減速比不變。",
  "Considera o pneu e as demais relações inalterados."
 ],
 "Tire size": [
  "Reifengröße",
  "Dimensions du pneu",
  "Tamaño de neumático",
  "타이어 치수",
  "輪胎尺寸",
  "Dimensões do pneu"
 ],
 "Old width mm": [
  "Breite alt mm",
  "Largeur initiale mm",
  "Ancho anterior mm",
  "변경 전 폭 mm",
  "原寬度 mm",
  "Largura anterior mm"
 ],
 "Old aspect %": [
  "Querschnitt alt %",
  "Rapport hauteur/largeur initial %",
  "Perfil anterior %",
  "변경 전 편평비 %",
  "原扁平比 %",
  "Perfil anterior %"
 ],
 "Old rim inch": [
  "Felge alt Zoll",
  "Jante initiale po",
  "Llanta anterior pulg.",
  "변경 전 림 인치",
  "原輪圈英寸",
  "Aro anterior pol."
 ],
 "New width mm": [
  "Breite neu mm",
  "Nouvelle largeur mm",
  "Ancho nuevo mm",
  "변경 후 폭 mm",
  "新寬度 mm",
  "Largura nova mm"
 ],
 "New aspect %": [
  "Querschnitt neu %",
  "Nouveau rapport hauteur/largeur %",
  "Perfil nuevo %",
  "변경 후 편평비 %",
  "新扁平比 %",
  "Perfil novo %"
 ],
 "New rim inch": [
  "Felge neu Zoll",
  "Nouvelle jante po",
  "Llanta nueva pulg.",
  "변경 후 림 인치",
  "新輪圈英寸",
  "Aro novo pol."
 ],
 "Nominal dimensions only; not a fitment or speedometer approval.": [
  "Nur Nennmaße; keine Freigabe für Montage oder Tacho.",
  "Dimensions nominales ; aucune homologation de montage ou de compteur.",
  "Solo dimensiones nominales; no garantiza montaje ni velocímetro.",
  "공칭 치수이며 장착 및 속도계 적합성을 보장하지 않습니다.",
  "僅名義尺寸，不保證安裝相容性或車速表準確性。",
  "Apenas dimensões nominais; não garante compatibilidade nem precisão do velocímetro."
 ],
 "Sag": [
  "Negativfederweg",
  "Enfoncement",
  "Hundimiento",
  "새그",
  "下沉量",
  "Afundamento da suspensão"
 ],
 "Unloaded full extension mm": [
  "Voll ausgefedert mm",
  "Détente totale mm",
  "Extensión sin carga mm",
  "무부하 완전 신장 mm",
  "無負載全伸長 mm",
  "Extensão total sem carga mm"
 ],
 "Bike-only length mm": [
  "Mit Eigengewicht mm",
  "Longueur moto seule mm",
  "Longitud con moto sola mm",
  "차량 하중 길이 mm",
  "僅車重長度 mm",
  "Comprimento apenas com a moto mm"
 ],
 "Rider-loaded length mm": [
  "Mit Fahrer mm",
  "Longueur avec pilote mm",
  "Longitud con piloto mm",
  "탑승 하중 길이 mm",
  "乘員負載長度 mm",
  "Comprimento com piloto mm"
 ],
 "Use the same points and direction; consult the manual for targets.": [
  "Gleiche Messpunkte und Richtung; Sollwerte im Handbuch.",
  "Mêmes points et direction ; consulter le manuel pour les valeurs cibles.",
  "Mismos puntos y dirección; consulte el manual para valores objetivo.",
  "같은 측정점과 방향을 사용하고 목표값은 정비서를 확인하세요.",
  "使用相同測點及方向，目標值請參閱手冊。",
  "Use os mesmos pontos e direção; consulte o manual para valores-alvo."
 ],
 "Spring force": [
  "Federkraft",
  "Force du ressort",
  "Fuerza del muelle",
  "스프링 하중",
  "彈簧力",
  "Força da mola"
 ],
 "Spring rate N/mm": [
  "Federrate N/mm",
  "Raideur N/mm",
  "Rigidez N/mm",
  "스프링 상수 N/mm",
  "彈簧剛度 N/mm",
  "Rigidez da mola N/mm"
 ],
 "Preload mm": [
  "Vorspannung mm",
  "Précharge mm",
  "Precarga mm",
  "프리로드 mm",
  "預壓 mm",
  "Pré-carga mm"
 ],
 "Additional compression mm": [
  "Zusätzliche Kompression mm",
  "Compression supplémentaire mm",
  "Compresión adicional mm",
  "추가 압축 mm",
  "額外壓縮 mm",
  "Compressão adicional mm"
 ],
 "Linear axial spring load; excludes linkage and friction.": [
  "Lineare axiale Federkraft; ohne Gestänge und Reibung.",
  "Charge axiale linéaire ; hors biellettes et frottements.",
  "Carga axial lineal; sin bieletas ni fricción.",
  "선형 축방향 하중이며 링크와 마찰은 제외합니다.",
  "線性軸向彈簧力，不含連桿與摩擦。",
  "Carga axial linear da mola; não inclui articulações nem atrito."
 ],
 "Valve shim": [
  "Ventilplättchen",
  "Pastille de soupape",
  "Pastilla de válvula",
  "밸브 심",
  "汽門墊片",
  "Pastilha de válvula"
 ],
 "Old shim thickness mm": [
  "Plättchendicke alt mm",
  "Épaisseur initiale mm",
  "Espesor anterior mm",
  "기존 심 두께 mm",
  "原墊片厚度 mm",
  "Espessura anterior mm"
 ],
 "Specified min clearance mm": [
  "Soll-Mindestspiel mm",
  "Jeu min. prescrit mm",
  "Holgura mín. nominal mm",
  "규정 최소 간극 mm",
  "指定最小間隙 mm",
  "Folga mínima especificada mm"
 ],
 "Specified max clearance mm": [
  "Soll-Höchstspiel mm",
  "Jeu max. prescrit mm",
  "Holgura máx. nominal mm",
  "규정 최대 간극 mm",
  "指定最大間隙 mm",
  "Folga máxima especificada mm"
 ],
 "Measured clearance mm": [
  "Gemessenes Spiel mm",
  "Jeu mesuré mm",
  "Holgura medida mm",
  "실측 간극 mm",
  "實測間隙 mm",
  "Folga medida mm"
 ],
 "Direct-acting shim calculation only. Follow service manual and remeasure after installation.": [
  "Nur direkt betätigte Ventile. Werkstatthandbuch befolgen und nach Montage nachmessen.",
  "Calcul pour pastilles à commande directe. Suivre le manuel et remesurer après montage.",
  "Solo pastillas de acción directa. Siga el manual y vuelva a medir después del montaje.",
  "직동식 계산만 해당합니다. 정비서를 따르고 장착 후 재측정하세요.",
  "僅直動式墊片計算。遵照維修手冊，安裝後重新測量。",
  "Cálculo apenas de pastilha de atuação direta. Siga o manual de serviço e meça novamente após a instalação."
 ],
 "Chain elongation": [
  "Kettenlängung",
  "Allongement de chaîne",
  "Alargamiento de cadena",
  "체인 늘어남",
  "鏈條伸長",
  "Alongamento da corrente"
 ],
 "Pitch mm (e.g. 520=15.875)": [
  "Teilung mm (z. B. 520=15,875)",
  "Pas mm (ex. 520=15,875)",
  "Paso mm (p. ej. 520=15,875)",
  "피치 mm (예: 520=15.875)",
  "節距 mm（例：520=15.875）",
  "Passo mm (ex.: 520=15,875)"
 ],
 "Number of pin intervals": [
  "Anzahl Bolzenabstände",
  "Nombre d’intervalles d’axes",
  "Número de intervalos de pasadores",
  "핀 간격 수",
  "銷軸間隔數",
  "Número de intervalos entre pinos"
 ],
 "Measured length mm": [
  "Gemessene Länge mm",
  "Longueur mesurée mm",
  "Longitud medida mm",
  "실측 길이 mm",
  "實測長度 mm",
  "Comprimento medido mm"
 ],
 "21 pins span 20 intervals. Follow manual for measuring load and wear limit.": [
  "21 Bolzen ergeben 20 Abstände. Handbuch für Messlast und Verschleißgrenze beachten.",
  "21 axes délimitent 20 intervalles. Consulter le manuel pour charge et limite d’usure.",
  "21 pasadores abarcan 20 intervalos. Consulte el manual para carga y límite de desgaste.",
  "핀 21개는 20구간입니다. 측정 하중과 마모 한계는 정비서를 따르세요.",
  "21 個銷軸包含 20 個間隔。測量負載及磨耗極限請參閱手冊。",
  "21 pinos correspondem a 20 intervalos. Siga o manual para carga de medição e limite de desgaste."
 ],
 "Premix": [
  "Kraftstoffgemisch",
  "Mélange carburant",
  "Premezcla",
  "혼합 연료",
  "預混燃油",
  "Mistura de combustível"
 ],
 "Gasoline volume L": [
  "Benzinmenge L",
  "Volume d’essence L",
  "Volumen de gasolina L",
  "휘발유 양 L",
  "汽油量 L",
  "Volume de gasolina L"
 ],
 "Gasoline:oil (X:1)": [
  "Benzin:Öl (X:1)",
  "Essence:huile (X:1)",
  "Gasolina:aceite (X:1)",
  "휘발유:오일 (X:1)",
  "汽油:機油 (X:1)",
  "Gasolina:óleo (X:1)"
 ],
 "Use specified ratio; oil added to the entered gasoline.": [
  "Vorgeschriebenes Verhältnis verwenden; Öl zur Benzinmenge hinzufügen.",
  "Respecter le rapport prescrit ; huile ajoutée au volume d’essence saisi.",
  "Use la proporción especificada; aceite añadido a la gasolina indicada.",
  "지정 혼합비를 사용하고 입력한 휘발유에 오일을 추가합니다.",
  "使用指定比例，將機油加入輸入的汽油量。",
  "Use a proporção especificada; o óleo é adicionado à gasolina informada."
 ],
 "Displacement": [
  "Hubraum",
  "Cylindrée",
  "Cilindrada",
  "배기량",
  "排氣量",
  "Cilindrada"
 ],
 "Bore mm": [
  "Bohrung mm",
  "Alésage mm",
  "Diámetro mm",
  "보어 mm",
  "缸徑 mm",
  "Diâmetro do cilindro mm"
 ],
 "Stroke mm": [
  "Hub mm",
  "Course mm",
  "Carrera mm",
  "스트로크 mm",
  "行程 mm",
  "Curso mm"
 ],
 "Cylinders": [
  "Zylinder",
  "Cylindres",
  "Cilindros",
  "실린더 수",
  "汽缸數",
  "Cilindros"
 ],
 "Assumes identical cylinders.": [
  "Gleiche Zylinder vorausgesetzt.",
  "Cylindres supposés identiques.",
  "Supone cilindros idénticos.",
  "모든 실린더가 같다고 가정합니다.",
  "假設汽缸相同。",
  "Considera cilindros idênticos."
 ],
 "Compression ratio": [
  "Verdichtungsverhältnis",
  "Rapport volumétrique",
  "Relación de compresión",
  "압축비",
  "壓縮比",
  "Taxa de compressão"
 ],
 "Total TDC clearance cc": [
  "Restvolumen OT cm³",
  "Volume résiduel PMH cm³",
  "Volumen residual PMS cm³",
  "상사점 잔여 체적 cc",
  "上止點總餘隙容積 cc",
  "Volume residual total no PMS cc"
 ],
 "Geometric ratio, not effective compression ratio.": [
  "Geometrisches, nicht effektives Verdichtungsverhältnis.",
  "Rapport géométrique, non effectif.",
  "Relación geométrica, no efectiva.",
  "기하학적 압축비이며 유효 압축비가 아닙니다.",
  "幾何壓縮比，非有效壓縮比。",
  "Taxa geométrica, não efetiva."
 ],
 "Fuel economy": [
  "Kraftstoffeffizienz",
  "Rendement carburant",
  "Rendimiento de combustible",
  "연비",
  "燃油經濟性",
  "Economia de combustível"
 ],
 "Distance km": [
  "Strecke km",
  "Distance km",
  "Distancia km",
  "거리 km",
  "距離 km",
  "Distância km"
 ],
 "Fuel used L": [
  "Verbrauchter Kraftstoff L",
  "Carburant utilisé L",
  "Combustible usado L",
  "사용 연료 L",
  "耗油量 L",
  "Combustível consumido L"
 ],
 "Enter fuel consumed over the measured distance.": [
  "Verbrauchten Kraftstoff für gemessene Strecke eingeben.",
  "Saisir le carburant consommé sur la distance mesurée.",
  "Introduzca el combustible consumido en la distancia medida.",
  "측정 거리에서 사용한 연료를 입력하세요.",
  "輸入測量距離內消耗的燃油。",
  "Informe o combustível consumido na distância medida."
 ],
 "Battery": [
  "Batterie",
  "Batterie",
  "Batería",
  "배터리",
  "電池",
  "Bateria"
 ],
 "Nominal voltage V": [
  "Nennspannung V",
  "Tension nominale V",
  "Tensión nominal V",
  "공칭 전압 V",
  "額定電壓 V",
  "Tensão nominal V"
 ],
 "Capacity Ah": [
  "Kapazität Ah",
  "Capacité Ah",
  "Capacidad Ah",
  "용량 Ah",
  "容量 Ah",
  "Capacidade Ah"
 ],
 "Load W": [
  "Last W",
  "Charge W",
  "Carga W",
  "부하 W",
  "負載 W",
  "Carga W"
 ],
 "Ideal only; excludes discharge characteristics, starting reserve and losses.": [
  "Idealwert; ohne Entladekennlinie, Startreserve und Verluste.",
  "Valeur idéale ; hors décharge, réserve de démarrage et pertes.",
  "Valor ideal; sin características de descarga, reserva de arranque ni pérdidas.",
  "이론값이며 방전 특성, 시동 예비량 및 손실은 제외합니다.",
  "理論值，不含放電特性、啟動備用量及損失。",
  "Valor ideal; não inclui descarga, reserva de partida nem perdas."
 ],
 "Old ratio": [
  "Übersetzung alt",
  "Rapport initial",
  "Relación anterior",
  "변경 전 감속비",
  "原減速比",
  "Relação anterior"
 ],
 "New ratio": [
  "Übersetzung neu",
  "Nouveau rapport",
  "Relación nueva",
  "변경 후 감속비",
  "新減速比",
  "Relação nova"
 ],
 "RPM change at same speed": [
  "Drehzahländerung bei gleicher Geschwindigkeit",
  "Variation du régime à vitesse constante",
  "Cambio de RPM a igual velocidad",
  "같은 속도에서 회전수 변화",
  "相同車速下轉速變化",
  "Variação da rotação à mesma velocidade"
 ],
 "Speed change at same RPM": [
  "Geschwindigkeitsänderung bei gleicher Drehzahl",
  "Variation de vitesse à régime constant",
  "Cambio de velocidad a iguales RPM",
  "같은 회전수에서 속도 변화",
  "相同轉速下車速變化",
  "Variação da velocidade à mesma rotação"
 ],
 "Old diameter": [
  "Durchmesser alt",
  "Diamètre initial",
  "Diámetro anterior",
  "변경 전 외경",
  "原外徑",
  "Diâmetro anterior"
 ],
 "New diameter": [
  "Durchmesser neu",
  "Nouveau diamètre",
  "Diámetro nuevo",
  "변경 후 외경",
  "新外徑",
  "Diâmetro novo"
 ],
 "New circumference": [
  "Umfang neu",
  "Nouvelle circonférence",
  "Circunferencia nueva",
  "변경 후 둘레",
  "新周長",
  "Circunferência nova"
 ],
 "Axle height change": [
  "Änderung Achshöhe",
  "Variation hauteur d’axe",
  "Cambio altura de eje",
  "차축 높이 변화",
  "車軸高度變化",
  "Variação da altura do eixo"
 ],
 "Circumference change": [
  "Umfangsänderung",
  "Variation de circonférence",
  "Cambio de circunferencia",
  "둘레 변화",
  "周長變化",
  "Variação da circunferência"
 ],
 "Static sag": [
  "Statischer Negativfederweg",
  "Enfoncement statique",
  "Hundimiento estático",
  "정적 새그",
  "靜態下沉量",
  "Afundamento estático"
 ],
 "Rider sag": [
  "Negativfederweg mit Fahrer",
  "Enfoncement avec pilote",
  "Hundimiento con piloto",
  "탑승 새그",
  "乘員下沉量",
  "Afundamento com piloto"
 ],
 "Preload force": [
  "Vorspannkraft",
  "Force de précharge",
  "Fuerza de precarga",
  "프리로드 하중",
  "預壓力",
  "Força de pré-carga"
 ],
 "Additional force": [
  "Zusatzkraft",
  "Force supplémentaire",
  "Fuerza adicional",
  "추가 하중",
  "額外力",
  "Força adicional"
 ],
 "Total spring force": [
  "Gesamtfederkraft",
  "Force totale du ressort",
  "Fuerza total del muelle",
  "총 스프링 하중",
  "總彈簧力",
  "Força total da mola"
 ],
 "Shim lower limit": [
  "Minimale Plättchendicke",
  "Épaisseur minimale",
  "Espesor mínimo",
  "심 두께 하한",
  "墊片厚度下限",
  "Espessura mínima da pastilha"
 ],
 "Target shim thickness": [
  "Soll-Plättchendicke",
  "Épaisseur cible",
  "Espesor objetivo",
  "목표 심 두께",
  "目標墊片厚度",
  "Espessura-alvo da pastilha"
 ],
 "Shim upper limit": [
  "Maximale Plättchendicke",
  "Épaisseur maximale",
  "Espesor máximo",
  "심 두께 상한",
  "墊片厚度上限",
  "Espessura máxima da pastilha"
 ],
 "Nominal length": [
  "Nennlänge",
  "Longueur nominale",
  "Longitud nominal",
  "기준 길이",
  "名義長度",
  "Comprimento nominal"
 ],
 "Length change": [
  "Längenänderung",
  "Variation de longueur",
  "Cambio de longitud",
  "길이 변화",
  "長度變化",
  "Variação do comprimento"
 ],
 "Oil to add": [
  "Ölzugabe",
  "Huile à ajouter",
  "Aceite a añadir",
  "추가 오일",
  "添加機油",
  "Óleo a adicionar"
 ],
 "Displacement per cylinder": [
  "Hubraum je Zylinder",
  "Cylindrée par cylindre",
  "Cilindrada por cilindro",
  "실린더당 배기량",
  "單缸排氣量",
  "Cilindrada por cilindro"
 ],
 "Total displacement": [
  "Gesamthubraum",
  "Cylindrée totale",
  "Cilindrada total",
  "총 배기량",
  "總排氣量",
  "Cilindrada total"
 ],
 "Geometric compression ratio": [
  "Geometrisches Verdichtungsverhältnis",
  "Rapport volumétrique géométrique",
  "Relación de compresión geométrica",
  "기하학적 압축비",
  "幾何壓縮比",
  "Taxa de compressão geométrica"
 ],
 "Fuel consumption": [
  "Kraftstoffverbrauch",
  "Consommation de carburant",
  "Consumo de combustible",
  "연료 소비율",
  "燃油消耗率",
  "Consumo de combustível"
 ],
 "US fuel economy": [
  "Verbrauch US",
  "Rendement US",
  "Rendimiento EE. UU.",
  "미국 연비",
  "美制油耗",
  "Economia de combustível EUA"
 ],
 "UK fuel economy": [
  "Verbrauch UK",
  "Rendement UK",
  "Rendimiento británico",
  "영국 연비",
  "英制油耗",
  "Economia de combustível Reino Unido"
 ],
 "Nominal energy": [
  "Nennenergie",
  "Énergie nominale",
  "Energía nominal",
  "공칭 에너지",
  "額定能量",
  "Energia nominal"
 ],
 "Ideal runtime": [
  "Ideale Laufzeit",
  "Autonomie idéale",
  "Autonomía ideal",
  "이론 사용 시간",
  "理論使用時間",
  "Autonomia ideal"
 ],
 "US men": [
  "US Herren",
  "US hommes",
  "EE. UU. hombre",
  "미국 남성",
  "美制男款",
  "EUA masculino"
 ],
 "US women": [
  "US Damen",
  "US femmes",
  "EE. UU. mujer",
  "미국 여성",
  "美制女款",
  "EUA feminino"
 ],
 "Static lean geometry": [
  "Statischer Schräglagenwinkel",
  "Angle d’inclinaison statique",
  "Ángulo de inclinación estático",
  "정적 뱅크각",
  "靜態傾角",
  "Ângulo de inclinação estático"
 ],
 "Choose calculation": [
  "Berechnung wählen",
  "Choisir un calcul",
  "Elegir cálculo",
  "계산 항목 선택",
  "選擇計算項目",
  "Escolher cálculo"
 ],
 "Enter measured geometry for Rebel 250 and Tricker. Measure height and lateral offset of the potential contact point from the upright ground-plane pivot.": [
  "Messwerte für Rebel 250 und Tricker eingeben. Höhe und seitlichen Abstand des möglichen Kontaktpunkts vom Drehpunkt am Boden bei aufrechtem Motorrad messen.",
  "Saisir les mesures Rebel 250 et Tricker. Mesurer la hauteur et le déport du point de contact potentiel depuis le pivot au sol, moto verticale.",
  "Introduzca las medidas de Rebel 250 y Tricker. Mida altura y separación lateral del posible contacto desde el pivote en el suelo con la moto vertical.",
  "Rebel 250과 Tricker의 실측값을 입력하세요. 직립 상태 지면 회전점에서 접촉 예상 부품의 높이와 측면 거리를 측정하세요.",
  "輸入 Rebel 250 與 Tricker 實測資料。以直立時地面支點為基準，測量可能接觸點的高度及橫向距離。",
  "Informe as medidas de Rebel 250 e Tricker. Meça a altura e distância lateral do possível contato a partir do ponto de pivô no chão com a moto em pé."
 ],
 "Rebel 250 height (mm)": [
  "Rebel 250 Höhe (mm)",
  "Hauteur Rebel 250 (mm)",
  "Altura Rebel 250 (mm)",
  "Rebel 250 높이 (mm)",
  "Rebel 250 高度 (mm)",
  "Rebel 250 altura (mm)"
 ],
 "Rebel 250 offset (mm)": [
  "Rebel 250 Abstand (mm)",
  "Déport Rebel 250 (mm)",
  "Separación Rebel 250 (mm)",
  "Rebel 250 횡거리 (mm)",
  "Rebel 250 橫向距離 (mm)",
  "Rebel 250 distância lateral (mm)"
 ],
 "Tricker height (mm)": [
  "Tricker Höhe (mm)",
  "Hauteur Tricker (mm)",
  "Altura Tricker (mm)",
  "Tricker 높이 (mm)",
  "Tricker 高度 (mm)",
  "Tricker altura (mm)"
 ],
 "Tricker offset (mm)": [
  "Tricker Abstand (mm)",
  "Déport Tricker (mm)",
  "Separación Tricker (mm)",
  "Tricker 횡거리 (mm)",
  "Tricker 橫向距離 (mm)",
  "Tricker distância lateral (mm)"
 ],
 "Difference (Tricker − Rebel)": [
  "Differenz (Tricker − Rebel)",
  "Différence (Tricker − Rebel)",
  "Diferencia (Tricker − Rebel)",
  "차이 (Tricker − Rebel)",
  "差值 (Tricker − Rebel)",
  "Diferença (Tricker − Rebel)"
 ],
 "Static rigid geometry on a flat plane, not a safe riding angle or manufacturer limit. Tire contact migration, suspension, load, road and part deformation are not included.": [
  "Statische starre Geometrie auf ebener Fläche, kein sicherer Fahrwinkel oder Herstellergrenzwert. Reifenaufstandspunkt, Federung, Last, Straße und Verformung nicht berücksichtigt.",
  "Géométrie rigide statique sur plan plat, ni angle de conduite sûr ni limite constructeur. Déplacement du contact du pneu, suspension, charge, route et déformations exclus.",
  "Geometría rígida estática sobre plano, no ángulo seguro ni límite del fabricante. No incluye desplazamiento del contacto del neumático, suspensión, carga, vía ni deformación.",
  "평면 강체의 정적 계산이며 안전 주행각이나 제조사 한계가 아닙니다. 타이어 접점 이동, 서스펜션, 하중, 노면 및 변형은 제외합니다.",
  "平面剛體靜態計算，非安全騎乘角或原廠極限。不含輪胎接觸點移動、懸吊、負載、路況及變形。",
  "Geometria rígida estática em plano, não ângulo de condução seguro nem limite do fabricante. Não inclui deslocamento do contato do pneu, suspensão, carga, via ou deformação."
 ],
 "Enter valid values": [
  "Gültige Werte eingeben",
  "Saisir des valeurs valides",
  "Introduzca valores válidos",
  "유효한 값을 입력하세요",
  "請輸入有效數值",
  "Informe valores válidos"
 ],
 "Use example": [
  "Beispiel verwenden",
  "Utiliser l’exemple",
  "Usar ejemplo",
  "예시 사용",
  "使用範例",
  "Usar exemplo"
 ],
 "Reference calculations only. Follow the vehicle manufacturer’s service instructions.": [
  "Nur Richtwerte. Wartungsvorgaben des Herstellers befolgen.",
  "Calculs indicatifs. Suivre les consignes d’entretien du constructeur.",
  "Cálculos orientativos. Siga las instrucciones de servicio del fabricante.",
  "참고 계산이며 제조사 정비 지침을 따르세요.",
  "僅供參考，請遵循車輛原廠維修指示。",
  "Cálculos apenas de referência. Siga as instruções de serviço do fabricante."
 ],
 "Clothes": [
  "Kleidung",
  "Vêtements",
  "Ropa",
  "의류",
  "服裝",
  "Roupas"
 ],
 "Size system": [
  "Größensystem",
  "Système de tailles",
  "Sistema de tallas",
  "사이즈 체계",
  "尺寸系統",
  "Sistema de tamanhos"
 ],
 "Enter a value in the supported adult range.": [
  "Wert im Erwachsenengrößenbereich eingeben.",
  "Saisir une valeur dans la plage adulte.",
  "Introduzca un valor del rango adulto.",
  "지원되는 성인 범위의 값을 입력하세요.",
  "請輸入支援的成人尺寸範圍。",
  "Informe um valor na faixa de tamanhos adultos."
 ],
 "Approx. foot length": [
  "Ca. Fußlänge",
  "Longueur de pied approx.",
  "Longitud de pie aprox.",
  "대략적인 발 길이",
  "約略足長",
  "Comprimento aproximado do pé"
 ],
 "Adult reference (200–350 mm). Width, lasts and brand sizing vary.": [
  "Erwachsenenrichtwert (200–350 mm). Breite, Leisten und Marken variieren.",
  "Référence adulte (200–350 mm). Largeur, forme et tailles varient.",
  "Referencia adulto (200–350 mm). Anchura, hormas y marcas varían.",
  "성인 참고값 (200–350 mm). 폭, 신발 형태 및 브랜드에 따라 다릅니다.",
  "成人參考值 (200–350 mm)。寬度、鞋楦與品牌尺寸各異。",
  "Referência para adultos (200–350 mm). A largura, a forma e os tamanhos variam por marca."
 ],
 "Men: tops / jackets": [
  "Herren: Oberteile / Jacken",
  "Hommes : hauts / vestes",
  "Hombre: prendas superiores / chaquetas",
  "남성 상의/재킷",
  "男款上衣／外套",
  "Masculino: blusas / jaquetas"
 ],
 "Women: tops / dresses": [
  "Damen: Oberteile / Kleider",
  "Femmes : hauts / robes",
  "Mujer: prendas superiores / vestidos",
  "여성 상의/원피스",
  "女款上衣／洋裝",
  "Feminino: blusas / vestidos"
 ],
 "Trousers: waist measurement": [
  "Hosen: Taillenumfang",
  "Pantalons : tour de taille",
  "Pantalones: cintura",
  "바지: 허리둘레",
  "長褲：腰圍",
  "Calças: medida da cintura"
 ],
 "Garment type": [
  "Kleidungsart",
  "Type de vêtement",
  "Tipo de prenda",
  "의류 종류",
  "服裝類型",
  "Tipo de roupa"
 ],
 "Input unit": [
  "Eingabeeinheit",
  "Unité de saisie",
  "Unidad de entrada",
  "입력 단위",
  "輸入單位",
  "Unidade de entrada"
 ],
 "Waist measurement": [
  "Taillenumfang",
  "Tour de taille",
  "Contorno de cintura",
  "허리둘레 실측",
  "實測腰圍",
  "Medida da cintura"
 ],
 "Body measurements only. Check brand size chart.": [
  "Nur Körpermaße. Größentabelle der Marke prüfen.",
  "Mesures corporelles seulement. Vérifier le guide de la marque.",
  "Solo medidas corporales. Consulte la tabla de la marca.",
  "신체 치수만 해당합니다. 브랜드 표를 확인하세요.",
  "僅身體尺寸，請查閱品牌尺寸表。",
  "Apenas medidas corporais. Consulte a tabela da marca."
 ],
 "Region": [
  "Region",
  "Région",
  "Región",
  "지역",
  "地區",
  "Região"
 ],
 "Size": [
  "Größe",
  "Taille",
  "Talla",
  "사이즈",
  "尺寸",
  "Tamanho"
 ],
 "Approximate reference. German, French and Italian labels may differ. Check manufacturer measurements.": [
  "Ungefährer Richtwert. Deutsche, französische und italienische Größen können abweichen. Herstellermaße prüfen.",
  "Référence approximative. Les tailles allemandes, françaises et italiennes peuvent différer. Vérifier les mesures du fabricant.",
  "Referencia aproximada. Las tallas alemanas, francesas e italianas pueden variar. Consulte las medidas del fabricante.",
  "대략적인 참고값입니다. 독일, 프랑스, 이탈리아 표기가 다를 수 있으니 제조사 치수를 확인하세요.",
  "約略參考值，德國、法國及義大利尺寸標示可能不同，請確認廠商尺寸。",
  "Referência aproximada. Tamanhos alemães, franceses e italianos podem variar. Consulte as medidas do fabricante."
 ],
 "Hand circumference (mm)": [
  "Handumfang (mm)",
  "Tour de main (mm)",
  "Contorno de mano (mm)",
  "손둘레 (mm)",
  "手圍 (mm)",
  "Circunferência da mão (mm)"
 ],
 "Middle finger length (mm)": [
  "Mittelfingerlänge (mm)",
  "Longueur du majeur (mm)",
  "Longitud del dedo medio (mm)",
  "중지 길이 (mm)",
  "中指長度 (mm)",
  "Comprimento do dedo médio (mm)"
 ],
 "Hand length (mm, optional)": [
  "Handlänge (mm, optional)",
  "Longueur de main (mm, facultatif)",
  "Longitud de mano (mm, opcional)",
  "손 길이 (mm, 선택)",
  "手長 (mm，選填)",
  "Comprimento da mão (mm, opcional)"
 ],
 "Chart middle finger length (mm, optional)": [
  "Mittelfinger laut Tabelle (mm, optional)",
  "Majeur selon tableau (mm, facultatif)",
  "Dedo medio según tabla (mm, opcional)",
  "제조사 표 중지 길이 (mm, 선택)",
  "廠商表中指長 (mm，選填)",
  "Dedo médio na tabela (mm, opcional)"
 ],
 "Wrap around the hand excluding thumb, about 20 mm toward fingers from thumb-index web.": [
  "Ohne Daumen messen, etwa 20 mm von der Daumen-Zeigefinger-Falte zu den Fingern.",
  "Mesurer sans le pouce, à environ 20 mm vers les doigts depuis la commissure pouce-index.",
  "Rodee la mano sin el pulgar, unos 20 mm hacia los dedos desde la unión pulgar-índice.",
  "엄지를 제외하고 엄지와 검지 사이에서 손가락 방향으로 약 20 mm 위치를 둘러 측정하세요.",
  "排除拇指，在拇指與食指虎口向指尖約 20 mm 處環繞測量。",
  "Meça ao redor da mão sem o polegar, cerca de 20 mm em direção aos dedos a partir da junção do polegar e indicador."
 ],
 "Measure from finger base crease to tip.": [
  "Von der Fingergrundfalte bis zur Spitze messen.",
  "Mesurer du pli à la base du doigt jusqu’à l’extrémité.",
  "Mida del pliegue de la base del dedo a la punta.",
  "손가락 뿌리 주름부터 끝까지 측정하세요.",
  "從指根掌側皺褶量至指尖。",
  "Meça da dobra na base do dedo até a ponta."
 ],
 "From wrist crease to fingertip.": [
  "Von der Handgelenksfalte bis zur Fingerspitze.",
  "Du pli du poignet au bout du doigt.",
  "Del pliegue de la muñeca a la punta del dedo.",
  "손목 주름부터 손가락 끝까지.",
  "從手腕皺褶至指尖。",
  "Da dobra do pulso até a ponta do dedo."
 ],
 "Recommended hand measurement, not outside glove length.": [
  "Empfohlenes Handmaß, nicht Handschuhlänge außen.",
  "Mesure de main recommandée, pas la longueur extérieure du gant.",
  "Medida recomendada de mano, no longitud externa del guante.",
  "권장 손 치수이며 장갑 외부 길이가 아닙니다.",
  "建議手部尺寸，非手套外部長度。",
  "Medida recomendada da mão, não o comprimento externo da luva."
 ],
 "Check measurements and units (mm).": [
  "Maße und Einheiten (mm) prüfen.",
  "Vérifier les mesures et unités (mm).",
  "Compruebe medidas y unidades (mm).",
  "측정값과 단위 (mm)를 확인하세요.",
  "請確認測量值及單位 (mm)。",
  "Verifique as medidas e unidades (mm)."
 ],
 "Hand circumference": [
  "Handumfang",
  "Tour de main",
  "Contorno de mano",
  "손둘레",
  "手圍",
  "Circunferência da mão"
 ],
 "Nominal glove size": [
  "Handschuh-Nenngröße",
  "Taille nominale de gant",
  "Talla nominal de guante",
  "장갑 기준 사이즈",
  "手套名義尺寸",
  "Tamanho nominal da luva"
 ],
 "Example letter size": [
  "Beispiel Buchstabengröße",
  "Taille lettre indicative",
  "Talla letra de ejemplo",
  "문자 사이즈 예시",
  "字母尺寸範例",
  "Exemplo de tamanho em letras"
 ],
 "Reference hand length": [
  "Referenz-Handlänge",
  "Longueur de main de référence",
  "Longitud de mano de referencia",
  "기준 손 길이",
  "參考手長",
  "Comprimento de referência da mão"
 ],
 "Hand length vs. reference": [
  "Handlänge ggü. Referenz",
  "Longueur par rapport à la référence",
  "Longitud frente a referencia",
  "기준 손 길이와 차이",
  "手長與參考值差異",
  "Comprimento da mão vs. referência"
 ],
 "Longer hand: compare long-finger models.": [
  "Lange Hand: Langfingermodelle vergleichen.",
  "Main longue : comparer les modèles à doigts longs.",
  "Mano larga: compare modelos de dedos largos.",
  "손이 긴 편: 긴 손가락 모델도 비교하세요.",
  "手長較長，可比較長指款。",
  "Mão mais longa: compare modelos de dedos longos."
 ],
 "Shorter hand: compare short-finger models.": [
  "Kurze Hand: Kurzfingermodelle vergleichen.",
  "Main courte : comparer les modèles à doigts courts.",
  "Mano corta: compare modelos de dedos cortos.",
  "손이 짧은 편: 짧은 손가락 모델도 비교하세요.",
  "手長較短，可比較短指款。",
  "Mão mais curta: compare modelos de dedos curtos."
 ],
 "Hand length near reference.": [
  "Handlänge nahe Referenz.",
  "Longueur proche de la référence.",
  "Longitud cercana a referencia.",
  "손 길이가 기준값에 가깝습니다.",
  "手長接近參考值。",
  "Comprimento da mão próximo da referência."
 ],
 "Middle finger": [
  "Mittelfinger",
  "Majeur",
  "Dedo medio",
  "중지",
  "中指",
  "Dedo médio"
 ],
 "Finger / hand": [
  "Finger / Hand",
  "Doigt / main",
  "Dedo / mano",
  "손가락 / 손",
  "手指／手長",
  "Dedo / mão"
 ],
 "Approx. palm length": [
  "Ca. Handflächenlänge",
  "Longueur de paume approx.",
  "Longitud de palma aprox.",
  "대략적인 손바닥 길이",
  "約略掌長",
  "Comprimento aproximado da palma"
 ],
 "Your finger − chart": [
  "Finger − Tabelle",
  "Doigt − tableau",
  "Dedo − tabla",
  "실측 손가락 − 표",
  "實測指長 − 表值",
  "Seu dedo − tabela"
 ],
 "ISO 21420 reference dimensions do not standardize finger length. Verify grip and lever operation when trying on riding gloves.": [
  "ISO 21420 standardisiert keine Fingerlänge. Bei Motorradhandschuhen Griff und Hebelbetätigung prüfen.",
  "ISO 21420 ne normalise pas la longueur des doigts. Vérifier la prise et les leviers lors de l’essayage de gants moto.",
  "ISO 21420 no normaliza la longitud del dedo. Compruebe agarre y mandos al probar guantes de moto.",
  "ISO 21420은 손가락 길이를 표준화하지 않습니다. 바이크 장갑 착용 시 그립과 레버 조작을 확인하세요.",
  "ISO 21420 未標準化指長。試戴騎乘手套時請確認握持與拉桿操作。",
  "As dimensões de referência ISO 21420 não padronizam o comprimento dos dedos. Verifique a empunhadura e os comandos ao experimentar luvas de moto."
 ],
 "Frankfurter reference rates, not retail/live prices. Only currency codes are requested; fees excluded.": [
  "Frankfurter-Referenzkurse, keine Live- oder Endkundenpreise. Nur Währungscodes angefragt; ohne Gebühren.",
  "Taux de référence Frankfurter, pas de cours en direct ni de détail. Seuls les codes devises sont envoyés ; frais exclus.",
  "Tipos de referencia Frankfurter, no precios en tiempo real ni minoristas. Solo se solicitan códigos; sin comisiones.",
  "Frankfurter 참고 환율이며 실시간·소매 환율이 아닙니다. 통화 코드만 요청하고 수수료는 제외합니다.",
  "Frankfurter 參考匯率，非即時或零售價格。僅請求貨幣代碼，不含費用。",
  "Taxas de referência Frankfurter, não preços ao vivo ou de varejo. Apenas códigos de moeda são solicitados; não inclui taxas."
 ],
 "From": [
  "Von",
  "De",
  "De",
  "변환 전",
  "來源",
  "De"
 ],
 "Amount": [
  "Betrag",
  "Montant",
  "Importe",
  "금액",
  "金額",
  "Valor"
 ],
 "Swap": [
  "Tauschen",
  "Inverser",
  "Intercambiar",
  "교환",
  "對調",
  "Inverter"
 ],
 "Refresh": [
  "Aktualisieren",
  "Actualiser",
  "Actualizar",
  "갱신",
  "更新",
  "Atualizar"
 ],
 "To": [
  "Nach",
  "Vers",
  "A",
  "변환 후",
  "目標",
  "Para"
 ],
 "Same currency": [
  "Gleiche Währung",
  "Même devise",
  "Misma moneda",
  "같은 통화",
  "相同貨幣",
  "Mesma moeda"
 ],
 "Rate date": [
  "Kursdatum",
  "Date du taux",
  "Fecha del tipo",
  "환율 기준일",
  "匯率日期",
  "Data da cotação"
 ],
 "Enter a valid amount.": [
  "Gültigen Betrag eingeben.",
  "Saisir un montant valide.",
  "Introduzca un importe válido.",
  "유효한 금액을 입력하세요.",
  "請輸入有效金額。",
  "Informe um valor válido."
 ],
 "Getting reference rate…": [
  "Referenzkurs wird abgerufen…",
  "Récupération du taux…",
  "Obteniendo tipo de referencia…",
  "참고 환율 가져오는 중…",
  "正在取得參考匯率…",
  "Obtendo cotação de referência…"
 ],
 "Update failed. Showing stored rate.": [
  "Aktualisierung fehlgeschlagen. Gespeicherter Kurs.",
  "Échec de l’actualisation. Taux mémorisé affiché.",
  "Error al actualizar. Mostrando tipo guardado.",
  "갱신 실패. 저장된 환율을 표시합니다.",
  "更新失敗，顯示已儲存匯率。",
  "Falha na atualização. Exibindo cotação salva."
 ],
 "Rate unavailable. Check connection and refresh.": [
  "Kurs nicht verfügbar. Verbindung prüfen und aktualisieren.",
  "Taux indisponible. Vérifier la connexion et actualiser.",
  "Tipo no disponible. Revise conexión y actualice.",
  "환율을 가져올 수 없습니다. 연결을 확인하고 갱신하세요.",
  "無法取得匯率，請檢查連線並更新。",
  "Cotação indisponível. Verifique a conexão e atualize."
 ],
 "Updated: ": [
  "Aktualisiert: ",
  "Mis à jour : ",
  "Actualizado: ",
  "업데이트 완료: ",
  "已更新：",
  "Atualizado: "
 ],
 "Update pending: waiting for deployment": [
  "Update ausstehend: Bereitstellung abwarten",
  "Mise à jour en attente du déploiement",
  "Actualización pendiente del despliegue",
  "배포 대기 중",
  "等待部署更新",
  "Atualização pendente: aguardando publicação"
 ],
 "Update available. Reopen to update without losing input.": [
  "Update verfügbar. Zum Erhalt der Eingaben neu öffnen.",
  "Mise à jour disponible. Rouvrir pour conserver la saisie.",
  "Actualización disponible. Vuelva a abrir para conservar la entrada.",
  "업데이트가 있습니다. 입력을 유지하려면 다시 여세요.",
  "有可用更新，請重新開啟以保留輸入。",
  "Atualização disponível. Reabra para atualizar sem perder os dados."
 ],
 "Updating…": [
  "Wird aktualisiert…",
  "Mise à jour…",
  "Actualizando…",
  "업데이트 중…",
  "更新中…",
  "Atualizando…"
 ],
 "Version ": [
  "Version ",
  "Version ",
  "Versión ",
  "버전 ",
  "版本 ",
  "Versão "
 ],
 " available": [
  " verfügbar",
  " disponible",
  " disponible",
  " 사용 가능",
  " 可用",
  " disponível"
 ],
 "Voice": [
  "Stimme",
  "Voix",
  "Voz",
  "음성",
  "語音",
  "Voz"
 ],
 "Voice region": [
  "Stimmregion",
  "Région de la voix",
  "Región de voz",
  "음성 지역",
  "語音地區",
  "Região da voz"
 ],
 "Automatic": [
  "Automatisch",
  "Automatique",
  "Automático",
  "자동",
  "自動",
  "Automático"
 ],
 "Unavailable": [
  "Nicht verfügbar",
  "Indisponible",
  "No disponible",
  "사용 불가",
  "無法使用",
  "Indisponível"
 ],
 "Test voice": [
  "Stimme testen",
  "Tester la voix",
  "Probar voz",
  "음성 시험",
  "試聽語音",
  "Testar voz"
 ],
 "Actual voice": [
  "Verwendete Stimme",
  "Voix utilisée",
  "Voz utilizada",
  "실제 음성",
  "實際語音",
  "Voz utilizada"
 ],
 "Selected voice unavailable": [
  "Gewählte Stimme nicht verfügbar",
  "Voix sélectionnée indisponible",
  "Voz seleccionada no disponible",
  "선택한 음성 사용 불가",
  "所選語音無法使用",
  "Voz selecionada indisponível"
 ],
 "No matching voice available": [
  "Keine passende Stimme verfügbar",
  "Aucune voix correspondante",
  "No hay voz compatible",
  "일치하는 음성이 없습니다",
  "無相符語音",
  "Nenhuma voz compatível"
 ],
 "Only voices reported by this browser can be selected.": [
  "Nur vom Browser gemeldete Stimmen sind auswählbar.",
  "Seules les voix signalées par ce navigateur sont sélectionnables.",
  "Solo se pueden elegir las voces que ofrece este navegador.",
  "브라우저에서 확인된 음성만 선택할 수 있습니다.",
  "僅可選擇此瀏覽器提供的語音。",
  "Só é possível escolher vozes informadas por este navegador."
 ]
};
const uiLanguageIndex={de:0,fr:1,es:2,ko:3,zh:4,pt:5};
function tr(j,e){const l=locale();if(l==="ja")return j;if(l==="en")return e;return uiTranslations[e]?.[uiLanguageIndex[l]]??e}
function groupText(id,fallback){const row=groupTranslations[id];return row?.[Math.max(0,langOrder.indexOf(locale()))]||fallback}
function spokenQuantity(value,unit){const u=unitWords[locale()]?.[unit]||unitWords.en?.[unit]||unit;return numeral(String(value).replace(",","."))+" "+u}
function retroValue(v,value){const str=value.replaceAll("−","-");if(!retro||[...str].some(c=>!glyphs[c]))return false;const canvas=document.createElement("canvas");const cells=[...str];let x=0;const dots=[];cells.forEach((c,i)=>{const offset=c==="."||c===","?2:0;const width=offset?4:8;for(let y=0;y<16;y++)for(let k=offset;k<offset+width;k++)if(glyphs[c][y]&(1<<(7-k)))dots.push([x+k-offset,y]);x+=width+(i+1<cells.length&&/\d/.test(c)&&/\d/.test(cells[i+1])?.5:0)});const scale=Math.max(1,Math.min(4,(v.clientWidth||320)/Math.max(x,1),(v.clientHeight||64)/16));const dpr=window.devicePixelRatio||1;canvas.width=Math.ceil(x*scale*dpr);canvas.height=Math.ceil(16*scale*dpr);canvas.style.width=x*scale+"px";canvas.style.height=16*scale+"px";const ctx=canvas.getContext("2d");if(!ctx)return false;ctx.fillStyle="#202020";for(const [a,b] of dots){const s=scale*dpr;ctx.fillRect(Math.round(a*s),Math.round(b*s),Math.max(1,Math.round((a+1)*s)-Math.round(a*s)),Math.max(1,Math.round((b+1)*s)-Math.round(b*s)))}v.replaceChildren(canvas);v.setAttribute("aria-label",value);return true}
function bCalc(tool,v){if(v.some(x=>!Number.isFinite(x)||x<0))return null;const n={SPROCKET:4,TIRE:6,SAG:3,SPRING:3,SHIM:4,CHAIN:3,MIX:2,ENGINE:3,COMPRESSION:3,FUEL:2,BATTERY:3}[tool];if(n!==v.length)return null;const r=(j,e,x,u="")=>[j,e,x,u],pos=(...is)=>is.every(i=>v[i]>0),int=(...is)=>is.every(i=>Number.isInteger(v[i])),tire=(w,a,d)=>25.4*d+2*w*a/100;let out;
 switch(tool){
 case "SPROCKET":{if(!pos(0,1,2,3)||!int(0,1,2,3))return null;const a=v[1]/v[0],b=v[3]/v[2];out=[r("変更前減速比","Old ratio",a),r("変更後減速比","New ratio",b),r("同速度での回転数変化","RPM change at same speed",(b/a-1)*100,"%"),r("同回転数での車速変化","Speed change at same RPM",(a/b-1)*100,"%")];break}
 case "TIRE":{if(!pos(0,1,2,3,4,5))return null;const a=tire(...v.slice(0,3)),b=tire(...v.slice(3));out=[r("変更前外径","Old diameter",a,"mm"),r("変更後外径","New diameter",b,"mm"),r("変更後外周","New circumference",b*Math.PI,"mm"),r("車軸高さ変化","Axle height change",(b-a)/2,"mm"),r("転がり周長比の変化","Circumference change",(b/a-1)*100,"%")];break}
 case "SAG":if(!pos(0,1,2)||v[0]<v[1]||v[1]<v[2])return null;out=[r("車重サグ","Static sag",v[0]-v[1],"mm"),r("乗車サグ","Rider sag",v[0]-v[2],"mm")];break;
 case "SPRING":if(!pos(0))return null;out=[r("プリロード荷重","Preload force",v[0]*v[1],"N"),r("追加荷重","Additional force",v[0]*v[2],"N"),r("合計荷重","Total spring force",v[0]*(v[1]+v[2]),"N")];break;
 case "SHIM":{if(!pos(0,3)||v[1]>v[2])return null;const a=v[0]+v[3]-v[2],b=v[0]+v[3]-v[1];if(a<=0)return null;out=[r("計算上のシム厚 下限","Shim lower limit",a,"mm"),r("目標シム厚","Target shim thickness",(a+b)/2,"mm"),r("計算上のシム厚 上限","Shim upper limit",b,"mm")];break}
 case "CHAIN":{if(!pos(0,1,2)||!int(1))return null;const a=v[0]*v[1];out=[r("基準長","Nominal length",a,"mm"),r("伸び率","Length change",(v[2]/a-1)*100,"%")];break}
 case "MIX":if(!pos(1))return null;out=[r("追加オイル","Oil to add",v[0]*1000/v[1],"mL")];break;
 case "ENGINE":{if(!pos(0,1,2)||!int(2))return null;const a=Math.PI*v[0]*v[0]*v[1]/4000;out=[r("1気筒排気量","Displacement per cylinder",a,"cc"),r("総排気量","Total displacement",a*v[2],"cc")];break}
 case "COMPRESSION":{if(!pos(0,1,2))return null;const a=Math.PI*v[0]*v[0]*v[1]/4000;out=[r("1気筒排気量","Displacement per cylinder",a,"cc"),r("幾何学的圧縮比","Geometric compression ratio",(a+v[2])/v[2])];break}
 case "FUEL":{if(!pos(0,1))return null;const a=v[0]/v[1];out=[r("燃費","Fuel economy",a,"km/L"),r("燃料消費率","Fuel consumption",100/a,"L/100km"),r("米国燃費","US fuel economy",a*3.785411784/1.609344,"mpg (US)"),r("英国燃費","UK fuel economy",a*4.54609/1.609344,"mpg (UK)")];break}
 case "BATTERY":{if(!pos(0,1,2))return null;const a=v[0]*v[1];out=[r("公称エネルギー","Nominal energy",a,"Wh"),r("理論使用時間","Ideal runtime",a/v[2],"h")];break}
 }return out&&out.every(x=>Number.isFinite(x[2]))?out:null}
const shoeLabels=()=>["JP (cm)","Mondopoint (mm)","EU","UK",tr("US 男性","US men"),tr("US 女性","US women")];
const half=x=>Math.floor(x*2+0.500000001)/2;
function shoeFoot(v,i){if(!Number.isFinite(v))return null;const a=[v*10,v,(v-2)*20/3,(v+23)*25.4/3,(v+22)*25.4/3,(v+21)*25.4/3][i];return a>=200&&a<=350?a:null}
function shoeSize(mm,i){return [half(mm/10),Math.round(mm/5)*5,half(mm/(20/3)+2),half(mm/(25.4/3)-23),half(mm/(25.4/3)-22),half(mm/(25.4/3)-21)][i]}
function clothingRows(women){return (women?["XS","S","M","L","XL","XXL"]:["S","M","L","XL","XXL"]).map((s,i)=>women?[(5+i*2)+" ("+s+")",i===0?"0–2":String(i*2+2),String(6+i*2),String(32+i*2),String(34+i*2),String(38+i*2)]:[s,String(34+i*2),String(34+i*2),String(44+i*2),String(38+i*2),String(44+i*2)])}
function gloveRef(g,h,f){if(!(g>=100&&g<=350)||h!==null&&!(h>=100&&h<=300)||f!==null&&!(f>=30&&f<=150)||h!==null&&f!==null&&f>=h)return null;const gs=[152,178,203,229,254,279],hs=[160,171,182,192,204,215];let ref=null;for(let i=0;i<5;i++)if(g>=gs[i]&&g<=gs[i+1]){ref=hs[i]+(g-gs[i])/(gs[i+1]-gs[i])*(hs[i+1]-hs[i]);break}return {nominal:half(g/25.4),ref,delta:h!==null&&ref!==null?h-ref:null,ratio:f!==null&&h!==null?f/h*100:null,palm:f!==null&&h!==null?h-f:null}}
function staticLean(h,y){return Number.isFinite(h)&&Number.isFinite(y)&&h>0&&y>0?Math.atan2(h,y)*180/Math.PI:null}
function parseNum(s){s=String(s).trim().replace(",",".");return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)&&Number.isFinite(+s)?+s:null}
function num(v,d=2){if(!Number.isFinite(v))return "";return String(Number(v.toFixed(d)))}
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
function speakFieldValue(value,spell=false){
 const s=String(value??"").trim();if(!s)return "";
 if(spell)return [...s].join(" ");
 const normalized=s.replace(",",".");
 return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?$/.test(normalized)?numeral(normalized):s;
}
function sayParts(...parts){speech(parts.filter(Boolean).join(". "))}
function bindTapSpeech(node,read){
 let lastText="",lastAt=0;
 const speak=()=>{const text=read();if(!text)return;const now=Date.now();if(text===lastText&&now-lastAt<180)return;lastText=text;lastAt=now;speech(text)};
 node.addEventListener("focus",speak);node.addEventListener("click",speak);
 return speak;
}
function bindInputSpeech(input,tapRead,valueRead=()=>speakFieldValue(input.value)){
 bindTapSpeech(input,tapRead);
 input.addEventListener("input",()=>{const text=valueRead();if(text)speech(text)});
}
function note(p,s){const n=el("button","hint readable-note",s);n.type="button";n.onclick=()=>speech(s);p.append(n)}
function picker(p,title,items,value,change){
 const row=el("label","extra-label",title),s=el("select","extra-select");
 for(const [val,name] of items){const o=el("option","",name);o.value=val;s.append(o)}
 s.value=String(value);
 const announce=bindTapSpeech(s,()=>[title,s.selectedOptions[0]?.textContent].filter(Boolean).join(". "));
 s.onchange=()=>{announce();change(s.value)};
 row.append(s);p.append(row);return s
}
function inputBox(p,label,val,example,change,help){
 const row=el("label","extra-label",label),i=el("input","extra-input");
 i.type="text";i.inputMode="decimal";i.maxLength=24;i.autocomplete="off";i.placeholder=example;i.value=val;i.oninput=()=>change(i.value);
 bindInputSpeech(i,()=>[label,speakFieldValue(i.value)].filter(Boolean).join(". "));
 row.append(i);
 if(help){const detail=el("small","hint readable-note",help);detail.tabIndex=0;detail.setAttribute("role","button");
  const read=e=>{e.preventDefault();e.stopPropagation();speech(help)};
  detail.onclick=read;detail.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")read(e)};row.append(detail)}
 p.append(row);return i
}
function action(p,label,fn){const b=el("button","extra-action",label);b.type="button";b.onclick=()=>{fn();speech(label)};p.append(b);return b}
function result(p,label,value,unit="",voice=null){
 const b=el("button","extra-result"),l=el("span","",label),r=el("strong","",value+(unit?" "+unit:""));b.type="button";b.append(l,r);
 b.onclick=()=>{if(voice!==null)speech(voice);else sayParts(label,spokenQuantity(value,unit))};p.append(b)
}
let bikeId="SPROCKET",bikeInputs={},leanInputs=["","","",""];
function renderBike(){const p=$("bike");p.replaceChildren();const entries=bikeSpecs.map(x=>[x.id,tr(x.ja,x.en)]);entries.push(["LEAN",tr("静的バンク角比較","Static lean geometry")]);picker(p,tr("計算項目","Choose calculation"),entries,bikeId,x=>{bikeId=x;renderBike()});
 if(bikeId==="LEAN"){note(p,tr("レブル250・トリッカーの実測値を入力。接地面と車体中心面の交点を起点に、最初に接地すると考えられる同じ側の部品の高さと横方向距離を測ります。","Enter measured geometry for Rebel 250 and Tricker. Measure height and lateral offset of the potential contact point from the upright ground-plane pivot."));const ls=[tr("レブル250 高さ (mm)","Rebel 250 height (mm)"),tr("レブル250 横距離 (mm)","Rebel 250 offset (mm)"),tr("トリッカー 高さ (mm)","Tricker height (mm)"),tr("トリッカー 横距離 (mm)","Tricker offset (mm)")],out=el("div","results");const refresh=()=>{out.replaceChildren();const v=leanInputs.map(parseNum);if(v.some(x=>x===null))return;const a=staticLean(v[0],v[1]),b=staticLean(v[2],v[3]);if(a===null||b===null)return;result(out,"Rebel 250",num(a,1),"°");result(out,"Tricker",num(b,1),"°");result(out,tr("差 (Tricker − Rebel)","Difference (Tricker − Rebel)"),num(b-a,1),"°")};ls.forEach((l,i)=>inputBox(p,l,leanInputs[i],"",v=>{leanInputs[i]=v;refresh()}));p.append(out);refresh();note(p,tr("これは剛体と平面を仮定した静的な接触角の計算です。タイヤ接地点の移動、サスペンション、荷重、路面、部品の変形は含みません。安全に走れるバンク角や車種の公称限界値ではありません。","Static rigid geometry on a flat plane, not a safe riding angle or manufacturer limit. Tire contact migration, suspension, load, road and part deformation are not included."));return}
 const spec=bikeSpecs.find(x=>x.id===bikeId);const v=bikeInputs[bikeId]??=spec.fields.map(()=>"");note(p,tr(spec.noteJa,spec.noteEn));const out=el("div","results");function refresh(){out.replaceChildren();const vals=v.map(parseNum),rows=vals.every(x=>x!==null)?bCalc(bikeId,vals):null;if(!rows){note(out,tr("数値を入力・確認してください","Enter valid values"));return}for(const [j,e,x,u] of rows)result(out,tr(j,e),Number(x.toPrecision(10)).toString(),u)}
 const fields=spec.fields.map((a,i)=>inputBox(p,tr(a[0],a[1]),v[i],a[2],x=>{v[i]=x;refresh()}));action(p,tr("入力例を使う","Use example"),()=>{fields.forEach((f,i)=>{f.value=spec.fields[i][2];v[i]=f.value});refresh()});p.append(out);refresh();note(p,tr("計算結果は参考値です。整備は車両メーカーの指定を優先してください。","Reference calculations only. Follow the vehicle manufacturer’s service instructions."))}
let apparelCategory="clothing",shoeSystem=0,shoeInput="26.0",clothingStyle=0,clothingRegion=0,clothingIndex=1,waistUnit=0,waistInput="80",gloveInput=["","","",""];
function renderApparel(){const p=$("apparel");p.replaceChildren();const tabs=el("div","subtabs");for(const [k,label] of [["clothing",tr("衣類","Clothes")],["shoe",groupText("shoe","Shoes")],["glove",groupText("glove","Gloves")]]){const b=el("button","tab"+(apparelCategory===k?" active":""),label);b.onclick=()=>{apparelCategory=k;renderApparel();speech(label)};tabs.append(b)}p.append(tabs);
 if(apparelCategory==="shoe"){const labels=shoeLabels(),out=el("div","results");picker(p,tr("換算元のサイズ","Size system"),labels.map((l,i)=>[i,l]),shoeSystem,x=>{const mm=shoeFoot(parseNum(shoeInput),shoeSystem);shoeSystem=+x;if(mm!==null)shoeInput=String(shoeSize(mm,shoeSystem));renderApparel()});inputBox(p,labels[shoeSystem],shoeInput,"26.0",x=>{shoeInput=x;refresh()});function refresh(){out.replaceChildren();const mm=shoeFoot(parseNum(shoeInput),shoeSystem);if(mm===null){note(out,tr("換算範囲内の数値を入力してください。","Enter a value in the supported adult range."));return}result(out,tr("足長の目安","Approx. foot length"),num(mm,1),"mm");labels.forEach((l,i)=>result(out,l,num(shoeSize(mm,i)),"",numeral(String(shoeSize(mm,i)))+" "+l))}p.append(out);refresh();note(p,tr("成人用・足長200～350 mmの目安。幅・靴型・メーカーにより異なります。","Adult reference (200–350 mm). Width, lasts and brand sizing vary.")+" ISO 19407:2023");return}
 if(apparelCategory==="clothing"){const styles=[tr("男性・トップス／ジャケット","Men: tops / jackets"),tr("女性・トップス／ワンピース","Women: tops / dresses"),tr("ズボン・ウエスト実寸","Trousers: waist measurement")];picker(p,tr("服の種類","Garment type"),styles.map((l,i)=>[i,l]),clothingStyle,x=>{clothingStyle=+x;clothingIndex=1;renderApparel()});const out=el("div","results");if(clothingStyle===2){picker(p,tr("入力単位","Input unit"),[[0,"cm"],[1,"inch"]],waistUnit,x=>{const v=parseNum(waistInput),next=+x;if(v!==null&&v>0&&next!==waistUnit)waistInput=num(next===0?v*2.54:v/2.54);waistUnit=next;renderApparel()});inputBox(p,tr("ウエスト実寸","Waist measurement"),waistInput,"80",x=>{waistInput=x;refresh()});function refresh(){out.replaceChildren();const v=parseNum(waistInput);if(v===null||v<=0)return;const cm=waistUnit===0?v:v*2.54;result(out,"cm",num(cm));result(out,"inch (W)",num(cm/2.54))}p.append(out);refresh();note(p,tr("実寸換算のみ。ブランドごとのサイズ表を確認してください。","Body measurements only. Check brand size chart."));return}
 const regions=["JP","US","UK","EU (DE)","FR","IT"],rows=clothingRows(clothingStyle===1);picker(p,tr("換算元の地域","Region"),regions.map((l,i)=>[i,l]),clothingRegion,x=>{clothingRegion=+x;renderApparel()});picker(p,tr("サイズ","Size"),rows.map((r,i)=>[i,r[clothingRegion]]),clothingIndex,x=>{clothingIndex=+x;renderApparel()});rows[clothingIndex].forEach((x,i)=>result(out,regions[i],x,"",regions[i]+" "+x));p.append(out);note(p,tr("一般的なサイズ表の参考換算です。ドイツ・フランス・イタリアの番号は異なる場合があります。購入時はメーカーの実寸表を確認。","Approximate reference. German, French and Italian labels may differ. Check manufacturer measurements."));return}
 const labels=[tr("手囲い (mm)","Hand circumference (mm)"),tr("中指長 (mm)","Middle finger length (mm)"),tr("手長 (mm・任意)","Hand length (mm, optional)"),tr("メーカー指定の中指長 (mm・任意)","Chart middle finger length (mm, optional)")];const hints=[tr("親指を除き、親指と人差し指の股から指先方向へ約20 mmの位置を一周。","Wrap around the hand excluding thumb, about 20 mm toward fingers from thumb-index web."),tr("掌側の中指の付け根のしわから指先まで。","Measure from finger base crease to tip."),tr("手首のしわから中指の先端まで。","From wrist crease to fingertip."),tr("手の寸法を入力。製品外寸ではありません。","Recommended hand measurement, not outside glove length.")];const out=el("div","results");labels.forEach((l,i)=>inputBox(p,l,gloveInput[i],["203","90","190","85"][i],x=>{gloveInput[i]=x;refresh()},hints[i]));function refresh(){out.replaceChildren();const values=gloveInput.map(parseNum),ranges=[[100,350],[30,150],[100,300],[30,150]];const bad=values.some((v,i)=>gloveInput[i].trim()&&(v===null||v<ranges[i][0]||v>ranges[i][1]));const [g,f,h,target]=values;if(bad||f!==null&&h!==null&&f>=h){note(out,tr("測定値または単位 (mm) を確認してください。","Check measurements and units (mm)."));return}const a=gloveRef(g,h,f);if(a){result(out,tr("手囲い","Hand circumference"),num(g/25.4),"in");result(out,tr("グローブ番号の目安","Nominal glove size"),num(a.nominal));const l={6:"XS",7:"S",8:"M",9:"L",10:"XL",11:"XXL"},i=Math.floor(a.nominal),ls=a.nominal===i?l[i]:l[i]&&l[i+1]?l[i]+" / "+l[i+1]:null;if(ls)result(out,tr("文字サイズ (メーカー例)","Example letter size"),ls);if(a.ref!==null)result(out,tr("基準手長","Reference hand length"),num(a.ref,1),"mm");if(a.delta!==null){result(out,tr("基準手長との差","Hand length vs. reference"),num(a.delta,1),"mm");note(out,a.delta>=5?tr("手長が長め：Long fingerタイプも比較してください。","Longer hand: compare long-finger models."):a.delta<=-5?tr("手長が短め：Short fingerタイプも比較してください。","Shorter hand: compare short-finger models."):tr("手長は参考値に近いです。","Hand length near reference."))}}if(f!==null)result(out,tr("中指長","Middle finger"),num(f/25.4),"in");if(f!==null&&h!==null){result(out,tr("中指長 / 手長","Finger / hand"),num(100*f/h,1),"%");result(out,tr("掌長の目安","Approx. palm length"),num(h-f,1),"mm")}if(f!==null&&target!==null)result(out,tr("実測 − メーカー表","Your finger − chart"),num(f-target,1),"mm")}p.append(out);refresh();note(p,tr("ISO 21420の手長・手囲い参考値は中指長の規格ではありません。バイク用は試着し握りやレバー操作を確認してください。","ISO 21420 reference dimensions do not standardize finger length. Verify grip and lever operation when trying on riding gloves."))}
function renderAnimals(){const p=$("animals");p.replaceChildren();note(p,tr("どうぶつをタップすると、その国の言葉でしゃべります","Tap an animal to hear its name"));const grid=el("div","animal-grid"),langs=["ja","en","fr","es","de","it","pt","hi","ko","zh"];const i=Math.max(0,langs.indexOf(locale()))+1;for(const a of animalWords){const b=el("button","animal-card");b.append(el("span","animal-emoji",a[0]),el("span","animal-word",a[i]));b.onclick=()=>speech(a[i]);grid.append(b)}p.append(grid)}
const currencies="JPY USD EUR GBP CHF CAD AUD NZD CNY TWD HKD KRW INR THB PHP IDR MYR VND SGD BRL PEN BOB CLP COP MXN ARS XOF XAF GNF SLE LRD ZAR AED SAR TRY PLN CZK SEK NOK DKK UAH".split(" ");
let curBase="JPY",curQuote="USD",curAmount="100",curToken=0,curController=null,curResult=null;
function curName(c){try{return new Intl.DisplayNames([lang],{type:"currency"}).of(c)||c}catch{return c}}
function validRate(o,b,q){return o&&String(o.base).toUpperCase()===b&&String(o.quote).toUpperCase()===q&&/^\d{4}-\d{2}-\d{2}$/.test(o.date)&&Number.isFinite(+o.rate)&&+o.rate>0}
function currencyMath(amount,rate,fraction){const v=Dec.from(amount).mul(Dec.from(rate),25);if(v.n<0n)throw Error("amount");const e=v.e+fraction;if(Math.abs(e)>1000)throw Error("range");let n;if(e>=0)n=v.n*pow10(e);else{let d=pow10(-e);n=v.n/d+(v.n%d*2n>=d?1n:0n)}const s=n.toString().padStart(fraction+1,"0");return fraction?s.slice(0,-fraction)+"."+s.slice(-fraction):s}
function fillCurrency(){const p=$("fields");$("unit-note").textContent=tr("Frankfurter公表参考レート。実勢価格・手数料・両替所価格とは異なります。送信するのは通貨コードのみです。","Frankfurter reference rates, not retail/live prices. Only currency codes are requested; fees excluded.");const options=currencies.map(c=>[c,c+"  "+curName(c)]);const out=el("div","results"),msg=el("p","hint"),buttons=el("div","subtabs");let quote=null;
 picker(p,tr("換算元","From"),options,curBase,c=>{curBase=c;fillAgain()});inputBox(p,curBase+" "+tr("金額","Amount"),curAmount,"100",s=>{curAmount=s;refresh()});action(buttons,"⇄ "+tr("入れ替え","Swap"),()=>{[curBase,curQuote]=[curQuote,curBase];if(curResult!==null)curAmount=curResult;fillAgain()});action(buttons,"↻ "+tr("更新","Refresh"),()=>loadRate());p.append(buttons);picker(p,tr("換算先","To"),options,curQuote,c=>{curQuote=c;fillAgain()});p.append(out,msg);
 function fillAgain(){renderUnits()}
 function refresh(){out.replaceChildren();curResult=null;if(!quote)return;try{const s=curAmount.trim().replace(",",".");if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)||s.length>24)throw Error();const f=new Intl.NumberFormat(lang,{style:"currency",currency:curQuote}).resolvedOptions().maximumFractionDigits;curResult=currencyMath(s,String(quote.rate),f);result(out,curQuote,fmt(curResult),"",numeral(curResult)+" "+curName(curQuote));note(out,"1 "+curBase+" = "+quote.rate+" "+curQuote);note(out,curBase===curQuote?tr("同じ通貨","Same currency"):tr("レート基準日","Rate date")+": "+quote.date)}catch{note(out,tr("金額を確認してください。","Enter a valid amount."))}}
 async function loadRate(){if(curController)curController.abort();const token=++curToken,b=curBase,q=curQuote,k="escalc-rate-"+b+"-"+q;quote=null;curResult=null;out.replaceChildren();if(b===q){quote={base:b,quote:q,rate:1,date:""};msg.textContent="";refresh();return}
 try{const old=JSON.parse(localStorage.getItem(k)||"null");if(validRate(old,b,q))quote=old}catch{}refresh();msg.textContent=tr("参考レートを取得中…","Getting reference rate…");curController=new AbortController();const ctrl=curController,timer=setTimeout(()=>ctrl.abort(),10000);try{const r=await fetch("https://api.frankfurter.dev/v2/rate/"+b.toLowerCase()+"/"+q.toLowerCase(),{signal:ctrl.signal});if(!r.ok)throw Error();const data=await r.json();if(!validRate(data,b,q))throw Error();if(token!==curToken||!out.isConnected)return;quote=data;try{localStorage.setItem(k,JSON.stringify(data))}catch{}msg.textContent="";refresh()}catch{if(token!==curToken||!out.isConnected)return;msg.textContent=quote?tr("更新できません。保存済みレートを使用中です。","Update failed. Showing stored rate."):tr("レートを取得できません。通信を確認し更新してください。","Rate unavailable. Check connection and refresh.");refresh()}finally{clearTimeout(timer)}}
 loadRate()}
