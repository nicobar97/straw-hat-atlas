// Proper names stay as written in the atlas when a locale has no separate form.
const rows = `
Foosha Village|Villaggio di Foosha|Village de Fuchsia|Aldea Foosha|Windmühlendorf|フーシャ村
Shells Town|||||シェルズタウン
Orange Town|||||オレンジの町
Island of Rare Animals|Isola degli animali rari|Île des animaux rares|Isla de los animales raros|Insel der seltenen Tiere|珍獣の島
Syrup Village|Villaggio di Syrup|Village de Sirop|Aldea Syrup|Syrup-Dorf|シロップ村
Baratie|||||バラティエ
Arlong Park|Arlong Park|Arlong Park|Arlong Park|Arlong Park|アーロンパーク
Loguetown|Loguetown|Loguetown|Loguetown|Logue Town|ローグタウン
Reverse Mountain||||Rivers Mountain|リヴァース・マウンテン
Twin Cape|Capi Gemelli|Caps Jumeaux|Cabos Gemelos|Zwillingskap|双子岬
Whisky Peak|||||ウイスキーピーク
Little Garden|||||リトルガーデン
Drum Island|Isola di Drum|Île de Drum|Isla de Drum|Drum-Insel|ドラム島
Alabasta|||||アラバスタ
Jaya|||||ジャヤ
Skypiea|||||スカイピア
Long Ring Long Land|||||ロングリングロングランド
Water 7|||||ウォーターセブン
Enies Lobby|||||エニエス・ロビー
Back to Water 7|Ritorno a Water 7|Retour à Water 7|Regreso a Water 7|Rückkehr nach Water 7|ウォーターセブン再訪
Thriller Bark|||||スリラーバーク
Sabaody Archipelago|Arcipelago Sabaody|Archipel Sabaody|Archipiélago Sabaody|Sabaody-Archipel|シャボンディ諸島
Amazon Lily|||||アマゾン・リリー
Impel Down|||||インペルダウン
Marineford|||||マリンフォード
Rusukaina|||||ルスカイナ
Return to Sabaody|Ritorno a Sabaody|Retour à Sabaody|Regreso a Sabaody|Rückkehr nach Sabaody|シャボンディ諸島再訪
Fish-Man Island|Isola degli uomini-pesce|Île des Hommes-Poissons|Isla Gyojin|Fischmenscheninsel|魚人島
Punk Hazard|||||パンクハザード
Dressrosa|||||ドレスローザ
Zou|||||ゾウ
Whole Cake Island|Isola Whole Cake|Île Whole Cake|Isla Whole Cake|Whole Cake Island|ホールケーキアイランド
Wano Country|Paese di Wano|Pays des Wa|País de Wano|Wa no Kuni|ワノ国
Egghead|||||エッグヘッド
Elbaf|||||エルバフ
Ohara|||||オハラ
Germa Kingdom|Regno di Germa|Royaume de Germa|Reino de Germa|Königreich Germa|ジェルマ王国
Flevance|||||フレバンス
Lvneel|||||ルブニール王国
Spider Miles|||||スパイダーマイルズ
Minion Island|Isola di Minion|Île de Minion|Isla Minion|Minion-Insel|ミニオン島
Swallow Island|Isola Swallow|Île Swallow|Isla Swallow|Swallow-Insel|スワロー島
Rubeck Island|Isola di Rubeck|Île de Rubeck|Isla Rubeck|Rubeck-Insel|ルーベック島
Ilusia Kingdom|Regno di Ilusia|Royaume d’Ilusia|Reino de Ilusia|Königreich Ilusia|イルシア王国
Kano Country|Paese di Kano|Pays des Fleurs|País de Kano|Land Kano|花ノ国
Toroa|||||トロア
God Valley|||||ゴッドバレー
Baterilla|||||バテリラ
Torino Kingdom|Regno di Torino|Royaume de Torino|Reino de Torino|Königreich Torino|トリノ王国
Sorbet Kingdom|Regno di Sorbet|Royaume de Sorbet|Reino de Sorbet|Königreich Sorbet|ソルベ王国
Centaurea|||||セントウレア
Karate Island|Isola del karate|Île du karaté|Isla del Karate|Karate-Insel|カラテの島
Briss Kingdom|Regno di Briss|Royaume de Briss|Reino de Briss|Königreich Briss|ブリス王国
Shimotsuki Village|Villaggio di Shimotsuki|Village de Shimotsuki|Aldea Shimotsuki|Shimotsuki-Dorf|シモツキ村
Tequila Wolf|||||テキーラウルフ
Dawn Island|Isola di Dawn|Île de Dawn|Isla Dawn|Dawn-Insel|ドーン島
Kuraigana Island|Isola di Kuraigana|Île de Kuraigana|Isla Kuraigana|Kuraigana-Insel|クライガナ島
Boin Archipelago|Arcipelago Boin|Archipel de Boyn|Archipiélago Boin|Boin-Archipel|ボーイン列島
Karakuri Island|Isola di Karakuri|Île de Karakuri|Isla Karakuri|Karakuri-Insel|からくり島
Momoiro Island|Isola di Momoiro|Île de Momoiro|Isla Momoiro|Momoiro-Insel|モモイロ島
Namakura Island|Isola di Namakura|Île de Namakura|Isla Namakura|Namakura-Insel|ナマクラ島
Weatheria|||||ウェザリア
Mary Geoise|Mary Geoise|Mary Geoise|Mary Geoise|Mary Joa|マリージョア
Hachinosu|||||ハチノス
Lodestar Island|Isola di Lodestar|Île de Lodestar|Isla Lodestar|Lodestar-Insel|ロードスター島
Winner Island|Isola di Winner|Île de Winner|Isla Winner|Winner-Insel|ウィナー島
`.trim().split('\n').map(row=>row.split('|'))

