import {gearShapes,shapeTitle} from '../data/gear-shapes.js'
import {catalogNames} from './catalog.js'
import {appearanceNames} from './appearances.js'
import {formNames} from './form-names.js'
import {journeyNames} from './journey.js'
import {landmarkNames} from './landmarks.js'

// English key | Italian | French | Spanish | German | Japanese
const rows = `
Artificial copy|Copia artificiale|Copie artificielle|Copia artificial|Künstliche Kopie|人工複製
Granted access|Accesso concesso|Accès accordé|Acceso concedido|Nutzung gestattet|使用許可
Returned to|Restituito a|Restitué à|Devuelto a|Zurückgegeben an|返還先
Unnamed doctor|Medico senza nome|Médecin anonyme|Médico sin nombre|Unbenannter Arzt|名前不明の医師
World|Mondo|Monde|Mundo|Welt|世界
Powers|Poteri|Pouvoirs|Poderes|Kräfte|能力
Equipment|Equipaggiamento|Équipement|Equipo|Ausrüstung|装備
Story|Storia|Histoire|Historia|Geschichte|物語
Search all sections|Cerca in tutte le sezioni|Rechercher partout|Buscar en todas las secciones|Alle Bereiche durchsuchen|全項目を検索
Browse sections|Sfoglia le sezioni|Parcourir les rubriques|Explorar secciones|Bereiche öffnen|項目一覧
Subjects|Soggetti|Sujets|Temas|Motive|対象
Model display|Visualizzazione modelli|Affichage des modèles|Vista de modelos|Modellansicht|モデル表示
Main forms|Forme principali|Formes principales|Formas principales|Hauptformen|主な形態
All models|Tutti i modelli|Tous les modèles|Todos los modelos|Alle Modelle|全モデル
One per subject|Uno per soggetto|Un par sujet|Uno por tema|Eins pro Motiv|各対象を1点表示
Compare previews|Confronta anteprime|Comparer les aperçus|Comparar vistas previas|Vorschauen vergleichen|プレビューを比較
End comparison|Chiudi confronto|Terminer la comparaison|Cerrar comparación|Vergleich beenden|比較を終了
Select another model|Seleziona un altro modello|Choisissez un autre modèle|Elige otro modelo|Weiteres Modell wählen|別のモデルを選択
Unavailable with this outfit. Base form selected.|Non disponibile con questo abito. Selezionata la forma base.|Indisponible avec cette tenue. Forme de base sélectionnée.|No disponible con este atuendo. Forma básica seleccionada.|Für dieses Outfit nicht verfügbar. Grundform ausgewählt.|この衣装では使えないため、基本形に戻しました。
Through this stop|Fino a questa tappa|Jusqu’à cette escale|Hasta esta parada|Bis zu dieser Station|ここまでの物語
Full story|Storia completa|Histoire complète|Historia completa|Ganze Geschichte|全編
Contents|Indice|Sommaire|Índice|Inhalt|目次
Includes covers and early appearances|Include copertine e apparizioni iniziali|Couvertures et premières apparitions incluses|Incluye portadas y apariciones iniciales|Inkl. Titelbilder und frühe Auftritte|扉絵・初期の登場を含む
Revision|Revisione|Révision|Revisión|Version|版
Infobox|Scheda|Fiche|Ficha|Infobox|基本情報
Article only|Solo articolo|Article seul|Solo artículo|Nur Artikel|記事のみ
Temporary use|Uso temporaneo|Utilisation temporaire|Uso temporal|Vorübergehende Nutzung|一時使用
Last known user|Ultimo utilizzatore noto|Dernier utilisateur connu|Último usuario conocido|Letzter bekannter Nutzer|最後に確認された使用者
Controls|Comandi|Commandes|Controles|Steuerung|操作方法
First listed chapter|Primo capitolo indicato|Premier chapitre indiqué|Primer capítulo indicado|Erstes aufgeführtes Kapitel|初出として記載された話
Model notes|Note sul modello|Notes sur le modèle|Notas del modelo|Modellnotizen|モデル解説
Devil Fruits|Frutti del diavolo|Fruits du démon|Frutas del diablo|Teufelsfrüchte|悪魔の実
Swords|Spade|Sabres|Espadas|Schwerter|刀剣
Current holders|Possessori attuali|Détenteurs actuels|Poseedores actuales|Aktuelle Besitzer|現在の所有者
Past holders|Possessori precedenti|Anciens détenteurs|Poseedores anteriores|Frühere Besitzer|以前の所有者
Crew|Ciurma|Équipage|Tripulación|Crew|一味
Small boat|Barchetta|Barque|Bote|Ruderboot|小舟
Hide future stops|Nascondi le tappe future|Masquer les prochaines escales|Ocultar futuras paradas|Künftige Stationen ausblenden|先の寄港地を隠す
Reveal stop|Mostra tappa|Révéler l’escale|Mostrar parada|Station aufdecken|寄港地を表示
Resume|Riprendi|Reprendre|Retomar|Fortsetzen|再開
Start here|Inizia qui|Commencer ici|Empieza aquí|Hier starten|ここから開始
Continue|Continua|Continuer|Continuar|Weiter|続き
Watch route|Guarda il viaggio|Voir le trajet|Ver viaje|Reise ansehen|航路を再生
Play a scene|Riproduci una scena|Lire une scène|Ver una escena|Szene abspielen|シーンを再生
Scene {n} of {total}|Scena {n} di {total}|Scène {n} sur {total}|Escena {n} de {total}|Szene {n} von {total}|シーン {n} / {total}
Next scene|Scena successiva|Scène suivante|Escena siguiente|Nächste Szene|次のシーン
Previous scene|Scena precedente|Scène précédente|Escena anterior|Vorherige Szene|前のシーン
Replay scene|Rivedi scena|Revoir la scène|Repetir escena|Szene wiederholen|もう一度再生
Replay from Foosha|Riparti da Foosha|Repartir de Foosha|Repetir desde Foosha|Ab Foosha wiederholen|フーシャ村から再生
Review journey|Rivedi viaggio|Revoir le voyage|Repasar viaje|Reiserückblick|旅を振り返る
Latest mapped stop|Ultima tappa in mappa|Dernière escale connue|Última parada en el mapa|Letzte kartierte Station|最新の寄港地
Continue from here|Continua da qui|Continuer d’ici|Continuar desde aquí|Ab hier fortsetzen|ここから続ける
Saved stop|Tappa salvata|Escale enregistrée|Parada guardada|Gespeicherte Station|保存した寄港地
Crew reunited|Ciurma riunita|Équipage réuni|Tripulación reunida|Crew wieder vereint|一味再集結
Separated crew|Ciurma separata|Équipage dispersé|Tripulación separada|Crew getrennt|一味離散
{name} joins|Si unisce {name}|{name} rejoint l’équipage|Se une {name}|{name} kommt an Bord|{name}が加入
Island|Isola|Île|Isla|Insel|島
Expand|Espandi|Agrandir|Ampliar|Erweitern|展開
Explore on map|Esplora sulla mappa|Explorer sur la carte|Explorar en el mapa|Auf Karte erkunden|地図で探索
Enlarge model|Ingrandisci modello|Agrandir le modèle|Ampliar modelo|Modell vergrößern|モデルを拡大
2D only|Solo 2D|2D seulement|Solo 2D|Nur 2D|2D のみ
Islands & people|Isole e personaggi|Îles et personnages|Islas y personajes|Inseln und Figuren|島と人物
Concept|Concept|Concept|Concepto|Konzept|コンセプト
Interpretation|Interpretazione|Interprétation|Interpretación|Interpretation|独自解釈
Reconstruction|Ricostruzione|Reconstitution|Reconstrucción|Rekonstruktion|復元
No crew members recorded here.|Nessun membro dell’equipaggio registrato qui.|Aucun membre d’équipage recensé ici.|No hay tripulantes registrados aquí.|Hier sind keine Besatzungsmitglieder verzeichnet.|この場所で記録された乗組員はいません。
Deck crew|Equipaggio a bordo|Équipage à bord|Tripulación a bordo|Besatzung an Deck|甲板の仲間
Dark mode|Modalità scura|Mode sombre|Modo oscuro|Dunkelmodus|ダークモード
Switch to dark mode|Passa alla modalità scura|Passer en mode sombre|Cambiar al modo oscuro|Dunkelmodus aktivieren|ダークモードに切り替え
Switch to light mode|Passa alla modalità chiara|Passer en mode clair|Cambiar al modo claro|Hellmodus aktivieren|ライトモードに切り替え
Compact view|Vista compatta|Vue compacte|Vista compacta|Kompaktansicht|コンパクト表示
Show all appearances|Mostra tutti gli aspetti|Afficher toutes les apparences|Ver todas las apariencias|Alle Varianten anzeigen|すべての姿を表示
Collapse|Riduci|Réduire|Contraer|Einklappen|折りたたむ
Full list|Elenco completo|Liste complète|Lista completa|Gesamtliste|一覧
Groups|Gruppi|Groupes|Grupos|Gruppen|グループ
Appearances|Aspetti|Apparences|Apariencias|Varianten|姿
About Straw Hat Atlas|Informazioni su Straw Hat Atlas|À propos de Straw Hat Atlas|Acerca de Straw Hat Atlas|Über Straw Hat Atlas|Straw Hat Atlasについて
Main navigation|Navigazione principale|Navigation principale|Navegación principal|Hauptnavigation|メインナビゲーション
Map projection|Proiezione della mappa|Projection cartographique|Proyección del mapa|Kartenprojektion|地図の投影法
Atlas|Atlante|Atlas|Atlas|Atlas|地図
Models|Modelli|Modèles|Modelos|Modelle|モデル
Search models|Cerca modelli|Rechercher un modèle|Buscar modelos|Modelle suchen|モデルを検索
Form|Forma|Forme|Forma|Form|形態
Body shapes|Forme fisiche|Formes corporelles|Formas corporales|Körperformen|体型
Techniques|Tecniche|Techniques|Técnicas|Techniken|技
Aftereffects|Effetti collaterali|Contrecoups|Efectos secundarios|Nachwirkungen|反動
Exhausted|Esausto|Épuisé|Agotado|Erschöpft|疲労
Muscle|Muscoli|Muscles|Músculo|Muskeln|筋肉
Goggles|Occhialoni|Lunettes|Gafas|Schutzbrille|ゴーグル
Lightning|Fulmine|Foudre|Rayo|Blitz|雷
Balloon|Pallone|Ballon|Globo|Ballon|風船
Flattened|Appiattito|Aplati|Aplastado|Platt|ぺちゃんこ
Shape|Aspetto|Silhouette|Aspecto|Gestalt|形態
Shrunken|Rimpicciolito|Rétréci|Encogido|Geschrumpft|チビ
Boundman|Boundman|Boundman|Boundman|Boundman|バウンドマン
Tankman|Tankman|Tankman|Tankman|Tankman|タンクマン
Snakeman|Snakeman|Snakeman|Snakeman|Snakeman|スネイクマン
Giant|Gigante|Géant|Gigante|Riese|巨人
Standard|Standard|Standard|Estándar|Standard|通常形態
Characters|Personaggi|Personnages|Personajes|Figuren|キャラクター
Preview|Anteprima|Aperçu|Vista previa|Vorschau|プレビュー
Apply|Applica|Appliquer|Aplicar|Übernehmen|適用
Pre-timeskip|Prima del salto|Avant l’ellipse|Antes del salto|Vor dem Zeitsprung|2年前
Post-timeskip|Dopo il salto|Après l’ellipse|Después del salto|Nach dem Zeitsprung|2年後
Use standard outfit|Usa abito standard|Utiliser la tenue standard|Usar atuendo estándar|Standardoutfit verwenden|標準衣装に戻す
Outfits|Abiti|Tenues|Atuendos|Outfits|衣装
Shapes and techniques|Forme e tecniche|Formes et techniques|Formas y técnicas|Formen und Techniken|形態と技
Story appearances|Aspetti nella storia|Apparences dans le récit|Apariencias de la historia|Auftritte in der Geschichte|物語での姿
All appearances|Tutti gli aspetti|Toutes les apparences|Todas las apariencias|Alle Varianten|すべての姿
Pre-timeskip outfits|Abiti prima del salto temporale|Tenues avant l’ellipse|Atuendos antes del salto temporal|Outfits vor dem Zeitsprung|2年前の衣装
Post-timeskip outfits|Abiti dopo il salto temporale|Tenues après l’ellipse|Atuendos después del salto temporal|Outfits nach dem Zeitsprung|2年後の衣装
Transformed outfits|Abiti delle trasformazioni|Tenues des transformations|Atuendos de transformaciones|Outfits mit Verwandlung|変身時の衣装
Transformations|Trasformazioni|Transformations|Transformaciones|Verwandlungen|変身
Transformation catalog ↗|Catalogo delle trasformazioni ↗|Catalogue des transformations ↗|Catálogo de transformaciones ↗|Verwandlungskatalog ↗|変身カタログ ↗
Base form|Forma base|Forme de base|Forma base|Grundform|基本形態
Previous form|Forma precedente|Forme précédente|Forma anterior|Vorherige Form|前の形態
Next form|Forma successiva|Forme suivante|Forma siguiente|Nächste Form|次の形態
Previous outfit|Abito precedente|Tenue précédente|Atuendo anterior|Vorheriges Outfit|前の衣装
Next outfit|Abito successivo|Tenue suivante|Atuendo siguiente|Nächstes Outfit|次の衣装
All|Tutti|Tout|Todos|Alle|すべて
Previous model|Modello precedente|Modèle précédent|Modelo anterior|Vorheriges Modell|前のモデル
Next model|Modello successivo|Modèle suivant|Modelo siguiente|Nächstes Modell|次のモデル
Clear filters|Cancella filtri|Effacer les filtres|Borrar filtros|Filter löschen|絞り込みを解除
Layers|Livelli|Couches|Capas|Ebenen|レイヤー
Journey|Viaggio|Voyage|Viaje|Reise|航海
Travel summary|Riepilogo del viaggio|Résumé du voyage|Resumen del viaje|Reiseübersicht|航海の記録
No bounty|Nessuna taglia|Aucune prime|Sin recompensa|Kein Kopfgeld|懸賞金なし
Haki|Haki|Fluide|Haki|Haki|覇気
Toggle Conqueror’s Haki effect|Attiva o disattiva l’effetto dell’Haki del Re conquistatore|Activer ou désactiver l’effet du Fluide des Rois|Activar o desactivar el efecto del Haki del Conquistador|Effekt des Königshakis ein- oder ausschalten|覇王色の覇気のエフェクトを切り替える
Observation|Osservazione|Observation|Observación|Observation|見聞色
Armament|Armatura|Armement|Armadura|Rüstung|武装色
Conqueror’s|Re conquistatore|Rois|Conquistador|König|覇王色
None confirmed|Nessun tipo confermato|Aucun type confirmé|Ningún tipo confirmado|Kein Typ bestätigt|未確認
Instinctive|Istintivo|Instinctif|Instintivo|Instinktiv|無意識
In training|In allenamento|En entraînement|En entrenamiento|Im Training|修行中
Bounty|Taglia|Prime|Recompensa|Kopfgeld|懸賞金
Last known bounty|Ultima taglia nota|Dernière prime connue|Última recompensa conocida|Zuletzt bekanntes Kopfgeld|最後に判明した懸賞金
Amount unknown|Importo sconosciuto|Montant inconnu|Importe desconocido|Betrag unbekannt|金額不明
None on record|Nessuna registrata|Aucune recensée|Ninguna registrada|Keines verzeichnet|記録なし
Type unknown|Tipo sconosciuto|Type inconnu|Tipo desconocido|Typ unbekannt|種類不明
Shared with {name}|Condivisa con {name}|Partagée avec {name}|Compartida con {name}|Gemeinsam mit {name}|{name}と共同
Cross Guild bounty|Taglia della Cross Guild|Prime de la Cross Guild|Recompensa de Cross Guild|Kopfgeld der Cross Guild|クロスギルドの懸賞金
By rank|Per grado|Selon le grade|Por rango|Nach Dienstgrad|階級別
Bounty history|Storico delle taglie|Historique des primes|Historial de recompensas|Kopfgeldverlauf|懸賞金の変遷
Sources|Fonti|Sources|Fuentes|Quellenangaben|出典
Linked pages may reveal later events.|Le pagine collegate possono anticipare eventi successivi.|Les pages liées peuvent révéler la suite de l’histoire.|Las páginas enlazadas pueden revelar sucesos posteriores.|Verlinkte Seiten können spätere Ereignisse verraten.|リンク先には今後の展開に関する情報が含まれる場合があります。
Total bounty|Taglia totale|Prime totale|Recompensa total|Gesamtkopfgeld|懸賞金総額
{n} aboard|{n} a bordo|{n} à bord|{n} a bordo|{n} an Bord|乗船中 {n}人
Next stop|Prossima tappa|Prochaine escale|Próxima parada|Nächste Station|次の寄港地
Final stop|Ultima tappa|Dernière escale|Última parada|Letzte Station|最後の寄港地
Age|Età|Âge|Edad|Alter|年齢
Combined height|Altezza complessiva|Taille combinée|Altura conjunta|Gesamthöhe|合計身長
Maximum height|Altezza massima|Taille maximale|Altura máxima|Maximale Größe|最大身長
Estimated height|Altezza stimata|Taille estimée|Altura estimada|Geschätzte Größe|推定身長
Compare with a 180 cm person|Confronta con una persona di 180 cm|Comparer avec une personne de 180 cm|Comparar con una persona de 180 cm|Mit einer 180 cm großen Person vergleichen|身長180cmの人と比較
Height|Altezza|Taille|Altura|Größe|身長
Birthday|Compleanno|Anniversaire|Cumpleaños|Geburtstag|誕生日
Joined|Imbarco|Recrutement|Se unió en|Beitritt|加入地
Captain|Capitano|Capitaine|Capitán|Kapitän|船長
Swordsman|Spadaccino|Sabreur|Espadachín|Schwertkämpfer|剣士
Navigator|Navigatrice|Navigatrice|Navegante|Navigatorin|航海士
Sniper|Cecchino|Tireur d’élite|Tirador|Scharfschütze|狙撃手
Cook|Cuoco|Cuisinier|Cocinero|Koch|コック
Doctor|Medico|Médecin|Médico|Schiffsarzt|船医
Archaeologist|Archeologa|Archéologue|Arqueóloga|Archäologin|考古学者
Shipwright|Carpentiere|Charpentier|Carpintero|Schiffszimmermann|船大工
Musician|Musicista|Musicien|Músico|Musiker|音楽家
Helmsman|Timoniere|Timonier|Timonel|Steuermann|操舵手
View current stop|Vedi la tappa attuale|Voir l’étape actuelle|Ver parada actual|Aktuelle Etappe ansehen|現在の寄港地を見る
Language|Lingua|Langue|Idioma|Sprache|言語
Search characters|Cerca personaggi|Rechercher un personnage|Buscar personajes|Figuren suchen|キャラクターを検索
No characters found|Nessun personaggio trovato|Aucun personnage trouvé|No se encontraron personajes|Keine Figuren gefunden|該当するキャラクターなし
Previous character|Personaggio precedente|Personnage précédent|Personaje anterior|Vorherige Figur|前のキャラクター
Next character|Personaggio successivo|Personnage suivant|Personaje siguiente|Nächste Figur|次のキャラクター
One Piece World Map|Mappa di One Piece|Carte du monde de One Piece|Mapa del mundo de One Piece|Weltkarte von One Piece|ONE PIECE 世界地図
Straw Hat Atlas • One Piece World Map|Straw Hat Atlas • Mappa di One Piece|Straw Hat Atlas • Carte du monde de One Piece|Straw Hat Atlas • Mapa del mundo de One Piece|Straw Hat Atlas • Weltkarte von One Piece|Straw Hat Atlas • ONE PIECE 世界地図
Turn the globe and follow the Straw Hats from the East Blue to Elbaf. An illustrated fan atlas of One Piece.|Ruota il globo e segui la ciurma di Cappello di paglia dall’East Blue a Elbaf. Un atlante illustrato di One Piece creato dai fan.|Faites tourner le globe et suivez l’équipage du Chapeau de paille d’East Blue à Elbaf. Un atlas illustré de One Piece créé par des fans.|Gira el globo y sigue a los Sombrero de Paja desde el East Blue hasta Elbaf. Un atlas ilustrado de One Piece creado por fans.|Drehe den Globus und folge den Strohhüten vom East Blue bis nach Elbaf. Ein illustrierter Fanatlas zu One Piece.|地球儀を回して、東の海からエルバフまで麦わらの一味をたどろう。ファンが制作した『ONE PIECE』のイラスト付き地図です。
Interactive world map. Drag to navigate, scroll to zoom, or use the island search.|Mappa interattiva del mondo. Trascina per spostarti, scorri per ingrandire o cerca un’isola.|Carte interactive du monde. Faites glisser pour vous déplacer, utilisez la molette pour zoomer ou recherchez une île.|Mapa interactivo del mundo. Arrastra para moverte, desplázate para acercar la imagen o busca una isla.|Interaktive Weltkarte. Zum Navigieren ziehen, zum Zoomen scrollen oder eine Insel suchen.|インタラクティブな世界地図。ドラッグで移動、スクロールで拡大・縮小、検索で島を探せます。
About the atlas|Informazioni sull’atlante|À propos de l’atlas|Acerca del atlas|Über den Atlas|地図について
2D Map|Mappa 2D|Carte 2D|Mapa 2D|2D-Karte|2D地図
3D Globe|Globo 3D|Globe 3D|Globo 3D|3D-Globus|3D地球儀
Search locations|Cerca luoghi|Rechercher un lieu|Buscar lugares|Orte suchen|場所を検索
Map layers|Livelli della mappa|Couches de la carte|Capas del mapa|Kartenebenen|地図のレイヤー
Reset view|Ripristina vista|Réinitialiser la vue|Restablecer vista|Ansicht zurücksetzen|表示をリセット
Center on selected island|Centra sull’isola selezionata|Centrer sur l’île sélectionnée|Centrar en la isla seleccionada|Ausgewählte Insel zentrieren|選択した島を中央に表示
Model size|Dimensione modelli|Taille des modèles|Tamaño de modelos|Modellgröße|モデルのサイズ
{n} per row|{n} per riga|{n} par ligne|{n} por fila|{n} pro Reihe|1行に{n}件
Zoom in|Ingrandisci|Zoom avant|Acercar|Vergrößern|拡大
Zoom out|Riduci|Zoom arrière|Alejar|Verkleinern|縮小
World view|Vista del mondo|Vue du monde|Vista del mundo|Weltansicht|世界地図に戻る
Open journey log|Apri il diario di viaggio|Ouvrir le carnet de voyage|Abrir el diario de viaje|Reisetagebuch öffnen|航海日誌を開く
Straw Hat Journey|Viaggio di Cappello di paglia|Voyage du Chapeau de paille|Viaje de los Sombrero de Paja|Reise der Strohhüte|麦わらの一味の航海
Previous stop|Tappa precedente|Étape précédente|Parada anterior|Vorherige Etappe|前の寄港地
Play journey|Riproduci il viaggio|Lancer le voyage|Reproducir el viaje|Reise abspielen|航海を再生
Pause journey|Metti in pausa il viaggio|Mettre le voyage en pause|Pausar el viaje|Reise pausieren|航海を一時停止
Next stop|Tappa successiva|Étape suivante|Siguiente parada|Nächste Etappe|次の寄港地
All journey stops|Tutte le tappe|Toutes les étapes|Todas las paradas|Alle Etappen|すべての寄港地
Close|Chiudi|Fermer|Cerrar|Schließen|閉じる
Drag to rotate · Scroll or pinch to zoom|Trascina per ruotare · Scorri o pizzica per ingrandire|Faites glisser pour tourner · Utilisez la molette ou pincez pour zoomer|Arrastra para girar · Desplázate o pellizca para hacer zoom|Zum Drehen ziehen · Zum Zoomen scrollen oder zwei Finger verwenden|ドラッグで回転 · スクロールまたはピンチで拡大・縮小
Zoom into model|Ingrandisci il modello|Agrandir le modèle|Acercar el modelo|Modell vergrößern|モデルを拡大
Zoom out of model|Riduci il modello|Réduire le modèle|Alejar el modelo|Modell verkleinern|モデルを縮小
Reset model|Ripristina il modello|Réinitialiser le modèle|Restablecer el modelo|Modell zurücksetzen|モデルをリセット
Explore in 3D|Esplora in 3D|Explorer en 3D|Explorar en 3D|In 3D erkunden|3Dで探索
Back to story|Torna alla storia|Retour au récit|Volver a la historia|Zurück zur Geschichte|物語に戻る
Overview|Panoramica|Aperçu|Vista general|Überblick|概要
Story & characters|Storia e personaggi|Récit et personnages|Historia y personajes|Geschichte und Figuren|物語と登場人物
Enable WebGL to explore this model.|Attiva WebGL per esplorare il modello.|Activez WebGL pour explorer ce modèle.|Activa WebGL para explorar este modelo.|Aktiviere WebGL, um dieses Modell zu erkunden.|このモデルを探索するにはWebGLを有効にしてください。
Zoom to location|Ingrandisci il luogo|Zoomer sur le lieu|Acercar el lugar|Zum Ort zoomen|場所にズーム
Stop {number}|Tappa {number}|Étape {number}|Parada {number}|Etappe {number}|寄港地 {number}
View references ↗|Vedi i riferimenti ↗|Voir les références ↗|Ver referencias ↗|Referenzen ansehen ↗|参考資料を見る ↗
Browse locations|Sfoglia i luoghi|Parcourir les lieux|Explorar lugares|Orte durchsuchen|場所一覧
Journey log|Diario di viaggio|Carnet de voyage|Diario de viaje|Reisetagebuch|航海日誌
Islands, characters or events|Isole, personaggi o eventi|Îles, personnages ou événements|Islas, personajes o sucesos|Inseln, Figuren oder Ereignisse|島・登場人物・出来事
Location unknown|Posizione sconosciuta|Emplacement inconnu|Ubicación desconocida|Lage unbekannt|位置不明
No matches. Try an island, sea or crew member.|Nessun risultato. Prova il nome di un’isola, un mare o un membro della ciurma.|Aucun résultat. Essayez le nom d’une île, d’une mer ou d’un membre de l’équipage.|Sin resultados. Prueba con una isla, un mar o un miembro de la tripulación.|Keine Treffer. Suche nach einer Insel, einem Meer oder einem Crewmitglied.|一致する結果がありません。島、海、または一味の名前で検索してください。
Sanji dreams of a sea where fish from all four Blues meet. Its position has yet to be confirmed.|Sanji sogna un mare in cui si incontrano i pesci dei quattro mari. La sua posizione resta da scoprire.|Sanji rêve d’une mer où se retrouvent les poissons des quatre Blues. Son emplacement reste inconnu.|Sanji sueña con un mar donde se reúnen los peces de los cuatro Blues. Su ubicación sigue sin confirmarse.|Sanji träumt von einem Meer, in dem Fische aus allen vier Blues zusammenkommen. Seine Lage ist bislang unbekannt.|サンジは、四つの海の魚が集う海を夢見ている。その場所はまだ確認されていない。
The final island has no confirmed coordinates. The Straw Hats need the four Road Poneglyphs to chart its position.|Le coordinate dell’ultima isola sono ancora sconosciute. Alla ciurma servono i quattro Road Poneglyph per individuarla.|Les coordonnées de la dernière île restent inconnues. L’équipage du Chapeau de paille doit réunir les quatre Road Ponéglyphes pour la localiser.|Las coordenadas de la última isla siguen sin confirmarse. Los Sombrero de Paja necesitan los cuatro Road Poneglyphs para ubicarla.|Die Koordinaten der letzten Insel sind unbekannt. Die Strohhüte brauchen alle vier Road-Porneglyphen, um sie zu finden.|最後の島の座標はまだわかっていない。麦わらの一味が場所を特定するには、四つのロードポーネグリフが必要だ。
Related|Collegato|Associé|Relacionado|Verknüpft|関連
Straw Hat route|Rotta di Cappello di paglia|Itinéraire du Chapeau de paille|Ruta de los Sombrero de Paja|Route der Strohhüte|麦わらの一味の航路
Location names|Nomi dei luoghi|Noms des lieux|Nombres de lugares|Ortsnamen|地名
Seas and regions|Mari e regioni|Mers et régions|Mares y regiones|Meere und Regionen|海と地域
Other islands|Altre isole|Autres îles|Otras islas|Weitere Inseln|その他の島
Sea life|Fauna marina|Faune marine|Fauna marina|Meereslebewesen|海の生き物
World animation|Animazione del mondo|Animation du monde|Animación del mundo|Weltanimation|世界のアニメーション
Globe acceleration|Accelerazione del globo|Accélération du globe|Aceleración del globo|Globusbeschleunigung|地球儀の加速
Show tips|Mostra suggerimenti|Afficher les conseils|Mostrar consejos|Tipps anzeigen|ヒントを表示
Debug menu|Menu di debug|Menu de débogage|Menú de depuración|Debug-Menü|デバッグメニュー
Frame time|Tempo per frame|Durée par image|Tiempo por fotograma|Framezeit|フレーム時間
Draw calls|Chiamate di disegno|Appels de dessin|Llamadas de dibujo|Zeichenaufrufe|描画コール
Triangles|Triangoli|Triangles|Triángulos|Dreiecke|三角形
Resolution|Risoluzione|Résolution|Resolución|Auflösung|解像度
Turn off for precise dragging and no spin after release.|Disattiva per ruotare con precisione e fermare il globo al rilascio.|Désactivez pour tourner le globe avec précision et l’arrêter dès que vous le relâchez.|Desactiva esta opción para girar el globo con precisión y detenerlo al soltarlo.|Für präzises Drehen ohne Nachlauf beim Loslassen deaktivieren.|オフにすると細かく回転でき、指やマウスを離すとすぐに止まります。
Find sea life|Cerca la fauna marina|Observer la faune marine|Buscar fauna marina|Meereslebewesen finden|海の生き物を探す
About this atlas|Informazioni sull’atlante|À propos de cet atlas|Acerca de este atlas|Über diesen Atlas|この地図について
One Piece fan tribute|Omaggio dei fan a One Piece|Hommage de fans à One Piece|Homenaje de fans a One Piece|Fanprojekt zu One Piece|ONE PIECE ファン作品
Follow 35 stops from Foosha Village to Elbaf. The log includes story spoilers and follows Luffy when the crew splits up.|Segui 35 tappe dal villaggio di Foosha a Elbaf. Il diario contiene anticipazioni e segue Luffy quando la ciurma si divide.|Suivez 35 étapes du village de Fuchsia à Elbaf. Le carnet révèle des éléments de l’intrigue et suit Luffy lorsque l’équipage se sépare.|Recorre 35 paradas desde la aldea Foosha hasta Elbaf. El diario contiene spoilers y sigue a Luffy cuando la tripulación se separa.|Folge 35 Etappen vom Windmühlendorf bis nach Elbaf. Das Tagebuch enthält Spoiler und folgt Ruffy, wenn sich die Crew trennt.|フーシャ村からエルバフまで、35の寄港地をたどります。航海日誌にはネタバレがあり、一味が分かれた際はルフィの足取りを追います。
Reading the chart|Come leggere la mappa|Lire la carte|Cómo leer el mapa|Die Karte lesen|地図の読み方
The Red Line divides the Grand Line at Reverse Mountain and again at Mary Geoise. Fish-Man Island sits beneath that second crossing. The turquoise bands are the Calm Belts.|La Red Line incrocia la Grand Line a Reverse Mountain e a Mary Geoise. Sotto il secondo incrocio si trova l’isola degli uomini-pesce. Le fasce turchesi indicano le fasce di bonaccia.|Red Line coupe Grand Line à Reverse Mountain, puis à Mary Geoise. L’île des Hommes-Poissons se trouve sous ce second croisement. Les bandes turquoise représentent les Calm Belts.|La Red Line cruza la Grand Line en Reverse Mountain y en Mary Geoise. La isla Gyojin queda bajo el segundo cruce. Las franjas turquesas representan los cinturones de calma.|Die Redline kreuzt die Grandline am Rivers Mountain und bei Mary Geoise. Unter der zweiten Kreuzung liegt die Fischmenscheninsel. Die türkisfarbenen Streifen zeigen die Calm Belts.|赤い土の大陸はリヴァース・マウンテンとマリージョアで偉大なる航路を横切ります。二つ目の交差地点の下に魚人島があります。水色の帯は凪の帯です。
This fan reconstruction uses handcrafted 3D miniatures. Select any location to rotate its model or expand it for a closer look. Positions, scale and sailing paths are approximate. Laugh Tale’s location remains unknown.|Questa ricostruzione dei fan usa miniature 3D realizzate a mano. Seleziona un luogo per ruotare o ingrandire il suo modello. Posizioni, scala e rotte sono approssimative. La posizione di Laugh Tale resta sconosciuta.|Cette reconstitution de fans utilise des miniatures 3D créées à la main. Sélectionnez un lieu pour faire tourner ou agrandir son modèle. Les positions, l’échelle et les routes maritimes sont approximatives. L’emplacement de Laugh Tale reste inconnu.|Esta recreación de fans usa miniaturas 3D hechas a mano. Selecciona un lugar para girar su modelo o ampliarlo y verlo de cerca. Las posiciones, la escala y las rutas son aproximadas. La ubicación de Laugh Tale sigue siendo un misterio.|Für diese Rekonstruktion haben Fans 3D-Miniaturen von Hand erstellt. Wähle einen Ort, um sein Modell zu drehen oder zu vergrößern. Positionen, Maßstab und Schiffsrouten sind ungefähre Angaben. Die Lage von Laugh Tale bleibt unbekannt.|このファン作品では手作りの3Dミニチュアを使用しています。場所を選ぶと、モデルを回転させたり拡大したりできます。位置、縮尺、航路はおおよその目安です。ラフテルの位置は不明です。
Navigation|Navigazione|Navigation|Navegación|Navigation|操作方法
Select an island on the globe or scroll over it to fly in. Drag to orbit, pinch or scroll to zoom, and Shift-drag to pan. Select its name to read the story. World view returns to the globe. The compass resets the view. Use / to search and the left and right keys to step through the voyage.|Seleziona un’isola sul globo o usa lo scorrimento per avvicinarti. Trascina per orbitare, pizzica o scorri per ingrandire e trascina tenendo premuto Maiusc per spostarti. Seleziona il nome per leggere la storia. Vista del mondo ti riporta al globo. La bussola ripristina la vista. Premi / per cercare e usa le frecce sinistra e destra per cambiare tappa.|Sélectionnez une île sur le globe ou utilisez la molette pour vous en approcher. Faites glisser pour tourner, pincez ou utilisez la molette pour zoomer et maintenez Maj en faisant glisser pour vous déplacer. Sélectionnez son nom pour lire son histoire. Vue du monde vous ramène au globe. La boussole réinitialise la vue. Appuyez sur / pour rechercher et utilisez les flèches gauche et droite pour changer d’étape.|Selecciona una isla en el globo o desplázate sobre ella para acercarte. Arrastra para girar, pellizca o desplázate para hacer zoom y mantén Mayús al arrastrar para mover la vista. Selecciona su nombre para leer la historia. Vista del mundo vuelve al globo. La brújula restablece la vista. Pulsa / para buscar y usa las flechas izquierda y derecha para cambiar de parada.|Wähle eine Insel auf dem Globus oder scrolle darüber, um hinzufliegen. Ziehe zum Drehen, scrolle oder nutze zwei Finger zum Zoomen und halte beim Ziehen Umschalt gedrückt, um den Ausschnitt zu verschieben. Wähle den Namen, um die Geschichte zu lesen. Die Weltansicht führt zum Globus zurück. Der Kompass setzt die Ansicht zurück. Mit / suchst du und mit den Pfeiltasten wechselst du die Etappe.|地球儀で島を選ぶか、島の上でスクロールすると近づけます。ドラッグで回転、ピンチやスクロールで拡大・縮小、Shiftを押しながらドラッグで平行移動できます。島の名前を選ぶと物語を読めます。「世界地図に戻る」で地球儀に戻り、コンパスで表示をリセットできます。/ キーで検索し、左右の矢印キーで寄港地を切り替えます。
References|Riferimenti|Références|Referencias|Quellen|参考資料
Island wiki · Stories and characters|Wiki delle isole · Storie e personaggi|Wiki des îles · Récits et personnages|Wiki de las islas · Historias y personajes|Insel-Wiki · Geschichten und Figuren|島のWiki · 物語と登場人物
Official story archive|Archivio ufficiale della storia|Archives officielles du récit|Archivo oficial de la historia|Offizielles Story-Archiv|公式ストーリー一覧
One Piece, volume 111|One Piece, volume 111|One Piece, tome 111|One Piece, tomo 111|One Piece, Band 111|ONE PIECE 第111巻
Location index|Indice dei luoghi|Index des lieux|Índice de lugares|Ortsverzeichnis|地名索引
Four Blues and Red Line geography|Geografia dei quattro mari e della Red Line|Géographie des quatre Blues et de Red Line|Geografía de los cuatro Blues y la Red Line|Geografie der vier Blues und der Redline|四つの海と赤い土の大陸の地理
An unofficial tribute to Eiichiro Oda’s One Piece. Illustrations created for this atlas.|Un omaggio non ufficiale a One Piece di Eiichiro Oda. Le illustrazioni sono state create per questo atlante.|Un hommage non officiel au One Piece d’Eiichiro Oda. Les illustrations ont été créées pour cet atlas.|Un homenaje no oficial a One Piece de Eiichiro Oda. Las ilustraciones se crearon para este atlas.|Eine inoffizielle Hommage an Eiichiro Odas One Piece. Die Illustrationen wurden für diesen Atlas erstellt.|尾田栄一郎の『ONE PIECE』を題材とした非公式ファン作品です。イラストはこの地図のために制作されました。
WebGL unavailable in this browser|WebGL non disponibile in questo browser|WebGL indisponible dans ce navigateur|WebGL no está disponible en este navegador|WebGL ist in diesem Browser nicht verfügbar|このブラウザーではWebGLを利用できません
Island wiki · Straw Hat Atlas|Wiki delle isole · Straw Hat Atlas|Wiki des îles · Straw Hat Atlas|Wiki de las islas · Straw Hat Atlas|Insel-Wiki · Straw Hat Atlas|島のWiki · Straw Hat Atlas
Island wiki|Wiki delle isole|Wiki des îles|Wiki de las islas|Insel-Wiki|島のWiki
Search locations, characters and subjects|Cerca luoghi, personaggi e argomenti|Rechercher des lieux, personnages et sujets|Buscar lugares, personajes y temas|Orte, Figuren und Themen suchen|場所・登場人物・話題を検索
Islands or characters|Isole o personaggi|Îles ou personnages|Islas o personajes|Inseln oder Figuren|島や登場人物
Filter locations|Filtra luoghi|Filtrer les lieux|Filtrar lugares|Orte filtern|場所を絞り込む
All locations|Tutti i luoghi|Tous les lieux|Todos los lugares|Alle Orte|すべての場所
Locations|Luoghi|Lieux|Lugares|Orte|場所
Open atlas ↗|Apri l’atlante ↗|Ouvrir l’atlas ↗|Abrir el atlas ↗|Atlas öffnen ↗|地図を開く ↗
Story visits|Visite nella storia|Visites dans le récit|Visitas en la historia|Besuche in der Geschichte|物語での訪問
First visit|Prima visita|Première visite|Primera visita|Erster Besuch|最初の訪問
Return|Ritorno|Retour|Regreso|Rückkehr|再訪
Current 3D model|Modello 3D attuale|Modèle 3D actuel|Modelo 3D actual|Aktuelles 3D-Modell|現在の3Dモデル
Enlarge model|Ingrandisci il modello|Agrandir le modèle|Ampliar modelo|Modell vergrößern|モデルを大きく表示
Model angle|Angolazione del modello|Angle du modèle|Ángulo del modelo|Modellansicht|モデルの角度
Front|Fronte|Face|Frente|Vorderseite|正面
Top|Dall’alto|Dessus|Vista superior|Draufsicht|上面
Back|Retro|Arrière|Parte trasera|Rückseite|背面
Globe mesh|Geometria sul globo|Maillage du globe|Malla del globo|Gitternetz des Globus|地球儀用メッシュ
Enlarge reference|Ingrandisci il riferimento|Agrandir la référence|Ampliar referencia|Referenzbild vergrößern|参考画像を拡大
No location image yet. Look for an establishing shot before rebuilding the terrain.|Il luogo non ha ancora un’immagine. Cerca una veduta d’insieme prima di ricostruire il terreno.|Il manque une image du lieu. Cherchez une vue d’ensemble avant de reconstruire le terrain.|Aún falta una imagen del lugar. Busca una vista general antes de reconstruir el terreno.|Ein Bild des Orts fehlt noch. Suche vor dem Nachbau des Geländes nach einer Übersichtsaufnahme.|場所の画像はまだありません。地形を作り直す前に、全景がわかる資料を探してください。
Source ↗|Fonte ↗|Source ↗|Fuente ↗|Quelle ↗|出典 ↗
Select reference|Seleziona il riferimento|Choisir une référence|Seleccionar referencia|Referenzbild auswählen|参考画像を選択
Unofficial One Piece atlas · Contains story spoilers.|Atlante non ufficiale di One Piece · Contiene anticipazioni.|Atlas non officiel de One Piece · Révélations sur l’intrigue.|Atlas no oficial de One Piece · Contiene spoilers.|Inoffizieller One-Piece-Atlas · Enthält Spoiler.|ONE PIECE 非公式地図 · ネタバレを含みます。
Private study images belong to their respective rights holders.|Le immagini di studio private appartengono ai rispettivi titolari dei diritti.|Les images d’étude privées appartiennent à leurs ayants droit respectifs.|Las imágenes privadas de estudio pertenecen a sus respectivos titulares.|Die privaten Studienbilder gehören den jeweiligen Rechteinhabern.|非公開の資料画像の権利は、各権利者に帰属します。
Close enlarged view|Chiudi la vista ingrandita|Fermer la vue agrandie|Cerrar vista ampliada|Vergrößerte Ansicht schließen|拡大表示を閉じる
Needs a location image|Senza immagine del luogo|Image du lieu manquante|Falta una imagen del lugar|Ortsbild fehlt|場所の画像なし
Gap|Manca|Manque|Falta|Fehlt|未収録
{n} location|{n} luogo|{n} lieu|{n} lugar|{n} Ort|{n}か所
{n} locations|{n} luoghi|{n} lieux|{n} lugares|{n} Orte|{n}か所
{n} image|{n} immagine|{n} image|{n} imagen|{n} Bild|画像{n}枚
{n} images|{n} immagini|{n} images|{n} imágenes|{n} Bilder|画像{n}枚
Reference {index} of {total}|Riferimento {index} di {total}|Référence {index} sur {total}|Referencia {index} de {total}|Referenz {index} von {total}|参考画像 {index} / {total}
Reference needed|Riferimento mancante|Référence manquante|Falta una referencia|Referenz fehlt|参考画像が必要です
Saved preview · WebGL 2 unavailable|Anteprima salvata · WebGL 2 non disponibile|Aperçu enregistré · WebGL 2 indisponible|Vista previa guardada · WebGL 2 no disponible|Gespeicherte Vorschau · WebGL 2 nicht verfügbar|保存済みプレビュー · WebGL 2を利用できません
Pause|Pausa|Pause|Pausa|Pause|一時停止
Play|Riproduci|Lire|Reproducir|Abspielen|再生
Pause animation|Metti in pausa l’animazione|Mettre l’animation en pause|Pausar animación|Animation pausieren|アニメーションを一時停止
Play animation|Riproduci l’animazione|Lancer l’animation|Reproducir animación|Animation abspielen|アニメーションを再生
{name} 3D model|Modello 3D di {name}|Modèle 3D de {name}|Modelo 3D de {name}|3D-Modell von {name}|{name}の3Dモデル
Drag to orbit and scroll to zoom.|Trascina per orbitare e scorri per ingrandire.|Faites glisser pour tourner et utilisez la molette pour zoomer.|Arrastra para girar y desplázate para hacer zoom.|Zum Drehen ziehen und zum Zoomen scrollen.|ドラッグで回転、スクロールで拡大・縮小できます。
Landscape|Paesaggio|Paysage|Paisaje|Landschaft|風景
Detail|Dettaglio|Détail|Detalle|Detail|詳細
Plan|Pianta|Plan|Plano|Grundriss|平面図
Context|Contesto|Contexte|Contexto|Kontext|背景資料
Spoilers|Anticipazioni|Révélations|Spoilers|Spoiler|ネタバレ
Key appearances|Personaggi presenti|Personnages présents|Personajes que aparecen|Auftretende Figuren|主な登場人物
Show on island|Mostra sull’isola|Afficher sur l’île|Mostrar en la isla|Auf der Insel zeigen|島に表示
Character close-up|Primo piano del personaggio|Gros plan du personnage|Primer plano del personaje|Nahaufnahme der Figur|キャラクターを拡大
This visit|Questa visita|Cette visite|Esta visita|Dieser Besuch|今回の訪問
New|Novità|Nouveau|Nuevo|Neu|新規
Changes|Cambiamenti|Changements|Cambios|Änderungen|変化
Future sight|Visione del futuro|Vision du futur|Visión del futuro|Zukunftssicht|未来予知
Advanced Armament|Armatura avanzata|Armement avancé|Armadura avanzada|Fortgeschrittenes Rüstungshaki|武装色の応用
Conqueror’s coating|Rivestimento del Re conquistatore|Enrobage du Fluide des Rois|Recubrimiento del Conquistador|Königshaki-Ummantelung|覇王色の纏い
New marks changes since a character’s previous stop.|«Novità» indica i cambiamenti dall’ultima tappa del personaggio.|« Nouveau » indique les changements depuis la précédente escale du personnage.|«Nuevo» indica cambios desde la parada anterior del personaje.|„Neu“ zeigt Änderungen seit dem letzten Halt der Figur.|「新規」はその人物の前の寄港地からの変化を示します。
Since {place}|Da {place}|Depuis {place}|Desde {place}|Seit {place}|{place}以降
Changes since the previous appearance|Cambiamenti dall’ultima apparizione|Changements depuis la dernière apparition|Cambios desde la aparición anterior|Änderungen seit dem letzten Auftritt|前回の登場からの変化
Related characters|Personaggi collegati|Personnages associés|Personajes relacionados|Verknüpfte Figuren|関連人物
Find locations for {name}|Trova i luoghi legati a {name}|Trouver les lieux liés à {name}|Buscar lugares relacionados con {name}|Orte zu {name} finden|{name}に関連する場所を探す
Includes local flashbacks and nearby waters.|Include i flashback ambientati sul posto e le acque vicine.|Inclut les flashbacks sur place et les eaux voisines.|Incluye escenas del pasado en el lugar y las aguas cercanas.|Umfasst Rückblenden vor Ort und die umliegenden Gewässer.|現地の回想や周辺海域での登場を含みます。
Related characters are linked by the story, without a scene here.|I personaggi collegati sono legati al luogo dalla storia, anche se non vi compaiono.|Les personnages associés sont liés au lieu par le récit, même s’ils n’y apparaissent pas.|Los personajes relacionados están vinculados al lugar por la historia, aunque no aparecen allí.|Verknüpfte Figuren stehen durch die Handlung mit dem Ort in Verbindung, treten hier aber nicht auf.|関連人物は物語上つながりがありますが、現地の場面には登場しません。
Select a name to find locations.|Seleziona un nome per trovare i luoghi a esso legati.|Sélectionnez un nom pour trouver les lieux associés.|Selecciona un nombre para buscar los lugares relacionados.|Wähle einen Namen, um verknüpfte Orte zu finden.|名前を選ぶと関連する場所を検索できます。
Wiki sources|Fonti wiki|Sources wiki|Fuentes de la wiki|Wiki-Quellen|Wikiの出典
{name} Arc|Saga di {name}|Arc {name}|Arco de {name}|{name}-Arc|{name}編
Chapter {number}|Capitolo {number}|Chapitre {number}|Capítulo {number}|Kapitel {number}|第{number}話
Ch. {number}|Cap. {number}|Ch. {number}|Cap. {number}|Kap. {number}|第{number}話
From ch. {number}|Dal cap. {number}|À partir du ch. {number}|Desde el cap. {number}|Ab Kap. {number}|第{number}話以降
SBS vol. {number}|SBS vol. {number}|SBS tome {number}|SBS tomo {number}|SBS Band {number}|第{number}巻 SBS
Grand Fleet cover story|Miniserie di copertina della Grande Flotta|Mini-aventure de la Grande Flotte|Historia de portada de la Gran Flota|Coverstory der Großflotte|大船団の扉絵連載
Elbaf flashback|Flashback di Elbaf|Flashback d’Elbaf|Recuerdo de Elbaf|Elbaf-Rückblende|エルバフの回想
Separation cover story|Miniserie di copertina sulla separazione|Mini-aventure de la séparation|Historia de portada de la separación|Coverstory zur Trennung|一味離散の扉絵連載
Covers {number}|Copertine {number}|Couvertures {number}|Portadas {number}|Cover {number}|第{number}話の扉絵
East Blue|East Blue|East Blue|East Blue|East Blue|東の海
North Blue|North Blue|North Blue|North Blue|North Blue|北の海
West Blue|West Blue|West Blue|West Blue|West Blue|西の海
South Blue|South Blue|South Blue|South Blue|South Blue|南の海
Paradise|Paradiso|Paradis|Paraíso|Paradies|楽園
New World|Nuovo Mondo|Nouveau Monde|Nuevo Mundo|Neue Welt|新世界
Red Line|Red Line|Red Line|Red Line|Redline|赤い土の大陸
Calm Belt|Fascia di bonaccia|Calm Belt|Cinturón de calma|Calm Belt|凪の帯
Grand Line|Grand Line|Grand Line|Grand Line|Grandline|偉大なる航路
White-White Sea|Mare Bianco-Bianco|Mer Blanche-Blanche|Mar Blanco-Blanco|Weißes Weißmeer|白々海
Under the Red Line|Sotto la Red Line|Sous Red Line|Bajo la Red Line|Unter der Redline|赤い土の大陸の下
Sky Island|Isola del cielo|Île céleste|Isla del Cielo|Himmelsinsel|空島
Reference sections|Sezioni dei riferimenti|Sections des références|Secciones de referencia|Referenzbereiche|参考資料の分類
Striped Sea King|Re del mare a strisce|Roi des mers rayé|Rey Marino rayado|Gestreifter Seekönig|縞模様の海王類
Whiskered Sea King|Re del mare con baffi|Roi des mers à moustaches|Rey Marino con bigotes|Seekönig mit Barteln|ひげのある海王類
Hooded Sea King|Re del mare incappucciato|Roi des mers à capuche|Rey Marino encapuchado|Seekönig mit Haube|フード状の頭を持つ海王類
Spiked Sea King|Re del mare spinoso|Roi des mers épineux|Rey Marino espinoso|Stacheliger Seekönig|トゲのある海王類
The central giant has broad black bands, a pale dorsal fin and a long row of teeth.|Il gigante al centro ha larghe fasce nere, una pinna dorsale chiara e una lunga fila di denti.|Le géant au centre a de larges bandes noires, une nageoire dorsale claire et une longue rangée de dents.|El gigante del centro tiene franjas negras anchas, una aleta dorsal clara y una larga hilera de dientes.|Der Riese in der Mitte hat breite schwarze Streifen, eine helle Rückenflosse und eine lange Zahnreihe.|中央の巨体には太い黒い縞、淡い色の背びれ、長く並んだ歯がある。
At the center, two long red whiskers curl back from a pink face above a segmented neck.|Al centro, due lunghi baffi rossi si incurvano all’indietro da un muso rosa sopra un collo segmentato.|Au centre, deux longs barbillons rouges se recourbent derrière un museau rose surmontant un cou segmenté.|En el centro, dos largos bigotes rojos se curvan hacia atrás desde un hocico rosa sobre un cuello segmentado.|In der Mitte biegen sich zwei lange rote Barteln von einem rosa Gesicht über einem gegliederten Hals nach hinten.|中央では、節のある首の上にピンクの顔があり、二本の長い赤いひげが後ろに反っている。
At the lower right, green and yellow stripes continue from a flared hood along a narrow snout.|In basso a destra, strisce verdi e gialle proseguono dal cappuccio aperto lungo un muso stretto.|En bas à droite, des rayures vertes et jaunes se prolongent d’une collerette évasée jusqu’au bout d’un museau étroit.|Abajo a la derecha, unas rayas verdes y amarillas se extienden desde una capucha abierta a lo largo de un hocico estrecho.|Unten rechts ziehen sich grüne und gelbe Streifen von der aufgefächerten Haube über eine schmale Schnauze.|右下では、広がったフードから細い鼻先まで緑と黄色の縞が続く。
At the lower right, two round eyes rise in front of rows of orange spines.|In basso a destra, due occhi tondi sporgono davanti a file di spine arancioni.|En bas à droite, deux yeux ronds se dressent devant des rangées d’épines orange.|Abajo a la derecha, dos ojos redondos sobresalen delante de varias hileras de espinas naranjas.|Unten rechts ragen zwei runde Augen vor Reihen orangefarbener Stacheln auf.|右下では、オレンジ色のトゲが並ぶ手前に二つの丸い目が突き出ている。
Sea Kings|Re del mare|Rois des mers|Reyes Marinos|Seekönige|海王類
Northern Calm Belt|Fascia di bonaccia settentrionale|Calm Belt nord|Cinturón de calma del norte|Nördlicher Calm Belt|北側の凪の帯
Southern Calm Belt|Fascia di bonaccia meridionale|Calm Belt sud|Cinturón de calma del sur|Südlicher Calm Belt|南側の凪の帯
Sea Cat|Gatto marino|Chat de mer|Gato marino|Seekatze|海ネコ
Alabasta coast|Costa di Alabasta|Côte d’Alabasta|Costa de Alabasta|Küste von Alabasta|アラバスタ沖
Island Whales|Balene isola|Baleines-îles|Ballenas isla|Inselwale|アイランドクジラ
New World entrance|Ingresso del Nuovo Mondo|Entrée du Nouveau Monde|Entrada al Nuevo Mundo|Eingang zur Neuen Welt|新世界の入り口
Fighting Fish|Pesci combattenti|Poissons combattants|Peces luchadores|Kampffische|闘魚
Dressrosa to Green Bit|Da Dressrosa a Green Bit|De Dressrosa à Green Bit|De Dressrosa a Green Bit|Dressrosa bis Green Bit|ドレスローザからグリーンビット
Places|Luoghi|Lieux|Lugares|Orte|場所
People|Persone|Personnages|Personas|Personen|人物
Ships|Navi|Navires|Barcos|Schiffe|船
Flashback|Flashback|Retour en arrière|Recuerdo|Rückblick|回想
Wreck|Relitto|Épave|Naufragio|Wrack|沈没船
Beneath Mt. Fuji|Sotto il monte Fuji|Sous le mont Fuji|Bajo el monte Fuji|Unter dem Fuji|藤山の地下
Animals|Animali|Animaux|Animales|Tiere|動物
Regions|Regioni|Régions|Regiones|Regionen|地域
Named animals|Animali con nome|Animaux nommés|Animales con nombre|Tiere mit Namen|名前のある動物
Side|Lato|Profil|Perfil|Seite|側面
Related places|Luoghi collegati|Lieux associés|Lugares relacionados|Verwandte Orte|関連する場所
All categories|Tutte le categorie|Toutes les catégories|Todas las categorías|Alle Kategorien|すべての分類
All groups|Tutti i gruppi|Tous les groupes|Todos los grupos|Alle Gruppen|すべてのグループ
Character groups|Gruppi di personaggi|Groupes de personnages|Grupos de personajes|Figurengruppen|キャラクターのグループ
Pirates|Pirati|Pirates|Piratas|Piraten|海賊
Straw Hats|Ciurma di Cappello di Paglia|Équipage du Chapeau de paille|Sombreros de Paja|Strohhutbande|麦わらの一味
Generations|Generazioni|Générations|Generaciones|Generationen|世代
Old Generation|Vecchia generazione|Ancienne génération|Vieja generación|Alte Generation|旧世代
Worst Generation|Peggiore generazione|Pire génération|Peor generación|Schlimmste Generation|最悪の世代
Marines|Marina|Marine|Marina|Marine|海軍
World Government|Governo mondiale|Gouvernement mondial|Gobierno Mundial|Weltregierung|世界政府
Organizations|Organizzazioni|Organisations|Organizaciones|Organisationen|組織
Other lands|Altre terre|Autres contrées|Otras tierras|Andere Länder|その他の地域
No results|Nessun risultato|Aucun résultat|Sin resultados|Keine Ergebnisse|該当なし
All Blue|All Blue|All Blue|All Blue|All Blue|オールブルー
Laugh Tale|Laugh Tale|Laugh Tale|Laugh Tale|Laugh Tale|ラフテル
`.trim().split('\n').map(row=>row.split('|'))

export const messages = new Map([...appearanceNames,...catalogNames,...rows,...formNames,...journeyNames,...landmarkNames]
  .map(([english,...localized])=>[english,localized]))

for(const row of gearShapes)if(row.variant){
  const gear=messages.get('Gear '+row.parent[1])
  const label=messages.get(row.label)
  messages.set(shapeTitle(row),gear.map((name,i)=>name+(i===4?'・':' · ')+(label?.[i]??row.label)))
}
