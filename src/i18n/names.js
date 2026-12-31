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
`.trim().split('\n').map(row=>row.split('|'))

export const japaneseNames = new Map(japanese)