export const placeNames = new Map(rows.map(([english,...localized])=>[english,localized]))

const japanese = `
Monkey D. Luffy|モンキー・D・ルフィ
Roronoa Zoro|ロロノア・ゾロ
Nami|ナミ
Usopp|ウソップ
Sanji|サンジ
Tony Tony Chopper|トニートニー・チョッパー
Nico Robin|ニコ・ロビン
Franky|フランキー
Brook|ブルック
Jinbe|ジンベエ
Shanks|シャンクス
Buggy|バギー
Koby|コビー
Smoker|スモーカー
Tashigi|たしぎ
Nefertari Vivi|ネフェルタリ・ビビ
Crocodile|クロコダイル
Enel|エネル
Portgas D. Ace|ポートガス・D・エース
Monkey D. Garp|モンキー・D・ガープ
Monkey D. Dragon|モンキー・D・ドラゴン
Bartholomew Kuma|バーソロミュー・くま
Jewelry Bonney|ジュエリー・ボニー
Dracule Mihawk|ジュラキュール・ミホーク
Silvers Rayleigh|シルバーズ・レイリー
Boa Hancock|ボア・ハンコック
Trafalgar Law|トラファルガー・ロー
Donquixote Doflamingo|ドンキホーテ・ドフラミンゴ
Donquixote Rosinante|ドンキホーテ・ロシナンテ
Edward Newgate|エドワード・ニューゲート
Marshall D. Teach|マーシャル・D・ティーチ
Charlotte Linlin|シャーロット・リンリン
Gol D. Roger|ゴール・D・ロジャー
Kaido|カイドウ
Kozuki Oden|光月おでん
Dr. Vegapunk|Dr.ベガパンク
Sabo|サボ
Makino|マキノ
Woop Slap|ウープ・スラップ
Higuma|ヒグマ
Benn Beckman|ベン・ベックマン
Lucky Roux|ラッキー・ルウ
Yasopp|ヤソップ
Lord of the Coast|近海の主
Helmeppo|ヘルメッポ
Morgan|モーガン
Rika|リカ
Ririka|リリカ
Chouchou|シュシュ
Mohji|モージ
Cabaji|カバジ
Richie|リッチー
Gaimon|ガイモン
Sarfunkel|サーファンクル
Kaya|カヤ
Merry|メリー
Jango|ジャンゴ
Zeff|ゼフ
Gin|ギン
Don Krieg|ドン・クリーク
Arlong|アーロン
Nojiko|ノジコ
Genzo|ゲンゾウ
Bell-mère|ベルメール
Hatchan|はっちゃん
Crocus|クロッカス
Laboon|ラブーン
Dorry|ドリー
Brogy|ブロギー
Kureha|Dr.くれは
Hiriluk|Dr.ヒルルク
Wapol|ワポル
Karoo|カルー
Pell|ペル
Koza|コーザ
Mont Blanc Cricket|モンブラン・クリケット
Mont Blanc Noland|モンブラン・ノーランド
Wyper|ワイパー
Foxy|フォクシー
Iceburg|アイスバーグ
Rob Lucci|ロブ・ルッチ
Kaku|カク
Kalifa|カリファ
Blueno|ブルーノ
Spandam|スパンダム
Gecko Moria|ゲッコー・モリア
Perona|ペローナ
Kuzan|クザン
Sakazuki|サカズキ
Borsalino|ボルサリーノ
Eustass Kid|ユースタス・キッド
Killer|キラー
Shakuyaku|シャクヤク
Magellan|マゼラン
Emporio Ivankov|エンポリオ・イワンコフ
Shirahoshi|しらほし
Hody Jones|ホーディ・ジョーンズ
Fisher Tiger|フィッシャー・タイガー
Caesar Clown|シーザー・クラウン
Kin’emon|錦えもん
Kozuki Momonosuke|光月モモの助
Kozuki Hiyori|光月日和
Yamato|ヤマト
King|キング
Queen|クイーン
Rebecca|レベッカ
Kyros|キュロス
Bartolomeo|バルトロメオ
Cavendish|キャベンディッシュ
Issho|イッショウ
Zunesha|ズニーシャ
Carrot|キャロット
Pedro|ペドロ
Charlotte Pudding|シャーロット・プリン
Charlotte Katakuri|シャーロット・カタクリ
Vinsmoke Judge|ヴィンスモーク・ジャッジ
Vinsmoke Reiju|ヴィンスモーク・レイジュ
Kuina|くいな
Koushirou|コウシロウ
Portgas D. Rouge|ポートガス・D・ルージュ
Heracles|ヘラクレス
Rocks D. Xebec|ロックス・D・ジーベック
Bepo|ベポ
Inuarashi|イヌアラシ
Nekomamushi|ネコマムシ
Wanda|ワンダ
Pekoms|ペコムズ
Sicilian|シシリアン
Shachi|シャチ
Penguin|ペンギン
Trebol|トレーボル
Dellinger|デリンジャー
Alvida|アルビダ
Kokoro|ココロ
Imu|イム
Hyogoro|ヒョウ五郎
Shinobu|しのぶ
Charlotte Brûlée|シャーロット・ブリュレ
Scratchmen Apoo|スクラッチメン・アプー
Very Good|ベリーグッド
Mr. 3|Mr.3
Gladius|グラディウス
Absalom|アブサロム
Shiryu|シリュウ
Charlotte Oven|シャーロット・オーブン
Prometheus|プロメテウス
Sengoku|センゴク
Kurozumi Orochi|黒炭オロチ
Catarina Devon|カタリーナ・デボン
Boa Sandersonia|ボア・サンダーソニア
Boa Marigold|ボア・マリーゴールド
Black Maria|ブラックマリア
Tamago|タマゴ男爵
Capone Bege|カポネ・ベッジ
Basil Hawkins|バジル・ホーキンス
Urouge|ウルージ
Inazuma|イナズマ
Wadatsumi|ワダツミ
Lao G|ラオG
Charlotte Smoothie|シャーロット・スムージー
Charlotte Cracker|シャーロット・クラッカー
Avalo Pizarro|アバロ・ピサロ
Sanjuan Wolf|サンファン・ウルフ
Pica|ピーカ
Vergo|ヴェルゴ
Jozu|ジョズ
Mr. 1|Mr.1
Miss Doublefinger|ミス・ダブルフィンガー
Bellamy|ベラミー
Baby 5|ベビー5
Bon Clay|ボン・クレー
Jaygarcia Saturn|ジェイガルシア・サターン聖
Marcus Mars|マーカス・マーズ聖
Topman Warcury|トップマン・ウォーキュリー聖
Ethanbaron V. Nusjuro|イーザンバロン・V・ナス寿郎聖
Shepherd Ju Peter|シェパード・十・ピーター聖
Aramaki|アラマキ
Karasu|カラス
Zeus|ゼウス
Napoleon|ナポレオン
Stussy|ステューシー
Laffitte|ラフィット
Sheepshead|シープスヘッド
Smiley|スマイリー
Caribou|カリブー
Monet|モネ
Lassoo|ラッスー
Funkfreed|ファンクフリード
Stronger|ストロンガー
Pierre|ピエール
Hyouzou|ヒョウゾウ
Zeo|ゼオ
Daruma|ダルマ
Ikaros Much|イカロス・ムッヒ
Dosun|ドスン
Gunko|軍子
Marco|マルコ
Jabra|ジャブラ
Dalton|ドルトン
Chaka|チャカ
Miss Merry Christmas|ミス・メリークリスマス
X Drake|X・ドレーク
Jack|ジャック
Ulti|うるティ
Page One|ページワン
Sasaki|ササキ
Who’s-Who|フーズ・フー
Loki|ロキ
Killingham|キリンガム
Kuro|クロ
Kuroobi|クロオビ
Miss Monday|ミス・マンデー
Satori|サトリ
Ryuma|リューマ
Charlos|チャルロス聖
Hannyabal|ハンニャバル
PX-5|PX-5
Boodle|ブードル
Sham|シャム
Buchi|ブチ
Ninjin|にんじん
Piiman|ピーマン
Tamanegi|たまねぎ
Banchina|バンキーナ
Pearl|パール
Patty|パティ
Carne|カルネ
Johnny|ジョニー
Yosaku|ヨサク
Fullbody|フルボディ
Nezumi|ネズミ
Chew|チュウ
Nako|ナコー
Momoo|モーム
Ipponmatsu|いっぽんマツ
Mr. 9|Mr.9
Yorki|ヨーキ
Igaram|イガラム
Mr. 5|Mr.5
Miss Valentine|ミス・バレンタイン
Miss Goldenweek|ミス・ゴールデンウィーク
Mr. 13|Mr.13
Miss Friday|ミス・フライデー
Chess|チェス
Kuromarimo|クロマーリモ
Chessmarimo|チェスマーリモ
Nefertari Cobra|ネフェルタリ・コブラ
Toto|トト
Kappa|カッパ
Mr. 4|Mr.4
Hina|ヒナ
Masira|マシラ
Shoujou|ショウジョウ
Sarquiss|サーキース
Jesus Burgess|ジーザス・バージェス
Van Augur|ヴァン・オーガー
Doc Q|ドクQ
Kalgara|カルガラ
Conis|コニス
Pagaya|パガヤ
Gan Fall|ガン・フォール
Aisa|アイサ
Raki|ラキ
Kamakiri|カマキリ
Shura|シュラ
Gedatsu|ゲダツ
Ohm|オーム
Nola|ノラ
McKinley|マッキンリー
Tonjit|トンジット
Shelly|シェリー
Porche|ポルチェ
Hamburg|ハンバーグ
Pickles|ピクルス
Big Pan|ビッグパン
Itomimizu|イトミミズ
Paulie|パウリー
Hattori|ハットリ
Chimney|チムニー
Gonbe|ゴンベ
Yokozuna|ヨコヅナ
Zambai|ザンバイ
Mozu|モズ
Kiwi|キウイ
Tilestone|タイルストン
Peepley Lulu|ピープリー・ルル
Tom|トム
Kumadori|クマドリ
Fukurou|フクロウ
Oimo|オイモ
Kashii|カーシー
Baskerville|バスカビル
Shu|シュウ
Bogard|ボガード
Hogback|ホグバック
Cindry|シンドリー
Oars|オーズ
Lola|ローラ
Kumashi|クマシー
Tararan|タララン
Hildon|ヒルドン
Cerberus|ケルベロス
Camie|ケイミー
Pappag|パッパグ
Duval|デュバル
Shalria|シャルリア宮
Rosward|ロズワード聖
Disco|ディスコ
Byron|バイロン
Jean Bart|ジャンバール
Sentomaru|戦桃丸
Marguerite|マーガレット
Sweet Pea|スイートピー
Aphelandra|アフェランドラ
Gloriosa|グロリオーサ
Salome|サロメ
Bacura|バキュラ
Domino|ドミノ
Sadi|サディちゃん
Saldeath|サルデス
Shiki|シキ
Vista|ビスタ
Squard|スクアード
Little Oars Jr.|リトルオーズJr.
Demalo Black|デマロ・ブラック
Chocolat|ショコラ
Coribou|コリブー
Haredas|ハレダス
Neptune|ネプチューン
Otohime|オトヒメ
Fukaboshi|フカボシ
Ryuboshi|リュウボシ
Manboshi|マンボシ
Vander Decken IX|バンダー・デッケン九世
Shyarly|シャーリー
Mjosgard|ミョスガルド聖
Megalo|メガロ
Brownbeard|茶ひげ
Mocha|モチャ
Sind|シンド
Buffalo|バッファロー
Kanjuro|カン十郎
Sugar|シュガー
Diamante|ディアマンテ
Senor Pink|セニョール・ピンク
Machvise|マッハバイス
Giolla|ジョーラ
Scarlett|スカーレット
Viola|ヴィオラ
Riku Doldo III|リク・ドルド3世
Leo|レオ
Mansherry|マンシェリー
Koala|コアラ
Hack|ハック
Sai|サイ
Boo|ブー
Chinjao|チンジャオ
Hajrudin|ハイルディン
Ideo|イデオ
Orlumbus|オオロンブス
Tsuru|つる
Raizo|雷ぞう
Tristan|トリスタン
Miyagi|ミヤギ
Bariete|バリエテ
Vito|ヴィト
Kingbaum|キングバーム
Pound|パウンド
Charlotte Perospero|シャーロット・ペロスペロー
Charlotte Chiffon|シャーロット・シフォン
Charlotte Daifuku|シャーロット・ダイフク
Charlotte Mont-d’Or|シャーロット・モンドール
Gotti|ゴッティ
Capone Pez|カポネ・ペッツ
Du Feld|ル・フェルド
Morgans|モルガンズ
Vinsmoke Ichiji|ヴィンスモーク・イチジ
Vinsmoke Niji|ヴィンスモーク・ニジ
Vinsmoke Yonji|ヴィンスモーク・ヨンジ
Kozuki Toki|光月トキ
Kozuki Sukiyaki|光月スキヤキ
Denjiro|傳ジロー
Kiku|お菊
Ashura Doji|アシュラ童子
Kawamatsu|河松
Tama|お玉
Toko|おトコ
Shimotsuki Yasuie|霜月康イエ
Izo|イゾウ
Babanuki|ババヌキ
Shaka|シャカ
Lilith|リリス
Edison|エジソン
Pythagoras|ピタゴラス
Atlas|アトラス
York|ヨーク
Emet|エメト
S-Hawk|S-ホーク
S-Snake|S-スネーク
S-Bear|S-ベア
S-Shark|S-シャーク
Doll|ドール
Bluegrass|ブルーグラス
Vice Admiral Tosa|土茶中将
Gerd|ゲルズ
Goldberg|ゴールドバーグ
Road|ロード
Stansen|スタンセン
Jaguar D. Saul|ハグワール・D・サウロ
Biblo|ビブロ
Harald|ハラルド
Ida|イーダ
Estrid|エストリッダ
Scopper Gaban|スコッパー・ギャバン
Ripley|リプリー
Colon|コロン
Figarland Shamrock|フィガーランド・シャムロック
Sommers|ソマーズ
Mother Carmel|マザー・カルメル
Nico Olvia|ニコ・オルビア
Clover|クローバー
Spandine|スパンダイン
Roji|ロジ
Oran|オラン
Vinsmoke Sora|ヴィンスモーク・ソラ
Cosette|コゼット
Lami|ラミ
Aruyutayan V|アルユタヤン5世
Diez Barrels|ディエス・バレルズ
Hototogisu|ホトトギス
Thalassa Lucas|タラッサ・ルーカス
Cezar|シーザー
Ramen|ラーメン
Uholisia|ウホリシア
Ginny|ジニー
Figarland Garling|フィガーランド・ガーリング
Eris|エリス
Shanba|シャンバ
Clapp|クラップ
Bekori|ベコリ
Bulldog|ブルドッグ
Conney|コニー
Alpha|アルファ
Gyogyo|ギョギョ
Terry Gilteo|テリー・ギルテオ
Jerry|ジェリー
Shimotsuki Kozaburo|霜月コウ三郎
Bunny Joe|バニー・ジョー
Curly Dadan|カーリー・ダダン
Dogra|ドグラ
Magura|マグラ
Bluejam|ブルージャム
Porchemy|ポルシェーミ
Stelly|ステリー
Outlook III|アウトルック3世
Saint Jalmack|ジャルマック聖
Abdullah|アブドーラ
Jeet|ジェット
Kitton|キットン
Taroimo|タロイモ
Dr. Tsukimi|ツキミ博士
Spacey|スペーシー
Cosmo|コスモ
Galaxy|ギャラクシー
Macro|マクロ
Belo Betty|ベロ・ベティ
Morley|モーリー
Lindbergh|リンドバーグ
Pekkori|ペッコリ
Sancrin|サンクリン
Hibari|ひばり
Kujaku|孔雀
Prince Grus|プリンス・グルス
Vasco Shot|バスコ・ショット
Ochoku|王直
Hakugan|ハクガン
`.trim().split('\n').map(row=>row.split('|'))

export const japaneseNames = new Map(japanese)

export const japaneseItems=new Map(`
Going Merry|ゴーイング・メリー号
Thousand Sunny|サウザンド・サニー号
Moby Dick|モビー・ディック号
Polar Tang|ポーラータング号
Red Force|レッド・フォース号
Coffin Boat|棺船
Maxim|方舟マクシム
Queen Mama Chanter|クイーン・ママ・シャンテ号
Big Top|ビッグトップ号
Bezan Black|ベザン・ブラック号
Dreadnaught Sabre|ドレッドノート・サーベル号
Mini-Merry II|ミニメリー2号
Perfume Yuda|パフューム遊蛇号
Jewelry Margherita|ジュエリー・マルゲリータ号
Flying Dutchman|フライング・ダッチマン号
Noah|ノア
Mammoth|マンモス号
Nostra Castello|ノストラ・カステロ号
Great Eirik|グレート・エイリーク号
Victoria Punk|ヴィクトリアパンク号
Baratie|バラティエ
Thriller Bark|スリラーバーク
St. Briss|セントブリス号
Oro Jackson|オーロ・ジャクソン号
Numancia Flamingo|ヌマンシア・フラミンゴ号
Saber of Xebec|サーベル・オブ・ジーベック号
Liberal Hind|リベラルハインド号
Grudge Dolph|グラッジドルフ号
Stay Tune|ステイチューン号
Hanjomaru|般城丸
Marine Battleship|海軍軍艦
Pluton|プルトン
Wado Ichimonji|和道一文字
Sandai Kitetsu|三代鬼徹
Yubashiri|雪走
Shusui|秋水
Enma|閻魔
Ame no Habakiri|天羽々斬
Yoru|夜
Ace|エース
Gryphon|グリフォン
Kikoku|鬼哭
Shigure|時雨
Nidai Kitetsu|二代鬼徹
Soul Solid|魂の喪剣
Funkfreed|ファンクフリード
Napoleon|ナポレオン
Raiu|雷雨
Gram|グラム
Flower Room saber|花の部屋のサーベル
Akuma no Mi|悪魔の実
Gomu Gomu no Mi|ゴムゴムの実
Zushi Zushi no Mi|ズシズシの実
Bara Bara no Mi|バラバラの実
Sube Sube no Mi|スベスベの実
Bomu Bomu no Mi|ボムボムの実
Kiro Kiro no Mi|キロキロの実
Hana Hana no Mi|ハナハナの実
Doru Doru no Mi|ドルドルの実
Baku Baku no Mi|バクバクの実
Mane Mane no Mi|マネマネの実
Supa Supa no Mi|スパスパの実
Toge Toge no Mi|トゲトゲの実
Ori Ori no Mi|オリオリの実
Bane Bane no Mi|バネバネの実
Noro Noro no Mi|ノロノロの実
Doa Doa no Mi|ドアドアの実
Awa Awa no Mi|アワアワの実
Beri Beri no Mi|ベリベリの実
Sabi Sabi no Mi|サビサビの実
Shari Shari no Mi|シャリシャリの実
Yomi Yomi no Mi|ヨミヨミの実
Kage Kage no Mi|カゲカゲの実
Horo Horo no Mi|ホロホロの実
Suke Suke no Mi|スケスケの実
Nikyu Nikyu no Mi|ニキュニキュの実
Toshi Toshi no Mi|トシトシの実
Jiki Jiki no Mi|ジキジキの実
Ope Ope no Mi|オペオペの実
Shiro Shiro no Mi|シロシロの実
Wara Wara no Mi|ワラワラの実
Oto Oto no Mi|オトオトの実
Mero Mero no Mi|メロメロの実
Doku Doku no Mi|ドクドクの実
Horu Horu no Mi|ホルホルの実
Choki Choki no Mi|チョキチョキの実
Gura Gura no Mi|グラグラの実
Ito Ito no Mi|イトイトの実
Woshu Woshu no Mi|ウォシュウォシュの実
Kira Kira no Mi|キラキラの実
Fuwa Fuwa no Mi|フワフワの実
Mato Mato no Mi|マトマトの実
Fuku Fuku no Mi|フクフクの実
Buki Buki no Mi|ブキブキの実
Guru Guru no Mi|グルグルの実
Bari Bari no Mi|バリバリの実
Nui Nui no Mi|ヌイヌイの実
Giro Giro no Mi|ギロギロの実
Ato Ato no Mi|アトアトの実
Jake Jake no Mi|ジャケジャケの実
Pamu Pamu no Mi|パムパムの実
Sui Sui no Mi|スイスイの実
Ton Ton no Mi|トントンの実
Hira Hira no Mi|ヒラヒラの実
Ishi Ishi no Mi|イシイシの実
Beta Beta no Mi|ベタベタの実
Hobi Hobi no Mi|ホビホビの実
Nagi Nagi no Mi|ナギナギの実
Chiyu Chiyu no Mi|チユチユの実
Fude Fude no Mi|フデフデの実
Soru Soru no Mi|ソルソルの実
Mira Mira no Mi|ミラミラの実
Pero Pero no Mi|ペロペロの実
Bisu Bisu no Mi|ビスビスの実
Buku Buku no Mi|ブクブクの実
Kuri Kuri no Mi|クリクリの実
Bata Bata no Mi|バタバタの実
Shibo Shibo no Mi|シボシボの実
Memo Memo no Mi|メモメモの実
Mochi Mochi no Mi|モチモチの実
Hoya Hoya no Mi|ホヤホヤの実
Netsu Netsu no Mi|ネツネツの実
Kuku Kuku no Mi|ククククの実
Gocha Gocha no Mi|ゴチャゴチャの実
Oshi Oshi no Mi|オシオシの実
Kobu Kobu no Mi|コブコブの実
Kibi Kibi no Mi|キビキビの実
Toki Toki no Mi|トキトキの実
Juku Juku no Mi|ジュクジュクの実
Maki Maki no Mi|マキマキの実
Shiku Shiku no Mi|シクシクの実
Wapu Wapu no Mi|ワプワプの実
Riki Riki no Mi|リキリキの実
Nomi Nomi no Mi|ノミノミの実
Shima Shima no Mi|シマシマの実
Gabu Gabu no Mi|ガブガブの実
Deka Deka no Mi|デカデカの実
Muchi Muchi no Mi|ムチムチの実
Nori Nori no Mi|ノリノリの実
Tsutsu Tsutsu no Mi|ツツツツの実
Iku Iku no Mi|イクイクの実
Aro Aro no Mi|アロアロの実
Iba Iba no Mi|イバイバの実
Gunyo Gunyo no Mi|グニョグニョの実
Moku Moku no Mi|モクモクの実
Suna Suna no Mi|スナスナの実
Mera Mera no Mi|メラメラの実
Goro Goro no Mi|ゴロゴロの実
Hie Hie no Mi|ヒエヒエの実
Yami Yami no Mi|ヤミヤミの実
Pika Pika no Mi|ピカピカの実
Magu Magu no Mi|マグマグの実
Numa Numa no Mi|ヌマヌマの実
Gasu Gasu no Mi|ガスガスの実
Yuki Yuki no Mi|ユキユキの実
Mori Mori no Mi|モリモリの実
Susu Susu no Mi|ススススの実
Ushi Ushi no Mi|ウシウシの実
Hito Hito no Mi|ヒトヒトの実
Tori Tori no Mi|トリトリの実
Inu Inu no Mi|イヌイヌの実
Mogu Mogu no Mi|モグモグの実
Uma Uma no Mi|ウマウマの実
Neko Neko no Mi|ネコネコの実
Zou Zou no Mi|ゾウゾウの実
Hebi Hebi no Mi|ヘビヘビの実
Tama Tama no Mi|タマタマの実
Kame Kame no Mi|カメカメの実
Sara Sara no Mi|サラサラの実
Mushi Mushi no Mi|ムシムシの実
Batto Batto no Mi|バットバットの実
Rako Rako no Mi|ラコラコの実
Ryu Ryu no Mi|リュウリュウの実
Kumo Kumo no Mi|クモクモの実
Uo Uo no Mi|ウオウオの実
Risu Risu no Mi|リスリスの実
`.trim().split('\n').map(row=>row.split('|')))
