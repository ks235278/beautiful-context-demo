/* 見本のデータ。エディターが保存するものと同じ形。

   組み合わせは前田先生の構成図（flowchart2）どおり。
     HIGHEST 2 LOWEST ＋ 天国と地獄      … 先生の資料の本文
     グレン・グールド ＋ 草枕             … 先生の資料の本文
     漢陽楼 ＋ 周恩来『十九歳の東京日記』
     天国と地獄 ＋ キングの身代金         … 天国と地獄をルーツに共有する
     草枕 ＋ 那古井館                     … 既存の作品に B を足す例

   後ろの三つの本文は見本として書いたもの。確かめられることだけを書き、
   言い伝えは「伝えられる」と書いている。

   その後ろに、先生の「50タイトル」（contents-titles-sample50）を
   つないだ 44 区間が続く。生成AIの初稿で、review: 'ai' が付いている。
   運営者メニューで編集者が承認するまで、ページに「初稿」と表示する。
     kind  … 事実 ／ ハブ ／ 似ている ／ 作者と作品（先生の分類）
     hub   … 二つをつなぐ固有名詞
     score … [意外性, 共感度, コンテンツ性, 世界観近似性] 各 1〜5

   並びは新しい順。共有するルーツどうしは離して置き、ストリームの
   リンクが実際にどこかへ連れていくようにしてある。 */
(() => {
  const H2L = {
    title: '『HIGHEST 2 LOWEST』', type: '映画', year: '2025', creator: 'スパイク・リー監督',
    slug: 'highest-2-lowest', order: 2, image: 'img/highest.jpg',
    summary: 'スパイク・リーが、黒澤明『天国と地獄』の構造を現代のニューヨークへ移し替えた作品。富、家族、選択の価値が問われる。'
  };
  const HIGHLOW = {
    title: '黒澤明『天国と地獄』', type: '映画', year: '1963', creator: '黒澤明監督',
    slug: 'high-and-low', order: 3, image: 'img/highlow.jpg',
    summary: 'エド・マクベインの小説『King’s Ransom』を原作に、誘拐事件を通じて企業家の倫理と社会の格差を描いた作品。'
  };
  const GOULD = {
    title: 'グレン・グールド', type: '人物', year: '1932', creator: 'カナダのピアニスト',
    slug: 'glenn-gould', order: 5, image: 'img/gould.jpg',
    summary: 'バッハ演奏で知られ、クラシック音楽における「演奏とは何か」という考え方そのものを変えた20世紀を代表するピアニスト。'
  };
  const KUSAMAKURA = {
    title: '夏目漱石『草枕』', type: '書籍', year: '1906', creator: '夏目漱石',
    slug: 'kusamakura', order: 7, image: 'img/kusamakura.jpg',
    summary: '「智に働けば角が立つ。情に棹させば流される。」で始まる、画工が非人情の世界を求めて旅する小説。'
  };
  const KINGS = {
    title: 'エド・マクベイン『キングの身代金』', type: '書籍', year: '1959', creator: 'エド・マクベイン（87分署シリーズ）',
    slug: 'kings-ransom', order: 4, image: 'img/kings-ransom.jpg',
    summary: '架空の街アイソラの87分署を舞台にした警察小説シリーズの一作。原題『King’s Ransom』。靴会社の重役のもとに、身代金を要求する電話がかかってくる。'
  };
  const NAKOI = {
    title: '小天温泉『那古井館』', type: '宿', year: '1868', creator: '熊本・小天温泉',
    slug: 'nakoikan', order: 9, image: 'img/nakoikan.jpg',
    summary: '明治元年創業を掲げる、熊本・小天温泉の宿。'
  };
  const KANYO = {
    title: '中国名菜『漢陽楼』', type: '店', year: '1911', creator: '東京・神田',
    slug: 'kanyoro', order: 10, image: 'img/kanyoro.jpg',
    summary: '明治四十四年創業を掲げる、東京・神田の中国料理店。'
  };
  const ZHOU = {
    title: '周恩来『十九歳の東京日記』', type: '書籍', year: '1918', creator: '周恩来（矢吹晋 監修・鈴木博 訳）',
    slug: 'zhou-tokyo-diary', order: 11, image: 'img/zhou-diary.jpg',
    summary: '日本に留学していた周恩来が、1918年の東京で書いた日記。日比谷公園、靖国神社、浅草など、19歳の青年が見て回った百年前の東京が記されている。'
  };

  /* 前田先生の「50タイトル」の残り 42 作品。
     絵は img/works。ポスター・表紙は作品紹介のための引用、人物や土地の写真は
     Wikimedia Commons の自由に使えるもの。credit に撮影者と条件を持ち、
     作品ページと「画像の出典」ページに出す。 */
  const W = {
    goldberg: {
      title: 'バッハ『ゴールドベルク変奏曲』', type: '音楽', year: '1741', creator: 'ヨハン・ゼバスティアン・バッハ',
      slug: 'goldberg-variations', order: 6, image: 'img/works/goldberg-variations.jpg',
      credit: 'J・S・バッハ『クラヴィーア練習曲集 第4部』初版の表紙（1741）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Goldberg-titlepage.png',
      summary: 'アリアと30の変奏からなる鍵盤作品。1741年ごろに出版された。グレン・グールドの1955年の録音によって、20世紀に広く聴かれる曲になった。'
    },
    soseki: {
      title: '夏目漱石', type: '人物', year: '1867', creator: '小説家（1867–1916）',
      slug: 'natsume-soseki', order: 8, image: 'img/works/natsume-soseki.jpg',
      credit: '撮影 小川一眞／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Natsume_Soseki_photo.jpg',
      summary: '『吾輩は猫である』『坊っちゃん』『草枕』『こころ』の作家。熊本の第五高等学校で教えたのち、1900年から英国に留学した。'
    },
    zhou: {
      title: '周恩来', type: '人物', year: '1898', creator: '中華人民共和国 初代国務院総理（1898–1976）',
      slug: 'zhou-enlai', order: 12, image: 'img/works/zhou-enlai.jpg',
      credit: 'White House Photo Office（1972）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Zhou_Enlai_1972.jpg',
      summary: '1917年から1919年まで日本に留学し、帰国後は革命運動に加わった。1949年の建国から亡くなるまで、政務院総理、のち国務院総理を務めた。'
    },
    kotringo: {
      title: 'コトリンゴ', type: '音楽', year: '', creator: 'シンガーソングライター・作曲家',
      slug: 'kotringo', order: 13, image: 'img/works/kotringo.jpg',
      credit: '撮影 CCPE Rosario／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kotringo_2.jpg',
      summary: 'ピアノと歌のシンガーソングライター。アニメーション映画『この世界の片隅に』の音楽を手がけ、「悲しくてやりきれない」を歌った。'
    },
    kanashikute: {
      title: '「悲しくてやりきれない」', type: '音楽', year: '1968', creator: 'ザ・フォーク・クルセダーズ（作詞 サトウハチロー／作曲 加藤和彦）',
      slug: 'kanashikute-yarikirenai', order: 14, image: 'img/works/kanashikute-yarikirenai.jpg',
      credit: 'ザ・フォーク・クルセダーズ『紀元弐阡年』（1968）ジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/song/795007085',
      summary: '1968年に発表されたザ・フォーク・クルセダーズの歌。多くの歌い手にうたい継がれてきた。'
    },
    konosekai: {
      title: '『この世界の片隅に』', type: '映画', year: '2016', creator: '片渕須直監督（原作 こうの史代）',
      slug: 'kono-sekai-no-katasumi-ni', order: 15, image: 'img/works/kono-sekai-no-katasumi-ni.jpg',
      credit: '© 2019 こうの史代・コアミックス／「この世界の片隅に」製作委員会／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/82278/',
      summary: '戦時中の広島と呉を舞台に、絵を描くことが好きな主人公すずの暮らしを描いたアニメーション映画。原作はこうの史代の漫画。'
    },
    kure: {
      title: '広島県呉市', type: '場所', year: '', creator: '広島県',
      slug: 'kure', order: 16, image: 'img/works/kure.jpg',
      credit: '呉港（撮影 Evelyn-rose）／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Port-of-Kure-3.jpg',
      summary: '瀬戸内海に面した港町。明治期に海軍の鎮守府が置かれ、戦艦大和が建造された海軍工廠の町として知られる。'
    },
    torikawa: {
      title: '鳥皮みそ煮', type: '料理', year: '', creator: '広島県呉市の名物',
      slug: 'torikawa-misoni', order: 17, image: 'img/works/torikawa-misoni.jpg',
      credit: '缶詰を器に盛ったもの／© よしの味噌／出典 よしの味噌',
      creditUrl: 'https://www.yoshinomiso.com/products.php?product_number=R-30',
      summary: '広島県呉市の名物料理。鶏の皮を味噌で煮込んだ一皿で、呉では「味噌炊き」とも呼ばれる。'
    },
    lookback: {
      title: '藤本タツキ『ルックバック』', type: '漫画', year: '2021', creator: '藤本タツキ',
      slug: 'look-back', order: 18, image: 'img/works/look-back.jpg',
      credit: '© 藤本タツキ／集英社（単行本の表紙）／出典 集英社',
      creditUrl: 'https://www.shueisha.co.jp/books/items/contents.html?isbn=978-4-08-882782-7',
      summary: '漫画を描くことに打ち込む二人の少女を描いた読み切り。2021年に少年ジャンプ＋で公開され、2024年にアニメーション映画になった。'
    },
    fujimoto: {
      title: '藤本タツキ', type: '人物', year: '', creator: '漫画家',
      slug: 'fujimoto-tatsuki', order: 19, image: 'img/works/fujimoto-tatsuki.jpg',
      credit: '『藤本タツキ短編集 17-21』の表紙／© 藤本タツキ／集英社／出典 集英社',
      creditUrl: 'https://www.shueisha.co.jp/books/items/contents.html?isbn=978-4-08-882803-9',
      summary: '『チェンソーマン』『ルックバック』『ファイアパンチ』の漫画家。'
    },
    csm: {
      title: '藤本タツキ『チェンソーマン』', type: '漫画', year: '2018', creator: '藤本タツキ',
      slug: 'chainsaw-man', order: 20, image: 'img/works/chainsaw-man.jpg',
      credit: '© 藤本タツキ／集英社（第1巻の表紙）／出典 集英社',
      creditUrl: 'https://www.shueisha.co.jp/books/items/contents.html?isbn=978-4-08-881780-4',
      summary: '悪魔のポチタと一体になり、チェンソーの悪魔の力を得た少年デンジの物語。2018年に週刊少年ジャンプで連載が始まった。'
    },
    koreeda: {
      title: '是枝裕和', type: '人物', year: '1962', creator: '映画監督',
      slug: 'koreeda-hirokazu', order: 21, image: 'img/works/koreeda-hirokazu.jpg',
      credit: '撮影 Kevin Paul／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hirokazu_Kore-eda_-_The_Egyptian_Theatre.jpg',
      summary: 'テレビのドキュメンタリー演出から映画監督になった。『誰も知らない』『万引き家族』『海街diary』などを撮っている。'
    },
    daremo: {
      title: '是枝裕和『誰も知らない』', type: '映画', year: '2004', creator: '是枝裕和監督',
      slug: 'nobody-knows', order: 22, image: 'img/works/nobody-knows.jpg',
      credit: '© 2004「誰も知らない」製作委員会／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/1568/',
      summary: '母親に置き去りにされた四人のきょうだいの暮らしを描いた映画。長男を演じた柳楽優弥がカンヌ国際映画祭で最優秀男優賞を受けた。'
    },
    manbiki: {
      title: '是枝裕和『万引き家族』', type: '映画', year: '2018', creator: '是枝裕和監督',
      slug: 'shoplifters', order: 23, image: 'img/works/shoplifters.jpg',
      credit: '© 2018 フジテレビジョン ギャガ AOI Pro.／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/88449/',
      summary: '万引きで暮らしを補う一家と、彼らに拾われた少女を描いた映画。2018年のカンヌ国際映画祭でパルム・ドールを受けた。'
    },
    daiyame: {
      title: '芋焼酎『だいやめ DAIYAME』', type: '酒', year: '', creator: '濵田酒造（鹿児島）',
      slug: 'daiyame', order: 24, image: 'img/works/daiyame.jpg',
      credit: '© 濵田酒造／出典 濵田酒造「だいやめ」特設サイト',
      creditUrl: 'https://www.hamadasyuzou.co.jp/daiyame_brand/',
      summary: '鹿児島の芋焼酎。ライチを思わせる香りで知られる。名前は、一日の疲れを癒やす晩酌を表す鹿児島の言葉から。'
    },
    mehldau: {
      title: 'ブラッド・メルドー', type: '音楽', year: '1970', creator: 'ジャズ・ピアニスト',
      slug: 'brad-mehldau', order: 25, image: 'img/works/brad-mehldau.jpg',
      credit: '撮影 Harald Krichel／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Brad_Mehldau-9035.jpg',
      summary: 'アメリカのジャズ・ピアニスト。ピアノ・トリオでの演奏のほか、バッハやロックの曲を独自に解釈した録音でも知られる。'
    },
    gyoza: {
      title: '餃子酒場（勝どき店）', type: '店', year: '', creator: '東京・勝どき',
      slug: 'gyoza-sakaba-kachidoki', order: 26, image: 'img/works/gyoza-sakaba-kachidoki.jpg',
      credit: '羽根つき焼き餃子（撮影 Austin Keys）／CC BY-SA 2.0／Wikimedia Commons　※店舗の写真ではありません',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hane-tsuki_Yaki-gyoza_(%E6%AD%93%E8%BF%8E)_(2392524364).jpg',
      summary: '勝どき駅近くの、焼き餃子と酒の店。'
    },
    tetta: {
      title: 'ドメーヌ・テッタ', type: 'ワイナリー', year: '', creator: '岡山県新見市',
      slug: 'domaine-tetta', order: 27, image: 'img/works/domaine-tetta.jpg',
      credit: '出典 にいみ公式観光ホームページ（新見市）',
      creditUrl: 'https://www.city.niimi.okayama.jp/kanko/spot/spot_detail/index/201.html',
      summary: '岡山県新見市哲多町でぶどうを育て、ワインを造るワイナリー。名前は土地の名から。'
    },
    lumumba: {
      title: 'ラウル・ペック『ルムンバの叫び』', type: '映画', year: '2000', creator: 'ラウル・ペック監督',
      slug: 'lumumba', order: 28, image: 'img/works/lumumba.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/51466/',
      summary: 'コンゴ独立の指導者パトリス・ルムンバの、首相就任から殺害までを描いた映画。'
    },
    conrad: {
      title: 'ジョセフ・コンラッド', type: '人物', year: '1857', creator: '小説家（1857–1924）',
      slug: 'joseph-conrad', order: 29, image: 'img/works/joseph-conrad.jpg',
      credit: '撮影 George Charles Beresford／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Joseph_Conrad-remastered_to_black_and_white.png',
      summary: 'ポーランド生まれの英国の小説家。船乗りとして世界の海を渡ったのち、英語で『闇の奥』『ロード・ジム』などを書いた。'
    },
    hod: {
      title: 'ジョセフ・コンラッド『闇の奥』', type: '書籍', year: '1899', creator: 'ジョセフ・コンラッド',
      slug: 'heart-of-darkness', order: 30, image: 'img/works/heart-of-darkness.jpg',
      credit: '初出の「ブラックウッズ・マガジン」1899年2月号／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Blackwood%27s_Magazine_-_1899_cover.jpg',
      summary: '象牙交易の奥地へ向かう船乗りマーロウが、消息を絶った交易所の責任者クルツを探す物語。当時のコンゴ自由国が舞台とされる。'
    },
    apocalypse: {
      title: 'コッポラ『地獄の黙示録』', type: '映画', year: '1979', creator: 'フランシス・フォード・コッポラ監督',
      slug: 'apocalypse-now', order: 31, image: 'img/works/apocalypse-now.jpg',
      credit: '© 2019 ZOETROPE CORP. ALL RIGHTS RESERVED.／出典 映画.com（ファイナル・カット版）',
      creditUrl: 'https://eiga.com/movie/92262/',
      summary: 'ベトナム戦争のさなか、軍を離れて奥地に王国を築いたカーツ大佐の暗殺を命じられた大尉の旅。1979年のカンヌ国際映画祭でパルム・ドールを受けた。'
    },
    coppola: {
      title: 'フランシス・フォード・コッポラ', type: '人物', year: '1939', creator: '映画監督',
      slug: 'francis-ford-coppola', order: 32, image: 'img/works/francis-ford-coppola.jpg',
      credit: '撮影 Colleen Sturtevant／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lena_Herzog_Francis_Ford_Coppola_Wernder_Herzog_Venice_Film_Festival_(cropped).jpg',
      summary: '『ゴッドファーザー』『地獄の黙示録』の映画監督。'
    },
    adan: {
      title: 'アダン', type: '植物', year: '', creator: '奄美・沖縄の海辺の木',
      slug: 'adan', order: 33, image: 'img/works/adan.jpg',
      credit: '撮影 Anonymous Powered／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Pandanus_odoratissimus.jpg',
      summary: '奄美や沖縄の海辺に生えるタコノキ科の木。パイナップルに似た実をつける。田中一村が「アダンの海辺」に描いた。'
    },
    isson: {
      title: '田中一村', type: '人物', year: '1908', creator: '日本画家（1908–1977）',
      slug: 'tanaka-isson', order: 34, image: 'img/works/tanaka-isson.jpg',
      credit: '奄美市の田中一村終焉の家（撮影 Kireinakokoro）／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%A5%84%E7%BE%8E%E5%B8%82%E3%81%AE%E7%94%B0%E4%B8%AD%E4%B8%80%E6%9D%91%E3%81%AE%E4%BD%8F%E5%B1%85%E8%B7%A1.jpg',
      summary: '50歳で奄美大島に移り住み、亜熱帯の植物や鳥を描き続けた日本画家。中央の画壇から離れて暮らした。'
    },
    tsurunoyu: {
      title: '乳頭温泉郷「鶴の湯」', type: '宿', year: '', creator: '秋田県仙北市',
      slug: 'tsurunoyu', order: 35, image: 'img/works/tsurunoyu.jpg',
      credit: '撮影 Fumiaki Yoshimatsu／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tsurunoyu_Onsen_03.jpg',
      summary: '秋田県の乳頭温泉郷でもっとも古いとされる湯宿。茅葺き屋根の長屋と白濁の湯で知られる。'
    },
    tazawako: {
      title: '田沢湖', type: '場所', year: '', creator: '秋田県仙北市',
      slug: 'tazawako', order: 36, image: 'img/works/tazawako.jpg',
      credit: '田沢湖と漢槎宮（撮影 掬茶）／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lake_Tazawa_and_Kansa-g%C5%AB_20210213.jpg',
      summary: '秋田県仙北市の湖。水深は日本一で、湖畔には辰子の伝説が残る。'
    },
    iris: {
      title: '韓国ドラマ『アイリス』', type: 'ドラマ', year: '2009', creator: 'イ・ビョンホン主演',
      slug: 'iris', order: 37, image: 'img/works/iris.jpg',
      credit: '© 2009 TAEWON ENTERTAINMENT.（映画版『アイリス THE LAST』）／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/55869/',
      summary: '韓国の特殊工作員を主人公にしたアクション・ドラマ。秋田県でのロケが行われ、日本でも話題になった。'
    },
    pluribus: {
      title: 'ヴィンス・ギリガン『プルリブス』', type: 'ドラマ', year: '2025', creator: 'ヴィンス・ギリガン',
      slug: 'pluribus', order: 38, image: 'img/works/pluribus.jpg',
      credit: '© Apple／出典 Apple TV',
      creditUrl: 'https://tv.apple.com/jp/show/umc.cmc.37axgovs2yozlyh3c2cmwzlza',
      summary: '『ブレイキング・バッド』のヴィンス・ギリガンが手がけた Apple TV のドラマ。人々の心がひとつに溶け合っていく世界で、その輪に加われない数少ない人間の一人である女性を描く。'
    },
    tanqueray: {
      title: 'タンカレー No.10', type: '酒', year: '', creator: 'ジン（英国）',
      slug: 'tanqueray-no-ten', order: 39, image: 'img/works/tanqueray-no-ten.jpg',
      credit: '右が No. TEN（撮影 Chris Corwin）／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tanqueraybottles.jpg',
      summary: '英国のジン、タンカレーの上位銘柄。生の柑橘を使って蒸留されることで知られる。'
    },
    nurungji: {
      title: 'ヌルンジ（赤坂）', type: '店', year: '', creator: '東京・赤坂の韓国料理店',
      slug: 'nurungji', order: 40, image: 'img/works/nurungji.jpg',
      credit: '店名の由来の「ヌルンジ」（おこげ）（撮影 Hyeon-Jeong Suk）／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nurungji.jpg',
      summary: '東京・赤坂の韓国料理店。店名の「ヌルンジ」は韓国語で、釜の底にできるおこげのこと。'
    },
    reacher: {
      title: '『リーチャー 正義のアウトロー』', type: 'ドラマ', year: '2022', creator: 'リー・チャイルド原作',
      slug: 'reacher', order: 41, image: 'img/works/reacher.jpg',
      credit: '© Amazon／出典 Prime Video',
      creditUrl: 'https://www.primevideo.com/-/ja/detail/0RTZ57DQ6PBHH29UN5JS7U7CW4',
      summary: 'リー・チャイルドの小説シリーズを原作にしたドラマ。元軍人のジャック・リーチャーが、各地の事件に立ち向かう。'
    },
    br: {
      title: 'リドリー・スコット『ブレードランナー』', type: '映画', year: '1982', creator: 'リドリー・スコット監督',
      slug: 'blade-runner', order: 42, image: 'img/works/blade-runner.jpg',
      credit: '写真：Album／アフロ／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/26947/',
      summary: 'フィリップ・K・ディックの小説『アンドロイドは電気羊の夢を見るか？』を原作に、2019年のロサンゼルスで人造人間を追う男を描いた映画。'
    },
    br2049: {
      title: 'ヴィルヌーヴ『ブレードランナー 2049』', type: '映画', year: '2017', creator: 'ドゥニ・ヴィルヌーヴ監督',
      slug: 'blade-runner-2049', order: 43, image: 'img/works/blade-runner-2049.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/85393/',
      summary: '前作から30年後の2049年を舞台にした続編。'
    },
    br2099: {
      title: '『ブレードランナー 2099』', type: 'ドラマ', year: '', creator: 'リドリー・スコット製作総指揮',
      slug: 'blade-runner-2099', order: 44, image: 'img/works/blade-runner-2099.jpg',
      credit: '© Amazon／出典 Prime Video',
      creditUrl: 'https://www.primevideo.com/-/ja/detail/0LB7N1ZYZ2AFOEXO5IJ1YUWQVF',
      summary: '2049年からさらに50年後を舞台にしたドラマ・シリーズ。ミシェル・ヨーとハンター・シェイファーが主演し、2026年11月25日から Prime Video で配信される。'
    },
    brazil: {
      title: 'テリー・ギリアム『未来世紀ブラジル』', type: '映画', year: '1985', creator: 'テリー・ギリアム監督',
      slug: 'brazil', order: 52, image: 'img/works/brazil.jpg',
      credit: '© 20th Century Studios／出典 Apple TV',
      creditUrl: 'https://tv.apple.com/jp/movie/umc.cmc.25tn9231aa7mzrvk4y5ssijqj',
      summary: '書類と管理に覆われた近未来の社会で、夢に逃げ込む役人を描いた映画。'
    },
    depp: {
      title: 'ジョニー・デップ', type: '人物', year: '1963', creator: '俳優',
      slug: 'johnny-depp', order: 46, image: 'img/works/johnny-depp.jpg',
      credit: '撮影 Harald Krichel／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Johnny_Depp_2020.jpg',
      summary: 'アメリカの俳優。ティム・バートン監督作に数多く出演し、テリー・ギリアムの作品にも出演した。『MINAMATA』では主演とともに製作にも加わった。'
    },
    minamata: {
      title: '『MINAMATA』', type: '映画', year: '2020', creator: 'アンドリュー・レヴィタス監督',
      slug: 'minamata', order: 47, image: 'img/works/minamata.jpg',
      credit: '© 2020 MINAMATA FILM, LLC © Larry Horricks／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/94900/',
      summary: '水俣病を世界に伝えた写真家W・ユージン・スミスと、アイリーン・美緒子・スミスの水俣での日々を描いた映画。音楽は坂本龍一。'
    },
    smith: {
      title: 'W・ユージン・スミス', type: '人物', year: '1918', creator: '写真家（1918–1978）',
      slug: 'w-eugene-smith', order: 48, image: 'img/works/w-eugene-smith.jpg',
      credit: 'ユージン・スミスとアイリーン（1974、撮影 Consuelo Kanaga）／ブルックリン美術館・No known restrictions／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Consuelo_Kanaga_(American,_1894-1978)._W._Eugene_Smith_and_Aileen,_1974_(borderless).jpg',
      summary: 'アメリカの写真家。「ライフ」誌のフォトエッセイで知られ、1970年代には熊本県水俣に移り住んで水俣病を撮った。'
    },
    historie: {
      title: '岩明均『ヒストリエ』', type: '漫画', year: '2003', creator: '岩明均',
      slug: 'historie', order: 49, image: 'img/works/historie.jpg',
      credit: '© 岩明均／講談社（第1巻の表紙）／出典 講談社',
      creditUrl: 'https://www.kodansha.co.jp/comic/products/0000030267',
      summary: 'アレクサンドロス大王の書記官エウメネスの生涯を描く歴史漫画。'
    },
    kiseiju: {
      title: '岩明均『寄生獣』', type: '漫画', year: '1989', creator: '岩明均',
      slug: 'parasyte', order: 50, image: 'img/works/parasyte.jpg',
      credit: '© 岩明均／講談社（第1巻の表紙）／出典 講談社',
      creditUrl: 'https://www.kodansha.co.jp/comic/products/0000029944',
      summary: '人間に寄生する生物が現れた世界で、右手に寄生された高校生・泉新一と「ミギー」の共生を描いた漫画。'
    },
    iwaaki: {
      title: '岩明均', type: '人物', year: '1960', creator: '漫画家',
      slug: 'iwaaki-hitoshi', order: 51, image: 'img/works/iwaaki-hitoshi.jpg',
      credit: '岩明均の短編集『新装版 骨の音』の表紙／© 岩明均／講談社／出典 講談社',
      creditUrl: 'https://www.kodansha.co.jp/comic/products/0000032031',
      summary: '『寄生獣』『ヒストリエ』の漫画家。'
    },

    /* ---- 100 タイトル版で増えた 49 作品（先生の一覧の 45・53〜100） ---- */
    androids: {
      title: 'フィリップ・K・ディック『アンドロイドは電気羊の夢を見るか？』', type: '書籍', year: '1968', creator: 'フィリップ・K・ディック',
      slug: 'do-androids-dream', order: 45, image: 'img/works/do-androids-dream.jpg',
      credit: 'ハヤカワ文庫SF の表紙／© 早川書房／出典 早川書房',
      creditUrl: 'https://www.hayakawa-online.co.jp/shop/g/g0000010229/',
      summary: '核戦争のあとの地球で、火星から逃げてきたアンドロイドを追う賞金稼ぎリック・デッカードの物語。映画『ブレードランナー』の原作。'
    },
    zero: {
      title: 'テリー・ギリアム『ゼロの未来』', type: '映画', year: '2013', creator: 'テリー・ギリアム監督',
      slug: 'the-zero-theorem', order: 53, image: 'img/works/the-zero-theorem.jpg',
      credit: '場面写真／© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/81428/',
      summary: '巨大企業の管理のもとで、「ゼロの定理」の証明に取り組まされる孤独なプログラマーを描いた映画。主演はクリストフ・ヴァルツ。'
    },
    gilliam: {
      title: 'テリー・ギリアム', type: '人物', year: '1940', creator: '映画監督・モンティ・パイソン',
      slug: 'terry-gilliam', order: 54, image: 'img/works/terry-gilliam.jpg',
      credit: '撮影 Towpilot／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Terry_Gilliam_01.jpg',
      summary: 'アメリカ生まれで、英国を拠点にする映画監督。モンティ・パイソンのアニメーションを手がけ、『未来世紀ブラジル』『12モンキーズ』『ゼロの未来』を撮った。'
    },
    foundation: {
      title: 'アイザック・アシモフ『ファウンデーション』', type: '書籍', year: '1951', creator: 'アイザック・アシモフ',
      slug: 'foundation', order: 55, image: 'img/works/foundation.jpg',
      credit: 'Apple TV+ のドラマ版／© Apple／出典 Apple TV',
      creditUrl: 'https://tv.apple.com/jp/show/umc.cmc.5983fipzqbicvrve6jdfep4x3',
      summary: '銀河帝国の崩壊を「心理歴史学」で予見した数学者ハリ・セルダンが、来るべき暗黒時代を短くするための計画を立てる。2021年から Apple TV+ でドラマになった。'
    },
    asimov: {
      title: 'アイザック・アシモフ', type: '人物', year: '1920', creator: 'SF作家・生化学者（1920–1992）',
      slug: 'isaac-asimov', order: 56, image: 'img/works/isaac-asimov.jpg',
      credit: '撮影 Phillip Leonian（New York World-Telegram & Sun）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Isaac.Asimov01.jpg',
      summary: '『われはロボット』『ファウンデーション』のSF作家。ロボットが守るべき「ロボット工学三原則」を考えた。'
    },
    youssou: {
      title: 'ユッスー・ンドゥール', type: '人物', year: '1959', creator: 'セネガルの歌手',
      slug: 'youssou-ndour', order: 57, image: 'img/works/youssou-ndour.jpg',
      credit: '撮影 Marc Ras／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Youssou_N%27Dour.jpg',
      summary: 'セネガルの歌手。ンバラと呼ばれる音楽を世界に広めた。ピーター・ガブリエルとの共演でも知られる。'
    },
    gabriel: {
      title: 'ピーター・ガブリエル', type: '人物', year: '1950', creator: '英国のミュージシャン',
      slug: 'peter-gabriel', order: 58, image: 'img/works/peter-gabriel.jpg',
      credit: '撮影 Joi／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Peter_Gabriel_(3)_(cropped).jpg',
      summary: 'ジェネシスのボーカルを経てソロへ。「スレッジハンマー」のほか、世界の音楽を紹介するレーベル「リアル・ワールド」と音楽祭 WOMAD を立ち上げた。'
    },
    bowie: {
      title: 'デヴィッド・ボウイ', type: '人物', year: '1947', creator: '英国のミュージシャン・俳優（1947–2016）',
      slug: 'david-bowie', order: 59, image: 'img/works/david-bowie.jpg',
      credit: 'RCA Records の宣材写真（1979）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:David_Bowie_Lodger_(1979_RCA_publicity_photo_01).jpg',
      summary: '「スペイス・オディティ」「ヒーローズ」の音楽家。俳優としても、大島渚監督『戦場のメリークリスマス』でセリアズ少佐を演じた。'
    },
    maddrive: {
      title: '映画『マッド・ドライヴ』（原題 Kill Your Friends）', type: '映画', year: '2015', creator: 'オーウェン・ハリス監督（原作 ジョン・ニヴン）',
      slug: 'kill-your-friends', order: 60, image: 'img/works/kill-your-friends.jpg',
      credit: '© 権利者／出典 Apple TV',
      creditUrl: 'https://tv.apple.com/jp/movie/umc.cmc.5g3ynshjb0wd3oa3qrcktp7t9',
      summary: '1990年代、ブリットポップ全盛の英国の音楽業界で、成り上がるために道を踏み外していくレコード会社の男を描いたブラックコメディ。主演はニコラス・ホルト。'
    },
    sundemo: {
      title: 'フリーダ・サンデモ', type: '音楽', year: '', creator: 'スウェーデンのシンガーソングライター',
      slug: 'frida-sundemo', order: 61, image: 'img/works/frida-sundemo.jpg',
      credit: 'アルバム『Flashbacks & Futures』（2017）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/us/album/flashbacks-futures/1273236455',
      summary: 'スウェーデンのシンガーソングライター。オルタナティブ・ポップの歌い手として紹介され、映画『マッド・ドライヴ』で映画デビューを果たした。'
    },
    kishimi: {
      title: '鷲田清一『時代のきしみ——〈わたし〉と国家のあいだ』', type: '書籍', year: '2002', creator: '鷲田清一',
      slug: 'jidai-no-kishimi', order: 62, image: 'img/works/jidai-no-kishimi.jpg',
      credit: '表紙／© 鷲田清一／出典 版元ドットコム',
      creditUrl: 'https://www.hanmoto.com/bd/isbn/9784484022055',
      summary: '法律や制度、習俗や縁といった「生の背景」が、個人の存在をどう編み上げているのかを考える哲学エッセイ集。'
    },
    washida: {
      title: '鷲田清一', type: '人物', year: '1949', creator: '哲学者',
      slug: 'washida-kiyokazu', order: 63, image: 'img/works/washida-kiyokazu.jpg',
      credit: '著書『モードの迷宮』（ちくま学芸文庫）の表紙／© 筑摩書房／出典 版元ドットコム',
      creditUrl: 'https://www.hanmoto.com/bd/isbn/9784480082442',
      summary: '京都生まれの哲学者。大阪大学総長をつとめた。『モードの迷宮』『「聴く」ことの力』など、ファッションや身体、ケアを哲学の主題にしてきた。'
    },
    interstellar: {
      title: 'クリストファー・ノーラン『インターステラー』', type: '映画', year: '2014', creator: 'クリストファー・ノーラン監督',
      slug: 'interstellar', order: 64, image: 'img/works/interstellar.jpg',
      credit: '© 2014 Warner Bros. Entertainment, Inc. and Paramount Pictures.／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/78321/',
      summary: '砂嵐と作物の枯死に追い詰められた近未来の地球から、人類の移住先を探して宇宙へ向かう元宇宙飛行士と、地球に残された娘の物語。'
    },
    nolan: {
      title: 'クリストファー・ノーラン', type: '人物', year: '1970', creator: '映画監督',
      slug: 'christopher-nolan', order: 65, image: 'img/works/christopher-nolan.jpg',
      credit: '撮影 Richard Goldschmidt／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Christopher_Nolan,_London,_2013.jpg',
      summary: 'ロンドン生まれの映画監督。『ダークナイト』『インセプション』『インターステラー』『ダンケルク』『オッペンハイマー』。'
    },
    grapes: {
      title: 'ジョン・スタインベック『怒りの葡萄』', type: '書籍', year: '1939', creator: 'ジョン・スタインベック',
      slug: 'the-grapes-of-wrath', order: 66, image: 'img/works/the-grapes-of-wrath.jpg',
      credit: 'ドロシア・ラング「移民の母」（1936）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lange-MigrantMother02.jpg',
      summary: '干ばつと砂嵐、そして差し押さえで土地を追われたオクラホマの農民ジョード一家が、仕事を求めてカリフォルニアへ向かう。ピューリッツァー賞を受けた。'
    },
    wotw: {
      title: 'H・G・ウェルズ『宇宙戦争』', type: '書籍', year: '1898', creator: 'H・G・ウェルズ',
      slug: 'the-war-of-the-worlds', order: 67, image: 'img/works/the-war-of-the-worlds.jpg',
      credit: 'アルヴィム・コヘアの挿絵版（1906）のポスター／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:The_War_of_the_Worlds_-_poster_by_Henrique_Alvim_Corr%C3%AAa,_original_graphic.jpg',
      summary: '火星人がロンドン近郊に降り立ち、当時最大の植民地帝国だった英国に襲いかかる。侵略SFの古典。'
    },
    wotwfilm: {
      title: 'スピルバーグ『宇宙戦争』', type: '映画', year: '2005', creator: 'スティーヴン・スピルバーグ監督',
      slug: 'war-of-the-worlds-2005', order: 68, image: 'img/works/war-of-the-worlds-2005.jpg',
      credit: 'TM & © 2005 DreamWorks L.L.C. © 2005 Paramount Pictures.／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/1217/',
      summary: 'ウェルズの小説を現代のアメリカに移し、別れた妻のもとで暮らす子どもたちを連れて逃げる父親をトム・クルーズが演じた。'
    },
    bb: {
      title: 'ドラマ『ブレイキング・バッド』', type: 'ドラマ', year: '2008', creator: 'ヴィンス・ギリガン',
      slug: 'breaking-bad', order: 69, image: 'img/works/breaking-bad.jpg',
      credit: '© 権利者／出典 Apple TV',
      creditUrl: 'https://tv.apple.com/jp/show/umc.cmc.1v90fu25sgywa1e14jwnrt9uc',
      summary: '余命を告げられた高校の化学教師ウォルター・ホワイトが、家族のために麻薬の製造に手を染め、やがて裏社会の大物になっていく。'
    },
    bcs: {
      title: 'ドラマ『ベター・コール・ソウル』', type: 'ドラマ', year: '2015', creator: 'ヴィンス・ギリガン／ピーター・グールド',
      slug: 'better-call-saul', order: 70, image: 'img/works/better-call-saul.jpg',
      credit: '© 権利者／出典 Apple TV',
      creditUrl: 'https://tv.apple.com/jp/show/umc.cmc.z783dda5nkr23g1jj2kn8x22',
      summary: '『ブレイキング・バッド』の悪徳弁護士ソウル・グッドマンが、まだジミー・マッギルという名だった頃からを描くスピンオフ。'
    },
    hommeless: {
      title: '映画『ホームレス ニューヨークと寝た男』', type: '映画', year: '2014', creator: 'トーマス・ヴィルテンゾーン監督',
      slug: 'homme-less', order: 71, image: 'img/works/homme-less.jpg',
      credit: '© 2014 Schatzi Productions/Filmhaus Films.／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/85785/',
      summary: 'ファッション写真家で元モデルのマーク・レイは、マンハッタンのアパートの屋上で寝袋にくるまって暮らしていた。その日々を追ったドキュメンタリー。'
    },
    happy: {
      title: 'ファレル・ウィリアムス「HAPPY」', type: '音楽', year: '2013', creator: 'ファレル・ウィリアムス',
      slug: 'happy-pharrell', order: 72, image: 'img/works/happy-pharrell.jpg',
      credit: '「HAPPY」を収めたアルバム『G I R L』（2014）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/g-i-r-l/863835302',
      summary: '映画『怪盗グルーのミニオン危機一発』のために書かれた曲。24時間ぶんのミュージックビデオがロサンゼルスで撮影され、のちに世界各地で人々が踊る動画が投稿された。'
    },
    tengokufilm: {
      title: '大林宣彦『天国にいちばん近い島』', type: '映画', year: '1984', creator: '大林宣彦監督',
      slug: 'tengoku-film', order: 73, image: 'img/works/tengoku-film.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/37981/',
      summary: '亡き父から聞いた「天国にいちばん近い島」を探して、ニューカレドニアへ旅立つ少女の物語。主演は原田知世。'
    },
    tengokubook: {
      title: '森村桂『天国にいちばん近い島』', type: '書籍', year: '1966', creator: '森村桂',
      slug: 'tengoku-book', order: 74, image: 'img/works/tengoku-book.jpg',
      credit: '角川文庫の表紙／© KADOKAWA／出典 BOOK☆WALKER',
      creditUrl: 'https://bookwalker.jp/de60a2f677-3424-46e7-8e98-e744d0acc571/',
      summary: '1964年、ひとりでニューカレドニアへ旅立った著者の旅行記。ベストセラーになった。'
    },
    rebellion: {
      title: '映画『裏切りの戦場 葬られた誓い』', type: '映画', year: '2011', creator: 'マチュー・カソヴィッツ監督',
      slug: 'rebellion-ordre-et-morale', order: 75, image: 'img/works/rebellion-ordre-et-morale.jpg',
      credit: '場面写真／© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/77285/',
      summary: '1988年、フランス領ニューカレドニアのウベア島で起きた人質事件を、交渉にあたった国家憲兵隊の特殊部隊の隊長の視点から描いた。'
    },
    harada: {
      title: '原田知世', type: '人物', year: '1967', creator: '俳優・歌手',
      slug: 'harada-tomoyo', order: 76, image: 'img/works/harada-tomoyo.jpg',
      credit: 'アルバム『music & me』（2007）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/music-me/266792664',
      summary: '1983年、大林宣彦監督『時をかける少女』で映画に主演。大林監督の『天国にいちばん近い島』にも主演し、歌手としても活動を続けている。'
    },
    planets: {
      title: 'ホルスト『惑星』', type: '音楽', year: '1918', creator: 'グスターヴ・ホルスト',
      slug: 'the-planets', order: 77, image: 'img/works/the-planets.jpg',
      credit: '作曲者ホルスト（撮影 Herbert Lambert）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gustav_Holst.jpg',
      summary: '火星・金星・水星・木星・土星・天王星・海王星の七つの楽章からなる管弦楽組曲。「木星」の旋律は、のちに英国の愛国歌「我は汝に誓う、我が祖国よ」になった。'
    },
    n1984: {
      title: 'ジョージ・オーウェル『1984年』', type: '書籍', year: '1949', creator: 'ジョージ・オーウェル',
      slug: 'nineteen-eighty-four', order: 78, image: 'img/works/nineteen-eighty-four.jpg',
      credit: 'ハヤカワepi文庫［新訳版］の表紙／© 早川書房／出典 早川書房',
      creditUrl: 'https://www.hayakawa-online.co.jp/shop/g/g0000310053/',
      summary: '「ビッグ・ブラザー」がすべてを監視する全体主義国家オセアニアで、真理省に勤めるウィンストンが体制に疑いを抱く。'
    },
    elephant: {
      title: 'ジョージ・オーウェル『象を撃つ』', type: '書籍', year: '1936', creator: 'ジョージ・オーウェル',
      slug: 'shooting-an-elephant', order: 79, image: 'img/works/shooting-an-elephant.jpg',
      credit: '著者ジョージ・オーウェル／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:George_Orwell_press_photo.jpg',
      summary: '英領ビルマの警官である語り手「私」が、暴れた象を、群衆の前で「撃たねばならなくなった」ことを書いたエッセイ。作者自身の体験に基づくとされる。'
    },
    yasuhiko: {
      title: '安彦良和', type: '人物', year: '1947', creator: '漫画家・アニメーター',
      slug: 'yasuhiko-yoshikazu', order: 80, image: 'img/works/yasuhiko-yoshikazu.jpg',
      credit: '撮影 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yasuhiko_Yoshikazu_%22The_World_of_Gundam%22_at_Opening_Ceremony_of_the_28th_Tokyo_International_Film_Festival_(22442053681)_(cropped).jpg',
      summary: 'テレビアニメ『機動戦士ガンダム』のキャラクターデザインと作画監督をつとめた。漫画家として『虹色のトロツキー』など、歴史を題材にした作品を描く。'
    },
    origin: {
      title: '安彦良和『機動戦士ガンダム THE ORIGIN』', type: '漫画', year: '2001', creator: '安彦良和',
      slug: 'gundam-the-origin', order: 81, image: 'img/works/gundam-the-origin.jpg',
      credit: '第1巻の表紙／© 安彦良和・創通・サンライズ／KADOKAWA／出典 BOOK☆WALKER',
      creditUrl: 'https://bookwalker.jp/dec9dcfab5-7c56-4c1a-8a73-f1e47bc33bbd/',
      summary: 'テレビアニメ『機動戦士ガンダム』の物語を、安彦良和が自らの手で描き直した漫画。シャアとセイラの少年時代も描かれる。'
    },
    trotsky: {
      title: '安彦良和『虹色のトロツキー』', type: '漫画', year: '1990', creator: '安彦良和',
      slug: 'niji-iro-no-trotsky', order: 82, image: 'img/works/niji-iro-no-trotsky.jpg',
      credit: '第1巻の表紙／© 安彦良和／潮出版社／出典 BOOK☆WALKER',
      creditUrl: 'https://bookwalker.jp/de35478e47-5c3d-45e2-87cf-64f6a0a6867d/',
      summary: '1938年の満州。日本人とモンゴル人の血を引く青年ウムボルトが、建国大学に送り込まれ、トロツキーをめぐる謀略に巻き込まれていく。'
    },
    sobagome: {
      title: '徳島県「そば米汁」', type: '料理', year: '', creator: '徳島県・祖谷',
      slug: 'sobagome-jiru', order: 83, image: 'img/works/sobagome-jiru.jpg',
      credit: '同じ祖谷のそば料理「祖谷そば」（撮影 Totti）／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Iya_Soba.jpg',
      summary: '塩ゆでして乾かしたそばの実（そば米）を、鶏肉や野菜と煮込む、徳島県祖谷地方の郷土料理。'
    },
    grechka: {
      title: 'ロシア「そばの実（グレーチカ）」', type: '料理', year: '', creator: 'ロシア・東欧',
      slug: 'grechka', order: 84, image: 'img/works/grechka.jpg',
      credit: '撮影 KabanDanish／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Buckwheat_porridge_in_medvedkovo.jpg',
      summary: 'ロシアで粥（カーシャ）にして食べられる、そばの実。ロシア語ではグレーチカと呼ぶ。'
    },
    minakata: {
      title: '南方熊楠', type: '人物', year: '1867', creator: '博物学者（1867–1941）',
      slug: 'minakata-kumagusu', order: 85, image: 'img/works/minakata-kumagusu.jpg',
      credit: 'Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Minakata-Kumagusu.jpg',
      summary: '和歌山生まれの博物学者。粘菌の研究で知られ、若い頃はロンドンの大英博物館に通って学んだ。'
    },
    mandala: {
      title: '南方曼荼羅', type: '思想', year: '1903', creator: '南方熊楠',
      slug: 'minakata-mandala', order: 86, image: 'img/works/minakata-mandala.jpg',
      credit: '南方熊楠が土宜法龍への書簡（1903）に描いた図／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%8D%97%E6%96%B9%E3%83%9E%E3%83%B3%E3%83%80%E3%83%A92.jpg',
      summary: '南方熊楠が、世界の因果関係が交錯し連鎖するさまを一枚の図に描いたもの。真言宗の僧・土宜法龍への手紙に記された。'
    },
    letters: {
      title: '『南方熊楠 土宜法竜 往復書簡』', type: '書籍', year: '1990', creator: '南方熊楠・土宜法龍',
      slug: 'minakata-toki-letters', order: 87, image: 'img/works/minakata-toki-letters.jpg',
      credit: '南方熊楠の書簡に描かれた図／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%8D%97%E6%96%B9%E3%83%9E%E3%83%B3%E3%83%80%E3%83%A91.jpg',
      summary: 'ロンドンで出会った南方熊楠と、真言宗の僧・土宜法龍が交わした手紙をまとめたもの。二人は仏教と科学をめぐって長い議論を交わした。'
    },
    gibson: {
      title: 'ジェームズ・J・ギブソン', type: '人物', year: '1904', creator: '知覚心理学者（1904–1979）',
      slug: 'james-j-gibson', order: 88, image: 'img/works/james-j-gibson.jpg',
      credit: '訳書『生態学的知覚システム』（東京大学出版会）の表紙／© 東京大学出版会／出典 版元ドットコム',
      creditUrl: 'https://www.hanmoto.com/bd/isbn/9784130111300',
      summary: 'アメリカの知覚心理学者。環境が動物に差し出す行為の可能性を「アフォーダンス」と名づけた。'
    },
    affordance: {
      title: 'アフォーダンス', type: '思想', year: '1979', creator: 'ジェームズ・J・ギブソン',
      slug: 'affordance', order: 89, image: 'img/works/affordance.jpg',
      credit: '「おす」の貼り紙があるドア（撮影 Ishikawa Ken）／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E3%81%8A%E3%81%99_(3971189153).jpg',
      summary: '環境が動物に与える、行為の可能性。椅子は「座る」ことを、取っ手は「つかむ」ことをアフォードする。ギブソンの造語。'
    },
    egan: {
      title: 'グレッグ・イーガン', type: '人物', year: '1961', creator: 'SF作家',
      slug: 'greg-egan', order: 90, image: 'img/works/greg-egan.jpg',
      credit: '代表作『順列都市』（ハヤカワ文庫SF）の表紙／© 早川書房／出典 早川書房',
      creditUrl: 'https://www.hayakawa-online.co.jp/shop/g/g0000011289/',
      summary: 'オーストラリアのSF作家。『順列都市』『ディアスポラ』など、意識や自己を数学と物理から問い直すハードSFで知られる。'
    },
    fuller: {
      title: 'バックミンスター・フラー', type: '人物', year: '1895', creator: '思想家・建築家（1895–1983）',
      slug: 'buckminster-fuller', order: 91, image: 'img/works/buckminster-fuller.jpg',
      credit: 'Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:R._Buckminster_Fuller_1972_(cropped).jpg',
      summary: 'ジオデシック・ドームで知られるアメリカの思想家・建築家。「宇宙船地球号」という言葉を広めた。'
    },
    spaceship: {
      title: 'バックミンスター・フラー『宇宙船地球号 操縦マニュアル』', type: '書籍', year: '1969', creator: 'バックミンスター・フラー',
      slug: 'spaceship-earth', order: 92, image: 'img/works/spaceship-earth.jpg',
      credit: 'ブルー・マーブル（1972）（撮影 NASA／アポロ17号の乗組員）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg',
      summary: '地球を、限られた資源で航行する一隻の宇宙船にたとえ、人類はその操縦のしかたを学ばねばならないと説いた。'
    },
    outsider: {
      title: 'コリン・ウィルソン『アウトサイダー』', type: '書籍', year: '1956', creator: 'コリン・ウィルソン',
      slug: 'the-outsider', order: 93, image: 'img/works/the-outsider.jpg',
      credit: '中公文庫の表紙（写真は著者）／© 中央公論新社／出典 版元ドットコム',
      creditUrl: 'https://www.hanmoto.com/bd/isbn/9784122057388',
      summary: '社会の中に居場所を見いだせない人間＝アウトサイダーを、カミュ、ドストエフスキー、ゴッホらの作品と生涯からたどった評論。20代半ばのデビュー作がベストセラーになった。'
    },
    wilson: {
      title: 'コリン・ウィルソン', type: '人物', year: '1931', creator: '作家・評論家（1931–2013）',
      slug: 'colin-wilson', order: 94, image: 'img/works/colin-wilson.jpg',
      credit: '撮影 Tom Ordelman／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Colin_Wilson.jpg',
      summary: '英国の作家・評論家。『アウトサイダー』でデビューし、犯罪やオカルトまで、幅広い主題を書いた。'
    },
    kpax: {
      title: '『光の旅人 K-PAX』', type: '映画', year: '2001', creator: 'イアン・ソフトリー監督',
      slug: 'k-pax', order: 95, image: 'img/works/k-pax.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/1487/',
      summary: '「K-PAX という星から来た」と語る男プロートと、彼を診る精神科医の物語。ケヴィン・スペイシーとジェフ・ブリッジスが演じた。'
    },
    heidegger: {
      title: 'マルティン・ハイデッガー', type: '人物', year: '1889', creator: '哲学者（1889–1976）',
      slug: 'martin-heidegger', order: 96, image: 'img/works/martin-heidegger.jpg',
      credit: '撮影 Willy Pragher／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Heidegger_2_(1960).jpg',
      summary: 'ドイツの哲学者。『存在と時間』で、人間を、世界の中にすでに投げ込まれて生きている存在として捉え直した。'
    },
    arendt: {
      title: 'ハンナ・アーレント', type: '人物', year: '1906', creator: '政治哲学者（1906–1975）',
      slug: 'hannah-arendt', order: 97, image: 'img/works/hannah-arendt.jpg',
      credit: '撮影 Barbara Niggl Radloff／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hannah_Arendt_auf_dem_1._Kulturkritikerkongress,_Barbara_Niggl_Radloff,_FM-2019-1-5-9-16_(cropped).jpg',
      summary: 'ドイツ生まれの政治哲学者。ナチスを逃れて米国に渡り、『全体主義の起原』『人間の条件』、アイヒマン裁判の報告で「悪の凡庸さ」を論じた。'
    },
    think: {
      title: 'アップル「Think Different」', type: '広告', year: '1997', creator: 'アップル',
      slug: 'think-different', order: 98, image: 'img/works/think-different.jpg',
      credit: 'アップルの広告ポスター／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Apple_%27Think_Different%27_Poster_-_Theodore_Roosevelt.jpg',
      summary: '1997年にアップルが始めた広告キャンペーン。アインシュタイン、ガンディー、ピカソら、世界を変えた「クレイジーな人たち」への賛辞を掲げた。'
    },
    seed: {
      title: 'ヴァン・デル・ポスト『影の獄にて』', type: '書籍', year: '1963', creator: 'ローレンス・ヴァン・デル・ポスト',
      slug: 'the-seed-and-the-sower', order: 99, image: 'img/works/the-seed-and-the-sower.jpg',
      credit: '新思索社・新装版の表紙／© 新思索社／出典 版元ドットコム',
      creditUrl: 'https://www.hanmoto.com/bd/isbn/9784783511939',
      summary: 'ジャワの日本軍捕虜収容所での体験をもとにした物語。映画『戦場のメリークリスマス』の原作。'
    },
    merryxmas: {
      title: '大島渚『戦場のメリークリスマス』', type: '映画', year: '1983', creator: '大島渚監督',
      slug: 'merry-christmas-mr-lawrence', order: 100, image: 'img/works/merry-christmas-mr-lawrence.jpg',
      credit: '© 大島渚プロダクション／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/17648/',
      summary: '1942年、ジャワの日本軍捕虜収容所。デヴィッド・ボウイ、坂本龍一、ビートたけし、トム・コンティが演じた。音楽は坂本龍一。'
    },

    /* ---- 125 タイトル版で増えた 25 作品（先生の一覧の 101〜125） ---- */
    uniqlock: {
      title: 'UNIQLOCK', type: 'CM', year: '2007', creator: 'ユニクロ',
      slug: 'uniqlock', order: 101, image: 'img/works/uniqlock.jpg',
      credit: '映像の一場面（season 6）／© ユニクロ／出典 YouTube',
      creditUrl: 'https://www.youtube.com/watch?v=f_TY3z4TsSc',
      summary: 'ユニクロのウェブ広告。音楽とダンスと時計を組み合わせ、時刻を刻み続けるブログパーツとして世界に広まった。'
    },
    downfall: {
      title: '映画『ヒトラー〜最期の12日間〜』', type: '映画・ドラマ', year: '2004', creator: 'オリヴァー・ヒルシュビーゲル監督',
      slug: 'downfall', order: 102, image: 'img/works/downfall.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/52585/',
      summary: 'ベルリン陥落直前、総統地下壕で過ごしたヒトラーの最期の日々を、秘書の証言などをもとに描いたドイツ映画。'
    },
    ganz: {
      title: 'ブルーノ・ガンツ', type: '人物', year: '', creator: '俳優（1941–2019）',
      slug: 'bruno-ganz', order: 103, image: 'img/works/bruno-ganz.jpg',
      credit: '東京ドイツ映画祭（2005）（撮影 Yasu）／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bruno_Ganz_DFF_Tokyo_2005.jpg',
      summary: 'スイス出身の俳優。『ベルリン・天使の詩』の天使ダミエル、『ヒトラー〜最期の12日間〜』のヒトラーを演じた。'
    },
    lambs: {
      title: '映画『羊たちの沈黙』', type: '映画・ドラマ', year: '1991', creator: 'ジョナサン・デミ監督',
      slug: 'the-silence-of-the-lambs', order: 104, image: 'img/works/the-silence-of-the-lambs.jpg',
      credit: '© 1991 Orion Pictures Corporation. All Rights Reserved.／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/25151/',
      summary: 'FBI訓練生クラリスが、収監中の精神科医ハンニバル・レクターの助言を得て連続殺人犯を追うサスペンス。アカデミー賞の主要5部門を受賞した。'
    },
    demme: {
      title: 'ジョナサン・デミ', type: '人物', year: '', creator: '映画監督（1944–2017）',
      slug: 'jonathan-demme', order: 105, image: 'img/works/jonathan-demme.jpg',
      credit: '撮影 Dan D\'Errico / Montclair Film Festival／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jonathan_Demme_(May_2015)_(cropped2).JPG',
      summary: 'アメリカの映画監督。『羊たちの沈黙』でアカデミー監督賞。『フィラデルフィア』や、トーキング・ヘッズのライブ映画『ストップ・メイキング・センス』も手がけた。'
    },
    hopkins: {
      title: 'アンソニー・ホプキンス', type: '人物', year: '', creator: '俳優（1937–）',
      slug: 'anthony-hopkins', order: 106, image: 'img/works/anthony-hopkins.jpg',
      credit: '撮影 Elena Torre／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Anthony_Hopkins_cropped_2009.jpg',
      summary: '英国ウェールズ出身の俳優。『羊たちの沈黙』のハンニバル・レクター役でアカデミー主演男優賞を受賞した。'
    },
    /* 前田先生 2026.10.22：「『ザ・バンカー』を登録して、『ベルリン・天使の詩』から外したい」。
       ホプキンスのヒトラーは、この作品を通して辿る（『ヒトラー〜最期の12日間〜』へ直接は結ばない）。
       2020年の同名の映画（Apple TV+）とは別の作品。安全に使える絵がまだないので、文字の札で立てる */
    bunker: {
      title: 'テレビ映画『ザ・バンカー』', type: '映画・ドラマ', year: '1981', creator: 'ジョージ・シェーファー監督（米 CBS）',
      slug: 'the-bunker-1981', order: 106.5, image: 'img/works/the-bunker-1981.jpg',
      credit: '舞台となった総統地下壕の跡／Bundesarchiv, Bild 183-M1204-319／CC BY-SA 3.0 DE／Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-M1204-319,_Berlin,_Reichskanzlei,_gesprengter_F%C3%BChrerbunker.jpg',
      summary: 'ベルリンの総統地下壕で過ごしたヒトラーの最後の日々を、ジェームズ・P・オドネルの著書をもとに描いたアメリカのテレビ映画。アンソニー・ホプキンスがヒトラーを演じ、エミー賞（主演男優賞）を受けた。'
    },
    foster: {
      title: 'ジョディ・フォスター', type: '人物', year: '', creator: '俳優・映画監督（1962–）',
      slug: 'jodie-foster', order: 107, image: 'img/works/jodie-foster.jpg',
      credit: '撮影 Franz Richter／CC BY-SA 2.5／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jodie_Foster.4785.jpg',
      summary: 'アメリカの俳優・映画監督。子役から活躍し、『羊たちの沈黙』のクラリス役で二度目のアカデミー主演女優賞を受賞した。'
    },
    wings: {
      title: '映画『ベルリン・天使の詩』', type: '映画・ドラマ', year: '1987', creator: 'ヴィム・ヴェンダース監督',
      slug: 'wings-of-desire', order: 108, image: 'img/works/wings-of-desire.jpg',
      credit: '場面写真／(C)Wim Wenders Stiftung – Argos Films／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/27461/',
      summary: '壁のあった時代のベルリンで、人々の心の声を聞き続けてきた天使が、人間になることを選ぶ物語。'
    },
    wenders: {
      title: 'ヴィム・ヴェンダース', type: '人物', year: '', creator: '映画監督（1945–）',
      slug: 'wim-wenders', order: 109, image: 'img/works/wim-wenders.jpg',
      credit: '撮影 Queryzo／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Wim_Wenders_Berlinale_2015.jpg',
      summary: 'ドイツの映画監督。『パリ、テキサス』『ベルリン・天使の詩』のほか、東京を舞台にした『PERFECT DAYS』も撮った。'
    },
    falk: {
      title: 'ピーター・フォーク', type: '人物', year: '', creator: '俳優（1927–2011）',
      slug: 'peter-falk', order: 110, image: 'img/works/peter-falk.jpg',
      credit: '『刑事コロンボ』の宣材写真（1973）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Peter_Falk_Colombo_1973.jpg',
      summary: 'アメリカの俳優。『刑事コロンボ』のコロンボ役で知られる。『ベルリン・天使の詩』には本人役で出演した。'
    },
    handke: {
      title: 'ペーター・ハントケ', type: '人物', year: '', creator: '作家（1942–）',
      slug: 'peter-handke', order: 111, image: 'img/works/peter-handke.jpg',
      credit: '撮影 Wild + Team Agentur／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Peter-handke_(cropped).jpg',
      summary: 'オーストリアの作家・劇作家。『ベルリン・天使の詩』の脚本に加わり、2019年にノーベル文学賞を受賞した。'
    },
    nobel: {
      title: 'ノーベル文学賞受賞者', type: '人物', year: '1901–', creator: 'スウェーデン・アカデミーが選ぶ',
      slug: 'nobel-literature-laureates', order: 112, image: 'img/works/nobel-literature-laureates.jpg',
      credit: 'ガルシア＝マルケスのノーベル文学賞のメダルと賞状（コロンビア国立図書館）（撮影 Peter Angritt）／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Biblioteca_Nacional_-_Nobel_Prize_for_Literature_-_Gabriel_Garcia_Marquez.jpg',
      summary: '1901年から続くノーベル文学賞を受けた作家たち。'
    },
    cats: {
      title: 'ミュージカル『キャッツ』', type: 'ミュージカル', year: '1981', creator: 'アンドリュー・ロイド・ウェバー作曲',
      slug: 'cats', order: 113, image: 'img/works/cats.jpg',
      credit: 'オリジナル・ロンドン・キャスト盤（1981）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/cats-original-1981-london-cast/1843487732',
      summary: 'T・S・エリオットの詩集『Old Possum’s Book of Practical Cats』（1939）をもとにしたミュージカル。1981年にロンドンで初演された。'
    },
    eliot: {
      title: 'T・S・エリオット', type: '人物', year: '', creator: '詩人・批評家（1888–1965）',
      slug: 't-s-eliot', order: 114, image: 'img/works/t-s-eliot.jpg',
      credit: '1923年（撮影 Lady Ottoline Morrell）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:T.S._Eliot,_1923.JPG',
      summary: 'アメリカに生まれ、英国で活躍した詩人・批評家。『荒地』『うつろな人々』を書き、1948年にノーベル文学賞を受賞した。'
    },
    pound: {
      title: 'エズラ・パウンド', type: '人物', year: '', creator: '詩人（1885–1972）',
      slug: 'ezra-pound', order: 115, image: 'img/works/ezra-pound.jpg',
      credit: '1913年（撮影 Alvin Langdon Coburn）／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ezra_Pound_by_Alvin_Langdon_Coburn,_1913,_collotype_photograph,_from_the_National_Portrait_Gallery_-_NPG-NPG_78_14Pound-000001.jpg',
      summary: 'アメリカの詩人。モダニズムの詩を牽引し、エリオットの『荒地』の草稿に大胆に手を入れて仕上げを助けた。'
    },
    wasteland: {
      title: '長編詩『荒地』The Waste Land', type: '詩', year: '1922', creator: 'T・S・エリオット',
      slug: 'the-waste-land', order: 116, image: 'img/works/the-waste-land.jpg',
      credit: '『荒地』が初めて載った季刊誌「The Criterion」創刊号（1922年10月）／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:THE_CRITERION_PORTADA.jpg',
      summary: '「四月はいちばん残酷な月」で始まる長編詩。第一次世界大戦後のヨーロッパの荒廃を描いたと読まれてきた、モダニズム詩の代表作。'
    },
    hollow: {
      title: '『うつろな人々』The Hollow Men', type: '詩', year: '1925', creator: 'T・S・エリオット',
      slug: 'the-hollow-men', order: 117, image: 'img/works/the-hollow-men.jpg',
      credit: '題辞「A penny for the Old Guy」のガイ・フォークス人形（撮影 paddy patterson）／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:PennyForTheGuy.jpg',
      summary: '「世界の終わりはこうだ、爆発ではなく、すすり泣きで」と結ばれる詩。題辞にコンラッド『闇の奥』の一行を掲げる。'
    },
    lorenzo: {
      title: '映画「ロレンツォのオイル」', type: '映画・ドラマ', year: '1992', creator: 'ジョージ・ミラー監督',
      slug: 'lorenzos-oil', order: 118, image: 'img/works/lorenzos-oil.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/64836/',
      summary: '難病ALDと診断された息子を救うため、医学の素人である両親が治療法を探し続けた実話の映画化。'
    },
    ald: {
      title: '副腎白質ジストロフィー（ALD）', type: '病気', year: '', creator: '遺伝性の病気',
      slug: 'adrenoleukodystrophy', order: 119, image: 'img/works/adrenoleukodystrophy.jpg',
      credit: 'ALD の脳の MRI 画像（撮影 Frank Gaillard）／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Adrenoleukodystrophy.jpg',
      summary: '脳の白質と副腎が侵される遺伝性の病気。主に男の子に発症する。'
    },
    elmer: {
      title: '映画「エルマー・ガントリー」', type: '映画・ドラマ', year: '1960', creator: 'リチャード・ブルックス監督',
      slug: 'elmer-gantry', order: 120, image: 'img/works/elmer-gantry.jpg',
      credit: '主演バート・ランカスター（本作でアカデミー主演男優賞）の肖像（Nicholas Volpe 画）／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Burt_Lancaster_1960.jpg',
      summary: 'シンクレア・ルイスの小説をもとに、口のうまい男が信仰復興運動の伝道者として成り上がっていく姿を描いた映画。'
    },
    antiintel: {
      title: '反知性主義', type: '言葉', year: '', creator: '言葉',
      slug: 'anti-intellectualism', order: 121, image: 'img/works/anti-intellectualism.jpg',
      credit: 'ホーフスタッターが反知性主義の源流の一つとした信仰復興運動の集会（1852）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Religious_revival_meeting_at_Eastham,_Mass.,_1852-_Prayer_meeting_in_a_tent_LCCN2003654804.jpg',
      summary: '知性や知識人への反発・不信を表す言葉。ホーフスタッター『アメリカの反知性主義』（1963）は、この言葉をテーマにアメリカ社会の歴史を論じた。'
    },
    aibook: {
      title: 'アメリカの反知性主義', type: '書籍', year: '1963', creator: 'リチャード・ホーフスタッター（田村哲夫 訳）',
      slug: 'anti-intellectualism-in-american-life', order: 122, image: 'img/works/anti-intellectualism-in-american-life.jpg',
      credit: 'みすず書房版の表紙／© みすず書房／出典 みすず書房',
      creditUrl: 'https://www.msz.co.jp/book/detail/07066/',
      summary: 'アメリカ社会に根づく知性への反発を、宗教・政治・ビジネス・教育の歴史からたどった本。ピュリッツァー賞を受賞した。'
    },
    hofstadter: {
      title: 'リチャード・ホーフスタッター', type: '人物', year: '', creator: '歴史家（1916–1970）',
      slug: 'richard-hofstadter', order: 123, image: 'img/works/richard-hofstadter.jpg',
      credit: 'ホーフスタッターが教えたコロンビア大学の「アルマ・マーテル」像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Almamater.jpg',
      summary: 'アメリカの歴史家。コロンビア大学で教え、『アメリカの反知性主義』などで二度ピュリッツァー賞を受けた。'
    },
    crime: {
      title: '罪と罰', type: '書籍', year: '1866', creator: 'ドストエフスキー',
      slug: 'crime-and-punishment', order: 124, image: 'img/works/crime-and-punishment.jpg',
      credit: '初版本（1867）の表紙／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Cover_of_the_first_edition_of_Crime_and_Punishment.jpg',
      summary: '貧しい元学生ラスコーリニコフが、自分の理屈で老婆を殺し、罪の意識に追いつめられていく長編小説。'
    },
    dost: {
      title: 'ドストエフスキー', type: '人物', year: '', creator: '作家（1821–1881）',
      slug: 'fyodor-dostoevsky', order: 125, image: 'img/works/fyodor-dostoevsky.jpg',
      credit: 'ヴァシーリー・ペローフ画（1872）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Vasily_Perov_-_%D0%9F%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82_%D0%A4.%D0%9C.%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_-_Google_Art_Project.jpg',
      summary: 'ロシアの作家。『罪と罰』『カラマーゾフの兄弟』などで、人間の内面と信仰を深く描いた。'
    },
    lTitanicFilm: {
      title: 'ジェームズ・キャメロン『タイタニック』', type: '映画', year: '1997', creator: 'ジェームズ・キャメロン監督',
      slug: 'titanic-1997', order: 126, image: 'img/works/titanic-1997.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/46423/',
      summary: '沈んでいく客船を舞台に、身分の違う二人の恋を描いた映画。1997年公開。'
    },
    lTitanic: {
      title: 'タイタニック号', type: '船', year: '1912', creator: 'ホワイト・スター・ライン',
      slug: 'rms-titanic', order: 127, image: 'img/works/rms-titanic.jpg',
      credit: 'サウサンプトンを出るタイタニック号（1912年4月10日、撮影 F・G・O・スチュアート）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg',
      summary: '1912年4月、処女航海でサウサンプトンからニューヨークへ向かう途中、北大西洋で氷山に衝突して沈んだ客船。1,500人以上が亡くなった。'
    },
    lEt: {
      title: 'エンサイクロペディア・タイタニカ', type: 'ウェブサイト', year: '1996', creator: 'フィリップ・ハインド',
      slug: 'encyclopedia-titanica', order: 128, image: 'img/works/encyclopedia-titanica.jpg',
      credit: 'タイタニック号の二等船客の名簿（撮影 トリー准将）／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:List_of_2nd-class_passengers_on_TITANIC.jpg',
      summary: 'タイタニック号の乗客と乗員の一人ひとりにページを設けたウェブサイト。1996年9月に公開された。'
    },
    lMasabumi: {
      title: '細野正文', type: '人物', year: '1870', creator: '鉄道院副参事（1870–1939）',
      slug: 'hosono-masabumi', order: 129, image: 'img/works/hosono-masabumi.jpg',
      credit: '細野正文がタイタニック号の便箋に書いた手記（1912）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Masabumi_Hosono_titanic_diary.jpg',
      summary: 'タイタニック号に乗っていた日本人。ロシアの鉄道を視察した帰りに二等船室で乗り合わせ、10号ボートで生還した。'
    },
    lHaruomi: {
      title: '細野晴臣', type: '人物', year: '1947', creator: '音楽家（1947–）',
      slug: 'hosono-haruomi', order: 130, image: 'img/works/hosono-haruomi.jpg',
      credit: '第32回東京国際映画祭（2019）（撮影 Dick Thomas Johnson）／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hosono_Haruomi_from_%22No_Smoking%22_at_Opening_Ceremony_of_the_Tokyo_International_Film_Festival_2019_(49013189233).jpg',
      summary: 'はっぴいえんど、イエロー・マジック・オーケストラで活動した音楽家。歌謡曲や映画音楽も数多く手がけた。'
    },
    lYmo: {
      title: 'イエロー・マジック・オーケストラ', type: '音楽', year: '1978', creator: '細野晴臣・坂本龍一・高橋幸宏',
      slug: 'yellow-magic-orchestra', order: 131, image: 'img/works/yellow-magic-orchestra.jpg',
      credit: 'アルバム『ソリッド・ステイト・サヴァイヴァー』（1979）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/1537214897',
      summary: '1978年に結成された3人組。シンセサイザーとコンピューターを使った音楽で、海外でも聴かれた。'
    },
    lHappyend: {
      title: 'はっぴいえんど', type: '音楽', year: '1969', creator: '細野晴臣・大瀧詠一・松本隆・鈴木茂',
      slug: 'happy-end', order: 132, image: 'img/works/happy-end.jpg',
      credit: 'アルバム『風街ろまん』（1971）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/%E9%A2%A8%E8%A1%97%E3%82%8D%E3%81%BE%E3%82%93/1675259114',
      summary: '1969年に結成されたロックバンド。日本語でロックを歌い、1971年の『風街ろまん』は日本のロックの名盤に挙げられる。'
    },
    lSeiko: {
      title: '松田聖子', type: '人物', year: '1962', creator: '歌手（1962–）',
      slug: 'matsuda-seiko', order: 133, image: 'img/works/matsuda-seiko.jpg',
      credit: '「ガラスの林檎」を収めた『SEIKO STORY〜80\'s HITS COLLECTION〜』のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/seiko-story-80s-hits-collection/1536759774',
      summary: '1980年に歌手デビュー。「青い珊瑚礁」などのヒットで、80年代を代表するアイドルとなった。'
    },
    lSinking: {
      title: 'ギャビン・ブライヤーズ『タイタニック号の沈没』', type: '音楽', year: '1969', creator: 'ギャビン・ブライヤーズ作曲',
      slug: 'the-sinking-of-the-titanic', order: 134, image: 'img/works/the-sinking-of-the-titanic.jpg',
      credit: 'ギャビン・ブライヤーズ・アンサンブル盤（1994）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/bryars-the-sinking-of-the-titanic/1452257591',
      summary: '沈みゆく船で楽団が弾いていたという賛美歌をもとにした曲。1975年、ブライアン・イーノのオブスキュア・レーベルの第1作として録音された。'
    },
    lHell: {
      title: 'アンリ・バルビュス『地獄』', type: '書籍', year: '1908', creator: 'アンリ・バルビュス',
      slug: 'barbusse-l-enfer', order: 135, image: 'img/works/barbusse-l-enfer.jpg',
      credit: '1925年クレス社版の表紙／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Barbusse_-_L%E2%80%99Enfer.djvu',
      summary: 'パリの下宿の壁に穴を見つけた男が、隣の部屋の人々を覗き続ける小説。1908年刊。'
    },
    lWells: {
      title: 'H・G・ウェルズ', type: '人物', year: '1866', creator: '作家（1866–1946）',
      slug: 'h-g-wells', order: 136, image: 'img/works/h-g-wells.jpg',
      credit: '1922年以前の肖像写真／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_H._G._Wells.jpg',
      summary: '『タイム・マシン』『宇宙戦争』などで知られる英国の作家。短編「盲人の国」も書いた。'
    },
    lNausea: {
      title: 'サルトル『嘔吐』', type: '書籍', year: '1938', creator: 'ジャン＝ポール・サルトル',
      slug: 'la-nausee', order: 137, image: 'img/works/la-nausee.jpg',
      credit: '鈴木道彦訳『嘔吐 新訳』の表紙／© 人文書院／出典 版元ドットコム',
      creditUrl: 'https://www.hanmoto.com/bd/isbn/9784409130315',
      summary: '港町に住む男ロカンタンが、物がただそこに在ることに吐き気を覚えていく小説。1938年刊。'
    },
    lStranger: {
      title: 'カミュ『異邦人』', type: '書籍', year: '1942', creator: 'アルベール・カミュ',
      slug: 'l-etranger', order: 138, image: 'img/works/l-etranger.jpg',
      credit: 'ガリマール社版の表紙／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:L\'%C3%89tranger_(Albert_Camus).jpg',
      summary: '母の葬儀でも涙を見せなかった男ムルソーが、浜辺でアラブ人を撃ち、裁かれる小説。1942年刊。'
    },
    lNijinsky: {
      title: 'ヴァーツラフ・ニジンスキー', type: '人物', year: '1889', creator: 'バレエダンサー（1950年没）',
      slug: 'vaslav-nijinsky', order: 139, image: 'img/works/vaslav-nijinsky.jpg',
      credit: '『シェエラザード』のニジンスキー（1912年ごろ）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nijinsky_in_Scheherazade2.jpg',
      summary: 'バレエ・リュスで踊り、『牧神の午後』などを振り付けた。1919年に心を病んで舞台を離れ、その直前に手記を書いた。'
    },
    lVangogh: {
      title: 'フィンセント・ファン・ゴッホ', type: '人物', year: '1853', creator: '画家（1853–1890）',
      slug: 'vincent-van-gogh', order: 140, image: 'img/works/vincent-van-gogh.jpg',
      credit: '自画像（1887）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:VanGogh_1887_Selbstbildnis.jpg',
      summary: 'オランダ出身の画家。『星月夜』『ひまわり』などを描き、1890年、37歳で亡くなった。'
    },
    lTelawrence: {
      title: 'T・E・ロレンス', type: '人物', year: '1888', creator: '軍人・作家（1888–1935）',
      slug: 't-e-lawrence', order: 141, image: 'img/works/t-e-lawrence.jpg',
      credit: '1918年（撮影 ハリー・チェイス、帝国戦争博物館 Q 46093）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:T_E_LAWRENCE_1888-1935_-_IWM_Q_46093.jpg',
      summary: '第一次世界大戦でアラブの反乱に加わった英国の軍人。その体験を『知恵の七柱』に書いた。'
    },
    lLawrenceFilm: {
      title: 'デヴィッド・リーン『アラビアのロレンス』', type: '映画', year: '1962', creator: 'デヴィッド・リーン監督',
      slug: 'lawrence-of-arabia', order: 142, image: 'img/works/lawrence-of-arabia.jpg',
      credit: '1963年のポスター（絵 ハワード・ターピン）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lawrence_of_arabia_ver3_xxlg.jpg',
      summary: 'T・E・ロレンスを描いた映画。ピーター・オトゥールが主演し、アカデミー賞7部門を受けた。'
    },
    lKipling: {
      title: 'ラドヤード・キップリング', type: '人物', year: '1865', creator: '作家（1865–1936）',
      slug: 'rudyard-kipling', order: 143, image: 'img/works/rudyard-kipling.jpg',
      credit: '1895年（撮影 Elliott & Fry）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rudyard_Kipling_(portrait).jpg',
      summary: 'インドのボンベイ生まれの英国の作家。『ジャングル・ブック』で知られ、1907年にノーベル文学賞を受けた。'
    },
    lBurden: {
      title: 'キップリング「白人の責務」', type: '詩', year: '1899', creator: 'ラドヤード・キップリング',
      slug: 'the-white-mans-burden', order: 144, image: 'img/works/the-white-mans-burden.jpg',
      credit: '雑誌『ジャッジ』の風刺画（1899、ヴィクター・ギラム画）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%22The_White_Man\'s_Burden%22_Judge_1899.png',
      summary: '1899年に発表された詩。米国にフィリピンの統治を担うよう呼びかけ、帝国主義を象徴する言葉になった。'
    },
    lTagore: {
      title: 'ラビンドラナート・タゴール', type: '人物', year: '1861', creator: '詩人（1861–1941）',
      slug: 'rabindranath-tagore', order: 145, image: 'img/works/rabindranath-tagore.jpg',
      credit: '1909年／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rabindranath_Tagore_in_1909.jpg',
      summary: 'ベンガルの詩人。英訳詩集『ギーターンジャリ』で、1913年にヨーロッパ以外の人として初めてノーベル文学賞を受けた。'
    },
    lYeats: {
      title: 'W・B・イェイツ', type: '人物', year: '1865', creator: '詩人・劇作家（1865–1939）',
      slug: 'w-b-yeats', order: 146, image: 'img/works/w-b-yeats.jpg',
      credit: '1911年（撮影 G・C・ベレスフォード）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:William_Butler_Yeats_by_George_Charles_Beresford.jpg',
      summary: 'ダブリン生まれの詩人・劇作家。アイルランドの演劇運動を率い、1923年にノーベル文学賞を受けた。'
    },
    lRolland: {
      title: 'ロマン・ロラン', type: '人物', year: '1866', creator: '作家（1866–1944）',
      slug: 'romain-rolland', order: 147, image: 'img/works/romain-rolland.jpg',
      credit: '1914年（ムーリス通信社）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Romain_Rolland%2C_Meurisse%2C_1914.jpg',
      summary: 'フランスの作家。『ジャン・クリストフ』で知られ、第一次世界大戦のさなかに「戦いを越えて」を書いた。1915年のノーベル文学賞を受けた。'
    },
    lShaw: {
      title: 'ジョージ・バーナード・ショー', type: '人物', year: '1856', creator: '劇作家（1856–1950）',
      slug: 'george-bernard-shaw', order: 148, image: 'img/works/george-bernard-shaw.jpg',
      credit: '1908年（撮影 アルヴィン・ラングドン・コバーン）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:George_Bernard_Shaw_by_Coburn%2C_1908.jpg',
      summary: 'ダブリン生まれの劇作家。『ピグマリオン』などで知られ、1925年にノーベル文学賞を受けた。'
    },
    lGalsworthy: {
      title: 'ジョン・ゴールズワージー', type: '人物', year: '1867', creator: '作家・劇作家（1867–1933）',
      slug: 'john-galsworthy', order: 149, image: 'img/works/john-galsworthy.jpg',
      credit: '1929年（オリーヴ・エディスのオートクローム）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_John_Galsworthy%2C_autochrome%2C_1929_(by_Olive_Edis)_%E2%80%93_National_Portrait_Gallery%2C_London.jpg',
      summary: '英国の作家・劇作家。『フォーサイト家物語』で知られ、1932年にノーベル文学賞を受けた。'
    },
    lMann: {
      title: 'トーマス・マン', type: '人物', year: '1875', creator: '作家（1875–1955）',
      slug: 'thomas-mann', order: 150, image: 'img/works/thomas-mann.jpg',
      credit: '1929年（ノーベル財団）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Thomas_Mann_1929.jpg',
      summary: 'ドイツの作家。『ブッデンブローク家の人びと』『魔の山』を書き、1929年にノーベル文学賞を受けた。'
    },
    lZauberberg: {
      title: 'トーマス・マン『魔の山』', type: '書籍', year: '1924', creator: 'トーマス・マン',
      slug: 'der-zauberberg', order: 151, image: 'img/works/der-zauberberg.jpg',
      credit: '初版（1924、S・フィッシャー社）（撮影 H.-P. Haack）／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Der_Zauberberg_(1924)_Foto_H.-P.Haack.jpg',
      summary: 'スイスの高原の療養所に、いとこを見舞いに来た青年が7年を過ごす長編小説。1924年刊。'
    },
    lBuck: {
      title: 'パール・S・バック', type: '人物', year: '1892', creator: '作家（1892–1973）',
      slug: 'pearl-s-buck', order: 152, image: 'img/works/pearl-s-buck.jpg',
      credit: '1932年ごろ（撮影 アーノルド・ゲンテ）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Pearl_S._Buck_cph.3a12720.jpg',
      summary: '米国の作家。宣教師の両親のもと中国で育ち、『大地』を書いた。1938年、米国の女性として初めてノーベル文学賞を受けた。'
    },
    lOreno: {
      title: '『俺のこと、なんか言ってた？』', type: 'ドラマ', year: '2026', creator: '脚本 宮藤官九郎／Netflix',
      slug: 'did-someone-happen-to-mention-me', order: 153, image: 'img/works/did-someone-happen-to-mention-me.jpg',
      credit: '© Netflix／出典 ORICON NEWS',
      creditUrl: 'https://www.oricon.co.jp/drama/1313/',
      summary: 'ロンドンで『リア王』の主演を務めた俳優が、帰国すると誰からも忘れられていた。役所広司主演、宮藤官九郎脚本のNetflixシリーズ。2026年10月配信。'
    },
    lYakusho: {
      title: '役所広司', type: '人物', year: '1956', creator: '俳優（1956–）',
      slug: 'yakusho-koji', order: 154, image: 'img/works/yakusho-koji.jpg',
      credit: '第31回東京国際映画祭（2018）（撮影 Dick Thomas Johnson）／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yakusho_Koji_from_%22Actor_in_Focus_Koji_YAKUSHO%22_at_Opening_Ceremony_of_the_Tokyo_International_Film_Festival_2018_(31747028528).jpg',
      summary: '『Shall we ダンス？』『CURE』などに出演。2023年、ヴィム・ヴェンダース監督『PERFECT DAYS』でカンヌ国際映画祭の男優賞を受けた。'
    },
    lKudo: {
      title: '宮藤官九郎', type: '人物', year: '1970', creator: '脚本家・監督（1970–）',
      slug: 'kudo-kankuro', order: 155, image: 'img/works/kudo-kankuro.jpg',
      credit: 'エッセイ集『いまなんつった？』の表紙／© 宮藤官九郎／文藝春秋／出典 Apple Books',
      creditUrl: 'https://books.apple.com/jp/book/id731349973',
      summary: '『池袋ウエストゲートパーク』『あまちゃん』『不適切にもほどがある！』などの脚本で知られる。'
    },
    lLear: {
      title: 'シェイクスピア『リア王』', type: '戯曲', year: '1606', creator: 'ウィリアム・シェイクスピア',
      slug: 'king-lear', order: 156, image: 'img/works/king-lear.jpg',
      credit: '末娘コーディリア（アレクサンダー・ジョンストン画、1849）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Cordelia%2C_King_Lear%2C_Alexander_Johnston_(artist).jpg',
      summary: '老王リアが国を娘たちに分け与え、誠実な末娘を追放したことから破滅していく悲劇。記録に残る最初の上演は1606年。'
    },
    lShakespeare: {
      title: 'ウィリアム・シェイクスピア', type: '人物', year: '1564', creator: '劇作家（1564–1616）',
      slug: 'william-shakespeare', order: 157, image: 'img/works/william-shakespeare.jpg',
      credit: 'チャンドス肖像画／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Shakespeare.jpg',
      summary: 'イングランドの劇作家・詩人。『ハムレット』『マクベス』『リア王』など、四大悲劇を含む多くの戯曲を書いた。'
    },
    xGinga: {
      title: '宮沢賢治『銀河鉄道の夜』', type: '書籍', year: '1934', creator: '宮沢賢治',
      slug: 'night-on-the-galactic-railroad', order: 158, image: 'img/works/night-on-the-galactic-railroad.jpg',
      credit: '新潮文庫『新編 銀河鉄道の夜』（1989）の表紙／© 権利者／出典 Apple Books',
      creditUrl: 'https://books.apple.com/jp/book/id828440706',
      summary: '孤独な少年ジョバンニが、友だちのカムパネルラと銀河を走る鉄道で旅をする物語。賢治の死後に草稿のまま遺され、1934年に初めて刊行された。'
    },
    xKazetachinu: {
      title: '宮崎駿『風立ちぬ』', type: '映画', year: '2013', creator: '宮崎駿',
      slug: 'the-wind-rises', order: 159, image: 'img/works/the-wind-rises.jpg',
      credit: '『風立ちぬ』の場面写真／© 2013 Hayao Miyazaki/Studio Ghibli, NDHDMTK／出典 スタジオジブリ公式サイト',
      creditUrl: 'https://www.ghibli.jp/works/kazetachinu/',
      summary: '航空技術者・堀越二郎の半生と、堀辰雄の小説『風立ちぬ』を重ねたスタジオジブリの長編アニメーション。キャッチコピーは「生きねば。」。'
    },
    xBergson: {
      title: 'アンリ・ベルクソン', type: '人物', year: '1859', creator: '哲学者（1859–1941）',
      slug: 'henri-bergson', order: 160, image: 'img/works/henri-bergson.jpg',
      credit: 'アンリ・ベルクソン（撮影 アンリ・マニュエル）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Henri_Bergson_02.jpg',
      summary: '時計で測る時間とは別の、意識の内側で流れる時間を「持続」と呼んだフランスの哲学者。1927年にノーベル文学賞を受けた。'
    },
    xProust: {
      title: 'マルセル・プルースト', type: '人物', year: '1871', creator: '作家（1871–1922）',
      slug: 'marcel-proust', order: 161, image: 'img/works/marcel-proust.jpg',
      credit: 'マルセル・プルースト（1895年、撮影 オットー・ヴェゲナー）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Marcel_Proust_1895.jpg',
      summary: '長編『失われた時を求めて』の作者。ふとした味や匂いからよみがえる記憶を、七篇にわたって書きつづけた。'
    },
    xFrance: {
      title: 'アナトール・フランス', type: '人物', year: '1844', creator: '作家（1844–1924）',
      slug: 'anatole-france', order: 162, image: 'img/works/anatole-france.jpg',
      credit: 'アナトール・フランス（1893年、撮影 ポール・ナダール）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Anatole_France_1893.jpg',
      summary: '書店の息子として本に囲まれて育ったフランスの作家。アカデミー・フランセーズ会員で、1921年にノーベル文学賞を受けた。'
    },
    xYume: {
      title: '黒澤明『夢』', type: '映画', year: '1990', creator: '黒澤明',
      slug: 'akira-kurosawas-dreams', order: 163, image: 'img/works/akira-kurosawas-dreams.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/30817/',
      summary: '黒澤明が実際に繰り返し見た夢をもとにした、八つの短い話からなる映画。寺尾聰が全編の「私」を演じた。'
    },
    xDylan: {
      title: 'ボブ・ディラン', type: '人物', year: '1941', creator: 'シンガーソングライター（1941–）',
      slug: 'bob-dylan', order: 164, image: 'img/works/bob-dylan.jpg',
      credit: 'ボブ・ディラン（1965年の宣伝写真、撮影 ダニエル・クレイマー）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bob_Dylan_1965_publicity_photo.jpg',
      summary: 'アメリカのシンガーソングライター。2016年、「アメリカの歌の伝統の中に新しい詩の表現を生みだした」としてノーベル文学賞を受けた。'
    },
    xLit: {
      title: 'ソフィア・コッポラ『ロスト・イン・トランスレーション』', type: '映画', year: '2003', creator: 'ソフィア・コッポラ',
      slug: 'lost-in-translation', order: 165, image: 'img/works/lost-in-translation.jpg',
      credit: '© 権利者／出典 映画.com',
      creditUrl: 'https://eiga.com/movie/1507/',
      summary: '東京のホテルに滞在するアメリカ人の中年俳優と若い女性が、言葉の通じない街で心を通わせる物語。'
    },
    vDiemxua: {
      title: 'チン・コン・ソン「美しい昔」', type: '音楽', year: '1960', creator: 'チン・コン・ソン',
      slug: 'diem-xua', order: 166, image: 'img/works/diem-xua.jpg',
      credit: '「美しい昔」を大阪万博で歌ったカイン・リー（1971年、Vietnam Magazine より）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Miss_Khanh_Ly_(Vietnam_Magazine).jpg',
      summary: 'ベトナムの国民的作曲家チン・コン・ソンが1960年に作った歌。ハノイからフエに移ってきた女性への恋心をつづる。日本では「美しい昔」の題で知られる。'
    },
    vTendo: {
      title: '天童よしみ', type: '人物', year: '1954', creator: '演歌歌手（1954–）',
      slug: 'tendo-yoshimi', order: 167, image: 'img/works/tendo-yoshimi.jpg',
      credit: '『天童よしみ Mini Album 〜美しい昔〜』（2003）のジャケット／© 権利者／出典 Apple Music',
      creditUrl: 'https://music.apple.com/jp/album/1864967033',
      summary: '和歌山県出身の演歌歌手。1996年の「珍島物語」は130万枚を超えるミリオンセラーになった。1993年にNHK紅白歌合戦に初出場した。'
    },
    vTran: {
      title: 'トラン・アン・ユン', type: '人物', year: '1962', creator: '映画監督（1962–）',
      slug: 'tran-anh-hung', order: 168, image: 'img/works/tran-anh-hung.jpg',
      credit: '第28回東京国際映画祭（2015）（撮影 Dick Thomas Johnson）／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tran_Anh_Hung_%22International_Competition_Jury%22_at_Opening_Ceremony_of_the_28th_Tokyo_International_Film_Festival_(22453104525)_(cropped).jpg',
      summary: 'ベトナム・ダナン生まれ、パリ育ちの映画監督。長編第一作『青いパパイヤの香り』（1993年）でカンヌ国際映画祭のカメラ・ドールを受けた。'
    },
    vNorwegian: {
      title: '村上春樹『ノルウェイの森』', type: '書籍', year: '1987', creator: '村上春樹',
      slug: 'norwegian-wood', order: 169, image: 'img/works/norwegian-wood.jpg',
      credit: '電子書籍版の表紙／© 村上春樹／講談社／出典 Apple Books',
      creditUrl: 'https://books.apple.com/jp/book/id1444616580',
      summary: '1987年に刊行された村上春樹の長編小説。「100パーセントの恋愛小説」とうたわれ、上下巻で1000万部を超えるベストセラーになった。'
    },
    vPhan: {
      title: 'ファン・ボイ・チャウ', type: '人物', year: '1867', creator: '民族運動家（1867–1940）',
      slug: 'phan-boi-chau', order: 170, image: 'img/works/phan-boi-chau.jpg',
      credit: 'ファン・ボイ・チャウ（1928年刊の著書の口絵）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Phan_B%E1%BB%99i_Ch%C3%A2u_1928.jpg',
      summary: 'フランスの植民地支配からの独立を目指したベトナムの民族運動家。1905年に来日し、ベトナムの若者を日本に留学させる東遊（ドンズー）運動を起こした。'
    },
    vAsaba: {
      title: '浅羽佐喜太郎', type: '人物', year: '1867', creator: '医師（1867–1910）',
      slug: 'asaba-sakitaro', order: 171, image: 'img/works/asaba-sakitaro.jpg',
      credit: '1918年、常林寺の浅羽佐喜太郎の記念碑の前で（座る右から二人目がファン・ボイ・チャウ）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Mr._Phan_B%E1%BB%99i_Ch%C3%A2u_and_Asaba_Sakitar%C5%8D_Monument.jpg',
      summary: '静岡県袋井市梅山出身の医師。貧しい患者から金を取らなかったと伝わる篤志家で、ファン・ボイ・チャウの東遊運動を支えた。'
    },
    vFujiko: {
      title: '藤子・F・不二雄', type: '人物', year: '1933', creator: '漫画家（1933–1996）',
      slug: 'fujiko-f-fujio', order: 172, image: 'img/works/fujiko-f-fujio.jpg',
      credit: '『藤子・F・不二雄SF短編コンプリート・ワークス 1 ミノタウロスの皿』（2023）の表紙／© 藤子プロ／小学館／出典 Apple Books',
      creditUrl: 'https://books.apple.com/jp/book/id6447048768',
      summary: '富山県高岡市生まれの漫画家。『ドラえもん』『パーマン』『キテレツ大百科』などの作者。'
    },
    vDoremon: {
      title: 'ベトナム語版『ドラえもん』（Đôrêmon）', type: '漫画', year: '1992', creator: 'キムドン出版社',
      slug: 'doraemon-vietnam', order: 173, image: 'img/works/doraemon-vietnam.jpg',
      credit: 'キムドン出版社のベトナム語版（現行版）第1巻の表紙／© 藤子プロ・小学館／出典 キムドン出版社',
      creditUrl: 'https://nxbkimdong.com.vn/tap-le-doraemon-truyen-ngan-chu-meo-may-den-tu-tuong-lai',
      summary: '1992年からキムドン出版社が出しているベトナム語版『ドラえもん』。題は「Đôrêmon」と表記された。'
    },
    gOkumaShigenobu: {
      title: '大隈重信', type: '人物', year: '1838', creator: '政治家・教育者（1838–1922）',
      slug: 'okuma-shigenobu', order: 174, image: 'img/works/okuma-shigenobu.jpg',
      credit: '作者 Photographer working for the government of Japan／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Shigenobu_Okuma_5.jpg',
      summary: '第8・17代内閣総理大臣を務めた政治家・教育者。東京専門学校（現・早稲田大学）を創設した。'
    },
    gHenryFonda: {
      title: 'ヘンリー・フォンダ', type: '人物', year: '1905', creator: '俳優（1905–1982）',
      slug: 'henry-fonda', order: 175, image: 'img/works/henry-fonda.jpg',
      credit: 'ヘンリー・フォンダの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Henry_Fonda,_1940.jpg',
      summary: 'アメリカの俳優。ジョン・フォード監督の映画『怒りの葡萄』でトム・ジョードを演じた。'
    },
    gHagiwaraKenichi: {
      title: '萩原健一', type: '人物', year: '1950', creator: '俳優・歌手（1950–2019）',
      slug: 'hagiwara-kenichi', order: 176, image: 'img/works/hagiwara-kenichi.jpg',
      credit: '作者 SHOKEN RECORDS／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:S_12501002.jpg',
      summary: 'ザ・テンプターズのボーカルとして活動し、俳優としても映画やテレビドラマに出演した。歌と演技の両方で活躍した人物である。'
    },
    gNishiwakiJunzaburo: {
      title: '西脇順三郎', type: '人物', year: '1894', creator: '詩人・英文学者（1894–1982）',
      slug: 'nishiwaki-junzaburo', order: 177, image: 'img/works/nishiwaki-junzaburo.jpg',
      credit: '作者 菊地貞三／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Junzaburo_Nishiwaki_in_December,_1962_(cropped).jpg',
      summary: '新潟県小千谷生まれの詩人・英文学者。英語で詩を書き、エリオットらの作品を日本語に訳した。'
    },
    gVladimirNabokov: {
      title: 'ウラジーミル・ナボコフ', type: '人物', year: '1899', creator: '作家（1899–1977）',
      slug: 'vladimir-nabokov', order: 178, image: 'img/works/vladimir-nabokov.jpg',
      credit: '作者 Walter Mori (Mondadori Publishers)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Vladimir_Nabokov_1973.jpg',
      summary: 'ロシア出身の作家。『ロリータ』『青白い炎』などを著した。'
    },
    gPhilipKDick: {
      title: 'フィリップ・K・ディック', type: '人物', year: '1928', creator: 'SF作家（1928–1982）',
      slug: 'philip-k-dick', order: 179, image: 'img/works/philip-k-dick.jpg',
      credit: '作者 Arthur Knight (photographer)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Philip_K_Dick_in_early_1960s_(photo_by_Arthur_Knight)_02.jpg',
      summary: 'アメリカのSF作家。『アンドロイドは電気羊の夢を見るか？』など、現実と人間の境界を問う作品を残した。'
    },
    gTamaCemetery: {
      title: '多磨霊園', type: '場所', year: '1923', creator: '東京都',
      slug: 'tama-cemetery', order: 180, image: 'img/works/tama-cemetery.jpg',
      credit: '作者 おむこさん志望／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tama_Cemetery_Entrance.jpg',
      summary: '東京都府中市と小金井市にまたがる都立霊園。1923年に開園した、日本初の公園墓地である。'
    },
    gWolfsschanze: {
      title: 'ヴォルフスシャンツェ', type: '場所', year: '1941', creator: 'ナチス・ドイツ',
      slug: 'wolfsschanze', order: 181, image: 'img/works/wolfsschanze.jpg',
      credit: '作者 Avi1111 dr. avishai teicher／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Adolf_Hitler%27s_Bunker_in_Wolfsschanze.JPG',
      summary: '東プロイセンに築かれたヒトラーの総統大本営。1941年に建設が始まり、現在は遺跡となっている。'
    },
    gQuentinTarantino: {
      title: 'クエンティン・タランティーノ', type: '人物', year: '1963', creator: '映画製作者（1963–）',
      slug: 'quentin-tarantino', order: 182, image: 'img/works/quentin-tarantino.jpg',
      credit: '作者 Gage Skidmore／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Quentin_Tarantino_by_Gage_Skidmore.jpg',
      summary: 'アメリカの映画製作者。『パルプ・フィクション』などの監督・脚本を手がける。'
    },
    gVictorHugo: {
      title: 'ヴィクトル・ユーゴー', type: '人物', year: '1802', creator: '詩人・小説家（1802–1885）',
      slug: 'victor-hugo', order: 183, image: 'img/works/victor-hugo.jpg',
      credit: '作者 Étienne Carjat／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Victor_Hugo_by_%C3%89tienne_Carjat_1876_-_full.jpg',
      summary: 'フランスの詩人・小説家。『レ・ミゼラブル』や『ノートルダム・ド・パリ』などで知られる。'
    },
    gTakedaTetsuya: {
      title: '武田鉄矢', type: '人物', year: '1949', creator: '歌手・俳優・タレント（1949–）',
      slug: 'takeda-tetsuya', order: 184, image: '',
      summary: '福岡県出身の歌手、俳優、タレント。海援隊のボーカルとして活動し、映画ドラえもんの主題歌も手がけた。'
    },
    gSharonTate: {
      title: 'シャロン・テート', type: '人物', year: '1943', creator: '女優（1943–1969）',
      slug: 'sharon-tate', order: 185, image: 'img/works/sharon-tate.jpg',
      credit: 'シャロン・テートの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sharon-Tate-1.png',
      summary: 'アメリカの女優。1960年代に映画やテレビで活動し、1969年にロサンゼルスで殺害された。'
    },
    gKitaMorio: {
      title: '北杜夫', type: '人物', year: '1927', creator: '小説家・随筆家・精神科医（1927–2011）',
      slug: 'kita-morio', order: 186, image: 'img/works/kita-morio.jpg',
      credit: '北杜夫の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Morio-Kita-1.jpg',
      summary: '小説家・随筆家であり、精神科医でもあった。『どくとるマンボウ航海記』や『楡家の人びと』などを著した。'
    },
    gKamakura: {
      title: '鎌倉', type: '場所', year: '1985', creator: 'ヴィム・ヴェンダース',
      slug: 'kamakura', order: 187, image: '',
      summary: '神奈川県南部にある歴史的な町。北鎌倉の円覚寺には小津安二郎の墓があり、映画人が訪ねる場所としても知られる。'
    },
    gMinistryOfEducationCultureSportsScienceAndTechnology: {
      title: '文部科学省', type: '場所', year: '1932', creator: '日本の行政機関',
      slug: 'ministry-of-education-culture-sports-science-and-technology', order: 188, image: 'img/works/ministry-of-education-culture-sports-science-and-technology.jpg',
      credit: '作者 Rs1421／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kasumigaseki-Common-Gate-01.jpg',
      summary: '教育、学術、スポーツ、文化、科学技術の振興などを所管する日本の行政機関。映画などの映像作品を教育的観点から審査し、選定する制度も担う。'
    },
    gYukioMishima: {
      title: '三島由紀夫', type: '人物', year: '1925', creator: '作家（1925–1970）',
      slug: 'yukio-mishima', order: 189, image: 'img/works/yukio-mishima.jpg',
      credit: '作者 Ken Domon／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yukio_Mishima,_1955_(cropped_850%C3%97950_px).jpg',
      summary: '『金閣寺』『豊饒の海』などで知られる日本の作家。小説や戯曲、評論を幅広く手がけた。'
    },
    gKeithRichards: {
      title: 'キース・リチャーズ', type: '人物', year: '1943', creator: 'ミュージシャン、ギタリスト（1943–）',
      slug: 'keith-richards', order: 190, image: 'img/works/keith-richards.jpg',
      credit: '作者 Raph_PH／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:RStonesHydePark030722_(63_of_125)_(Keith_Richards).jpg',
      summary: 'ローリング・ストーンズのギタリスト。俳優ジョニー・デップとは、息子の友人として知り合った。'
    },
    gSeijiOzawa: {
      title: '小澤征爾', type: '人物', year: '1935', creator: '指揮者（1935–2024）',
      slug: 'seiji-ozawa', order: 191, image: 'img/works/seiji-ozawa.jpg',
      credit: '作者 文化庁／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Seiji_Ozawa_-_a_candidate_for_membership_of_the_Japan_Art_Academy.png',
      summary: '日本の指揮者。ボストン交響楽団の音楽監督を長く務め、世界各地のオーケストラを指揮した。'
    },
    gKongSkullIsland2017: {
      title: '『キングコング:髑髏島の巨神』', type: '映画', year: '2017', creator: 'ジョーダン・ヴォート＝ロバーツ',
      slug: 'kong-skull-island-2017', order: 192, image: 'img/works/kong-skull-island-2017.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kong-_Skull_Island_Japan_Premiere_Red_Carpet-_Tom_Hiddleston,_Brie_Larson_%26_Samuel_L._Jackson_(37024493990).jpg',
      summary: '1970年代、調査隊が太平洋の未踏の島へ向かう。島で巨大生物キングコングと遭遇する冒険映画。'
    },
    gTomCruise: {
      title: 'トム・クルーズ', type: '人物', year: '1962', creator: '俳優・映画プロデューサー（1962–）',
      slug: 'tom-cruise', order: 193, image: 'img/works/tom-cruise.jpg',
      credit: '作者 Kevin Paul／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tom_Cruise_at_53rd_Saturn_Awards_2026-01.jpg',
      summary: 'アメリカの俳優、映画プロデューサー。『宇宙戦争』ではレイ・フェリアーを演じた。'
    },
    gSanadaHiroyuki: {
      title: '真田広之', type: '人物', year: '1960', creator: '俳優（1960–）',
      slug: 'sanada-hiroyuki', order: 194, image: 'img/works/sanada-hiroyuki.jpg',
      credit: '作者 Embassy of the United States in Japan／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hiroyuki_Sanada_20240220.jpg',
      summary: '子役を経て、アクション俳優として頭角を現した日本の俳優。映画『魔界転生』『里見八犬伝』などに出演。'
    },
    gHarukiMurakami: {
      title: '村上春樹', type: '人物', year: '1949', creator: '小説家（1949–）',
      slug: 'haruki-murakami', order: 195, image: 'img/works/haruki-murakami.jpg',
      credit: '作者 Ministerio Cultura y Patrimonio from Quito, Ecuador／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Conversatorio_Haruki_Murakami_(12_de_12)_(45747009452)_(cropped).jpg',
      summary: '京都市生まれの小説家。小説やエッセイのほか、翻訳も手がける。'
    },
    gMartinScorsese: {
      title: 'マーティン・スコセッシ', type: '人物', year: '1942', creator: '映画製作者（1942–）',
      slug: 'martin-scorsese', order: 196, image: 'img/works/martin-scorsese.jpg',
      credit: '作者 Harald Krichel／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Martin_Scorsese-68754.jpg',
      summary: 'アメリカの映画製作者。黒澤明監督の『夢』では、ゴッホ役で出演した。'
    },
    gJeanneDarc: {
      title: 'ジャンヌ・ダルク', type: '人物', year: '1412', creator: '軍人（1412–1431）',
      slug: 'jeanne-darc', order: 197, image: 'img/works/jeanne-darc.jpg',
      credit: 'ジャンヌ・ダルクの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Joan_of_Arc_miniature_graded.jpg',
      summary: '15世紀のフランスで活動した女性軍人。ジャンヌをめぐる裁判記録は、後世の芸術家が彼女を描く際の重要な資料となった。'
    },
    gRockAndRollHallOfFame: {
      title: 'ロックの殿堂', type: '場所', year: '1983', creator: 'ロックの殿堂財団',
      slug: 'rock-and-roll-hall-of-fame', order: 198, image: 'img/works/rock-and-roll-hall-of-fame.jpg',
      credit: '作者 MusikAnimal／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rock_and_Roll_Hall_of_Fame,_May_2016.jpg',
      summary: 'ロック音楽の歴史を伝える施設。クリーブランドに建設され、1995年に開館した。'
    },
    gBroadwayManhattan: {
      title: 'ブロードウェイ', type: '場所', year: '1624', creator: 'レナペ族',
      slug: 'broadway-manhattan', order: 199, image: 'img/works/broadway-manhattan.jpg',
      credit: '作者 Alex Proimos from Sydney, Australia／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Cinematic_New_York_City_(6033969880).jpg',
      summary: 'ニューヨーク州を南北に走る通り。マンハッタンの劇場街を指す呼び名としても使われる。'
    },
    gYamamotoIsoroku: {
      title: '山本五十六', type: '人物', year: '1884', creator: '海軍軍人（1884–1943）',
      slug: 'yamamoto-isoroku', order: 200, image: 'img/works/yamamoto-isoroku.jpg',
      credit: '山本五十六の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Yamamoto_Isoroku.jpg',
      summary: '新潟県長岡出身の海軍軍人。連合艦隊司令長官を務め、戦時中に元帥を追贈された。'
    },
    gUenoStation: {
      title: '上野駅', type: '場所', year: '1883', creator: '日本鉄道（現・JR東日本）、東京地下鉄',
      slug: 'ueno-station', order: 201, image: 'img/works/ueno-station.jpg',
      credit: '作者 MaedaAkihiko／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JRE-Ueno-STA.jpg',
      summary: '東京都台東区にある、JR東日本と東京メトロの駅。1883年に開業し、1932年には二代目駅舎が営業を始めた。'
    },
    gMichaelJackson: {
      title: 'マイケル・ジャクソン', type: '人物', year: '1958', creator: '歌手・ソングライター・音楽プロデューサー・ダンサー（1958–2009）',
      slug: 'michael-jackson', order: 202, image: 'img/works/michael-jackson.jpg',
      credit: '作者 United Press International／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Michael_Jackson_with_Grammy_Awards_in_1984.jpg',
      summary: 'アメリカの歌手、ソングライター、音楽プロデューサー、ダンサー。「Bad」などの楽曲と、物語性のある短編映像で知られる。'
    },
    gDisneylandAnaheim: {
      title: 'ディズニーランド', type: '場所', year: '1955', creator: 'ウォルト・ディズニー・カンパニー',
      slug: 'disneyland-anaheim', order: 203, image: 'img/works/disneyland-anaheim.jpg',
      credit: 'ディズニーランドの画像／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Disneyland_Anaheim.jpg',
      summary: 'アメリカ・カリフォルニア州アナハイムにあるテーマパーク。1955年に開園した。'
    },
    gCharlesChaplin: {
      title: 'チャールズ・チャップリン', type: '人物', year: '1889', creator: '喜劇俳優・映画製作者（1889–1977）',
      slug: 'charles-chaplin', order: 204, image: 'img/works/charles-chaplin.jpg',
      credit: '作者 Strauss-Peyton Studio／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Charlie_Chaplin_portrait_Getty_1739411952.jpg',
      summary: 'イギリスの喜劇俳優、映画製作者。無声映画の時代から、自ら出演・監督・製作を担った。'
    },
    gPeterBrook: {
      title: 'ピーター・ブルック', type: '人物', year: '1925', creator: '演出家（1925–2022）',
      slug: 'peter-brook', order: 205, image: 'img/works/peter-brook.jpg',
      credit: '作者 John Thaxter／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Peter_Brook.JPG',
      summary: 'イギリスの演出家、映画監督。舞台と映画の双方でシェイクスピア作品を手がけた。'
    },
    gKyuurokushikiRikujouKougekiki: {
      title: '九六式陸上攻撃機', type: '乗り物', year: '1935', creator: '本庄季郎・三菱内燃機株式会社',
      slug: 'kyuurokushiki-rikujou-kougekiki', order: 206, image: '',
      summary: '日本海軍の陸上攻撃機。高い航続性能をもち、九六陸攻とも呼ばれた。'
    },
    gAMidsummerNightsDream: {
      title: '『夏の夜の夢』', type: '戯曲', year: '1595', creator: 'ウィリアム・シェイクスピア',
      slug: 'a-midsummer-nights-dream', order: 207, image: 'img/works/a-midsummer-nights-dream.jpg',
      credit: '作者 Photo taken by Cowardly Lion／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:FirstFolioMidsummer.jpg',
      summary: 'シェイクスピア作の喜劇。若者たちと妖精たちが織りなす、森を舞台にした戯曲。'
    },
    gColumbo: {
      title: '『刑事コロンボ』', type: 'ドラマ', year: '1968', creator: 'リチャード・レヴィンソン、ウィリアム・リンク',
      slug: 'columbo', order: 208, image: 'img/works/columbo.jpg',
      credit: '作者 NBC Television／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Peter_Falk_Richard_Kiley_Colombo_1974.JPG',
      summary: '犯人が犯行を実行する様子を先に見せ、刑事コロンボが手がかりを積み上げて追い詰める米国のテレビミステリー。'
    },
    gMaoZedong: {
      title: '毛沢東', type: '人物', year: '1893', creator: '中国の政治家・思想家（1893–1976）',
      slug: 'mao-zedong', order: 209, image: 'img/works/mao-zedong.jpg',
      credit: '作者 侯波（1924-2017）、孟庆彪（1925-1985）／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Wv-1-6b_(page_1_crop)_(full_crop).jpg',
      summary: '中国共産党の指導者で、中華人民共和国の建国を宣言し、1949年から死去まで同国の最高指導者を務めた。'
    },
    gSakamotoRyoma: {
      title: '坂本龍馬', type: '人物', year: '1836', creator: '志士（1836–1867）',
      slug: 'sakamoto-ryoma', order: 210, image: 'img/works/sakamoto-ryoma.jpg',
      credit: '坂本龍馬の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sakamoto_Ryoma.jpg',
      summary: '土佐藩郷士の家に生まれ、幕末に志士として活動した人物。亀山社中を結成し、薩長同盟の成立にも協力した。'
    },
    gMiuraJun: {
      title: 'みうらじゅん', type: '人物', year: '1958', creator: '漫画家・イラストレーター（1958–）',
      slug: 'miura-jun', order: 211, image: 'img/works/miura-jun.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Miura_Jun_from_%22I_am_a_pervert%22_at_Opening_Ceremony_of_the_Tokyo_International_Film_Festival_2016_(32829392573).jpg',
      summary: '京都市生まれの漫画家、イラストレーター。漫画やエッセイのほか、「マイブーム」「ゆるキャラ」などの言葉でも知られる。'
    },
    gRobinWilliams: {
      title: 'ロビン・ウィリアムズ', type: '人物', year: '1951', creator: '俳優・コメディアン（1951–2014）',
      slug: 'robin-williams', order: 212, image: 'img/works/robin-williams.jpg',
      credit: '作者 ABC／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Robin_Williams_1978.jpg',
      summary: 'アメリカの俳優・コメディアン。映画『バイセンテニアル・マン』で、アシモフの物語をもとにした主人公アンドリューを演じた。'
    },
    gBritishMuseum: {
      title: '大英博物館', type: '場所', year: '1753', creator: '大英博物館',
      slug: 'british-museum', order: 213, image: 'img/works/british-museum.jpg',
      credit: '作者 Luke Massey & the Greater London National Park City Initiati／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:British_Museum_(aerial).jpg',
      summary: 'ロンドンのブルームズベリーにある国立博物館。1753年に創設され、世界各地の歴史と文化に関わるコレクションを所蔵する。'
    },
    gTezukaOsamu: {
      title: '手塚治虫', type: '人物', year: '1928', creator: '漫画家（1928–1989）',
      slug: 'tezuka-osamu', order: 214, image: 'img/works/tezuka-osamu.jpg',
      credit: '手塚治虫の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Osamu_Tezuka_1951_Scan10008-2.JPG',
      summary: '大阪府豊中市生まれの漫画家・アニメーション作家。漫画やアニメーションを幅広く手がけた。'
    },
    gWinnieThePooh1926: {
      title: '『クマのプーさん』', type: '小説', year: '1926', creator: 'A・A・ミルン',
      slug: 'winnie-the-pooh-1926', order: 215, image: 'img/works/winnie-the-pooh-1926.jpg',
      credit: '作者 Ernest Howard Shepard／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Winnie-the-Pooh_19.png',
      summary: 'A・A・ミルンが書き、E・H・シェパードが挿絵を描いた児童文学。森に暮らすクマのプーと仲間たちの日々を描く。'
    },
    gHugoJunkers: {
      title: 'フーゴー・ユンカース', type: '人物', year: '1859', creator: '技術者・発明家・実業家（1859–1935）',
      slug: 'hugo-junkers', order: 216, image: 'img/works/hugo-junkers.jpg',
      credit: 'フーゴー・ユンカースの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hugo_Junkers_1920.jpg',
      summary: 'ドイツの技術者、発明家、実業家。全金属製飛行機の開発を先駆け、自ら設立した航空機会社をナチス政権下で追われた。'
    },
    gInukaiTsuyoshi: {
      title: '犬養毅', type: '人物', year: '1855', creator: '政治家（1855–1932）',
      slug: 'inukai-tsuyoshi', order: 217, image: 'img/works/inukai-tsuyoshi.jpg',
      credit: '犬養毅の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Inukai_Tsuyoshi.jpg',
      summary: '明治から昭和初期にかけて活動した政治家。第29代内閣総理大臣を務めた。'
    },
    gYukiyoshiOzawa: {
      title: '小澤征悦', type: '人物', year: '1974', creator: '俳優（1974–）',
      slug: 'yukiyoshi-ozawa', order: 218, image: 'img/works/yukiyoshi-ozawa.jpg',
      credit: '作者 U.S. Department of State／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yukiyoshi_Ozawa_20151205.jpg',
      summary: '日本の俳優。小澤征爾の長男で、映画やテレビドラマなどに出演する。'
    },
    gSpikeJonze: {
      title: 'スパイク・ジョーンズ', type: '人物', year: '1969', creator: '映画監督（1969–）',
      slug: 'spike-jonze', order: 219, image: 'img/works/spike-jonze.jpg',
      credit: '作者 aphrodite-in-nyc／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Spike_Jonze_Her_Premiere_NYFF_2013_(cropped).jpg',
      summary: 'アメリカの映画監督。ソフィア・コッポラとは1992年に出会い、1998年に結婚、2003年に離婚した。'
    },
    gAlanMoore: {
      title: 'アラン・ムーア', type: '人物', year: '1953', creator: '漫画家（1953–）',
      slug: 'alan-moore', order: 220, image: 'img/works/alan-moore.jpg',
      credit: '作者 Fimb／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Alan_Moore_(2).jpg',
      summary: 'イギリスの漫画家・作家。『ウォッチメン』『Vフォー・ヴェンデッタ』などの作品で知られる。'
    },
    gHayaoMiyazaki: {
      title: '宮崎駿', type: '人物', year: '1941', creator: 'アニメーション映画監督・アニメーター・漫画家（1941–）',
      slug: 'hayao-miyazaki', order: 221, image: 'img/works/hayao-miyazaki.jpg',
      credit: '作者 Natasha Baucas at https://www.flickr.com/photos/sdnatasha/／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:HayaoMiyazakiCCJuly09.jpg',
      summary: '日本のアニメーション映画監督、アニメーター、漫画家。スタジオジブリ作品などで知られる。'
    },
    gJonathanSwift: {
      title: 'ジョナサン・スウィフト', type: '人物', year: '1667', creator: '諷刺作家・随筆家・司祭（1667–1745）',
      slug: 'jonathan-swift', order: 222, image: 'img/works/jonathan-swift.jpg',
      credit: '作者 Charles Jervas／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jonathan_Swift_by_Charles_Jervas.jpg',
      summary: 'アイルランド出身の作家・司祭。諷刺作品『ガリバー旅行記』で知られる。'
    },
    gFukudaTsuneari: {
      title: '福田恆存', type: '人物', year: '1912', creator: '評論家・翻訳家・劇作家・演出家（1912–1994）',
      slug: 'fukuda-tsuneari', order: 223, image: 'img/works/fukuda-tsuneari.jpg',
      credit: '福田恆存の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Fukuda_Tsuneari.jpg',
      summary: '東京生まれの評論家・翻訳家・劇作家・演出家。エリオットの詩劇を翻訳し、その作品形式を論じた。'
    },
    gMasaokaShiki: {
      title: '正岡子規', type: '人物', year: '1867', creator: '俳人・文学者（1867–1902）',
      slug: 'masaoka-shiki', order: 224, image: 'img/works/masaoka-shiki.jpg',
      credit: '正岡子規の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Masaoka_Shiki.jpg',
      summary: '近代俳句・短歌の革新に取り組んだ松山出身の文学者。俳号の「子規」は、ほととぎすを指す。'
    },
    gLaurensVanDerPost: {
      title: 'ローレンス・ヴァン・デル・ポスト', type: '人物', year: '1906', creator: '作家（1906–1996）',
      slug: 'laurens-van-der-post', order: 225, image: 'img/works/laurens-van-der-post.jpg',
      credit: '作者 Marwoode／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Van_Dijk_with_Sir_Laurens_van_Der_Post,_CBE_visiting_together_at_the_home_of_Carl_Jung_on_the_shore_of_Lake_Z%C3%BCrich.jpg',
      summary: '南アフリカ生まれの作家。短編集『影の獄にて』は、大島渚監督作『戦場のメリークリスマス』の原作となった。'
    },
    gInstantRamen: {
      title: 'インスタントラーメン', type: '料理', year: '1958', creator: '安藤百福',
      slug: 'instant-ramen', order: 226, image: 'img/works/instant-ramen.jpg',
      credit: '作者 Takeaway／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Mama_instant_noodle_block.jpg',
      summary: 'お湯を注ぐなどの簡単な調理で食べられるように加工した麺食品。日本では1958年にチキンラーメンが発売された。'
    },
    gShowaEmperor: {
      title: '昭和天皇', type: '人物', year: '1901', creator: '天皇（1901–1989）',
      slug: 'showa-emperor', order: 227, image: 'img/works/showa-emperor.jpg',
      credit: '作者 宮内省(Imperial Household Agency)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Emperor_Showa.jpg',
      summary: '日本の第124代天皇。1926年に即位し、昭和の時代を通じて在位した。'
    },
    gTatsuyaNakadai: {
      title: '仲代達矢', type: '人物', year: '1932', creator: '俳優・演出家（1932–2025）',
      slug: 'tatsuya-nakadai', order: 228, image: 'img/works/tatsuya-nakadai.jpg',
      credit: '作者 国際情報社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nakadai-Tatsuya-3.png',
      summary: '俳優座で舞台・映画に出演し、妻の宮崎恭子と無名塾を設立した俳優。舞台『どん底』にも出演した。'
    },
    gLohengrin: {
      title: '『ローエングリン』', type: '音楽', year: '1850', creator: 'リヒャルト・ワーグナー',
      slug: 'lohengrin', order: 229, image: 'img/works/lohengrin.jpg',
      credit: '作者 Francisco Peralta Torrejón／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lohengrin_8420-Peralta.jpg',
      summary: 'ワーグナーが台本と音楽を手がけた全3幕のロマンティック・オペラ。中世の伝説をもとに、10世紀前半のアントウェルペンを舞台とする。'
    },
    gTheOldManAndTheSea: {
      title: '『老人と海』', type: '小説', year: '1952', creator: 'アーネスト・ヘミングウェイ',
      slug: 'the-old-man-and-the-sea', order: 230, image: 'img/works/the-old-man-and-the-sea.jpg',
      credit: '『老人と海』の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ernest_Hemingway_The_old_man_Jonathan_Cape_1952_Title.jpg',
      summary: 'キューバの老漁師サンチャゴと巨大な魚との闘いを描く小説。1952年に刊行された。'
    },
    gEdwardGorey: {
      title: 'エドワード・ゴーリー', type: '人物', year: '1925', creator: '絵本作家（1925–2000）',
      slug: 'edward-gorey', order: 231, image: 'img/works/edward-gorey.jpg',
      credit: '作者 Christopher Seufert, of Mooncusser Films (shot a documentary／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gorey28.jpg',
      summary: 'アメリカの作家・イラストレーター。自作の絵本に加え、他の作家の本の装画や挿絵も数多く手がけた。'
    },
    gKojiki: {
      title: '『古事記』', type: '書籍', year: '0712', creator: '太安万侶（筆録）',
      slug: 'kojiki', order: 232, image: '',
      summary: '神話から天皇の系譜や事績までを記した、現存する日本最古の歴史書。712年に完成した。'
    },
    gGuinnessWorldRecords: {
      title: '『ギネス世界記録』', type: '書籍', year: '1955', creator: 'ギネス社',
      slug: 'guinness-world-records', order: 233, image: 'img/works/guinness-world-records.jpg',
      credit: '作者 663highland／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hashi_no_kagakukan05_960.jpg',
      summary: '世界各地のさまざまな記録を認定・公開する組織の記録集。1955年に初版が刊行された。'
    },
    gLasVegas: {
      title: 'ラスベガス', type: '場所', year: '1905', creator: 'ラスベガス土地水会社',
      slug: 'las-vegas', order: 234, image: 'img/works/las-vegas.jpg',
      credit: '作者 Composite made by Ruhrfisch ( talk ), photos by Mfield , Kcf／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Las_Vegas_composite.png',
      summary: 'アメリカ合衆国ネバダ州の都市。1905年、鉄道会社による土地の競売を経て鉄道町として成立した。'
    },
    gSudaMasaki: {
      title: '菅田将暉', type: '人物', year: '1993', creator: '俳優・歌手（1993–）',
      slug: 'suda-masaki', order: 235, image: 'img/works/suda-masaki.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Suda_Masaki_from_%22Sunset_Sunrise%22_at_Red_Carpet_of_the_Tokyo_International_Film_Festival_2024_(54576992127).jpg',
      summary: '大阪府出身の俳優・歌手。2009年に『仮面ライダーW』でデビューし、映画や音楽でも活動する。'
    },
    gKatsuraMorimura: {
      title: '森村桂', type: '人物', year: '1940', creator: '作家（1940–2004）',
      slug: 'katsura-morimura', order: 236, image: 'img/works/katsura-morimura.jpg',
      credit: '森村桂の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bungei-Shunju-1967-June-1.jpg',
      summary: '旅行記やエッセイを手がけた作家。ニューカレドニア旅行を描いた『天国にいちばん近い島』で知られる。'
    },
    gNakanoTaiga: {
      title: '仲野太賀', type: '人物', year: '1993', creator: '俳優（1993–）',
      slug: 'nakano-taiga', order: 237, image: 'img/works/nakano-taiga.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nakano_Taiga_from_%2211_Rebels%22_at_Red_Carpet_of_the_Tokyo_International_Film_Festival_2024_(54577682191).jpg',
      summary: '映画やドラマで活動する俳優。菅田将暉のアルバム写真や宣材写真の撮影も手がけている。'
    },
    gHenriRousseau: {
      title: 'アンリ・ルソー', type: '人物', year: '1844', creator: '画家（1844–1910）',
      slug: 'henri-rousseau', order: 238, image: '',
      summary: 'フランスの画家。パリの植物園などで観察した植物や動物をもとに、熱帯の風景を描いた。'
    },
    gF5: {
      title: 'F-5', type: '乗り物', year: '1959', creator: 'ノースロップ',
      slug: 'f-5', order: 239, image: 'img/works/f-5.jpg',
      credit: '作者 Peng Chen／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:J-3005.jpg',
      summary: 'ノースロップが開発した超音速戦闘機。各国に輸出され、地上支援や迎撃などに用いられた。'
    },
    gNon: {
      title: 'のん', type: '人物', year: '1993', creator: '女優・ファッションモデル・歌手・芸術家・YouTuber（1993–）',
      slug: 'non', order: 240, image: 'img/works/non.jpg',
      credit: '作者 環境省エコジン／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E7%92%B0%E5%A2%83%E7%9C%81%E3%82%A8%E3%82%B3%E3%82%B8%E3%83%B3%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%93%E3%83%A5%E3%83%BC17%E3%81%AE%E3%82%932_(cropped).jpg',
      summary: '兵庫県出身の俳優・アーティスト。本作でアニメーション映画初主演を務め、主人公すずの声を演じた。'
    },
    gBryanCranston: {
      title: 'ブライアン・クランストン', type: '人物', year: '1956', creator: '俳優・演出家（1956–）',
      slug: 'bryan-cranston', order: 241, image: 'img/works/bryan-cranston.jpg',
      credit: '作者 PhilipRomano／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:BryanCranston-byPhilipRomano.jpg',
      summary: 'アメリカ合衆国の俳優、演出家。ドラマ『ブレイキング・バッド』でウォルター・ホワイトを演じた。'
    },
    gElizabethTaylor: {
      title: 'エリザベス・テイラー', type: '人物', year: '1932', creator: '女優・実業家・人道主義者（1932–2011）',
      slug: 'elizabeth-taylor', order: 242, image: 'img/works/elizabeth-taylor.jpg',
      credit: '作者 Studio publicity still／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Taylor,_Elizabeth_posed.jpg',
      summary: 'イギリス出身のアメリカ合衆国の俳優、実業家、人道主義者。映画界で長く活躍し、HIV/AIDS支援にも取り組んだ。'
    },
    gNatKingCole: {
      title: 'ナット・キング・コール', type: '人物', year: '1919', creator: 'ジャズ・ピアニスト、歌手（1919–1965）',
      slug: 'nat-king-cole', order: 243, image: 'img/works/nat-king-cole.jpg',
      credit: '作者 General Artists Corporation (management)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nat_King_Cole_1947.jpg',
      summary: 'アメリカのジャズ・ピアニストであり、歌手。ナット・キング・コール・トリオを率い、ピアノの演奏と温かみのある歌声で広く知られた。'
    },
    gVeniceInternationalFilmFestival: {
      title: 'ヴェネツィア国際映画祭', type: '出来事', year: '1932', creator: 'ヴェネツィア・ビエンナーレ',
      slug: 'venice-international-film-festival', order: 244, image: 'img/works/venice-international-film-festival.jpg',
      credit: '作者 dalbera from Paris, France／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Mostra_Internazionale_d%E2%80%99Arte_Cinematografica_(Venezia)_(4979198162).jpg',
      summary: 'イタリアのヴェネツィアで開かれる映画祭。1932年に初開催され、リド島を会場とする。'
    },
    gStanleyKubrick: {
      title: 'スタンリー・キューブリック', type: '人物', year: '1928', creator: '映画監督・脚本家・映画プロデューサー（1928–1999）',
      slug: 'stanley-kubrick', order: 245, image: 'img/works/stanley-kubrick.jpg',
      credit: '作者 Columbia Pictures／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Stanley_Kubrick_in_Dr._Strangelove_Trailer_(4)_Cropped.jpg',
      summary: 'アメリカの映画監督、脚本家、映画プロデューサー。『2001年宇宙の旅』などを手がけた。'
    },
    gSakonjoHiroshi: {
      title: '左近允洋', type: '人物', year: '1931', creator: '音響監督（1931–2008）',
      slug: 'sakonjo-hiroshi', order: 246, image: 'img/works/sakonjo-hiroshi.jpg',
      credit: '左近允洋の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%B7%A6%E8%BF%91%E5%85%81%E6%B4%8B.png',
      summary: '吹き替えやアニメーションの音響演出を手がけた音響監督。大島渚監督作『日本の夜と霧』には俳優として出演している。'
    },
    gVivienLeigh: {
      title: 'ヴィヴィアン・リー', type: '人物', year: '1913', creator: '女優（1913–1967）',
      slug: 'vivien-leigh', order: 247, image: 'img/works/vivien-leigh.jpg',
      credit: '作者 Fawcett Publications／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Vivien_Leigh_Scarlet.jpg',
      summary: 'イギリスの女優。映画『風と共に去りぬ』や『欲望という名の電車』で知られる。'
    },
    gYamazakiToyoko: {
      title: '山崎豊子', type: '人物', year: '1924', creator: '小説家（1924–2013）',
      slug: 'yamazaki-toyoko', order: 248, image: '',
      summary: '大阪市生まれの小説家。『白い巨塔』『大地の子』『沈まぬ太陽』などを執筆した。'
    },
    gTimBurton: {
      title: 'ティム・バートン', type: '人物', year: '1958', creator: '映画監督（1958–）',
      slug: 'tim-burton', order: 249, image: 'img/works/tim-burton.jpg',
      credit: '作者 Harald Krichel／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tim_Burton-63605.jpg',
      summary: 'アメリカの映画監督・アーティスト。『シザーハンズ』『ビートルジュース』など、実写とストップモーションの作品を手がける。'
    },
    gSaigoTakamori: {
      title: '西郷隆盛', type: '人物', year: '1828', creator: '政治家・軍人（1828–1877）',
      slug: 'saigo-takamori', order: 250, image: 'img/works/saigo-takamori.jpg',
      credit: '作者 Edoardo Chiossone (1833 - 1898)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Takamori_Saigo.jpg',
      summary: '明治維新を主導した政治家・軍人。薩長同盟や江戸城無血開城に関わり、明治政府で参議を務めた。'
    },
    gPhantomOfTheOperaMusical: {
      title: 'ミュージカル『オペラ座の怪人』', type: 'ミュージカル', year: '1986', creator: 'アンドルー・ロイド・ウェバー',
      slug: 'phantom-of-the-opera-musical', order: 251, image: '',
      summary: 'ガストン・ルルーの小説をもとに、アンドルー・ロイド・ウェバーが作曲したミュージカル。1986年にロンドンで初演された。'
    },
    gTokyoStory1953: {
      title: '小津安二郎『東京物語』', type: '映画', year: '1953', creator: '小津安二郎',
      slug: 'tokyo-story-1953', order: 252, image: 'img/works/tokyo-story-1953.jpg',
      credit: '作者 Shochiku Company, Limited (松竹株式会社, Shōchiku Kabushiki Gaisha／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tokyo_monogatari_poster.jpg',
      summary: '尾道に暮らす老夫婦が東京の子どもたちを訪ねる、小津安二郎監督の日本映画。'
    },
    gKazuoIshiguro: {
      title: 'カズオ・イシグロ', type: '人物', year: '1954', creator: '小説家（1954–）',
      slug: 'kazuo-ishiguro', order: 253, image: 'img/works/kazuo-ishiguro.jpg',
      credit: '作者 Martin Kraft／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:MKr378396_Kazuo_Ishiguro_(A_Pale_View_of_Hills,_Cannes_2025).jpg',
      summary: '長崎生まれのイギリスの小説家。『日の名残り』で1989年のブッカー賞を受賞し、2017年にノーベル文学賞を受けた。'
    },
    gRobertSchumann: {
      title: 'ロベルト・シューマン', type: '人物', year: '1810', creator: '作曲家（1810–1856）',
      slug: 'robert-schumann', order: 254, image: 'img/works/robert-schumann.jpg',
      credit: '作者 Adolph von Menzel／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Robert_Schumann.jpg',
      summary: 'ドイツ・ロマン派を代表する作曲家。ピアノ曲や歌曲をはじめ、交響曲から合唱曲まで幅広い作品を残した。'
    },
    gOrsonWelles: {
      title: 'オーソン・ウェルズ', type: '人物', year: '1915', creator: '映画監督・脚本家（1915–1985）',
      slug: 'orson-welles', order: 255, image: 'img/works/orson-welles.jpg',
      credit: '作者 Carl Van Vechten／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Orson_Welles_1937.jpg',
      summary: 'アメリカの映画監督、脚本家、俳優。ラジオや舞台でも活動し、映画『市民ケーン』などを監督した。'
    },
    gAshikagaYoshimasa: {
      title: '足利義政', type: '人物', year: '1436', creator: '室町幕府第8代将軍（1436–1490）',
      slug: 'ashikaga-yoshimasa', order: 256, image: 'img/works/ashikaga-yoshimasa.jpg',
      credit: '作者 Attributed to Tosa Mitsunobu／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ashikaga_Yoshimasa.jpg',
      summary: '室町幕府第8代将軍。銀閣に代表される東山文化を築いた人物としても知られる。'
    },
    gGessho: {
      title: '月照', type: '人物', year: '1813', creator: '僧侶（1813–1858）',
      slug: 'gessho', order: 257, image: 'img/works/gessho.jpg',
      credit: '作者 published by 東洋文化協會 (The Eastern Culture Association)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gesho.jpg',
      summary: '清水寺成就院の住職を務めた幕末期の尊王攘夷派僧侶。西郷隆盛らと親交を結び、政治運動にも関わった。'
    },
    gToshiroMifune: {
      title: '三船敏郎', type: '人物', year: '1920', creator: '俳優（1920–1997）',
      slug: 'toshiro-mifune', order: 258, image: 'img/works/toshiro-mifune.jpg',
      credit: '作者 映画世界社 (Eiga Sekai Publications, Inc.)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Toshiro_Mifune_1954_Scan10003_160913.jpg',
      summary: '日本映画を代表する俳優の一人。黒澤明監督の『用心棒』では桑畑三十郎を演じた。'
    },
    gSunYatSen: {
      title: '孫文', type: '人物', year: '1866', creator: '中国の政治家・革命家（1866–1925）',
      slug: 'sun-yat-sen', order: 259, image: 'img/works/sun-yat-sen.jpg',
      credit: '作者 上海波尔照相馆／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%AD%99%E4%B8%AD%E5%B1%B1%E8%82%96%E5%83%8F.jpg',
      summary: '中国の革命家で、初代中華民国臨時大総統。日本に亡命して活動し、東京で中国革命同盟会を創設した。'
    },
    gStevenSpielberg: {
      title: 'スティーヴン・スピルバーグ', type: '人物', year: '1946', creator: '映画監督・映画プロデューサー（1946–）',
      slug: 'steven-spielberg', order: 260, image: 'img/works/steven-spielberg.jpg',
      credit: '作者 Martin Kraft／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:MKr25402_Steven_Spielberg_(Berlinale_2023)_(3x4_cropped).jpg',
      summary: 'アメリカ合衆国の映画監督、映画プロデューサー。2005年にH・G・ウェルズの小説『宇宙戦争』を映画化した。'
    },
    gMadeleine: {
      title: 'マドレーヌ', type: '料理', year: '1755', creator: 'ジャン・アヴィス',
      slug: 'madeleine', order: 261, image: 'img/works/madeleine.jpg',
      credit: '作者 myself (Bernard Leprêtre)／CC BY-SA 2.5／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Madeleines_de_Commercy.jpg',
      summary: '貝殻形の小さな焼き菓子。フランス北東部ロレーヌ地方のコメルシーと結びついた名物として知られる。'
    },
    gTakashiYamazaki: {
      title: '山崎貴', type: '人物', year: '1964', creator: '映画監督（1964–）',
      slug: 'takashi-yamazaki', order: 262, image: 'img/works/takashi-yamazaki.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yamazaki_Takashi_from_%22Godzilla_Minus_One%22_at_Red_Carpet_of_the_Tokyo_International_Film_Festival_2023_(53348355520)_(cropped)_(2).jpg',
      summary: '長野県松本市生まれの映画監督・脚本家・VFX制作者。映画『ジュブナイル』で監督デビューし、実写映画やアニメーション映画を手がける。'
    },
    gAlbertEinstein: {
      title: 'アルベルト・アインシュタイン', type: '人物', year: '1879', creator: '理論物理学者（1879–1955）',
      slug: 'albert-einstein', order: 263, image: 'img/works/albert-einstein.jpg',
      credit: '作者 Oren Jack Turner／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Albert_Einstein_Head_cleaned.jpg',
      summary: '相対性理論などで知られるドイツ出身の理論物理学者。科学上の業績に加え、政治や平和をめぐる発言でも知られる。'
    },
    gYoshidaShoin: {
      title: '吉田松陰', type: '人物', year: '1830', creator: '志士・思想家（1830–1859）',
      slug: 'yoshida-shoin', order: 264, image: 'img/works/yoshida-shoin.jpg',
      credit: '吉田松陰の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yoshida_Shoin2.jpg',
      summary: '長州藩士・思想家。萩で松下村塾を主宰し、幕末から明治にかけて活躍する人々を育てた。'
    },
    gRosannaArquette: {
      title: 'ロザンナ・アークエット', type: '人物', year: '1959', creator: '俳優（1959–）',
      slug: 'rosanna-arquette', order: 265, image: 'img/works/rosanna-arquette.jpg',
      credit: '作者 Bryan Berlin／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rosanna_Arquette_Blue_Moon-23.jpg',
      summary: '米国の俳優、映画監督、活動家。映画やテレビに出演し、ドキュメンタリーの監督・制作も手がける。'
    },
    gTowerOfLondon: {
      title: 'ロンドン塔', type: '場所', year: '1078', creator: 'ウィリアム1世（征服王ウィリアム）',
      slug: 'tower-of-london', order: 266, image: 'img/works/tower-of-london.jpg',
      credit: '作者 pikous／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tower_of_London,_April_2006.jpg',
      summary: 'テムズ川北岸に築かれた中世の要塞。11世紀から王宮や牢獄などとして使われ、1988年に世界遺産に登録された。'
    },
    gMatsueTetsuaki: {
      title: '松江哲明', type: '人物', year: '1977', creator: '映画監督（1977–）',
      slug: 'matsue-tetsuaki', order: 267, image: 'img/works/matsue-tetsuaki.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Matsue_Tetsuaki_from_%22DDT-_Dramatic_Dream_Team!!%22_at_Opening_Ceremony_of_the_Tokyo_International_Film_Festival_2016_(33513662441).jpg',
      summary: 'ドキュメンタリー映画を中心に手がける映画監督。『あんにょんキムチ』『ライブテープ』などを監督した。'
    },
    gEkoin: {
      title: '回向院', type: '場所', year: '1667', creator: '浄土宗 豊国山 回向院',
      slug: 'ekoin', order: 268, image: 'img/works/ekoin.jpg',
      credit: '作者 Utagawa Hiroshige／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:100_views_edo_005.jpg',
      summary: '東京都墨田区両国にある浄土宗の寺院。明暦の大火の犠牲者を弔う万人塚を起源とする。'
    },
    gJohnFord: {
      title: 'ジョン・フォード', type: '人物', year: '1894', creator: '映画監督（1894–1973）',
      slug: 'john-ford', order: 269, image: 'img/works/john-ford.jpg',
      credit: '作者 Los Angeles Daily News／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:John_Ford_1946.jpg',
      summary: 'アメリカの映画監督。西部劇をはじめ、アメリカ社会や家族を描く作品を数多く手がけた。'
    },
    gGuyFawkes: {
      title: 'ガイ・フォークス', type: '人物', year: '1570', creator: '兵士（1570–1606）',
      slug: 'guy-fawkes', order: 270, image: 'img/works/guy-fawkes.jpg',
      credit: '作者 George Cruikshank／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Guy_Fawkes_by_Cruikshank.jpg',
      summary: '1605年の火薬陰謀事件に加わり、議会地下に運び込まれた火薬の管理を任されたイングランドの兵士。後世には反体制の象徴としても知られる。'
    },
    gAynRand: {
      title: 'アイン・ランド', type: '人物', year: '1905', creator: '作家・思想家（1905–1982）',
      slug: 'ayn-rand', order: 271, image: 'img/works/ayn-rand.jpg',
      credit: '作者 Photo portrait credited to "Talbot" (though not on original ／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ayn_Rand_(1943_Talbot_portrait).jpg',
      summary: 'ロシア生まれの作家・思想家。『水源』『肩をすくめるアトラス』などの小説と、客観主義と名づけた思想で知られる。'
    },
    gKiyomizuDera: {
      title: '清水寺', type: '場所', year: '778', creator: '賢心（後に延鎮と改名）',
      slug: 'kiyomizu-dera', order: 272, image: 'img/works/kiyomizu-dera.jpg',
      credit: '作者 Martin Falbisoner／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-02.jpg',
      summary: '京都市東山区にある仏教寺院。境内の成就院は、幕末に月照が住職を務めた塔頭である。'
    },
    gKatherineJackson: {
      title: 'キャサリン・ジャクソン', type: '人物', year: '1930', creator: '音楽家・主婦（1930–）',
      slug: 'katherine-jackson', order: 273, image: '',
      summary: 'マイケル・ジャクソンらの母。子どもたちにフォークソングを教え、家庭の音楽的な環境を支えた。'
    },
    gEisakuSato: {
      title: '佐藤栄作', type: '人物', year: '1901', creator: '政治家（1901–1975）',
      slug: 'eisaku-sato', order: 274, image: 'img/works/eisaku-sato.jpg',
      credit: '作者 内閣官房内閣広報室／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Eisaku_Sato_19641109.jpg',
      summary: '日本の政治家。第61・62・63代内閣総理大臣を務めた。'
    },
    gAndreiTarkovsky: {
      title: 'アンドレイ・タルコフスキー', type: '人物', year: '1932', creator: '映画監督（1932–1986）',
      slug: 'andrei-tarkovsky', order: 275, image: 'img/works/andrei-tarkovsky.jpg',
      credit: 'アンドレイ・タルコフスキーの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Andrei_tarkovsky_stamp_russia_2007.jpg',
      summary: 'ソ連の映画監督。『鏡』『惑星ソラリス』『ストーカー』などを監督した。'
    },
    gJohnLasseter: {
      title: 'ジョン・ラセター', type: '人物', year: '1957', creator: '映画監督・アニメーション作家（1957–）',
      slug: 'john-lasseter', order: 276, image: 'img/works/john-lasseter.jpg',
      credit: '作者 nicolas genin from Paris, France／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:John_Lasseter_2_cropped_2009.jpg',
      summary: 'アメリカの映画監督、プロデューサー、アニメーション作家。『トイ・ストーリー』などを監督し、宮崎駿作品の英語版制作にも携わった。'
    },
    gAbsinthe: {
      title: 'アブサン', type: '酒類', year: '1887', creator: 'フィンセント・ファン・ゴッホ',
      slug: 'absinthe', order: 277, image: 'img/works/absinthe.jpg',
      credit: '作者 Eric Litton／CC BY-SA 2.5／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Absinthe-glass.jpg',
      summary: 'ニガヨモギ、アニス、フェンネルなどの植物を蒸留してつくる酒。19世紀のパリでは芸術家たちにも親しまれ、絵の題材にもなった。'
    },
    gSakanaKun: {
      title: 'さかなクン', type: '人物', year: '1975', creator: '魚類学者・タレント・イラストレーター（1975–）',
      slug: 'sakana-kun', order: 278, image: 'img/works/sakana-kun.jpg',
      credit: '作者 環境省／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Masayuki_Miyazawa_cropped_2_Masayuki_Miyazawa_20141024.jpg',
      summary: '魚類への深い知識で知られ、講演や著作、イラスト制作などで活動する人物。自叙伝をもとにした映画『さかなのこ』では原作者を務めた。'
    },
    gLouisPhilippe: {
      title: 'ルイ・フィリップ', type: '人物', year: '1773', creator: 'フランス国王（1773–1850）',
      slug: 'louis-philippe', order: 279, image: 'img/works/louis-philippe.jpg',
      credit: '作者 Franz Xaver Winterhalter／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:1841_portrait_painting_of_Louis_Philippe_I_(King_of_the_French)_by_Winterhalter.jpg',
      summary: 'オルレアン朝のフランス国王。1830年から1848年まで在位した。'
    },
    gVictoria: {
      title: 'ヴィクトリア', type: '人物', year: '1819', creator: 'イギリス女王（1819–1901）',
      slug: 'victoria', order: 280, image: 'img/works/victoria.jpg',
      credit: '作者 Alexander Bassano／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Queen_Victoria_-Golden_Jubilee_-3a_cropped.JPG',
      summary: '1837年に即位し、1901年まで在位したイギリス女王。'
    },
    gGastonLeroux: {
      title: 'ガストン・ルルー', type: '人物', year: '1868', creator: '小説家（1868–1927）',
      slug: 'gaston-leroux', order: 281, image: '',
      summary: 'フランスの小説家。『オペラ座の怪人』など、謎と冒険を描く作品を残した。'
    },
    gMiyazakiToten: {
      title: '宮崎滔天', type: '人物', year: '1871', creator: '社会運動家（1871–1922）',
      slug: 'miyazaki-toten', order: 282, image: 'img/works/miyazaki-toten.jpg',
      credit: '宮崎滔天の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Miyazaki_Toten.jpg',
      summary: '熊本出身の社会運動家。中国革命に関わり、孫文の革命運動を支援した。'
    },
    gEijiTsuburaya: {
      title: '円谷英二', type: '人物', year: '1901', creator: '特撮監督（1901–1970）',
      slug: 'eiji-tsuburaya', order: 283, image: 'img/works/eiji-tsuburaya.jpg',
      credit: '作者 Tsuburaya Productions／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Eiji_Tsuburaya_1966.jpg',
      summary: '日本の特撮監督。東宝で映画の特殊撮影を手がけ、円谷特技プロダクション（現・円谷プロダクション）を創設した。'
    },
    gIsaoTomita: {
      title: '冨田勲', type: '人物', year: '1932', creator: '作曲家・シンセサイザー奏者（1932–2016）',
      slug: 'isao-tomita', order: 284, image: '',
      summary: '日本の作曲家、編曲家、シンセサイザー奏者。クラシック音楽を電子音で再構成した作品や立体音響で知られる。'
    },
    gThamesRiver: {
      title: 'テムズ川', type: '場所', year: '1605', creator: '自然形成',
      slug: 'thames-river', order: 285, image: 'img/works/thames-river.jpg',
      credit: '作者 Gb4dot_rivers.svg : * Gb4dot_merged_mapcolors.svg : Wereon ,／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gb4dot_rivers_England.png',
      summary: 'イングランド南部を流れ、ロンドンを通る川。歴史的に人や物資を運ぶ水路としても使われてきた。'
    },
    gTsujiMasanobu: {
      title: '辻政信', type: '人物', year: '1902', creator: '陸軍軍人、政治家（1902–1968）',
      slug: 'tsuji-masanobu', order: 286, image: 'img/works/tsuji-masanobu.jpg',
      credit: '辻政信の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tuji_Masanobu.jpg',
      summary: '陸軍の作戦参謀を務め、戦後は政治家となった人物。1961年にラオスで行方不明となり、のちに死亡宣告された。'
    },
    gAkutagawaRyunosuke: {
      title: '芥川龍之介', type: '人物', year: '1892', creator: '日本の作家（1892–1927）',
      slug: 'akutagawa-ryunosuke', order: 287, image: 'img/works/akutagawa-ryunosuke.jpg',
      credit: '作者 - The person in the photo is Ryunosuke Akutagawa.／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:AkutagawaRyunosuke.jpg',
      summary: '短編小説を中心に、日本近代文学を代表する作品を残した作家。初期には西洋文学の翻訳も手がけた。'
    },
    gOliverStone: {
      title: 'オリバー・ストーン', type: '人物', year: '1946', creator: '映画監督（1946–）',
      slug: 'oliver-stone', order: 288, image: 'img/works/oliver-stone.jpg',
      credit: '作者 Gage Skidmore／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Oliver_Stone_by_Gage_Skidmore.jpg',
      summary: 'アメリカの映画監督、脚本家、映画プロデューサー。『プラトーン』『JFK』『ニクソン』などを監督した。'
    },
    gRiteOfSpring: {
      title: '『春の祭典』', type: '音楽', year: '1913', creator: 'イーゴリ・ストラヴィンスキー',
      slug: 'rite-of-spring', order: 289, image: 'img/works/rite-of-spring.jpg',
      credit: '『春の祭典』の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:RiteofSpringDancers.jpg',
      summary: 'ストラヴィンスキーがバレエ・リュスのために作曲したバレエ音楽。1913年、ニジンスキー振付の舞台としてパリで初演された。'
    },
    gAkiraKurosawa: {
      title: '黒澤明', type: '人物', year: '1910', creator: '映画監督（1910–1998）',
      slug: 'akira-kurosawa', order: 290, image: 'img/works/akira-kurosawa.jpg',
      credit: '作者 キネマ旬報社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kinema-Junpo-1960-December-Special-1.jpg',
      summary: '日本の映画監督。『羅生門』『七人の侍』『乱』などを監督した。'
    },
    gLightyear2022: {
      title: '『バズ・ライトイヤー』', type: 'アニメ', year: '2022', creator: 'アンガス・マクレーン',
      slug: 'lightyear-2022', order: 291, image: 'img/works/lightyear-2022.jpg',
      credit: '作者 Disney Pixar Animation Studios／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lightyear_movie_title_teaser.jpg',
      summary: 'ピクサー制作のアニメーション映画。『トイ・ストーリー』の玩具バズ・ライトイヤーのもとになった宇宙飛行士を描く。'
    },
    gMitsubishiG4m: {
      title: '一式陸上攻撃機', type: '乗り物', year: '1939', creator: '三菱重工業',
      slug: 'mitsubishi-g4m', order: 292, image: 'img/works/mitsubishi-g4m.jpg',
      credit: '一式陸上攻撃機の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:G4M-49.jpg',
      summary: '三菱が開発した日本海軍の双発陸上攻撃機。太平洋戦争で運用された。'
    },
    gGoetheFaust: {
      title: '『ファウスト』', type: '戯曲', year: '1808', creator: 'ヨハン・ヴォルフガング・フォン・ゲーテ',
      slug: 'goethe-faust', order: 293, image: 'img/works/goethe-faust.jpg',
      credit: '『ファウスト』の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Faust_by_Eug%C3%A8ne_Ferdinand_Victor_Delacroix.jpg',
      summary: 'ゲーテがファウスト博士伝説をもとに書いた二部構成の韻文戯曲。第一部は1808年、第二部は1833年に発表された。'
    },
    gJiroHorikoshi: {
      title: '堀越二郎', type: '人物', year: '1903', creator: '航空技術者（1903–1982）',
      slug: 'jiro-horikoshi', order: 294, image: '',
      summary: '零式艦上戦闘機の設計者として知られる日本の航空技術者。宮崎駿監督の映画『風立ちぬ』では、彼の半生をもとにした主人公が描かれた。'
    },
    gVincentPrice: {
      title: 'ヴィンセント・プライス', type: '人物', year: '1911', creator: '俳優（1911–1993）',
      slug: 'vincent-price', order: 295, image: 'img/works/vincent-price.jpg',
      credit: 'ヴィンセント・プライスの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Vincent_Price_holding_replica_of_Peter_Lorre%27s_head.jpg',
      summary: '舞台、映画、テレビで活躍したアメリカの俳優。美術品の収集家、芸術支援者としても知られる。'
    },
    gJimiHendrix: {
      title: 'ジミ・ヘンドリックス', type: '人物', year: '1942', creator: 'ギタリスト（1942–1970）',
      slug: 'jimi-hendrix', order: 296, image: 'img/works/jimi-hendrix.jpg',
      credit: 'ジミ・ヘンドリックスの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jimi_Hendrix_cropped.jpg',
      summary: 'アメリカのギタリスト、シンガーソングライター。ジミ・ヘンドリックス・エクスペリエンスを率い、エレクトリックギターの音色と奏法を広げた。'
    },
    gJackieChan: {
      title: 'ジャッキー・チェン', type: '人物', year: '1954', creator: '俳優・映画プロデューサー（1954–）',
      slug: 'jackie-chan', order: 297, image: 'img/works/jackie-chan.jpg',
      credit: '作者 Eva Rinaldi／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jackie_Chan_July_2016.jpg',
      summary: '香港生まれの俳優、監督、映画プロデューサー。香港映画で活動を始め、アクションと喜劇を組み合わせた作品で知られる。'
    },
    gBread: {
      title: 'パン', type: '食品', year: '1842', creator: '江川太郎左衛門',
      slug: 'bread', order: 298, image: 'img/works/bread.jpg',
      credit: '作者 Peggy Greb, USDA ARS／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Various_grains.jpg',
      summary: '小麦粉などの粉を主原料に、生地を発酵させて焼き上げる食品。形や材料は土地や作り手によってさまざまに変わる。'
    },
    gRichardIii: {
      title: 'リチャード3世', type: '人物', year: '1452', creator: 'イングランド王（1452–1485）',
      slug: 'richard-iii', order: 299, image: 'img/works/richard-iii.jpg',
      credit: 'リチャード3世の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:King_Richard_III.jpg',
      summary: 'ヨーク公リチャードとセシリー・ネヴィルの子。1483年に即位し、ヨーク朝最後のイングランド王となった。'
    },
    gFrankensteinMaryShelley: {
      title: '『フランケンシュタイン』', type: '小説', year: '1818', creator: 'メアリー・シェリー',
      slug: 'frankenstein-mary-shelley', order: 300, image: 'img/works/frankenstein-mary-shelley.jpg',
      credit: '作者 Theodor von Holst／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Frankenstein.1831.inside-cover.jpg',
      summary: 'メアリー・シェリーが1818年に刊行したゴシック小説。生命を作り出そうとするヴィクター・フランケンシュタインの物語である。'
    },
    gIshiroHonda: {
      title: '本多猪四郎', type: '人物', year: '1911', creator: '映画監督（1911–1993）',
      slug: 'ishiro-honda', order: 301, image: 'img/works/ishiro-honda.jpg',
      credit: '作者 キネマ旬報社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kinema-Junpo-1962-April-early-7.jpg',
      summary: '『ゴジラ』などの特撮映画を監督した映画監督。黒澤明とは助監督時代からの親友で、『夢』では演出補佐を務めた。'
    },
    gIiNaosuke: {
      title: '井伊直弼', type: '人物', year: '1815', creator: '幕府大老・彦根藩主（1815–1860）',
      slug: 'ii-naosuke', order: 302, image: 'img/works/ii-naosuke.jpg',
      credit: '作者 京狩野家第9代 狩野永岳 (Kanō Eigaku (1790～1867))／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ii_Naosuke.jpg',
      summary: '江戸時代末期の幕府大老、彦根藩主。桜田門外の変で暗殺された。'
    },
    gSamuelLJackson: {
      title: 'サミュエル・L・ジャクソン', type: '人物', year: '1948', creator: '俳優（1948–）',
      slug: 'samuel-l-jackson', order: 303, image: 'img/works/samuel-l-jackson.jpg',
      credit: '作者 Philip Romano／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:SamuelLJackson.jpg',
      summary: 'アメリカの俳優。タランティーノ監督作を含む多くの映画に出演している。'
    },
    gJohnKeats: {
      title: 'ジョン・キーツ', type: '人物', year: '1795', creator: '詩人（1795–1821）',
      slug: 'john-keats', order: 304, image: 'img/works/john-keats.jpg',
      credit: '作者 William Hilton／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:John_Keats_by_William_Hilton_circa_1822.jpg',
      summary: 'イギリスの詩人。『ギリシアの壺のオード』などの詩で、芸術と時間、移ろう生の関係を描いた。'
    },
    gJunichiroTanizaki: {
      title: '谷崎潤一郎', type: '人物', year: '1886', creator: '小説家（1886–1965）',
      slug: 'junichiro-tanizaki', order: 305, image: 'img/works/junichiro-tanizaki.jpg',
      credit: '作者 Ihei Kimura／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Tanizaki_Jun%27ichir%C5%8D_-_Atami_-_1950_-_Kimura_Ihei.png',
      summary: '東京生まれの小説家。『刺青』『痴人の愛』『細雪』などを残し、関東大震災後は関西に移った。'
    },
    gSwanLake: {
      title: '『白鳥の湖』', type: '音楽', year: '1877', creator: 'ピョートル・チャイコフスキー',
      slug: 'swan-lake', order: 306, image: 'img/works/swan-lake.jpg',
      credit: '作者 KCBalletMedia／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Devon_Carney_and_Marie_Christine_Mouis_-_Swan_Lake_(26388722480).jpg',
      summary: 'チャイコフスキーが作曲したバレエ音楽、およびその音楽を用いたバレエ作品。1877年にモスクワのボリショイ劇場で初演された。'
    },
    gNikkoToshogu: {
      title: '日光東照宮', type: '場所', year: '1617', creator: '日光東照宮',
      slug: 'nikko-toshogu', order: 307, image: 'img/works/nikko-toshogu.jpg',
      credit: '作者 Jpatokal／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nikko_Toshogu_Yomeimon_Gate_2024.jpg',
      summary: '徳川家康を主祭神とする、栃木県日光市の神社。社殿の彫刻や陽明門で知られる。'
    },
    gLuchinoVisconti: {
      title: 'ルキノ・ヴィスコンティ', type: '人物', year: '1906', creator: '映画監督・舞台演出家（1906–1976）',
      slug: 'luchino-visconti', order: 308, image: 'img/works/luchino-visconti.jpg',
      credit: '作者 Marisa Rastellini (Mondadori Publisher)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Luchino_Visconti_1972b.jpg',
      summary: 'イタリアの映画・舞台演出家。カミュの小説『異邦人』を原作とする映画『Lo straniero』を監督した。'
    },
    gToyaMaruDisaster: {
      title: '洞爺丸事故', type: '出来事', year: '1954', creator: '日本国有鉄道',
      slug: 'toya-maru-disaster', order: 309, image: 'img/works/toya-maru-disaster.jpg',
      credit: '洞爺丸事故の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Toya-Maru_Disaster.JPG',
      summary: '1954年9月、台風15号の影響で青函連絡船・洞爺丸が函館湾で転覆した海難事故。'
    },
    gTouchukenKumoemon: {
      title: '桃中軒雲右衛門', type: '人物', year: '1873', creator: '浪曲師（1873–1916）',
      slug: 'touchuken-kumoemon', order: 310, image: '',
      summary: '明治・大正期の浪曲師。浪曲の台本や演出を整え、浪曲の社会的地位を高めた。'
    },
    gKitaojiRosanjin: {
      title: '北大路魯山人', type: '人物', year: '1883', creator: '芸術家（1883–1959）',
      slug: 'kitaoji-rosanjin', order: 311, image: 'img/works/kitaoji-rosanjin.jpg',
      credit: '作者 Bungei Shunjū／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rosanjin_Kita%C5%8Dji_1954.jpg',
      summary: '書、篆刻、陶芸、料理など幅広い分野で活動した日本の芸術家。東京・赤坂の星岡茶寮を運営した。'
    },
    gRichardWagner: {
      title: 'リヒャルト・ワーグナー', type: '人物', year: '1813', creator: '作曲家・指揮者（1813–1883）',
      slug: 'richard-wagner', order: 312, image: 'img/works/richard-wagner.jpg',
      credit: '作者 Franz Hanfstaengl／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:RichardWagner.jpg',
      summary: 'ドイツの作曲家・指揮者。オペラ『タンホイザー』などを作曲した。'
    },
    gGustaveFlaubert: {
      title: 'ギュスターヴ・フローベール', type: '人物', year: '1821', creator: '小説家（1821–1880）',
      slug: 'gustave-flaubert', order: 313, image: 'img/works/gustave-flaubert.jpg',
      credit: '作者 Nadar／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gustave_Flaubert.jpg',
      summary: 'フランスの小説家。『ボヴァリー夫人』『三つの物語』などを著した。'
    },
    gAbrahamMaslow: {
      title: 'アブラハム・マズロー', type: '人物', year: '1908', creator: '心理学者（1908–1970）',
      slug: 'abraham-maslow', order: 314, image: 'img/works/abraham-maslow.jpg',
      credit: '作者 William Carter／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Photo_of_Abraham_Harold_Maslow_by_William_Carter_(cropped).jpg',
      summary: 'アメリカの心理学者。自己実現や人間の可能性を論じ、人間性心理学の中心的な人物となった。'
    },
    gKremlin: {
      title: 'クレムリン', type: '場所', year: '1485', creator: 'イタリア人建築家',
      slug: 'kremlin', order: 315, image: 'img/works/kremlin.jpg',
      credit: '作者 Рустам Абдрахимов／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%D0%9A%D0%BB%D0%B0%D1%81%D1%81%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%B2%D0%B8%D0%B4_-_panoramio_(1).jpg',
      summary: 'モスクワ中心部にある城塞。宮殿や大聖堂を含む複合施設で、ソ連時代には政府中枢を指す呼び名にもなった。'
    },
    gKingKongManga1967: {
      title: '『キングコング』', type: '漫画', year: '1967', creator: '伊東章夫',
      slug: 'king-kong-manga-1967', order: 316, image: 'img/works/king-kong-manga-1967.jpg',
      credit: '作者 The chain of ownership of RKO properties after its demise in／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:King_Kong_Fay_Wray_1933.jpg',
      summary: '1967年のテレビアニメ放送に合わせて、『ぼくら』に連載されたコミカライズ版。キングコングと少年ボビーの物語を漫画にした作品。'
    },
    gRobertAHeinlein: {
      title: 'ロバート・A・ハインライン', type: '人物', year: '1907', creator: 'SF作家（1907–1988）',
      slug: 'robert-a-heinlein', order: 317, image: 'img/works/robert-a-heinlein.jpg',
      credit: 'ロバート・A・ハインラインの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Robert_A._Heinlein_(Doubleday_photo)_(retouched).jpg',
      summary: 'アメリカのSF作家。『夏への扉』『宇宙の戦士』『異星の客』などを著した。'
    },
    gSendaKoreya: {
      title: '千田是也', type: '人物', year: '1904', creator: '演出家・俳優・デザイナー（1904–1994）',
      slug: 'senda-koreya', order: 318, image: '',
      summary: '俳優座を創立し、演出家・俳優として新劇の発展に携わった。著書『近代俳優術』で演技術を理論化した。'
    },
    gEdwardElgar: {
      title: 'エドワード・エルガー', type: '人物', year: '1857', creator: '作曲家（1857–1934）',
      slug: 'edward-elgar', order: 319, image: 'img/works/edward-elgar.jpg',
      credit: 'エドワード・エルガーの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Edward_Elgar.jpg',
      summary: 'イギリスの作曲家、編曲家、指揮者。『エニグマ変奏曲』や行進曲『威風堂々』などで知られる。'
    },
    gGeorgeV: {
      title: 'ジョージ5世', type: '人物', year: '1865', creator: 'イギリス国王（1865–1936）',
      slug: 'george-v', order: 320, image: 'img/works/george-v.jpg',
      credit: '作者 Bassano Ltd／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:King_George_1923_LCCN2014715558_(cropped).jpg',
      summary: 'ウィンザー朝初代のイギリス国王。1910年から1936年まで在位した。'
    },
    gFrederickForsyth: {
      title: 'フレデリック・フォーサイス', type: '人物', year: '1938', creator: '小説家（1938–2025）',
      slug: 'frederick-forsyth', order: 321, image: 'img/works/frederick-forsyth.jpg',
      credit: '作者 Das blaue Sofa／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Frederick_Forsyth_-_01.jpg',
      summary: 'イギリスの小説家。スパイや国際政治を題材にしたスリラーで知られ、『マンハッタンの怪人』も執筆した。'
    },
    gElvisPresley: {
      title: 'エルヴィス・プレスリー', type: '人物', year: '1935', creator: '歌手・俳優（1935–1977）',
      slug: 'elvis-presley', order: 322, image: 'img/works/elvis-presley.jpg',
      credit: 'エルヴィス・プレスリーの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Elvis_Presley_Publicity_Photo,_1955_(cropped).jpg',
      summary: 'アメリカの歌手・俳優。ブルース、カントリー、ゴスペルなどを取り入れた音楽で、ロックンロールを大衆文化へ広げた。'
    },
    gJamesBond: {
      title: 'ジェームズ・ボンド', type: '小説', year: '1953', creator: 'イアン・フレミング',
      slug: 'james-bond', order: 323, image: 'img/works/james-bond.jpg',
      credit: '作者 SteveBancroft／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:James_Bond_Themed_Prop_Hire.jpg',
      summary: 'イアン・フレミングが創作した英国の秘密情報部員。1953年刊の『カジノ・ロワイヤル』で初登場した。'
    },
    gTogoHeihachiro: {
      title: '東郷平八郎', type: '人物', year: '1848', creator: '海軍軍人（1848–1934）',
      slug: 'togo-heihachiro', order: 324, image: 'img/works/togo-heihachiro.jpg',
      credit: '東郷平八郎の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:T%C5%8Dg%C5%8D_Heihachir%C5%8D.jpg',
      summary: '薩摩藩士を経て海軍軍人となり、日露戦争では連合艦隊司令長官を務めた。'
    },
    gWernerHerzog: {
      title: 'ヴェルナー・ヘルツォーク', type: '人物', year: '1942', creator: '映画監督・俳優（1942–）',
      slug: 'werner-herzog', order: 325, image: 'img/works/werner-herzog.jpg',
      credit: '作者 Harald Krichel／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Werner_Herzog-9290.jpg',
      summary: 'ドイツの映画監督、俳優、脚本家。『アギーレ／神の怒り』『フィツカラルド』などの作品で知られる。'
    },
    gTeresaTeng: {
      title: 'テレサ・テン', type: '人物', year: '1953', creator: '歌手（1953–1995）',
      slug: 'teresa-teng', order: 326, image: '',
      summary: '台湾出身の歌手。中国語や日本語などで歌い、アジア各地で親しまれた。'
    },
    gKurtVonnegut: {
      title: 'カート・ヴォネガット', type: '人物', year: '1922', creator: '小説家（1922–2007）',
      slug: 'kurt-vonnegut', order: 327, image: 'img/works/kurt-vonnegut.jpg',
      credit: '作者 WNET-TV/ PBS／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kurt_Vonnegut_1972.jpg',
      summary: 'アメリカの小説家。SFや風刺を取り入れた作品で知られ、日本でも広く読まれた。'
    },
    gGoichigoJiken: {
      title: '五・一五事件', type: '出来事', year: '1932', creator: '不詳',
      slug: 'goichigo-jiken', order: 328, image: 'img/works/goichigo-jiken.jpg',
      credit: '作者 Tokyo Asahi Shimbun／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tsuyoshi_Inukai_May_15_Incident_Asahi_Shimbun.png',
      summary: '1932年5月15日に東京で起きた反乱事件。海軍青年将校らが首相官邸などを襲撃した。'
    },
    gNodaKogo: {
      title: '野田高梧', type: '人物', year: '1893', creator: '脚本家（1893–1968）',
      slug: 'noda-kogo', order: 329, image: 'img/works/noda-kogo.jpg',
      credit: '野田高梧の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:The-Screenplay-Collections-by-Japanese-Writers-Volume-7-1.jpg',
      summary: '松竹を代表する脚本家。小津安二郎と共同で『東京物語』などの脚本を手がけた。'
    },
    gNikitaKhrushchev: {
      title: 'ニキータ・フルシチョフ', type: '人物', year: '1894', creator: '政治家（1894–1971）',
      slug: 'nikita-khrushchev', order: 330, image: 'img/works/nikita-khrushchev.jpg',
      credit: '作者 TASS／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:1956_Press_Photo_Communist_Party_Secretary_Nikita_S._Khrushchev_in_Moscow_(cropped).jpg',
      summary: 'ソビエト連邦の政治家。1953年から1964年まで同国の最高指導者を務めた。'
    },
    gMamoruOshii: {
      title: '押井守', type: '人物', year: '1951', creator: 'アニメーション監督（1951–）',
      slug: 'mamoru-oshii', order: 331, image: 'img/works/mamoru-oshii.jpg',
      credit: '作者 Niccolò Caranti／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Mamoru_Oshii_-_Lucca_Comics_%26_Games_2015.JPG',
      summary: '日本のアニメーション監督。アニメ映画『人狼 JIN-ROH』では原作・脚本を担った。'
    },
    gFranzKafka: {
      title: 'フランツ・カフカ', type: '人物', year: '1883', creator: '作家（1883–1924）',
      slug: 'franz-kafka', order: 332, image: 'img/works/franz-kafka.jpg',
      credit: 'フランツ・カフカの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Franz_Kafka,_1923.jpg',
      summary: 'プラハ生まれのドイツ語作家。『変身』『審判』など、不条理な状況に置かれる人間を描いた作品で知られる。'
    },
    gShinichiChiba: {
      title: '千葉真一', type: '人物', year: '1939', creator: '俳優・体操選手・空手家・歌手・芸能プロモーター・アクション監督・演出家・映画監督・映画プロデューサー（1939–2021）',
      slug: 'shinichi-chiba', order: 333, image: 'img/works/shinichi-chiba.jpg',
      credit: '作者 国際情報社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Chiba-Shinichi-1.jpg',
      summary: '日本を代表するアクション俳優。 Sonny Chibaの名でも知られ、映画やテレビで活躍した。'
    },
    gCharlesDeGaulle: {
      title: 'シャルル・ド・ゴール', type: '人物', year: '1890', creator: '政治家・軍人（1890–1970）',
      slug: 'charles-de-gaulle', order: 334, image: 'img/works/charles-de-gaulle.jpg',
      credit: '作者 Office of War Information, Overseas Picture Division. [1] Th／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:De_Gaulle-OWI.jpg',
      summary: 'フランスの政治家、軍人。第五共和政初代大統領として、1958年に大統領に選出された。'
    },
    gEdogawaRampo: {
      title: '江戸川乱歩', type: '人物', year: '1894', creator: '小説家（1894–1965）',
      slug: 'edogawa-rampo', order: 335, image: 'img/works/edogawa-rampo.jpg',
      credit: '江戸川乱歩の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rampo_Edogawa_02.jpg',
      summary: '日本の小説家。探偵小説を中心に執筆し、評論や随筆も残した。'
    },
    gOzuYasujiro: {
      title: '小津安二郎', type: '人物', year: '1903', creator: '映画監督・脚本家（1903–1963）',
      slug: 'ozu-yasujiro', order: 336, image: 'img/works/ozu-yasujiro.jpg',
      credit: '小津安二郎の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yasujiro_Ozu_01.jpg',
      summary: '日本映画を代表する映画監督、脚本家。家族の日常や世代の移り変わりを描いた作品で知られる。'
    },
    gSakanoueTamuramaro: {
      title: '坂上田村麻呂', type: '人物', year: '758', creator: '武将・公卿（758–811）',
      slug: 'sakanoue-tamuramaro', order: 337, image: 'img/works/sakanoue-tamuramaro.jpg',
      credit: '坂上田村麻呂の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sakanoue_Tamuramaro_sw.jpg',
      summary: '平安時代初期の武将・公卿。征夷大将軍として蝦夷征討に功績をあげた。'
    },
    gLibraryOfBabel: {
      title: '『バベルの図書館』', type: '小説', year: '1941', creator: 'ホルヘ・ルイス・ボルヘス',
      slug: 'library-of-babel', order: 338, image: 'img/works/library-of-babel.jpg',
      credit: '作者 Jorge Romeira／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ficciones_(1944).jpg',
      summary: 'ボルヘスの短編。あらゆる書物を収める図書館を、宇宙になぞらえて描く。'
    },
    gEdwardSnowden: {
      title: 'エドワード・スノーデン', type: '人物', year: '1983', creator: '元NSA・CIA職員、内部告発者（1983–）',
      slug: 'edward-snowden', order: 339, image: 'img/works/edward-snowden.jpg',
      credit: '作者 https://www.youtube.com/user/TheWikiLeaksChannel／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Edward_Snowden_2013-10-9_(1)_(cropped).jpg',
      summary: '米国家安全保障局（NSA）などに勤務し、2013年に米政府の情報収集活動を告発した人物。'
    },
    gNaikakuSoriDaijinKantei: {
      title: '内閣総理大臣官邸', type: '場所', year: '2002', creator: '内閣官房',
      slug: 'naikaku-sori-daijin-kantei', order: 340, image: 'img/works/naikaku-sori-daijin-kantei.jpg',
      credit: '作者 内閣官房内閣広報室／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kantei_PM_Japan_Residence.jpg',
      summary: '東京都千代田区永田町にある、内閣総理大臣の執務や閣議などに使われる施設。現在の官邸は2002年に開館した。'
    },
    gShibuyaScrambleCrossing: {
      title: '渋谷スクランブル交差点', type: '場所', year: '1973', creator: '渋谷区',
      slug: 'shibuya-scramble-crossing', order: 341, image: 'img/works/shibuya-scramble-crossing.jpg',
      credit: '作者 Kakidai／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:2018_Shibuya_Crossing.jpg',
      summary: '東京都渋谷区、渋谷駅前にある歩行者用のスクランブル交差点。大勢の人が行き交う東京の風景として知られる。'
    },
    gKabayamaSukenori: {
      title: '樺山資紀', type: '人物', year: '1837', creator: '陸軍・海軍軍人、政治家（1837–1922）',
      slug: 'kabayama-sukenori', order: 342, image: 'img/works/kabayama-sukenori.jpg',
      credit: '樺山資紀の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kabayama_Sukenori.jpg',
      summary: '薩摩藩士の家に生まれ、陸海軍の軍人と政治家を務めた。1891年の「蛮勇演説」でも知られる。'
    },
    gHectorBerlioz: {
      title: 'エクトル・ベルリオーズ', type: '人物', year: '1803', creator: '作曲家（1803–1869）',
      slug: 'hector-berlioz', order: 343, image: 'img/works/hector-berlioz.jpg',
      credit: '作者 cabinet card, stamped "Franck, Phot(ographer)" (Paris); Fran／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hector_Berlioz_Crop.jpg',
      summary: 'フランスの作曲家。ゲーテの『ファウスト』に基づく作品を若き日から晩年まで手がけた。'
    },
    gWesAnderson: {
      title: 'ウェス・アンダーソン', type: '人物', year: '1969', creator: '映画監督（1969–）',
      slug: 'wes-anderson', order: 344, image: 'img/works/wes-anderson.jpg',
      credit: '作者 Diana Ringo／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Wes_Anderson_at_the_2018_Berlin_Film_Festival.jpg',
      summary: '米国の映画監督、脚本家。『犬ヶ島』など、独自の美術設計を生かした映画を手がける。'
    },
    gAlfredHitchcock: {
      title: 'アルフレッド・ヒッチコック', type: '人物', year: '1899', creator: '映画製作者（1899–1980）',
      slug: 'alfred-hitchcock', order: 345, image: 'img/works/alfred-hitchcock.jpg',
      credit: '作者 Ante Brkan／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hitchcock,_Alfred_02.jpg',
      summary: 'イギリス生まれの映画製作者。サスペンス映画の演出で知られる。'
    },
    gAsamaSansoIncident: {
      title: 'あさま山荘事件', type: '出来事', year: '1972', creator: '連合赤軍',
      slug: 'asama-sanso-incident', order: 346, image: 'img/works/asama-sanso-incident.jpg',
      credit: '作者 nattou／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Asama_sansou.jpg',
      summary: '1972年2月、連合赤軍のメンバーが長野県軽井沢町のあさま山荘に人質を取って立てこもった事件。'
    },
    gUmbertoEco: {
      title: 'ウンベルト・エーコ', type: '人物', year: '1932', creator: '記号論哲学者・小説家・中世研究者・文芸評論家（1932–2016）',
      slug: 'umberto-eco', order: 347, image: 'img/works/umberto-eco.jpg',
      credit: '作者 Università Reggio Calabria／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Umberto_Eco_04.jpg',
      summary: 'イタリアの記号論哲学者、小説家、中世研究者、文芸評論家。小説『薔薇の名前』で知られる。'
    },
    gCannesFilmFestival: {
      title: 'カンヌ国際映画祭', type: '出来事', year: '1946', creator: 'カンヌ国際映画祭',
      slug: 'cannes-film-festival', order: 348, image: 'img/works/cannes-film-festival.jpg',
      credit: '作者 No machine-readable author provided. Nikita~commonswiki assu／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Cannes.Redcarpet.jpg',
      summary: 'フランス・カンヌで毎年開かれる国際映画祭。世界各地の映画が集まり、賞が贈られる。'
    },
    gNiNirokuJiken: {
      title: '二・二六事件', type: '出来事', year: '1936', creator: '青年将校ら',
      slug: 'ni-niroku-jiken', order: 349, image: 'img/works/ni-niroku-jiken.jpg',
      credit: '二・二六事件の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:2_26_Incident.jpg',
      summary: '1936年2月、東京で陸軍の青年将校らが起こしたクーデター未遂事件。'
    },
    gGeorgeEliot: {
      title: 'ジョージ・エリオット', type: '人物', year: '1819', creator: '小説家（1819–1880）',
      slug: 'george-eliot', order: 350, image: 'img/works/george-eliot.jpg',
      credit: '作者 replica by François D’Albert Durade (1804–1886)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:George_Eliot,_por_Fran%C3%A7ois_D%27Albert_Durade.jpg',
      summary: '本名メアリー・アン・エヴァンズ。『牧師館物語』『アダム・ビード』『ミドルマーチ』などで知られるヴィクトリア朝の小説家。'
    },
    gEltonJohn: {
      title: 'エルトン・ジョン', type: '人物', year: '1947', creator: '歌手・作曲家（1947–）',
      slug: 'elton-john', order: 351, image: 'img/works/elton-john.jpg',
      credit: '作者 Raph_PH／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:EltonDocBFILFF101024_(4_of_17)_(cropped).jpg',
      summary: 'イギリスの歌手・作曲家。ラスベガスのシーザーズ・パレスで定期公演を行った。'
    },
    gMasakazuTamura: {
      title: '田村正和', type: '人物', year: '1943', creator: '俳優（1943–2021）',
      slug: 'masakazu-tamura', order: 352, image: 'img/works/masakazu-tamura.jpg',
      credit: '田村正和の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Masakazu_Tamura1966.jpg',
      summary: '時代劇や現代劇で活躍した俳優。『古畑任三郎』の主演で広く知られる。'
    },
    gFranzLiszt: {
      title: 'フランツ・リスト', type: '人物', year: '1811', creator: 'ピアニスト・作曲家（1811–1886）',
      slug: 'franz-liszt', order: 353, image: 'img/works/franz-liszt.jpg',
      credit: '作者 Franz Hanfstaengl／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Franz_Liszt.png',
      summary: 'ハンガリー生まれのピアニスト、作曲家。ヴァイマルで宮廷楽長を務め、『ローエングリン』の初演を実現させた。'
    },
    gNaruhito: {
      title: '徳仁', type: '人物', year: '1960', creator: '天皇（1960–）',
      slug: 'naruhito', order: 354, image: 'img/works/naruhito.jpg',
      credit: '作者 Presidencia de Guatemala／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Emperor_Naruhito_20250611_(54582524056,_cropped).jpg',
      summary: '日本の第126代天皇。オックスフォード留学中に18世紀のテムズ川水運史を研究した。'
    },
    gCatherineIi: {
      title: 'エカチェリーナ2世', type: '人物', year: '1729', creator: 'ロシア皇帝（1729–1796）',
      slug: 'catherine-ii', order: 355, image: 'img/works/catherine-ii.jpg',
      credit: '作者 After Alexander Roslin／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Catherine_II_after_Roslin,_Rokotov_(1780s,_Kunsthistorisches_Museum).jpg',
      summary: 'ロシア帝国の女帝。1762年から1796年まで在位し、エカチェリーナ大帝とも呼ばれる。'
    },
    gFriedrichNietzsche: {
      title: 'フリードリヒ・ニーチェ', type: '人物', year: '1844', creator: '哲学者（1844–1900）',
      slug: 'friedrich-nietzsche', order: 356, image: 'img/works/friedrich-nietzsche.jpg',
      credit: '作者 Gustav-Adolf Schultze (d. 1897)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nietzsche1882.jpg',
      summary: 'ドイツの哲学者。音楽にも関心を持ち、若い時期にはワーグナーを熱烈に支持した。'
    },
    gGoMizunooEmperor: {
      title: '後水尾天皇', type: '人物', year: '1596', creator: '天皇（1596–1680）',
      slug: 'go-mizunoo-emperor', order: 357, image: 'img/works/go-mizunoo-emperor.jpg',
      credit: '作者 Ogata Kōrin／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Emperor_Go-Mizunoo3.jpg',
      summary: '日本の第108代天皇。江戸幕府との緊張が深まるなか、1629年に譲位した。'
    },
    gHansZimmer: {
      title: 'ハンス・ジマー', type: '人物', year: '1957', creator: '映画音楽作曲家（1957–）',
      slug: 'hans-zimmer', order: 358, image: 'img/works/hans-zimmer.jpg',
      credit: '作者 Raph_PH／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sound007RAH041022_(43_of_69)_(52406449433)_(cropped).jpg',
      summary: 'ドイツ生まれの映画音楽作曲家。『インセプション』や『ダンケルク』など、クリストファー・ノーラン監督作にも楽曲を提供してきた。'
    },
    gGodzillaRaidsAgain: {
      title: '『ゴジラの逆襲』', type: '映画', year: '1955', creator: '監督：小田基義、特技監督：円谷英二',
      slug: 'godzilla-raids-again', order: 359, image: 'img/works/godzilla-raids-again.jpg',
      credit: '作者 Toho Company Ltd. (東宝株式会社, Tōhō Kabushiki-kaisha), © 1955／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gojira_no_gyakushu_poster.jpg',
      summary: '1955年公開の東宝映画。ゴジラに加え、新怪獣アンギラスが登場するシリーズ第2作。'
    },
    gOtaDokan: {
      title: '太田道灌', type: '人物', year: '1432', creator: '武将（1432–1486）',
      slug: 'ota-dokan', order: 360, image: 'img/works/ota-dokan.jpg',
      credit: '作者 Ōta Sukenobu／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Outa_Doukan.jpg',
      summary: '室町時代の武将。扇谷上杉氏の家宰として関東で活動し、江戸城を築いたことで知られる。'
    },
    gSigmundFreud: {
      title: 'ジークムント・フロイト', type: '人物', year: '1856', creator: '精神科医（1856–1939）',
      slug: 'sigmund-freud', order: 361, image: 'img/works/sigmund-freud.jpg',
      credit: '作者 Max Halberstadt／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sigmund_Freud,_by_Max_Halberstadt_(cropped).jpg',
      summary: 'オーストリアの精神科医、精神分析学の創始者。無意識や夢の研究を通じ、精神医学や人文科学に影響を与えた。'
    },
    gRisaWataya: {
      title: '綿矢りさ', type: '人物', year: '1984', creator: '小説家（1984–）',
      slug: 'risa-wataya', order: 362, image: 'img/works/risa-wataya.jpg',
      credit: '作者 Japanese Ministry of Foreign Affairs, Embassy of Japan in Po／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Risa_Wataya_(%E7%B6%BF%E7%9F%A2%E3%82%8A%E3%81%95)_at_Embassy_of_Japan_in_Poland_in_2013.jpg',
      summary: '京都府出身の小説家。2001年に『インストール』でデビューし、『蹴りたい背中』で芥川賞を受賞した。'
    },
    gRogerCorman: {
      title: 'ロジャー・コーマン', type: '人物', year: '1926', creator: '映画監督・プロデューサー（1926–2024）',
      slug: 'roger-corman', order: 363, image: 'img/works/roger-corman.jpg',
      credit: '作者 Angela George／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:RogerCormanHWOFOct2012.jpg',
      summary: 'アメリカの映画監督、プロデューサー。低予算映画を数多く手がけ、若い映画人に機会を与えた。'
    },
    gCocoChanel: {
      title: 'ココ・シャネル', type: '人物', year: '1883', creator: 'ファッションデザイナー（1883–1971）',
      slug: 'coco-chanel', order: 364, image: 'img/works/coco-chanel.jpg',
      credit: '作者 Los Angeles Times／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Coco_Chanel_in_Los_Angeles,_1931_(cropped).jpg',
      summary: 'フランスのファッションデザイナー。本名はガブリエル・シャネルで、20世紀の服飾に大きな影響を与えた。'
    },
    gLevTrotsky: {
      title: 'レフ・トロツキー', type: '人物', year: '1879', creator: '政治家・革命家（1879–1940）',
      slug: 'lev-trotsky', order: 365, image: 'img/works/lev-trotsky.jpg',
      credit: 'レフ・トロツキーの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B5%D0%B2_%D0%94%D0%B0%D0%B2%D0%B8%D0%B4%D0%BE%D0%B2%D0%B8%D1%87_%D0%A2%D1%80%D0%BE%D1%86%D0%BA%D0%B8%D0%B9.jpg',
      summary: 'ロシア帝国領ウクライナ生まれの政治家、革命家。ソ連を追われ、1937年からメキシコに亡命した。'
    },
    gCharlesGounod: {
      title: 'シャルル・グノー', type: '人物', year: '1818', creator: '作曲家（1818–1893）',
      slug: 'charles-gounod', order: 366, image: 'img/works/charles-gounod.jpg',
      credit: 'シャルル・グノーの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gounod._%D0%93%D1%83%D0%BD%D0%BE_%D0%A8%D0%B0%D1%80%D0%BB%D1%8C_%D0%A4%D1%80%D0%B0%D0%BD%D1%81%D1%83%D0%B0,_%D1%84%D1%80.%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%82%D0%BE%D1%80_1880%D0%B5_4513_e1fW.jpg',
      summary: 'フランスの作曲家。ゲーテ『ファウスト』第1部に基づく同名オペラで知られる。'
    },
    gInoueShinichiro: {
      title: '井上伸一郎', type: '人物', year: '1959', creator: '編集者・実業家（1959–）',
      slug: 'inoue-shinichiro', order: 367, image: 'img/works/inoue-shinichiro.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Inoue_Shinichiro_from_%22Japanese_Animation_The_Evolution_of_Japanese_Animation_VFX%22_at_Opening_Ceremony_of_the_Tokyo_International_Film_Festival_2019_(49013730801).jpg',
      summary: '雑誌・書籍の編集者、アニメ・実写映画のプロデューサーを歴任した実業家。『月刊ニュータイプ』の創刊にも副編集長として参加した。'
    },
    gKeioUniversityHospital: {
      title: '慶應義塾大学病院', type: '場所', year: '1920', creator: '慶應義塾',
      slug: 'keio-university-hospital', order: 368, image: 'img/works/keio-university-hospital.jpg',
      credit: '作者 Niveous Johann／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Keio_Univ._Hospital.jpg',
      summary: '東京都新宿区信濃町にある大学病院。1920年に医学部とともに開院した。'
    },
    gYoshidaSaori: {
      title: '吉田沙保里', type: '人物', year: '1982', creator: 'レスリング選手（1982–）',
      slug: 'yoshida-saori', order: 369, image: 'img/works/yoshida-saori.jpg',
      credit: '作者 Marcello Farina／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Saori_Yoshida_(cropped).jpg',
      summary: '日本の女子レスリング選手。五輪3連覇と世界選手権13連覇を含む世界大会16連覇を記録した。'
    },
    gCarlGustavJung: {
      title: 'カール・グスタフ・ユング', type: '人物', year: '1875', creator: 'スイスの精神科医・心理学者（1875–1961）',
      slug: 'carl-gustav-jung', order: 370, image: 'img/works/carl-gustav-jung.jpg',
      credit: 'カール・グスタフ・ユングの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:CGJung.jpg',
      summary: 'スイスの精神科医・心理学者。精神分析に関わったのち、分析心理学を展開した。'
    },
    gJeanCocteau: {
      title: 'ジャン・コクトー', type: '人物', year: '1889', creator: 'フランスの芸術家（1889–1963）',
      slug: 'jean-cocteau', order: 371, image: '',
      summary: '詩人、小説家、劇作家、映画監督、画家として活動したフランスの芸術家。詩集や戯曲、映画など幅広い作品を残した。'
    },
    gJorgeLuisBorges: {
      title: 'ホルヘ・ルイス・ボルヘス', type: '人物', year: '1899', creator: '作家（1899–1986）',
      slug: 'jorge-luis-borges', order: 372, image: 'img/works/jorge-luis-borges.jpg',
      credit: '作者 Grete Stern／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jorge_Luis_Borges_1951,_by_Grete_Stern_(full).jpg',
      summary: 'アルゼンチンの作家。短編集『エル・アレフ』などで知られ、幻想と哲学を交差させた物語を書いた。'
    },
    gAlexanderIOfRussia: {
      title: 'アレクサンドル1世', type: '人物', year: '1777', creator: 'ロシア皇帝（1777–1825）',
      slug: 'alexander-i-of-russia', order: 373, image: 'img/works/alexander-i-of-russia.jpg',
      credit: '作者 George Dawe／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Alexander_I_of_Russia_by_G.Dawe_(c._1818-1825,_Royal_coll._of_UK)_(cropped).jpg',
      summary: 'ロシア帝国の皇帝。1801年から1825年まで在位し、ナポレオン戦争期のロシアを率いた。'
    },
    gLouisCole: {
      title: 'ルイス・コール', type: '人物', year: '1986', creator: '音楽家（1986–）',
      slug: 'louis-cole', order: 374, image: 'img/works/louis-cole.jpg',
      credit: '作者 Gabriele Gemelli／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Louis_Cole_musician2.jpg',
      summary: '米国のドラマー、作曲家、プロデューサー。ジェネヴィーヴ・アルターディとユニットKNOWERを組み、ファンクやジャズ、電子音楽を横断する。'
    },
    gImmanuelKant: {
      title: 'イマヌエル・カント', type: '人物', year: '1724', creator: '哲学者（1724–1804）',
      slug: 'immanuel-kant', order: 375, image: 'img/works/immanuel-kant.jpg',
      credit: '作者 Johann Gottlieb Becker (1720-1782)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Immanuel_Kant_-_Gemaelde_1.jpg',
      summary: 'プロイセンの哲学者。道徳の原理を理性から考え、『道徳形而上学の基礎づけ』などを著した。'
    },
    gFrankFrazetta: {
      title: 'フランク・フラゼッタ', type: '人物', year: '1928', creator: '画家・イラストレーター（1928–2010）',
      slug: 'frank-frazetta', order: 376, image: 'img/works/frank-frazetta.jpg',
      credit: '作者 Eleanor Frazetta was photographer／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Eastwood_Locke_Frazetta_(cropped).jpg',
      summary: 'アメリカの画家・イラストレーター。躍動感ある構図や劇的な光を生かしたファンタジー挿絵で知られる。'
    },
    gMaekawaKihei: {
      title: '前川喜平', type: '人物', year: '1955', creator: '文部・文科官僚（1955–）',
      slug: 'maekawa-kihei', order: 377, image: 'img/works/maekawa-kihei.jpg',
      credit: '作者 Noukei314／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kihei_Maekawa_2024-10-20(2)_(cropped).jpg',
      summary: '文部省（現・文部科学省）に入り、文部科学事務次官などを務めた元官僚。退職後は教育行政について発信している。'
    },
    gHojoki: {
      title: '『方丈記』', type: '書籍', year: '1212', creator: '鴨長明',
      slug: 'hojoki', order: 378, image: 'img/works/hojoki.jpg',
      credit: '作者 KAMO CHOMEI／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hojyoki_codex_Daifukukohji.jpg',
      summary: '鴨長明が鎌倉時代に記した随筆。災厄の記録と、日野の草庵での暮らしを通じて世の無常を描く。'
    },
    gKeithEmerson: {
      title: 'キース・エマーソン', type: '人物', year: '1944', creator: '音楽家、キーボード奏者、作曲家（1944–2016）',
      slug: 'keith-emerson', order: 379, image: 'img/works/keith-emerson.jpg',
      credit: '作者 Mari Kawaguchi／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Keith_Emerson_standing_desert_mari_kawaguchi_(cropped).jpg',
      summary: 'イギリスのキーボード奏者、作曲家。エマーソン、レイク＆パーマーなどで活動した。'
    },
    gGedoSenki2006: {
      title: '『ゲド戦記』', type: '映画', year: '2006', creator: '宮崎吾朗',
      slug: 'gedo-senki-2006', order: 380, image: '',
      summary: 'スタジオジブリ制作の長編アニメーション映画。ル＝グウィンの小説を原作とし、宮崎駿の『シュナの旅』を原案に加えている。'
    },
    gGameBoy: {
      title: 'ゲームボーイ', type: 'ゲーム機', year: '1989', creator: '任天堂',
      slug: 'game-boy', order: 381, image: 'img/works/game-boy.jpg',
      credit: '作者 Transfrom JPEG version and remove white background. Original／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Game-Boy-FL.png',
      summary: '任天堂が発売した携帯型ゲーム機。1989年に日本で発売された。'
    },
    gJohnLennon: {
      title: 'ジョン・レノン', type: '人物', year: '1940', creator: 'ミュージシャン（1940–1980）',
      slug: 'john-lennon', order: 382, image: 'img/works/john-lennon.jpg',
      credit: '作者 Tony Barnard, Los Angeles Times／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:John_Lennon,_1974_(restored_cropped).jpg',
      summary: 'ビートルズのメンバーとして知られるイングランドのミュージシャン。ソロでも政治や平和をめぐる曲を発表した。'
    },
    gDaigakuHoriguchi: {
      title: '堀口大學', type: '人物', year: '1892', creator: '詩人・歌人・フランス文学者（1892–1981）',
      slug: 'daigaku-horiguchi', order: 383, image: 'img/works/daigaku-horiguchi.jpg',
      credit: '堀口大學の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Horiguchi_Daigaku_01.jpg',
      summary: 'フランス文学の翻訳紹介で知られる詩人。コクトーの作品を日本に紹介し、その来日時には東京を案内した。'
    },
    gEdgarAllanPoe: {
      title: 'エドガー・アラン・ポー', type: '人物', year: '1809', creator: '小説家・詩人・評論家（1809–1849）',
      slug: 'edgar-allan-poe', order: 384, image: 'img/works/edgar-allan-poe.jpg',
      credit: 'エドガー・アラン・ポーの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Edgar_Allan_Poe,_circa_1849,_restored,_squared_off.jpg',
      summary: 'アメリカの小説家、詩人、評論家。ゴシック小説や推理小説、詩で知られる。'
    },
    gHamptonFancher: {
      title: 'ハンプトン・ファンチャー', type: '人物', year: '1938', creator: '脚本家・映画プロデューサー（1938–）',
      slug: 'hampton-fancher', order: 385, image: 'img/works/hampton-fancher.jpg',
      credit: '作者 Gage Skidmore／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hampton_Fancher_by_Gage_Skidmore.jpg',
      summary: 'アメリカの脚本家、映画プロデューサー。『ブレードランナー』シリーズの脚本に携わった。'
    },
    gGoneWithTheWindNovel: {
      title: '『風と共に去りぬ』', type: '小説', year: '1936', creator: 'マーガレット・ミッチェル',
      slug: 'gone-with-the-wind-novel', order: 386, image: 'img/works/gone-with-the-wind-novel.jpg',
      credit: '作者 Published by Macmillan Publishers (For jurisdictions that do／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gone_with_the_Wind_(1936,_first_edition_cover).jpg',
      summary: 'マーガレット・ミッチェルが1936年に刊行した長編小説。南北戦争期のジョージア州を舞台に、スカーレット・オハラの人生を描く。'
    },
    gFelixMendelssohn: {
      title: 'フェリックス・メンデルスゾーン', type: '人物', year: '1809', creator: '作曲家（1809–1847）',
      slug: 'felix-mendelssohn', order: 387, image: 'img/works/felix-mendelssohn.jpg',
      credit: '作者 Eduard Magnus／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Felix_Mendelssohn_Bartholdy_by_Eduard_Magnus_(1846).jpg',
      summary: 'ドイツの作曲家、指揮者、ピアニスト。歌曲や『夏の夜の夢』などを残した。'
    },
    gHunterSchafer: {
      title: 'ハンター・シェイファー', type: '人物', year: '1998', creator: 'ファッションモデル、女優（1998–）',
      slug: 'hunter-schafer', order: 388, image: 'img/works/hunter-schafer.jpg',
      credit: '作者 Harald Krichel／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hunter_Schafer-64205.jpg',
      summary: 'アメリカのファッションモデル、女優。『ユーフォリア／EUPHORIA』などに出演し、『ブレードランナー 2099』ではコーラを演じる。'
    },
    gMarcelloMastroianni: {
      title: 'マルチェロ・マストロヤンニ', type: '人物', year: '1924', creator: '俳優（1924–1996）',
      slug: 'marcello-mastroianni', order: 389, image: 'img/works/marcello-mastroianni.jpg',
      credit: '作者 Gorup de Besanez／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Marcello_Mastroianni_01.jpg',
      summary: 'イタリアの俳優。映画と舞台で活動し、ルキノ・ヴィスコンティの演出でプロの舞台に立った。'
    },
    gShibuyaPublicHall: {
      title: '渋谷公会堂', type: '場所', year: '1964', creator: '渋谷区',
      slug: 'shibuya-public-hall', order: 390, image: 'img/works/shibuya-public-hall.jpg',
      credit: '作者 江戸村のとくぞう／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Shibuya_Public_Hall_191229a.jpg',
      summary: '東京都渋谷区にある公会堂。1964年に東京オリンピックの重量挙げ会場として竣工し、翌年に公会堂として開館した。'
    },
    gShoheiImamura: {
      title: '今村昌平', type: '人物', year: '1926', creator: '映画監督（1926–2006）',
      slug: 'shohei-imamura', order: 391, image: 'img/works/shohei-imamura.jpg',
      credit: '今村昌平の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Shohei_Imamura.jpg',
      summary: '東京生まれの映画監督。『豚と軍艦』『楢山節考』『うなぎ』などを手がけた。'
    },
    gYojimbo: {
      title: '黒澤明『用心棒』', type: '映画', year: '1961', creator: '黒澤明',
      slug: 'yojimbo', order: 392, image: 'img/works/yojimbo.jpg',
      credit: '作者 キネマ旬報社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kinema-Junpo-1961-April-special-1.jpg',
      summary: '黒澤明監督による1961年の時代劇。荒れた宿場町に来た浪人・桑畑三十郎が、対立する二つの勢力に関わる。'
    },
    gElvisSandwich: {
      title: 'エルヴィスサンド', type: '料理', year: '1970', creator: 'グラディス・プレスリー',
      slug: 'elvis-sandwich', order: 393, image: '',
      summary: 'ピーナッツバター、バナナ、ベーコンをパンに挟み、焼いて食べるホットサンド。エルヴィス・プレスリーの名と結びついて広く知られる。'
    },
    gKobayashiTakiji: {
      title: '小林多喜二', type: '人物', year: '1903', creator: '小説家（1903–1933）',
      slug: 'kobayashi-takiji', order: 394, image: 'img/works/kobayashi-takiji.jpg',
      credit: '小林多喜二の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Takiji_Kobayashi.JPG',
      summary: '『蟹工船』『一九二八年三月十五日』などを発表したプロレタリア文学の小説家。'
    },
    gKawaiHayao: {
      title: '河合隼雄', type: '人物', year: '1928', creator: '臨床心理学者・心理療法家（1928–2007）',
      slug: 'kawai-hayao', order: 395, image: '',
      summary: '心理学者・心理療法家。ユング心理学をはじめ、心理学や教育、社会問題について幅広く著作・提言を行った。'
    },
    gCharlesBronson: {
      title: 'チャールズ・ブロンソン', type: '人物', year: '1921', creator: '俳優（1921–2003）',
      slug: 'charles-bronson', order: 396, image: 'img/works/charles-bronson.jpg',
      credit: '作者 Herald American／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Charles_Bronson_-_1966.JPG',
      summary: 'アメリカ合衆国出身の映画俳優。『荒野の七人』『大脱走』などに出演した。'
    },
    gMinorityReport2002: {
      title: 'スティーヴン・スピルバーグ『マイノリティ・リポート』', type: '映画', year: '2002', creator: 'スティーヴン・スピルバーグ',
      slug: 'minority-report-2002', order: 397, image: 'img/works/minority-report-2002.jpg',
      credit: '作者 Ice Man from France／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lexus_2054_Minority_Report_concept1.jpg',
      summary: 'フィリップ・K・ディックの短編をもとにしたSF映画。予知を使って犯罪を防ぐ近未来の警察組織を描く。'
    },
    gTemmuTenno: {
      title: '天武天皇', type: '人物', year: '686', creator: '天皇（生年不詳–686）',
      slug: 'temmu-tenno', order: 398, image: 'img/works/temmu-tenno.jpg',
      credit: '作者 Xwdgtpwga／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%A4%A9%E6%AD%A6%E5%A4%A9%E7%9A%87%E5%BE%A1%E5%BD%B1%E3%80%81%E9%87%91%E5%89%9B%E5%B1%B1%E5%AF%BA%E6%89%80%E8%94%B5.jpg',
      summary: '飛鳥時代の第40代天皇。672年の壬申の乱を経て即位し、古代国家の制度整備を進めた。'
    },
    gDaigokuden: {
      title: '大極殿', type: '場所', year: '2010', creator: '奈良文化財研究所、文部科学省、（財）文化財建造物保存技術協会、竹中工務店JV',
      slug: 'daigokuden', order: 399, image: 'img/works/daigokuden.jpg',
      credit: '作者 Tamago Moffle／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:HeijokyusekiDaigokuden.jpg',
      summary: '古代宮城の中心に置かれた正殿。飛鳥浄御原宮では、エビノコ郭の正殿が『日本書紀』に見える大極殿にあたるとする説がある。'
    },
    gReinholdMessner: {
      title: 'ラインホルト・メスナー', type: '人物', year: '1944', creator: '登山家（1944–）',
      slug: 'reinhold-messner', order: 400, image: 'img/works/reinhold-messner.jpg',
      credit: '作者 A.Savin／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Reinhold_Messner_in_Koeln_2009.jpg',
      summary: 'イタリア・南チロル出身の登山家、冒険家、作家。1986年に人類初の8000メートル峰全14座登頂を達成した。'
    },
    gMomokoIshii: {
      title: '石井桃子', type: '人物', year: '1907', creator: '児童文学作家・翻訳家（1907–2008）',
      slug: 'momoko-ishii', order: 401, image: 'img/works/momoko-ishii.jpg',
      credit: '作者 Primebaseball／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Momoko_Ishii.jpg',
      summary: '児童文学作家、翻訳家、編集者。『クマのプーさん』をはじめ、欧米の児童文学を日本語に訳した。'
    },
    gJeanJacquesRousseau: {
      title: 'ジャン＝ジャック・ルソー', type: '人物', year: '1712', creator: '哲学者・著述家・作曲家（1712–1778）',
      slug: 'jean-jacques-rousseau', order: 402, image: 'img/works/jean-jacques-rousseau.jpg',
      credit: '作者 Maurice Quentin de La Tour／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Maurice_Quentin_de_La_Tour_-_Portrait_of_Jean-Jacques_Rousseau_-_WGA12360.jpg',
      summary: 'ジュネーヴ生まれの哲学者・著述家・作曲家。『社会契約論』や『エミール』を著し、音楽論や作曲にも取り組んだ。'
    },
    gRyuChishu: {
      title: '笠智衆', type: '人物', year: '1904', creator: '俳優（1904–1993）',
      slug: 'ryu-chishu', order: 403, image: 'img/works/ryu-chishu.jpg',
      credit: '作者 東京朝日新聞社・大阪朝日新聞社 Tokyo Asahi Shinbun & Osaka Asahi Shinbun.／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Chishu_Ryu_1940_IMG_20201231_0001_(grayscale).jpg',
      summary: '熊本県生まれの俳優。小津安二郎監督の作品に数多く出演し、『東京物語』などで知られる。'
    },
    gIsabelIiSpain: {
      title: 'イサベル2世', type: '人物', year: '1830', creator: 'スペイン女王（1830–1904）',
      slug: 'isabel-ii-spain', order: 404, image: 'img/works/isabel-ii-spain.jpg',
      credit: '作者 Jean Laurent／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Isabel_de_Borb%C3%B3n_y_Borb%C3%B3n-Dos_Sicilias.jpg',
      summary: '1830年生まれのスペイン女王。在位は1833年から1868年まで。'
    },
    gJissenJoshiDaigaku: {
      title: '実践女子大学', type: '場所', year: '1985', creator: '実践女子大学',
      slug: 'jissen-joshi-daigaku', order: 405, image: 'img/works/jissen-joshi-daigaku.jpg',
      credit: '作者 Jinn0306／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jissen_Women%27s_University_Osakaue_Campus02.jpg',
      summary: '近代作家の草稿や原稿、書簡を収集・保存し、研究や展示に活用する東京の大学。'
    },
    gTheGreatGatsby: {
      title: '『グレート・ギャツビー』', type: '小説', year: '1925', creator: 'F・スコット・フィッツジェラルド',
      slug: 'the-great-gatsby', order: 406, image: 'img/works/the-great-gatsby.jpg',
      credit: '作者 Original cover illustration by Francis Cugat (1893–1981) and／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:The_Great_Gatsby_Cover_1925_Retouched.jpg',
      summary: 'F・スコット・フィッツジェラルドが1925年に発表した小説。富と成功を求める人々を、語り手ニックの視点から描く。'
    },
    gDiana: {
      title: 'ダイアナ', type: '人物', year: '1961', creator: '英国の元皇太子妃（1961–1997）',
      slug: 'diana', order: 407, image: 'img/works/diana.jpg',
      credit: '作者 John Mathew Smith & www.celebrity-photos.com from Laurel Mar／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Diana,_Princess_of_Wales_1997_(2).jpg',
      summary: '英国の元皇太子妃。1981年にチャールズ皇太子と結婚し、慈善活動や公務を通じて広く知られた。'
    },
    gAgawaHiroyuki: {
      title: '阿川弘之', type: '人物', year: '1920', creator: '小説家・評論家（1920–2015）',
      slug: 'agawa-hiroyuki', order: 408, image: 'img/works/agawa-hiroyuki.jpg',
      credit: '阿川弘之の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hiroyuki-Agawa-1.jpg',
      summary: '小説家、評論家。海軍での経験を題材にした作品や、近代日本の人物を描く評伝で知られる。'
    },
    gEdithPiaf: {
      title: 'エディット・ピアフ', type: '人物', year: '1915', creator: '歌手（1915–1963）',
      slug: 'edith-piaf', order: 409, image: 'img/works/edith-piaf.jpg',
      credit: '作者 Studio Harcourt／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Piaf_Harcourt_1939.jpg',
      summary: 'フランスの歌手。舞台や映画にも出演し、コクトーが彼女のために書いた一幕劇にも立った。'
    },
    gSayuriYoshinaga: {
      title: '吉永小百合', type: '人物', year: '1945', creator: '俳優（1945–）',
      slug: 'sayuri-yoshinaga', order: 410, image: 'img/works/sayuri-yoshinaga.jpg',
      credit: '作者 国際情報社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yoshinaga-Sayuri-1.jpg',
      summary: '1945年生まれの日本の俳優。映画やテレビドラマなどに出演し、歌手としても活動する。'
    },
    gUchidaRoan: {
      title: '内田魯庵', type: '人物', year: '1868', creator: '文芸評論家・翻訳家・小説家（1868–1929）',
      slug: 'uchida-roan', order: 411, image: 'img/works/uchida-roan.jpg',
      credit: '作者 Roan Uchida ( 内田魯庵 )／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Uchida-Roan.jpg',
      summary: '明治期の評論家、翻訳家、小説家。本名は貢で、魯庵や不知庵などの名で活動した。'
    },
    gShokasonjuku: {
      title: '松下村塾', type: '場所', year: '1842', creator: '玉木文之進',
      slug: 'shokasonjuku', order: 412, image: 'img/works/shokasonjuku.jpg',
      credit: '作者 ぽこるん／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E6%9D%BE%E4%B8%8B%E6%9D%91%E5%A1%BE.jpg',
      summary: '萩城下の松本村に始まった私塾。吉田松陰が主宰した時期の塾舎は、現在も萩の松陰神社境内に残る。'
    },
    gTheSorrowsOfYoungWerther: {
      title: '『若きウェルテルの悩み』', type: '小説', year: '1774', creator: 'ヨハン・ヴォルフガング・フォン・ゲーテ',
      slug: 'the-sorrows-of-young-werther', order: 413, image: 'img/works/the-sorrows-of-young-werther.jpg',
      credit: '作者 Foto H.-P.Haack.／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Goethe_1774.JPG',
      summary: 'ゲーテが1774年に発表した書簡体小説。若者ウェルテルの恋と内面を手紙を通して描く。'
    },
    gTsubouchiShoyo: {
      title: '坪内逍遥', type: '人物', year: '1859', creator: '小説家・評論家・翻訳家・劇作家（1859–1935）',
      slug: 'tsubouchi-shoyo', order: 414, image: 'img/works/tsubouchi-shoyo.jpg',
      credit: '坪内逍遥の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Shoyo_Tsubouchi_cropped.jpg',
      summary: '明治から昭和にかけて活動した小説家・評論家・翻訳家・劇作家。シェイクスピア作品の全訳を手がけた。'
    },
    gShimazuNariakira: {
      title: '島津斉彬', type: '人物', year: '1809', creator: '薩摩藩主（1809–1858）',
      slug: 'shimazu-nariakira', order: 415, image: 'img/works/shimazu-nariakira.jpg',
      credit: '作者 Hannah／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Shimazu_Nariakira.jpg',
      summary: '幕末の薩摩藩主。西郷隆盛らを登用し、藩の近代化を進めた。'
    },
    gDannyElfman: {
      title: 'ダニー・エルフマン', type: '人物', year: '1953', creator: '作曲家（1953–）',
      slug: 'danny-elfman', order: 416, image: 'img/works/danny-elfman.jpg',
      credit: '作者 Sachyn／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:20220610_dannyelfman_by_sachynmital_(cropped).jpg',
      summary: 'アメリカの作曲家、歌手。ロックバンド、オインゴ・ボインゴのリーダーを務め、映画音楽を中心に活動する。'
    },
    gVermouth: {
      title: 'ベルモット', type: '酒類', year: '1786', creator: 'Antonio Benedetto Carpano',
      slug: 'vermouth', order: 417, image: '',
      summary: 'ワインにニガヨモギなどのハーブやスパイスで香味をつけたフレーバードワイン。食前酒やカクテルの材料として飲まれる。'
    },
    gMacbethShakespeare: {
      title: '『マクベス』', type: '戯曲', year: '1606', creator: 'ウィリアム・シェイクスピア',
      slug: 'macbeth-shakespeare', order: 418, image: 'img/works/macbeth-shakespeare.jpg',
      credit: '作者 Théodore Chassériau／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:MacbethAndBanquo-Witches.jpg',
      summary: 'シェイクスピアが1606年頃に書いた悲劇。スコットランドの将軍マクベスが、予言と野心に揺れる物語である。'
    },
    gTetsuoHara: {
      title: '原哲夫', type: '人物', year: '1961', creator: '漫画家（1961–）',
      slug: 'tetsuo-hara', order: 419, image: 'img/works/tetsuo-hara.jpg',
      credit: '作者 Yves Tennevin／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tetsuo_Hara_-_Dimanche_-_Japan_Expo_2013_-_P1670527.jpg',
      summary: '『北斗の拳』などを手がける日本の漫画家。力強い人物描写で知られる。'
    },
    gRyuichiSakamoto: {
      title: '坂本龍一', type: '人物', year: '1952', creator: '音楽家（1952–2023）',
      slug: 'ryuichi-sakamoto', order: 420, image: 'img/works/ryuichi-sakamoto.jpg',
      credit: '作者 KAB America／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ryuichi_Sakamoto_side.jpg',
      summary: '東京生まれの音楽家、作曲家、ピアニスト。YMOでの活動や映画音楽など、幅広い分野で作品を残した。'
    },
    gMotherTeresa: {
      title: 'マザー・テレサ', type: '人物', year: '1910', creator: 'カトリック教会の修道女（1910–1997）',
      slug: 'mother-teresa', order: 421, image: 'img/works/mother-teresa.jpg',
      credit: '作者 Túrelio／CC BY-SA 2.0 de／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:MotherTeresa_090.jpg',
      summary: 'スコピエ生まれの修道女。コルカタで貧しい人々に仕え、神の愛の宣教者会を創設し、2016年に聖人に列せられた。'
    },
    gSabu: {
      title: 'SABU', type: '人物', year: '1964', creator: '映画監督（1964–）',
      slug: 'sabu', order: 422, image: 'img/works/sabu.jpg',
      credit: '作者 Dick Thomas Johnson from Tokyo, Japan／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:SABU_from_%22Mr._Long%22_at_Opening_Ceremony_of_the_Tokyo_International_Film_Festival_2017_(39305302195).jpg',
      summary: '和歌山県出身の映画監督・俳優。『蟹工船』などの監督・脚本を手がける。'
    },
    gYamadaFutaro: {
      title: '山田風太郎', type: '人物', year: '1922', creator: '小説家（1922–2001）',
      slug: 'yamada-futaro', order: 423, image: 'img/works/yamada-futaro.jpg',
      credit: '山田風太郎の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:F%C5%ABtar%C5%8D_Yamada,_circa_1952.jpg',
      summary: '兵庫県生まれの小説家。忍法帖シリーズや日記文学、随筆などを残した。'
    },
    gBridgetFonda: {
      title: 'ブリジット・フォンダ', type: '人物', year: '1964', creator: '女優（1964–）',
      slug: 'bridget-fonda', order: 424, image: '',
      summary: 'アメリカの女優。『ゴッドファーザー PART III』『ジャッキー・ブラウン』『シンプル・プラン』などに出演した。'
    },
    gGenmeiTenno: {
      title: '元明天皇', type: '人物', year: '661', creator: '天皇（661–721）',
      slug: 'genmei-tenno', order: 425, image: 'img/works/genmei-tenno.jpg',
      credit: '作者 Published by 三英舎 (San\'ei-sha)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Empress_Gemmei.jpg',
      summary: '日本の第43代天皇。711年に太安万侶へ『古事記』の編纂を命じ、712年に献上を受けた。'
    },
    gTaishoEmperor: {
      title: '大正天皇', type: '人物', year: '1879', creator: '天皇（1879–1926）',
      slug: 'taisho-emperor', order: 426, image: 'img/works/taisho-emperor.jpg',
      credit: '作者 Ministry of the Imperial Household／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Emperor_Taish%C5%8D.jpg',
      summary: '日本の第123代天皇。1912年に即位し、1926年に崩御した。'
    },
    gBlossom2026: {
      title: '『ブラッサム』', type: 'ドラマ', year: '2026', creator: 'NHK',
      slug: 'blossom-2026', order: 427, image: '',
      summary: '宇野千代をモデルに、明治から昭和を生きた作家の姿を描く連続テレビ小説。'
    },
    gTetsuroTanba: {
      title: '丹波哲郎', type: '人物', year: '1922', creator: '俳優・心霊研究家（1922–2006）',
      slug: 'tetsuro-tanba', order: 428, image: 'img/works/tetsuro-tanba.jpg',
      credit: '丹波哲郎の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tanba_Tetsuro.jpg',
      summary: '日本の俳優。映画やテレビで幅広く活躍し、死後の世界についての著作や講演も行った。'
    },
    gZhangZuolin: {
      title: '張作霖', type: '人物', year: '1875', creator: '軍人・政治家（1875–1928）',
      slug: 'zhang-zuolin', order: 429, image: 'img/works/zhang-zuolin.jpg',
      credit: '作者 B. Nagakiya／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Zhangzuolin.jpg',
      summary: '北洋政府期の中国で奉天派を率い、1927年に陸海軍大元帥に就任した軍人・政治家。張学良の父。'
    },
    gManyoshu: {
      title: '『万葉集』', type: '書籍', year: '780', creator: '編者未詳',
      slug: 'manyoshu', order: 430, image: 'img/works/manyoshu.jpg',
      credit: '『万葉集』の画像／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Genryaku_Manyosyu.JPG',
      summary: '奈良時代に成立した、日本に現存する最古の和歌集。天皇から庶民まで幅広い人々の歌を収める。'
    },
    gEricClapton: {
      title: 'エリック・クラプトン', type: '人物', year: '1945', creator: 'シンガーソングライター、ギタリスト（1945–）',
      slug: 'eric-clapton', order: 431, image: 'img/works/eric-clapton.jpg',
      credit: '作者 Raph_PH／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JeffBeckTribute1RAH220523_(106_of_136)_(52920038844)_(Eric_Clapton).jpg',
      summary: 'イングランド生まれのシンガーソングライター、ギタリスト。ヤードバーズやクリームで活動し、ソロでも作品を発表してきた。'
    },
    gSakigakeOtokojuku: {
      title: '『魁!!男塾』', type: '漫画', year: '1985', creator: '宮下あきら',
      slug: 'sakigake-otokojuku', order: 432, image: '',
      summary: '宮下あきらによる漫画。男塾を舞台に、塾生たちの鍛錬や友情、戦いを描く。'
    },
    gHagiwaraSakutaro: {
      title: '萩原朔太郎', type: '人物', year: '1886', creator: '詩人（1886–1942）',
      slug: 'hagiwara-sakutaro', order: 433, image: 'img/works/hagiwara-sakutaro.jpg',
      credit: '萩原朔太郎の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ketteiban-Showashi-volume4-6.jpg',
      summary: '『月に吠える』『青猫』などで知られる日本の詩人。大正期の近代詩に新しい地平を開いた。'
    },
    gSohachiYamaoka: {
      title: '山岡荘八', type: '人物', year: '1907', creator: '小説家（1907–1978）',
      slug: 'sohachi-yamaoka', order: 434, image: 'img/works/sohachi-yamaoka.jpg',
      credit: '山岡荘八の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sohachi-Yamaoka-3.jpg',
      summary: '『徳川家康』などの歴史小説で知られる小説家。戦後の大衆読書を代表する作家の一人である。'
    },
    gAkiraIfukube: {
      title: '伊福部昭', type: '人物', year: '1914', creator: '作曲家（1914–2006）',
      slug: 'akira-ifukube', order: 435, image: '',
      summary: '日本の作曲家。管弦楽曲に加え、『ゴジラ』をはじめとする映画音楽を手がけた。'
    },
    gBertoltBrecht: {
      title: 'ベルトルト・ブレヒト', type: '人物', year: '1898', creator: '劇作家（1898–1956）',
      slug: 'bertolt-brecht', order: 436, image: 'img/works/bertolt-brecht.jpg',
      credit: '作者 Kolbe, Jörg／CC BY-SA 3.0 de／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-W0409-300,_Bertolt_Brecht.jpg',
      summary: 'ドイツの劇作家、詩人、演出家。叙事的演劇を提唱し、『三文オペラ』『ガリレイの生涯』などを残した。'
    },
    gBattleshipPotemkin: {
      title: 'セルゲイ・エイゼンシュテイン『戦艦ポチョムキン』', type: '映画', year: '1925', creator: 'セルゲイ・エイゼンシュテイン',
      slug: 'battleship-potemkin', order: 437, image: 'img/works/battleship-potemkin.jpg',
      credit: '作者 Not mentioned on poster／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Vintage_Potemkin.jpg',
      summary: '1905年の戦艦ポチョムキンの反乱を描く、ソビエト連邦のサイレント映画。「オデッサの階段」の場面で知られる。'
    },
    gDavidHume: {
      title: 'デイヴィッド・ヒューム', type: '人物', year: '1711', creator: '哲学者（1711–1776）',
      slug: 'david-hume', order: 438, image: 'img/works/david-hume.jpg',
      credit: '作者 Allan Ramsay／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:David_Hume.jpg',
      summary: 'スコットランドの哲学者。経験論を代表する思想家で、『人間本性論』などを著した。'
    },
    gKaizosha: {
      title: '改造社', type: '出版社', year: '1919', creator: '山本実彦',
      slug: 'kaizosha', order: 439, image: 'img/works/kaizosha.jpg',
      credit: '作者 Tennen-Gas／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kaizo-sya_001.jpg',
      summary: '1919年に山本実彦が創業した出版社。雑誌『改造』や文学全集を刊行し、現在は書店として営業している。'
    },
    gJinPingMei: {
      title: '『金瓶梅』', type: '小説', year: '1610', creator: '笑笑生（伝称）',
      slug: 'jin-ping-mei', order: 440, image: 'img/works/jin-ping-mei.jpg',
      credit: '『金瓶梅』の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jin_ping_mei_chapt17.jpg',
      summary: '明代に成立したとされる中国の口語体長編小説。西門慶と彼を取り巻く人々を通して、当時の社会風俗や欲望を描く。'
    },
    gHideoItokawa: {
      title: '糸川英夫', type: '人物', year: '1912', creator: '航空宇宙工学者（1912–1999）',
      slug: 'hideo-itokawa', order: 441, image: 'img/works/hideo-itokawa.jpg',
      credit: '糸川英夫の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hideo_Itokawa_circa_1961.jpg',
      summary: '航空工学からロケット開発へと研究を広げ、日本のロケット研究を切り開いた工学者。ペンシルロケットの試射から始まる宇宙開発を率いた。'
    },
    gHideoKojima: {
      title: '小島秀夫', type: '人物', year: '1963', creator: 'ゲームデザイナー（1963–）',
      slug: 'hideo-kojima', order: 442, image: 'img/works/hideo-kojima.jpg',
      credit: '作者 Kolby Ari／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hideo_Kojima_2025_SXSW.jpg',
      summary: '日本のビデオゲームデザイナー。『メタルギア』シリーズなどを手がけた。'
    },
    gMinobeRyokichi: {
      title: '美濃部亮吉', type: '人物', year: '1904', creator: '経済学者・政治家（1904–1984）',
      slug: 'minobe-ryokichi', order: 443, image: 'img/works/minobe-ryokichi.jpg',
      credit: '作者 The Asahi Shimbun／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Governor_Ryokichi_Minobe_(3x4_cropped).jpg',
      summary: '経済学者・政治家。東京都知事を3期務め、のちに参議院議員となった。'
    },
    gTakadaKokichi: {
      title: '高田浩吉', type: '人物', year: '1911', creator: '俳優・歌手（1911–1998）',
      slug: 'takada-kokichi', order: 444, image: 'img/works/takada-kokichi.jpg',
      credit: '高田浩吉の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kokichi_Takada_Scan10012.jpg',
      summary: '松竹で時代劇スターとして活躍し、映画の中で歌声も披露した俳優・歌手。「大江戸出世小唄」で歌手デビューし、「歌う映画スター」と呼ばれた。'
    },
    gKenzaburoOe: {
      title: '大江健三郎', type: '人物', year: '1935', creator: '小説家（1935–2023）',
      slug: 'kenzaburo-oe', order: 445, image: 'img/works/kenzaburo-oe.jpg',
      credit: '作者 河出書房新社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gendai-no-Bungaku-1.jpg',
      summary: '愛媛県出身の小説家。故郷の伝承や核時代などを主題に作品を書き、1994年にノーベル文学賞を受賞した。'
    },
    gSergioLeone: {
      title: 'セルジオ・レオーネ', type: '人物', year: '1929', creator: '映画監督（1929–1989）',
      slug: 'sergio-leone', order: 446, image: 'img/works/sergio-leone.jpg',
      credit: '作者 Obbino／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sergio_Leone,_crop.jpg',
      summary: 'イタリアの映画監督。『荒野の用心棒』などのマカロニ・ウェスタンで知られる。'
    },
    gKurimotoJoun: {
      title: '栗本鋤雲', type: '人物', year: '1822', creator: '幕臣・思想家・ジャーナリスト（1822–1897）',
      slug: 'kurimoto-joun', order: 447, image: 'img/works/kurimoto-joun.jpg',
      credit: '栗本鋤雲の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kurimoto_Joun.jpg',
      summary: '幕末に箱館医学所や薬園の設立に関わり、明治以後は新聞の主筆として活動した人物。'
    },
    gMichaelGreen: {
      title: 'マイケル・グリーン', type: '人物', year: '1973', creator: '脚本家・プロデューサー（1973–）',
      slug: 'michael-green', order: 448, image: 'img/works/michael-green.jpg',
      credit: '作者 Friendlyentertainmentindustryeditor／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:MichaelGreenPhoto.jpg',
      summary: 'アメリカの脚本家、プロデューサー。『ブレードランナー 2049』など映画やテレビの脚本を手がける。'
    },
    gMartiniCocktail: {
      title: 'マティーニ', type: 'カクテル', year: '1884', creator: '不詳',
      slug: 'martini-cocktail', order: 449, image: 'img/works/martini-cocktail.jpg',
      credit: '作者 Ralf Roletschek／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0084.jpg',
      summary: 'ジンまたはウォッカとベルモットを合わせるカクテル。オリーブやレモンピールを添えることが多い。'
    },
    gKafkaTheTrial: {
      title: '『審判』', type: '小説', year: '1925', creator: 'フランツ・カフカ',
      slug: 'kafka-the-trial', order: 450, image: 'img/works/kafka-the-trial.jpg',
      credit: '作者 © Foto H.-P.Haack／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kafka_Der_Prozess_1925.jpg',
      summary: 'フランツ・カフカが1914〜15年に執筆し、死後に刊行された未完の長編小説。理由を知らされぬまま訴追されたヨーゼフ・Kを描く。'
    },
    gMinamotoNoYoritomo: {
      title: '源頼朝', type: '人物', year: '1147', creator: '武将・公卿（1147–1199）',
      slug: 'minamoto-no-yoritomo', order: 451, image: 'img/works/minamoto-no-yoritomo.jpg',
      credit: '作者 氏子／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%B1%B1%E6%A2%A8%E7%B8%A3%E7%94%B2%E5%BA%9C%E5%B8%82%E5%96%84%E5%85%89%E5%AF%BA%E6%BA%90%E8%B3%B4%E6%9C%9D%E6%9C%A8%E5%83%8F.jpg',
      summary: '平安時代末期に挙兵し、鎌倉幕府を開いた武将・公卿。'
    },
    gGeorgeMichael: {
      title: 'ジョージ・マイケル', type: '人物', year: '1963', creator: '歌手（1963–2016）',
      slug: 'george-michael', order: 452, image: 'img/works/george-michael.jpg',
      credit: '作者 University of Houston Digital Library／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:George_Michael.jpeg',
      summary: 'ワム!のメンバーとして注目され、ソロでも成功したイギリスの歌手、ソングライター。'
    },
    gHigashiNihonDaishinsai: {
      title: '東日本大震災', type: '出来事', year: '2011', creator: '2011年3月11日の東北地方太平洋沖地震による災害',
      slug: 'higashi-nihon-daishinsai', order: 453, image: 'img/works/higashi-nihon-daishinsai.jpg',
      credit: '作者 Mitsukuni Sato／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Distant_view_of_Rikuzentakata.jpg',
      summary: '2011年3月11日の東北地方太平洋沖地震と津波などによって生じた災害。政府はこの災害を「東日本大震災」と呼称した。'
    },
    gVoltaire: {
      title: 'ヴォルテール', type: '人物', year: '1694', creator: '哲学者・作家・文学者・歴史家（1694–1778）',
      slug: 'voltaire', order: 454, image: 'img/works/voltaire.jpg',
      credit: '作者 Nicolas de Largillière／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nicolas_de_Largilli%C3%A8re_-_Portrait_de_Voltaire_(1694-1778)_en_1718_-_P208_-_mus%C3%A9e_Carnavalet_-_5_(cropped).jpg',
      summary: 'フランスの哲学者、作家、文学者、歴史家。本名はフランソワ＝マリー・アルエで、啓蒙主義を代表する人物とされる。'
    },
    gTeradayaJiken1862: {
      title: '寺田屋事件', type: '出来事', year: '1862', creator: '島津久光',
      slug: 'teradaya-jiken-1862', order: 455, image: 'img/works/teradaya-jiken-1862.jpg',
      credit: '作者 Saigen Jiro／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Terada-ya,_gaikan.jpg',
      summary: '1862年、伏見の寺田屋に集まった薩摩藩尊攘派志士が、藩主島津久光の命を受けた藩士と衝突し、殺傷された事件。'
    },
    gTeradaTorahiko: {
      title: '寺田寅彦', type: '人物', year: '1878', creator: '物理学者・随筆家（1878–1935）',
      slug: 'terada-torahiko', order: 456, image: '',
      summary: '物理学者で、随筆家・俳人としても活動した。第五高等学校時代に夏目漱石と出会い、英語と俳句を学んだ。'
    },
    gIseJingu: {
      title: '伊勢神宮', type: '場所', year: '2000', creator: '神宮司庁',
      slug: 'ise-jingu', order: 457, image: 'img/works/ise-jingu.jpg',
      credit: '作者 Ocdp／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Naiku_001.jpg',
      summary: '三重県伊勢市にある神社。内宮に天照大御神、外宮に豊受大御神を祀る。'
    },
    gUnoChiyo: {
      title: '宇野千代', type: '人物', year: '1897', creator: '小説家（1897–1996）',
      slug: 'uno-chiyo', order: 458, image: '',
      summary: '山口県岩国市生まれの小説家。『おはん』や自伝的小説『生きて行く私』などを発表した。'
    },
    gKazuoKoike: {
      title: '小池一夫', type: '人物', year: '1936', creator: '漫画原作者・作詞家（1936–2019）',
      slug: 'kazuo-koike', order: 459, image: 'img/works/kazuo-koike.jpg',
      credit: '作者 VinCubed／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kozuo_Koike.jpg',
      summary: '漫画原作や脚本に加え、映画の主題歌の作詞も手がけた。劇画村塾を開き、後進の作家を育てた。'
    },
    gIsaacNewton: {
      title: 'アイザック・ニュートン', type: '人物', year: '1642', creator: '物理学者・数学者（1642–1727）',
      slug: 'isaac-newton', order: 460, image: 'img/works/isaac-newton.jpg',
      credit: '作者 Godfrey Kneller／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg',
      summary: '万有引力の法則や光学、数学の研究で知られるイングランドの自然哲学者・物理学者。『自然哲学の数学的諸原理』を著した。'
    },
    gGenjiMonogatari: {
      title: '『源氏物語』', type: '小説', year: '1008', creator: '紫式部',
      slug: 'genji-monogatari', order: 461, image: 'img/works/genji-monogatari.jpg',
      credit: '作者 Tosa Mitsuoki／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ch5_wakamurasaki.jpg',
      summary: '紫式部による平安時代の長編物語。光源氏らを中心に、宮廷の人々の生と心情を描く。'
    },
    gTheHappyPrince: {
      title: '『幸福な王子』', type: '小説', year: '1888', creator: 'オスカー・ワイルド',
      slug: 'the-happy-prince', order: 462, image: '',
      summary: 'オスカー・ワイルドが1888年に刊行した短編小説。短編集『幸福な王子その他の物語』に収録された。'
    },
    gTheGreatGatsby2013: {
      title: '『華麗なるギャツビー』', type: '映画', year: '2013', creator: 'バズ・ラーマン',
      slug: 'the-great-gatsby-2013', order: 463, image: 'img/works/the-great-gatsby-2013.jpg',
      credit: '作者 Eva Rinaldi／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Joel_Edgerton,_Baz_Luhrmann,_Elizabeth_Debicki,_Carey_Mulligan,_Tobey_Maguire_and_Catherine_Martin.jpg',
      summary: 'F・スコット・フィッツジェラルドの小説をバズ・ラーマンが映画化。レオナルド・ディカプリオらが出演する。'
    },
    gSalvadorDali: {
      title: 'サルバドール・ダリ', type: '人物', year: '1904', creator: '画家（1904–1989）',
      slug: 'salvador-dali', order: 464, image: 'img/works/salvador-dali.jpg',
      credit: '作者 Van Vechten, Carl, 1880-1964.／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Salvador_Dal%C3%AD_1939.jpg',
      summary: 'スペイン出身の画家。シュルレアリスムを代表する作家の一人で、映画や舞台の仕事にも関わった。'
    },
    gOsanaiKaoru: {
      title: '小山内薫', type: '人物', year: '1881', creator: '劇作家・演出家・批評家（1881–1928）',
      slug: 'osanai-kaoru', order: 465, image: 'img/works/osanai-kaoru.jpg',
      credit: '小山内薫の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kaoru_Osanai.jpg',
      summary: '明治末から昭和初期にかけて活動した劇作家、演出家。土方与志らと築地小劇場を設立し、新劇の基礎を築いた。'
    },
    gFranzJosephI: {
      title: 'フランツ・ヨーゼフ1世', type: '人物', year: '1830', creator: 'オーストリア皇帝・ハンガリー国王（1830–1916）',
      slug: 'franz-joseph-i', order: 466, image: 'img/works/franz-joseph-i.jpg',
      credit: '作者 Carl Pietzner／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Franz_Joseph_I_of_Austria.1910_(cropped).jpg',
      summary: 'オーストリア皇帝として1848年に即位し、ハンガリー国王も務めたハプスブルク家の君主。'
    },
    gFrancisBacon: {
      title: 'フランシス・ベーコン', type: '人物', year: '1909', creator: '画家（1909–1992）',
      slug: 'francis-bacon', order: 467, image: 'img/works/francis-bacon.jpg',
      credit: '作者 Reginald Gray／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bacon_by_Gray_257.jpg',
      summary: 'アイルランド生まれの画家。20世紀を代表する画家の一人として知られる。'
    },
    gKi44Shoki: {
      title: '二式単座戦闘機 鍾馗', type: '乗り物', year: '1940', creator: '中島飛行機',
      slug: 'ki-44-shoki', order: 468, image: 'img/works/ki-44-shoki.jpg',
      credit: '二式単座戦闘機 鍾馗の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nakajima_Ki-44-II_Otsu_at_Clark_1945.jpg',
      summary: '旧日本陸軍の単座戦闘機。大型エンジンを搭載して速度を追求し、戦争後半には高速爆撃機の迎撃に使われた。'
    },
    gTomoyukiTanaka: {
      title: '田中友幸', type: '人物', year: '1910', creator: '映画プロデューサー（1910–1997）',
      slug: 'tomoyuki-tanaka', order: 469, image: 'img/works/tomoyuki-tanaka.jpg',
      credit: '田中友幸の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tomoyuki_Tanaka.jpg',
      summary: '東宝を中心に活動した映画プロデューサー。『ゴジラ』シリーズをはじめ、数多くの映画を手がけた。'
    },
    gKogaMineichi: {
      title: '古賀峯一', type: '人物', year: '1885', creator: '海軍軍人（1885–1944）',
      slug: 'koga-mineichi', order: 470, image: 'img/works/koga-mineichi.jpg',
      credit: '古賀峯一の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Koga_Mineichi_3.jpg',
      summary: '佐賀県生まれの海軍軍人。連合艦隊司令長官を務め、1944年に殉職した。'
    },
    gSuikoTenno: {
      title: '推古天皇', type: '人物', year: '0554', creator: '天皇（554–628）',
      slug: 'suiko-tenno', order: 471, image: 'img/works/suiko-tenno.jpg',
      credit: '作者 Tosa Mitsuyoshi／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Empress_Suiko_by_Tosa_Mitsuyoshi_1726_Eifukuji_Osaka.png',
      summary: '日本の第33代天皇。『古事記』では豊御食炊屋比売命と記され、同書の最後にその治世が置かれる。'
    },
    gLondonBridge: {
      title: 'ロンドン橋', type: '場所', year: '1973', creator: 'ジョン・レニー',
      slug: 'london-bridge', order: 472, image: 'img/works/london-bridge.jpg',
      credit: '作者 Jordiferrer／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Views_to_the_south_from_20_Fenchurch_Street_-_006.jpg',
      summary: 'ロンドン中心部でテムズ川を渡り、シティとサザークを結ぶ橋。歴史のなかで何度も架け替えられ、現在の橋は1973年に開通した。'
    },
    gWestminsterAbbey: {
      title: 'ウェストミンスター寺院', type: '場所', year: '1065', creator: 'エドワード懺悔王',
      slug: 'westminster-abbey', order: 473, image: 'img/works/westminster-abbey.jpg',
      credit: '作者 Ellocharlie at English Wikipedia／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Westminster_Abbey_-_West_Door.jpg',
      summary: 'ロンドンにあるイングランド国教会の教会。戴冠式や著名人の埋葬・顕彰の場でもある。'
    },
    gHeinrichHeine: {
      title: 'ハインリヒ・ハイネ', type: '人物', year: '1797', creator: '詩人・作家（1797–1856）',
      slug: 'heinrich-heine', order: 474, image: 'img/works/heinrich-heine.jpg',
      credit: '作者 Moritz Daniel Oppenheim／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Heinrich_Heine-Oppenheim.jpg',
      summary: 'ドイツの詩人・作家。詩集『歌の本』で知られ、その詩はメンデルスゾーンら多くの作曲家に歌として作曲された。'
    },
    gFrankMiller: {
      title: 'フランク・ミラー', type: '人物', year: '1957', creator: '漫画家（1957–）',
      slug: 'frank-miller', order: 475, image: 'img/works/frank-miller.jpg',
      credit: '作者 FrankMillerSanDiego.jpg : pinguino k from North Hollywood, U／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:FrankMillerSanDiego_crop.jpg',
      summary: 'アメリカのコミックライター、アーティスト。『シン・シティ』や『バットマン：ダークナイト・リターンズ』などで知られる。'
    },
    gBrothersKaramazov: {
      title: '『カラマーゾフの兄弟』', type: '小説', year: '1879', creator: 'フョードル・ドストエフスキー',
      slug: 'brothers-karamazov', order: 476, image: 'img/works/brothers-karamazov.jpg',
      credit: '作者 Russkii Vestnik／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Dostoevsky-Brothers_Karamazov.jpg',
      summary: 'ドストエフスキー最後の長編小説。1879年から雑誌連載され、1880年に単行本として刊行された。'
    },
    gDakotaHouse: {
      title: 'ダコタ・ハウス', type: '場所', year: '1884', creator: 'ヘンリー・J・ハーデンバーフ設計',
      slug: 'dakota-house', order: 477, image: 'img/works/dakota-house.jpg',
      credit: '作者 David Shankbone／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:1_West_72nd_Street_(The_Dakota)_by_David_Shankbone.jpg',
      summary: 'マンハッタンのアッパー・ウエスト・サイドに建つ高級集合住宅。1880年に着工し、1884年に完成した。'
    },
    gLateSpring1949: {
      title: '小津安二郎『晩春』', type: '映画', year: '1949', creator: '小津安二郎',
      slug: 'late-spring-1949', order: 478, image: 'img/works/late-spring-1949.jpg',
      credit: '作者 Shōchiku／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Chish%C5%AB_Ry%C5%AB,_Setsuko_Hara_and_Yumeji_Tsukioka_in_Late_Spring,_1949.jpg',
      summary: '小津安二郎監督による1949年の映画。父と娘の暮らしを描く。'
    },
    gGodzilla1954: {
      title: '本多猪四郎『ゴジラ』', type: '映画', year: '1954', creator: '本多猪四郎',
      slug: 'godzilla-1954', order: 479, image: 'img/works/godzilla-1954.jpg',
      credit: '作者 Toho Company Ltd. (東宝株式会社)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gojira_1954_Japanese_poster.jpg',
      summary: '1954年公開の東宝映画。水爆実験の影響で現れた巨大生物ゴジラを描く、シリーズ第1作である。'
    },
    gShinichiroNakamura: {
      title: '中村真一郎', type: '人物', year: '1918', creator: '小説家・文芸評論家・詩人（1918–1997）',
      slug: 'shinichiro-nakamura', order: 480, image: 'img/works/shinichiro-nakamura.jpg',
      credit: '作者 朝日新聞社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nakamura_Shin%27ichiro.JPG',
      summary: '小説家、文芸評論家、詩人。三島由紀夫の小説『潮騒』を原作とする最初の映画で、脚本を担当した。'
    },
    gPaulThomasAnderson: {
      title: 'ポール・トーマス・アンダーソン', type: '人物', year: '1970', creator: '映画監督・脚本家（1970–）',
      slug: 'paul-thomas-anderson', order: 481, image: 'img/works/paul-thomas-anderson.jpg',
      credit: '作者 Raph_PH／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Paul_Thomas_Anderson_in_2025.jpg',
      summary: 'アメリカの映画監督・脚本家。『ブギーナイツ』『マグノリア』『ゼア・ウィル・ビー・ブラッド』などを手がけた。'
    },
    gKeanuReeves: {
      title: 'キアヌ・リーブス', type: '人物', year: '1964', creator: '俳優（1964–）',
      slug: 'keanu-reeves', order: 482, image: 'img/works/keanu-reeves.jpg',
      credit: '作者 Gabriel Hutchinson／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Keanu_Reeves_at_TIFF_2025_02_(Cropped).jpg',
      summary: 'レバノン生まれ、カナダで育った俳優。『マトリックス』『ジョン・ウィック』などの主演で知られる。'
    },
    gRenzaburoShibata: {
      title: '柴田錬三郎', type: '人物', year: '1917', creator: '小説家（1917–1978）',
      slug: 'renzaburo-shibata', order: 483, image: 'img/works/renzaburo-shibata.jpg',
      credit: '柴田錬三郎の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Renzaburo_Shibata.JPG',
      summary: '『眠狂四郎』シリーズなどで知られる小説家。時代小説に新風を送り、剣豪小説の人気を広げた。'
    },
    gHowardHughes: {
      title: 'ハワード・ヒューズ', type: '人物', year: '1905', creator: '実業家（1905–1976）',
      slug: 'howard-hughes', order: 484, image: 'img/works/howard-hughes.jpg',
      credit: '作者 Acme Newspictures／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Howard_Hughes_1938.jpg',
      summary: 'アメリカの実業家、映画製作者、飛行家。航空機の開発や航空会社の経営にも関わった。'
    },
    gHeianJingu: {
      title: '平安神宮', type: '場所', year: '1895', creator: '平安神宮',
      slug: 'heian-jingu', order: 485, image: 'img/works/heian-jingu.jpg',
      credit: '作者 Saigen Jiro／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Heian-jingu,_keidai-1.jpg',
      summary: '京都市左京区にある神社。1895年、平安遷都1100年を記念して創建された。'
    },
    gOtaHikari: {
      title: '太田光', type: '人物', year: '1965', creator: 'お笑いタレント・司会者・文筆家（1965–）',
      slug: 'ota-hikari', order: 486, image: 'img/works/ota-hikari.jpg',
      credit: '作者 環境省COOL CHOICE／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:COOL_CHOICE_LEADERS_AWARD%E8%A1%A8%E5%BD%B0%E5%BC%8F17%E5%A4%AA%E7%94%B0.png',
      summary: '爆笑問題のメンバー。小説やエッセイも執筆し、テレビ・ラジオで活動する。'
    },
    gYamaguchiYoshiko: {
      title: '山口淑子', type: '人物', year: '1920', creator: '歌手・俳優（1920–2014）',
      slug: 'yamaguchi-yoshiko', order: 487, image: 'img/works/yamaguchi-yoshiko.jpg',
      credit: '山口淑子の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Li_Xianglan.jpg',
      summary: '李香蘭の名で戦前に活躍し、戦後は山口淑子として映画界に復帰した歌手・俳優。'
    },
    gHoriShigeru: {
      title: '保利茂', type: '人物', year: '1901', creator: '政治家（1901–1979）',
      slug: 'hori-shigeru', order: 488, image: 'img/works/hori-shigeru.jpg',
      credit: '作者 朝日新聞社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hori_Shigeru.JPG',
      summary: '佐賀県生まれの政治家。自民党幹事長、衆議院議長などを務めた。'
    },
    gSeanConnery: {
      title: 'ショーン・コネリー', type: '人物', year: '1930', creator: '俳優（1930–2020）',
      slug: 'sean-connery', order: 489, image: 'img/works/sean-connery.jpg',
      credit: '作者 Stuart Crawford at https://www.flickr.com/photos/potatojunki／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:SeanConneryJune08.jpg',
      summary: 'スコットランド出身の俳優。映画『薔薇の名前』では、修道士ウィリアム役を演じた。'
    },
    gKarlJaspers: {
      title: 'カール・ヤスパース', type: '人物', year: '1883', creator: '哲学者・神学者・精神科医（1883–1969）',
      slug: 'karl-jaspers', order: 490, image: 'img/works/karl-jaspers.jpg',
      credit: 'カール・ヤスパースの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Karl_Jaspers_1946.jpg',
      summary: 'ドイツの精神科医から哲学者へ転じ、精神医学や実存哲学に影響を与えた人物。'
    },
    gJigenjiToshima: {
      title: '慈眼寺', type: '場所', year: '1615', creator: '了現院日盛',
      slug: 'jigenji-toshima', order: 491, image: 'img/works/jigenji-toshima.jpg',
      credit: '作者 Kamemaru2000／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jigenji_temple_sugamo.JPG',
      summary: '東京都豊島区巣鴨にある日蓮宗の寺院。芥川龍之介らの墓所がある。'
    },
    gNihonShoki: {
      title: '『日本書紀』', type: '書籍', year: '0720', creator: '舎人親王ら',
      slug: 'nihon-shoki', order: 492, image: 'img/works/nihon-shoki.jpg',
      credit: '『日本書紀』の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nihonshoki_tanaka_version.jpg',
      summary: '神代から持統天皇までの歴史を記した、全30巻の勅撰国史。720年に完成したとされる。'
    },
    gUchimuraKanzo: {
      title: '内村鑑三', type: '人物', year: '1861', creator: 'キリスト教思想家（1861–1930）',
      slug: 'uchimura-kanzo', order: 493, image: 'img/works/uchimura-kanzo.jpg',
      credit: '作者 益本重雄, 藤沢音吉／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Uchimura_Kanzo.jpg',
      summary: '聖書研究を柱に、既存の教派によらない無教会主義を唱えた思想家。『聖書之研究』を創刊し、日露戦争時には非戦論を主張した。'
    },
    gHarrySTruman: {
      title: 'ハリー・S・トルーマン', type: '人物', year: '1884', creator: 'アメリカ合衆国大統領（1884–1972）',
      slug: 'harry-s-truman', order: 494, image: 'img/works/harry-s-truman.jpg',
      credit: '作者 National Archives and Records Administration. Office of Pres／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:TRUMAN_58-766-06_(cropped).jpg',
      summary: 'アメリカ合衆国第33代大統領。第二次世界大戦終結時に大統領を務めた。'
    },
    gUniversityOfEdinburgh: {
      title: 'エディンバラ大学', type: '場所', year: '1583', creator: 'エディンバラ大学',
      slug: 'university-of-edinburgh', order: 495, image: 'img/works/university-of-edinburgh.jpg',
      credit: '作者 LWYang from USA／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Old_College,_University_of_Edinburgh_(24923171570).jpg',
      summary: 'スコットランドの首都にある大学。1839年、ジョン・リードの遺贈をもとに音楽理論の教授職が設けられた。'
    },
    gStarWarsTheForceAwakens: {
      title: '『スター・ウォーズ／フォースの覚醒』', type: '映画', year: '2015', creator: 'J・J・エイブラムス',
      slug: 'star-wars-the-force-awakens', order: 496, image: 'img/works/star-wars-the-force-awakens.jpg',
      credit: '作者 User:Wiki Erudito／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Star_Wars_The_Force_Awakens.jpg',
      summary: 'J・J・エイブラムス監督による、スター・ウォーズ続三部作の第1作。砂漠の廃品回収人レイらが銀河の争いに巻き込まれる。'
    },
    gGeorgeOrwell: {
      title: 'ジョージ・オーウェル', type: '人物', year: '1903', creator: '作家・ジャーナリスト（1903–1950）',
      slug: 'george-orwell', order: 497, image: 'img/works/george-orwell.jpg',
      credit: '作者 BBC／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:George-orwell-BBC.jpg',
      summary: 'イギリスの作家、ジャーナリスト。本名はエリック・アーサー・ブレアで、『動物農場』『1984年』などを著した。'
    },
    gEdwinHubble: {
      title: 'エドウィン・ハッブル', type: '人物', year: '1889', creator: '天文学者（1889–1953）',
      slug: 'edwin-hubble', order: 498, image: 'img/works/edwin-hubble.jpg',
      credit: '作者 Johan Hagemeyer／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Studio_portrait_photograph_of_Edwin_Powell_Hubble_(cropped).JPG',
      summary: 'アメリカの天文学者。銀河までの距離と後退速度の関係を示し、宇宙膨張の理解を広げた。'
    },
    gWasedaDaigaku: {
      title: '早稲田大学', type: '場所', year: '1882', creator: '大隈重信',
      slug: 'waseda-daigaku', order: 499, image: 'img/works/waseda-daigaku.jpg',
      credit: '作者 Wiiii／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Okuma_Auditorium.jpg',
      summary: '東京都新宿区に本部を置く私立大学。1882年、東京専門学校として創立された。'
    },
    gAlanGreenspan: {
      title: 'アラン・グリーンスパン', type: '人物', year: '1926', creator: '経済学者・連邦準備制度理事会議長（1926–2026）',
      slug: 'alan-greenspan', order: 500, image: 'img/works/alan-greenspan.jpg',
      credit: '作者 While provided by the Bureau of Engraving and Printing, it i／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Alan_Greenspan_color_photo_portrait.jpg',
      summary: '米国の経済学者。1987年から2006年まで連邦準備制度理事会議長を務めた。'
    },
    gNumazuStation: {
      title: '沼津駅', type: '場所', year: '1889', creator: '東海旅客鉄道・日本貨物鉄道',
      slug: 'numazu-station', order: 501, image: 'img/works/numazu-station.jpg',
      credit: '作者 MaedaAkihiko／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JRC_Numazu_STA_South.jpg',
      summary: '静岡県沼津市大手町にある駅。1889年に開業し、東海道本線と御殿場線が乗り入れる。'
    },
    gWinonaRyder: {
      title: 'ウィノナ・ライダー', type: '人物', year: '1971', creator: '俳優（1971–）',
      slug: 'winona-ryder', order: 502, image: 'img/works/winona-ryder.jpg',
      credit: '作者 Harald Krichel／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Winona_Ryder-63849.jpg',
      summary: 'アメリカの俳優。『シザーハンズ』などに出演し、映画とテレビで活動している。'
    },
    gDeathStranding2OnTheBeach: {
      title: '『DEATH STRANDING 2: ON THE BEACH』', type: 'ゲーム', year: '2025', creator: 'KOJIMA PRODUCTIONS',
      slug: 'death-stranding-2-on-the-beach', order: 503, image: '',
      summary: 'KOJIMA PRODUCTIONSが開発した『DEATH STRANDING』シリーズの続編。2025年に発売された。'
    },
    gShusakuEndo: {
      title: '遠藤周作', type: '人物', year: '1923', creator: '小説家（1923–1996）',
      slug: 'shusaku-endo', order: 504, image: 'img/works/shusaku-endo.jpg',
      credit: '遠藤周作の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Shusaku-Endo-1.jpg',
      summary: '日本の小説家。信仰や人間の弱さを描いた作品で知られ、『沈黙』は代表作の一つである。'
    },
    gJimmyCarter: {
      title: 'ジミー・カーター', type: '人物', year: '1924', creator: '政治家（1924–2024）',
      slug: 'jimmy-carter', order: 505, image: 'img/works/jimmy-carter.jpg',
      credit: '作者 Department of Defense. Department of the Navy. Naval Photogr／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jimmy_Carter_Official_Portrait2_(3x4_cropped).jpg',
      summary: 'アメリカ合衆国第39代大統領。大統領退任後はカーター・センターを設立し、平和と公衆衛生に取り組んだ。'
    },
    gEnchiFumiko: {
      title: '円地文子', type: '人物', year: '1905', creator: '小説家・劇作家（1905–1986）',
      slug: 'enchi-fumiko', order: 506, image: 'img/works/enchi-fumiko.jpg',
      credit: '円地文子の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nihon-Gendai-Bungaku-Zenshu-volume-96-1.jpg',
      summary: '小説家、劇作家。平安・江戸文学にも造詣が深く、『源氏物語』の現代語訳を手がけた。'
    },
    gDavidBeckham: {
      title: 'デビッド・ベッカム', type: '人物', year: '1975', creator: 'サッカー選手（1975–）',
      slug: 'david-beckham', order: 507, image: 'img/works/david-beckham.jpg',
      credit: '作者 Soccer Aid for Unicef／CC BY 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:David_Beckham_UNICEF_(cropped2).jpg',
      summary: 'イングランドの元サッカー選手。マンチェスター・ユナイテッドやレアル・マドリードなどでプレーした。'
    },
    gElizabethIi: {
      title: 'エリザベス2世', type: '人物', year: '1926', creator: 'イギリス女王（1926–2022）',
      slug: 'elizabeth-ii', order: 508, image: 'img/works/elizabeth-ii.jpg',
      credit: '作者 Donald McKague／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Queen_Elizabeth_II_official_portrait_for_1959_tour_(retouched)_(cropped)_(3-to-4_aspect_ratio).jpg',
      summary: 'イギリスの女王。1952年に即位し、2022年に崩御した。'
    },
    gYasukuniShrine: {
      title: '靖国神社', type: '場所', year: '1869', creator: '創建者：明治天皇の勅命',
      slug: 'yasukuni-shrine', order: 509, image: 'img/works/yasukuni-shrine.jpg',
      credit: '作者 Kakidai／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:2018_Haiden_(Yasukuni_Shrine).jpg',
      summary: '東京都千代田区九段北にある神社。1869年に東京招魂社として創建され、1879年に靖国神社と改称された。'
    },
    gHonoreDeBalzac: {
      title: 'オノレ・ド・バルザック', type: '人物', year: '1799', creator: '小説家（1799–1850）',
      slug: 'honore-de-balzac', order: 510, image: 'img/works/honore-de-balzac.jpg',
      credit: '作者 Louis-Auguste Bisson／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%A5%A5%C2%B7%E5%B7%B4%E5%B0%94%E6%89%8E%E5%85%8B.png',
      summary: '19世紀フランスを代表する小説家。社会の広がりと人間の内面を描く小説群『人間喜劇』を構想した。'
    },
    gDavidRockefeller: {
      title: 'デイヴィッド・ロックフェラー', type: '人物', year: '1915', creator: '実業家（1915–2017）',
      slug: 'david-rockefeller', order: 511, image: 'img/works/david-rockefeller.jpg',
      credit: '作者 Gotfryd, Bernard, photographer／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:David_Rockefeller,_1984_(cropped).jpg',
      summary: 'ニューヨーク生まれのアメリカの銀行家・実業家。チェース・マンハッタン銀行の会長兼CEOを務めた。'
    },
    gJohnSteinbeck: {
      title: 'ジョン・スタインベック', type: '人物', year: '1902', creator: '小説家・劇作家（1902–1968）',
      slug: 'john-steinbeck', order: 512, image: 'img/works/john-steinbeck.jpg',
      credit: '作者 JohnSteinbeck.JPG : US Government derivative work: Homonihil／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JohnSteinbeck_crop.JPG',
      summary: 'アメリカの小説家・劇作家。『怒りの葡萄』など、カリフォルニアを舞台にした作品で知られる。'
    },
    gRichardDawkins: {
      title: 'リチャード・ドーキンス', type: '人物', year: '1941', creator: '進化生物学者・動物行動学者（1941–）',
      slug: 'richard-dawkins', order: 513, image: 'img/works/richard-dawkins.jpg',
      credit: '作者 Steve Jurvetson／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Dinner_with_Richard_Dawkins_and_CFI..._like_a_candle_in_the_dark.jpg',
      summary: 'イギリスの進化生物学者・動物行動学者。科学を一般の読者に伝える著作でも知られる。'
    },
    gF104Starfighter: {
      title: 'F-104', type: '乗り物', year: '1954', creator: 'ロッキード',
      slug: 'f-104-starfighter', order: 514, image: 'img/works/f-104-starfighter.jpg',
      credit: '作者 United States Air Force／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:58th_Tactical_Fighter_Training_Wing_-_F-104_Starfighter.jpg',
      summary: 'ロッキードが開発した超音速ジェット戦闘機。愛称はスターファイターで、1954年に初飛行した。'
    },
    gGeneHackman: {
      title: 'ジーン・ハックマン', type: '人物', year: '1930', creator: '俳優（1930–2025）',
      slug: 'gene-hackman', order: 515, image: 'img/works/gene-hackman.jpg',
      credit: '作者 Chicago Daily News／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Gene_Hackman_-_1972.jpg',
      summary: 'アメリカの俳優。『フレンチ・コネクション』などで知られ、映画や舞台で活動した。'
    },
    gFreddieMercury: {
      title: 'フレディ・マーキュリー', type: '人物', year: '1946', creator: 'ロックミュージシャン（1946–1991）',
      slug: 'freddie-mercury', order: 516, image: 'img/works/freddie-mercury.jpg',
      credit: '作者 Carl Lender／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Freddie_Mercury_performing_in_New_Haven,_CT,_November_1977.jpg',
      summary: 'クイーンのボーカルとして知られるイギリスのロックミュージシャン。'
    },
    gBruceSpringsteen: {
      title: 'ブルース・スプリングスティーン', type: '人物', year: '1949', creator: 'シンガーソングライター（1949–）',
      slug: 'bruce-springsteen', order: 517, image: 'img/works/bruce-springsteen.jpg',
      credit: '作者 Raph_PH／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:SpringsteenCardiff050524_(138_of_166)_(53704146372)_(cropped).jpg',
      summary: 'アメリカ合衆国ニュージャージー州出身のシンガーソングライター。代表作にアルバム『Born to Run』がある。'
    },
    gSailorMoonAnime1992: {
      title: '『美少女戦士セーラームーン』', type: 'アニメ', year: '1992', creator: '東映動画',
      slug: 'sailor-moon-anime-1992', order: 518, image: '',
      summary: '武内直子の漫画を原作に、東映動画が制作したテレビアニメシリーズ。月野うさぎがセーラー戦士として仲間とともに戦う。'
    },
    gTakarazukaGrandTheater: {
      title: '宝塚大劇場', type: '場所', year: '1924', creator: '宝塚歌劇団',
      slug: 'takarazuka-grand-theater', order: 519, image: 'img/works/takarazuka-grand-theater.jpg',
      credit: '作者 663highland／CC BY 2.5／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Takarazuka_grand_theater03s3200.jpg',
      summary: '宝塚歌劇の本拠地として1924年に開場した劇場。現在の建物は1993年にリニューアルされた。'
    },
    gTomHooper: {
      title: 'トム・フーパー', type: '人物', year: '1972', creator: '映画監督（1972–）',
      slug: 'tom-hooper', order: 520, image: 'img/works/tom-hooper.jpg',
      credit: '作者 gdcgraphics at https://www.flickr.com/photos/gdcgraphics/／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:TomHopper10TIFF.jpg',
      summary: 'イギリスの映画監督。『英国王のスピーチ』『レ・ミゼラブル』などを手がけた。'
    },
    gIshibutaiKofun: {
      title: '石舞台古墳', type: '場所', year: '0626', creator: '蘇我馬子',
      slug: 'ishibutai-kofun', order: 521, image: 'img/works/ishibutai-kofun.jpg',
      credit: '作者 663highland／CC BY 2.5／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ishibutai-kofun_Asuka_Nara_pref05n4592.jpg',
      summary: '奈良県明日香村島庄にある、巨石を積み上げた横穴式石室墳。蘇我馬子の墓とする説が有力だが、確定はしていない。'
    },
    gChristianSlater: {
      title: 'クリスチャン・スレーター', type: '人物', year: '1969', creator: '俳優（1969–）',
      slug: 'christian-slater', order: 522, image: 'img/works/christian-slater.jpg',
      credit: '作者 Daniel Benavides from Austin, TX／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:SXSW_2016_-_Christian_Slater_(25138462254).jpg',
      summary: 'アメリカの俳優。ジャン＝ジャック・アノー監督の映画『薔薇の名前』でアドソを演じた。'
    },
    gMuraokaHanako: {
      title: '村岡花子', type: '人物', year: '1893', creator: '翻訳家・児童文学者（1893–1968）',
      slug: 'muraoka-hanako', order: 523, image: 'img/works/muraoka-hanako.jpg',
      credit: '村岡花子の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hanako_Muraoka1953.jpg',
      summary: '翻訳家、児童文学者、評論家。『赤毛のアン』などの翻訳で知られる。'
    },
    gTsurutaKoji: {
      title: '鶴田浩二', type: '人物', year: '1924', creator: '俳優・歌手（1924–1987）',
      slug: 'tsuruta-koji', order: 524, image: 'img/works/tsuruta-koji.jpg',
      credit: '鶴田浩二の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tsuruta-Koji-2.png',
      summary: '松竹と東映で活躍した俳優、歌手。映画『遊侠の群れ』で本格デビューし、歌手としても多くのヒット曲を残した。'
    },
    gAmachan: {
      title: '『あまちゃん』', type: 'ドラマ', year: '2013', creator: '宮藤官九郎',
      slug: 'amachan', order: 525, image: 'img/works/amachan.jpg',
      credit: '作者 Alt_winmaerik／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sanriku_36_original_color.jpg',
      summary: '2013年度前期に放送されたNHK連続テレビ小説。北三陸を舞台に、海女を目指す天野アキの歩みを描く。'
    },
    gAlPacino: {
      title: 'アル・パチーノ', type: '人物', year: '1940', creator: '俳優（1940–）',
      slug: 'al-pacino', order: 526, image: 'img/works/al-pacino.jpg',
      credit: '作者 Jorge Jaramillo／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Al_Pacino_-_Killing_Castro_-_Q%26A_-_Tribeca_2026_-_by_@JJxFile-23_(cropped).jpg',
      summary: 'アメリカの俳優。映画と舞台の双方で活動し、代表作に『ゴッドファーザー』シリーズなどがある。'
    },
    gSiDaQiShu: {
      title: '『四大奇書』', type: '小説', year: '1573', creator: '不詳',
      slug: 'si-da-qi-shu', order: 527, image: '',
      summary: '中国の俗語体で書かれた四つの長編小説の総称。『三国志演義』『水滸伝』『西遊記』『金瓶梅』を指す。'
    },
    gSanshiro: {
      title: '『三四郎』', type: '小説', year: '1908', creator: '夏目漱石',
      slug: 'sanshiro', order: 528, image: 'img/works/sanshiro.jpg',
      credit: '『三四郎』の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Manuscripts_of_%22Sanshir%C5%8D%22.jpg',
      summary: '熊本から上京した小川三四郎が、大学やその周辺の人々と出会う夏目漱石の小説。1908年に新聞連載された。'
    },
    gTenkai: {
      title: '天海', type: '人物', year: '1536', creator: '天台宗僧（1536–1643）',
      slug: 'tenkai', order: 529, image: 'img/works/tenkai.jpg',
      credit: '作者 Twilight2640／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Archbishop_Tenkai_statue_at_Kitain_temple.jpg',
      summary: '安土桃山時代から江戸時代初期に活動した天台宗の僧。日光山の再興や徳川家康の祭祀に関わった。'
    },
    gRichardIiiPlay: {
      title: '『リチャード三世』', type: '戯曲', year: '1592', creator: 'ウィリアム・シェイクスピア',
      slug: 'richard-iii-play', order: 530, image: 'img/works/richard-iii-play.jpg',
      credit: '『リチャード三世』の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Richardthird.jpg',
      summary: 'シェイクスピアの史劇。薔薇戦争期の王位継承を、リチャードの権謀を軸に描く。1592〜93年ごろの成立とされる。'
    },
    gDalaiLama14th: {
      title: 'ダライ・ラマ14世', type: '人物', year: '1935', creator: 'チベット仏教指導者（1935–）',
      slug: 'dalai-lama-14th', order: 531, image: 'img/works/dalai-lama-14th.jpg',
      credit: '作者 Niccolò Caranti／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tenzin_Gyatso_-_Trento_2013_01.JPG',
      summary: 'チベット仏教の指導者。1959年以降はインドで亡命生活を送る。'
    },
    gNagaokakyo: {
      title: '長岡京', type: '場所', year: '784', creator: '桓武天皇',
      slug: 'nagaokakyo', order: 532, image: 'img/works/nagaokakyo.jpg',
      credit: '作者 Saigen Jiro／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nagaoka-kyu-ato_sekihi-2.jpg',
      summary: '桓武天皇の命で造営された、山背国乙訓郡を中心とする古代の都。784年から794年まで都が置かれた。'
    },
    gTsuneoWatanabe: {
      title: '渡邉恒雄', type: '人物', year: '1926', creator: '新聞記者、実業家（1926–2024）',
      slug: 'tsuneo-watanabe', order: 533, image: 'img/works/tsuneo-watanabe.jpg',
      credit: '作者 在日アメリカ大使館／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tsuneo_Watanabe_in_Tokyo_Dome_on_March_30_2018_07.jpg',
      summary: '読売新聞グループ本社の代表取締役主筆を長く務めた新聞記者、実業家。戦後政治や戦争責任をめぐる報道・言論でも知られる。'
    },
    gEdwardSaid: {
      title: 'エドワード・サイード', type: '人物', year: '1935', creator: '文学研究者・文学批評家（1935–2003）',
      slug: 'edward-said', order: 534, image: 'img/works/edward-said.jpg',
      credit: '作者 Barenboim-Said Akademie gGmbH／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Edward_Said_and_Daniel_Barenboim_in_Sevilla,_2002_(Said).jpg',
      summary: 'パレスチナ系アメリカ人の文学・文化批評家。『オリエンタリズム』などで、西洋による東洋表象を批判的に論じた。'
    },
    gMichaelCaine: {
      title: 'マイケル・ケイン', type: '人物', year: '1933', creator: '俳優（1933–2026）',
      slug: 'michael-caine', order: 535, image: 'img/works/michael-caine.jpg',
      credit: 'マイケル・ケインの画像／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Actor_Michael_Caine_1967_(JOKAHBL3E_H04-1)_(cropped2).tif',
      summary: 'イギリスの俳優。『国際諜報局』で、スパイのハリー・パーマーを演じた。'
    },
    gEnricoFermi: {
      title: 'エンリコ・フェルミ', type: '人物', year: '1901', creator: '物理学者（1901–1954）',
      slug: 'enrico-fermi', order: 536, image: 'img/works/enrico-fermi.jpg',
      credit: '作者 Department of Energy-Office of Public Affairs, restored by Y／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Enrico_Fermi_1943-49.jpg',
      summary: 'イタリア生まれの物理学者。フェルミ統計を提唱し、原子核物理学にも大きな足跡を残した。'
    },
    gUh60j: {
      title: 'UH-60J', type: '乗り物', year: '1988', creator: '航空自衛隊・海上自衛隊',
      slug: 'uh-60j', order: 537, image: 'img/works/uh-60j.jpg',
      credit: '作者 Cp9asngf／CC BY-SA 3.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JASDF_Shizuhama_Airbase_Air_Show.JPG',
      summary: '航空自衛隊向けの救難ヘリコプター。長い航続距離を持ち、広い範囲で遭難者の捜索・救助にあたる。'
    },
    gIronMan: {
      title: '『アイアンマン』', type: '漫画', year: '1963', creator: 'スタン・リー、ラリー・リーバー、ドン・ヘック、ジャック・カービー',
      slug: 'iron-man', order: 538, image: 'img/works/iron-man.jpg',
      credit: '作者 Chris Favero from USA／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Iron_Man_Mk4_(14041231165).jpg',
      summary: 'マーベル・コミックのアメリカン・コミックス。トニー・スタークがパワードアーマーをまとい、アイアンマンとして活動する。'
    },
    gSomeLikeItHot: {
      title: 'ビリー・ワイルダー『お熱いのがお好き』', type: '映画', year: '1959', creator: 'ビリー・ワイルダー',
      slug: 'some-like-it-hot', order: 539, image: 'img/works/some-like-it-hot.jpg',
      credit: '作者 Designed by Macario Gómez Quibus . "Copyright 1959 – United ／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Some_Like_It_Hot_(1959_poster).png',
      summary: 'ギャングの殺人を目撃した二人の音楽家が、身を隠すため女性バンドに加わるコメディ映画。'
    },
    gTatsuoHori: {
      title: '堀辰雄', type: '人物', year: '1904', creator: '作家（1904–1953）',
      slug: 'tatsuo-hori', order: 540, image: 'img/works/tatsuo-hori.jpg',
      credit: '堀辰雄の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Photo-1935-HoriTatsuo.png',
      summary: '昭和初期に活躍した日本の作家。軽井沢を舞台とする作品を残した。'
    },
    gVinDiesel: {
      title: 'ヴィン・ディーゼル', type: '人物', year: '1967', creator: '俳優・映画監督・映画プロデューサー（1967–）',
      slug: 'vin-diesel', order: 541, image: 'img/works/vin-diesel.jpg',
      credit: '作者 Gage Skidmore from Peoria, AZ, United States of America／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Vin_Diesel_2013_SDCC_(cropped).jpg',
      summary: 'アメリカの俳優、映画監督、映画プロデューサー。『ワイルド・スピード』シリーズなどで知られる。'
    },
    gAgathaChristie: {
      title: 'アガサ・クリスティ', type: '人物', year: '1890', creator: '推理作家（1890–1976）',
      slug: 'agatha-christie', order: 542, image: 'img/works/agatha-christie.jpg',
      credit: '作者 Joop van Bilsen for Anefo／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Agatha_Christie_in_Nederland_(detectiveschrijfster),_bij_aankomst_op_Schiphol_me,_Bestanddeelnr_916-8898_(cropped).jpg',
      summary: 'ポアロやミス・マープルを生んだイギリスの推理作家。小説や戯曲を多数発表した。'
    },
    gAlfredAdler: {
      title: 'アルフレッド・アドラー', type: '人物', year: '1870', creator: '精神科医・心理学者（1870–1937）',
      slug: 'alfred-adler', order: 543, image: '',
      summary: 'オーストリアの医師・心理学者。個人心理学を創始し、劣等感や共同体での人間のあり方を論じた。'
    },
    gTourDargent: {
      title: 'トゥール・ダルジャン', type: '場所', year: '1582', creator: 'トゥール・ダルジャン',
      slug: 'tour-dargent', order: 544, image: 'img/works/tour-dargent.jpg',
      credit: '作者 FLLL／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rue_Card-Lemoine-Rest_Tour_d%27argent.JPG',
      summary: 'パリのレストラン。鴨料理で知られ、1890年にフレデリック・デレールが血入りソースを使う鴨料理の手順を定めた。'
    },
    gKeichu: {
      title: '契沖', type: '人物', year: '1640', creator: '真言宗の僧・国学者（1640–1701）',
      slug: 'keichu', order: 545, image: 'img/works/keichu.jpg',
      credit: '作者 Hannah／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Keichu02.jpg',
      summary: '江戸時代の古典学者。『万葉代匠記』などの注釈を通じ、文献に基づく古典研究を進めた。'
    },
    gBerghof: {
      title: 'ベルクホーフ', type: '場所', year: '1936', creator: 'Alois Degano',
      slug: 'berghof', order: 546, image: 'img/works/berghof.jpg',
      credit: '作者 Heinrich Hoffmann／CC BY-SA 3.0 de／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-1999-0412-502,_Obersalzberg,_Berghof_von_Adolf_Hitler.jpg',
      summary: 'ドイツ・オーバーザルツベルクにあったアドルフ・ヒトラーの別荘。私邸であると同時に、政権の意思決定の場でもあった。'
    },
    gMarleneDietrich: {
      title: 'マレーネ・ディートリヒ', type: '人物', year: '1901', creator: '女優・歌手（1901–1992）',
      slug: 'marlene-dietrich', order: 547, image: 'img/works/marlene-dietrich.jpg',
      credit: '作者 Paramount Pictures／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Marlene-Dietrich-1936.jpg',
      summary: 'ドイツ出身の女優・歌手。映画と舞台で活動し、戦後は歌手としても世界的に知られた。'
    },
    gAkiraTakarada: {
      title: '宝田明', type: '人物', year: '1934', creator: '俳優（1934–2022）',
      slug: 'akira-takarada', order: 548, image: 'img/works/akira-takarada.jpg',
      credit: '作者 朝日新聞社 (Asahi Shinbun)／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Akira_Takarada_1956_Scan10004.jpg',
      summary: '日本の俳優。1954年に東宝ニューフェイスとしてデビューし、映画『ゴジラ』などに出演した。'
    },
    gMarquisDeSade: {
      title: 'マルキ・ド・サド', type: '人物', year: '1740', creator: 'フランスの貴族・小説家（1740–1814）',
      slug: 'marquis-de-sade', order: 549, image: 'img/works/marquis-de-sade.jpg',
      credit: '作者 Charles-Amédée-Philippe van Loo／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Marquis_de_sade.jpg',
      summary: '18世紀フランスの貴族・作家。『ジュスティーヌ』などの著作で知られる。'
    },
    gAbeKobo: {
      title: '安部公房', type: '人物', year: '1924', creator: '小説家・劇作家・演出家（1924–1993）',
      slug: 'abe-kobo', order: 550, image: 'img/works/abe-kobo.jpg',
      credit: '作者 キネマ旬報社／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kinema-Junpo-1967-January-Special-3.jpg',
      summary: '小説家、劇作家、演出家。『砂の女』『箱男』など、ジャンルを越えて読み継がれる作品を残した。'
    },
    gTheSicknessUntoDeath: {
      title: '『死に至る病』', type: '書籍', year: '1849', creator: 'セーレン・キェルケゴール',
      slug: 'the-sickness-unto-death', order: 551, image: 'img/works/the-sickness-unto-death.jpg',
      credit: '作者 Juan de Flandes／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Juan_de_Flandes_001.jpg',
      summary: 'キェルケゴールがアンティ＝クリマクスの筆名で刊行した哲学書。絶望を「死に至る病」と捉え、自己と信仰の関係を論じる。'
    },
    gAndrzejWajda: {
      title: 'アンジェイ・ワイダ', type: '人物', year: '1926', creator: '映画監督（1926–2016）',
      slug: 'andrzej-wajda', order: 552, image: 'img/works/andrzej-wajda.jpg',
      credit: 'アンジェイ・ワイダの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Andrzej-Wajda-1963.jpg',
      summary: 'ポーランドの映画監督。『灰とダイヤモンド』『大理石の男』などを手がけた。'
    },
    gOmiOtsuNoMiya: {
      title: '近江大津宮', type: '場所', year: '667', creator: '天智天皇',
      slug: 'omi-otsu-no-miya', order: 553, image: 'img/works/omi-otsu-no-miya.jpg',
      credit: '作者 Saigen Jiro／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Omi_Otsu-no-miya,_dairi-seiden-ato.jpg',
      summary: '天智天皇が667年に飛鳥から遷都した宮都。672年の壬申の乱後に廃都となり、現在は大津市錦織の住宅地で宮の遺構が確認されている。'
    },
    gSigourneyWeaver: {
      title: 'シガニー・ウィーバー', type: '人物', year: '1949', creator: '女優（1949–）',
      slug: 'sigourney-weaver', order: 554, image: 'img/works/sigourney-weaver.jpg',
      credit: '作者 Desmond Herzfelder／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sigourney_Weaver_at_the_2025_Toronto_International_Film_Festival_(cropped).jpg',
      summary: 'アメリカの女優。『エイリアン』シリーズのエレン・リプリー役などで知られる。'
    },
    gTokyoInternationalForum: {
      title: '東京国際フォーラム', type: '場所', year: '1996', creator: '東京都',
      slug: 'tokyo-international-forum', order: 555, image: 'img/works/tokyo-international-forum.jpg',
      credit: '作者 MaedaAkihiko／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Tokyo-International-Forum_Glass-Building_Outside.jpg',
      summary: '東京都千代田区丸の内にある公的総合文化施設。ホールや展示場、会議室を備える。'
    },
    gMishimaStation: {
      title: '三島駅', type: '場所', year: '1934', creator: '東海旅客鉄道・日本貨物鉄道・伊豆箱根鉄道',
      slug: 'mishima-station', order: 556, image: 'img/works/mishima-station.jpg',
      credit: '作者 Asturio Cantabrio／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JR_Mishima_Station_ac.jpg',
      summary: '静岡県三島市にある鉄道駅。東海道新幹線、東海道本線、伊豆箱根鉄道駿豆線が乗り入れる。'
    },
    gAllenGinsberg: {
      title: 'アレン・ギンズバーグ', type: '人物', year: '1926', creator: '詩人（1926–1997）',
      slug: 'allen-ginsberg', order: 557, image: 'img/works/allen-ginsberg.jpg',
      credit: '作者 Hans van Dijk for Anefo／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Allen_Ginsberg_1979_-_cropped.jpg',
      summary: 'アメリカの詩人、活動家。ビート文学を代表する一人で、詩の朗読や音楽活動も行った。'
    },
    gPeterRabbit: {
      title: 'ピーターラビット', type: 'キャラクター', year: '1902', creator: 'ビアトリクス・ポター',
      slug: 'peter-rabbit', order: 558, image: 'img/works/peter-rabbit.jpg',
      credit: '作者 Artist: Beatrix Potter (1866–1943) Engraver: Edmund Evans (1／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:PeterRabbit4.jpg',
      summary: 'イギリスの作家ビアトリクス・ポターが生んだ児童書シリーズの主人公。青い上着を着たいたずら好きなうさぎとして知られる。'
    },
    gFujiwaraFusasaki: {
      title: '藤原房前', type: '人物', year: '681', creator: '貴族・政治家（681–737）',
      slug: 'fujiwara-fusasaki', order: 559, image: 'img/works/fujiwara-fusasaki.jpg',
      credit: '作者 Kikuchi Yōsai／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Fujiwara_no_Fusasaki.png',
      summary: '奈良時代の貴族・政治家。藤原北家の祖で、元明太上天皇の遺詔を受けて内臣となった。'
    },
    gNakaeChomin: {
      title: '中江兆民', type: '人物', year: '1847', creator: '政治家・ジャーナリスト（1847–1901）',
      slug: 'nakae-chomin', order: 560, image: 'img/works/nakae-chomin.jpg',
      credit: '中江兆民の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Nakae_Tokusuke.jpg',
      summary: '明治期の政治家・思想家。ルソーの『社会契約論』を漢文に訳し、解説を加えた『民約訳解』を刊行した。'
    },
    gLinManuelMiranda: {
      title: 'リン＝マニュエル・ミランダ', type: '人物', year: '1980', creator: '作詞作曲家・俳優・プロデューサー・監督（1980–）',
      slug: 'lin-manuel-miranda', order: 561, image: 'img/works/lin-manuel-miranda.jpg',
      credit: '作者 Luke Harold／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lin-Manuel_Miranda_Walk_of_Fame_ceremony_(32253127108)_(cropped).jpg',
      summary: 'ブロードウェイ作品『ハミルトン』『イン・ザ・ハイツ』の作者で、作詞作曲家、俳優、プロデューサー、監督として活動する。'
    },
    gSushunTenno: {
      title: '崇峻天皇', type: '人物', year: '0536', creator: '天皇（生年不詳–592）',
      slug: 'sushun-tenno', order: 562, image: 'img/works/sushun-tenno.jpg',
      credit: '作者 明治天皇聖徳奉讃会／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Emperor_Sushun.jpg',
      summary: '記紀系譜上の第32代天皇。『古事記』では長谷部若雀天皇と記され、倉梯の柴垣宮にいたとある。'
    },
    gFujitaTsuguharu: {
      title: '藤田嗣治', type: '人物', year: '1886', creator: '画家・彫刻家（1886–1968）',
      slug: 'fujita-tsuguharu', order: 563, image: 'img/works/fujita-tsuguharu.jpg',
      credit: '作者 Georges Chevalier／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:1930_Tsuguharu_Fujita.jpg',
      summary: '日本生まれの画家・彫刻家。パリで独自の画風を築き、レオナール・フジタとしても知られる。'
    },
    gTheBluesBrothers1980: {
      title: '『ブルース・ブラザース』', type: '映画', year: '1980', creator: 'ジョン・ランディス',
      slug: 'the-blues-brothers-1980', order: 564, image: 'img/works/the-blues-brothers-1980.jpg',
      credit: '作者 Photo was taken by Jacobsteinafm .／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JolietPrisonGate.jpg',
      summary: 'ジョン・ランディス監督、ダン・エイクロイドとジョン・ベルーシ主演のアメリカ映画。ブルースバンドの再結成を軸にしたミュージカルコメディである。'
    },
    gGodaigoTenno: {
      title: '後醍醐天皇', type: '人物', year: '1288', creator: '天皇（1288–1339）',
      slug: 'godaigo-tenno', order: 565, image: 'img/works/godaigo-tenno.jpg',
      credit: '作者 Monkan-bō Kōshin／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Emperor_Godaigo_by_Monkan-b%C5%8D_K%C5%8Dshin.jpg',
      summary: '鎌倉末期から南北朝初期の第96代天皇。『源氏物語』を研究し、注釈や講釈にも取り組んだ。'
    },
    gOkakuraTenshin: {
      title: '岡倉天心', type: '人物', year: '1863', creator: '思想家・文人・美術運動家（1863–1913）',
      slug: 'okakura-tenshin', order: 566, image: 'img/works/okakura-tenshin.jpg',
      credit: '岡倉天心の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Okakura_Kakuzo_Portrait_c1905.png',
      summary: '日本美術の保護と近代化に尽力した思想家・美術運動家。著書『東洋の理想』などで東洋美術の価値を論じた。'
    },
    gDengXiaoping: {
      title: '鄧小平', type: '人物', year: '1904', creator: '中国の政治家（1904–1997）',
      slug: 'deng-xiaoping', order: 567, image: 'img/works/deng-xiaoping.jpg',
      credit: '鄧小平の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Deng_Xiaoping_and_Jimmy_Carter_at_the_arrival_ceremony_for_the_Vice_Premier_of_China._-_NARA_-_183157-restored(cropped).jpg',
      summary: '中国共産党の指導者。1970年代後半以降、中国の改革開放を主導した。'
    },
    gGeorgyMalenkov: {
      title: 'ゲオルギー・マレンコフ', type: '人物', year: '1902', creator: 'ソ連の政治家（1902–1988）',
      slug: 'georgy-malenkov', order: 568, image: 'img/works/georgy-malenkov.jpg',
      credit: 'ゲオルギー・マレンコフの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Georgy_Malenkov_1953.jpg',
      summary: 'スターリンの側近として党内で昇進し、スターリン死後はソ連の首相を務めた政治家。'
    },
    gOmoriShellMound: {
      title: '大森貝塚', type: '場所', year: '1877', creator: 'エドワード・S・モース',
      slug: 'omori-shell-mound', order: 569, image: 'img/works/omori-shell-mound.jpg',
      credit: '作者 Saigen Jiro／CC0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Omori_Shell_Mound,_sekihi-3.jpg',
      summary: '東京都品川区・大田区にまたがる縄文時代後期から晩期の貝塚。モースの発掘で知られる。'
    },
    gMaryPickford: {
      title: 'メアリー・ピックフォード', type: '人物', year: '1892', creator: '女優・プロデューサー（1892–1979）',
      slug: 'mary-pickford', order: 570, image: 'img/works/mary-pickford.jpg',
      credit: 'メアリー・ピックフォードの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Mary_Pickford1918.jpg',
      summary: 'カナダ生まれの女優、プロデューサー。1929年のシェイクスピア映画『じゃじゃ馬馴らし』では主演し、製作も担った。'
    },
    gHirataAtsutane: {
      title: '平田篤胤', type: '人物', year: '1776', creator: '国学者・神道家・思想家・医者（1776–1843）',
      slug: 'hirata-atsutane', order: 571, image: 'img/works/hirata-atsutane.jpg',
      credit: '平田篤胤の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Atsutane_Hirata.jpg',
      summary: '江戸時代後期の国学者、神道家、思想家、医者。『古史成文』『古史徴』などを著した。'
    },
    gKonToukou: {
      title: '今東光', type: '人物', year: '1898', creator: '小説家・僧侶・政治家（1898–1977）',
      slug: 'kon-toukou', order: 572, image: 'img/works/kon-toukou.jpg',
      credit: '今東光の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Kon_Toukou.jpg',
      summary: '明治から昭和にかけて活動した小説家、僧侶、政治家。『お吟さま』で直木賞を受賞した。'
    },
    gHarajukuStation: {
      title: '原宿駅', type: '場所', year: '1924', creator: '日本国有鉄道',
      slug: 'harajuku-station', order: 573, image: 'img/works/harajuku-station.jpg',
      credit: '作者 MaedaAkihiko／CC BY-SA 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:JRE_Harajuku-STA_East-side.jpg',
      summary: '東京都渋谷区にある山手線の駅。明治神宮への参拝客増加を受け、1924年に駅舎が改築された。'
    },
    gSamPeckinpah: {
      title: 'サム・ペキンパー', type: '人物', year: '1925', creator: '映画監督（1925–1984）',
      slug: 'sam-peckinpah', order: 574, image: 'img/works/sam-peckinpah.jpg',
      credit: 'サム・ペキンパーの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Sam_Peckinpah.JPG',
      summary: 'アメリカの映画監督。『ワイルドバンチ』『ゲッタウェイ』などを監督した。'
    },
    gMatsuiSumako: {
      title: '松井須磨子', type: '人物', year: '1886', creator: '新劇女優・歌手（1886–1919）',
      slug: 'matsui-sumako', order: 575, image: 'img/works/matsui-sumako.jpg',
      credit: '松井須磨子の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:%E6%9D%BE%E4%BA%95%E9%A0%88%E7%A3%A8%E5%AD%90_%E3%83%A2%E3%83%B3%E3%83%8A%E3%83%BB%E3%83%B4%E3%82%A1%E3%83%B3%E3%83%8A.tiff',
      summary: '明治から大正にかけて活躍した新劇女優。舞台『復活』の劇中歌「カチューシャの唄」でも知られる。'
    },
    gAntoineDeSaintExupery: {
      title: 'アントワーヌ・ド・サン＝テグジュペリ', type: '人物', year: '1900', creator: 'フランスの作家・飛行士（1900–1944）',
      slug: 'antoine-de-saint-exupery', order: 576, image: 'img/works/antoine-de-saint-exupery.jpg',
      credit: 'アントワーヌ・ド・サン＝テグジュペリの画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Antoine_de_Saint-Exup%C3%A9ry.jpg',
      summary: '『人間の土地』『夜間飛行』『星の王子さま』などを書いたフランスの作家・飛行士。'
    },
    gMasatoSakai: {
      title: '堺雅人', type: '人物', year: '1973', creator: '俳優（1973–）',
      slug: 'masato-sakai', order: 577, image: 'img/works/masato-sakai.jpg',
      credit: '作者 総務省／CC BY 4.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Masato_Sakai_International_Drama_Festival_in_Tokyo_2014_2.png',
      summary: '宮崎県出身の俳優。テレビドラマ『半沢直樹』で主人公の半沢直樹を演じた。'
    },
    gTakasugiShinsaku: {
      title: '高杉晋作', type: '人物', year: '1839', creator: '長州藩士（1839–1867）',
      slug: 'takasugi-shinsaku', order: 578, image: 'img/works/takasugi-shinsaku.jpg',
      credit: '高杉晋作の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Takasugi_Sinsaku.jpg',
      summary: '長州藩士で、松下村塾に学んだ幕末の志士。奇兵隊を結成し、倒幕派の中心となった。'
    },
    gFWMurnau: {
      title: 'F・W・ムルナウ', type: '人物', year: '1888', creator: '映画監督（1888–1931）',
      slug: 'f-w-murnau', order: 579, image: 'img/works/f-w-murnau.jpg',
      credit: '作者 Underwood & Underwood／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:F._W._Murnau_circa_1920-1930.jpg',
      summary: 'ドイツの映画監督。『吸血鬼ノスフェラトゥ』『最後の人』『サンライズ』などで知られる。'
    },
    gShigeruYoshida: {
      title: '吉田茂', type: '人物', year: '1878', creator: '政治家（1878–1967）',
      slug: 'shigeru-yoshida', order: 580, image: 'img/works/shigeru-yoshida.jpg',
      credit: '吉田茂の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Yoshida_Shigeru_ca._1950.jpg',
      summary: '外交官を経て戦後の首相となり、1946年から54年までの間に5度政権を担った。'
    },
    gKomotoDaisaku: {
      title: '河本大作', type: '人物', year: '1883', creator: '陸軍軍人（1883–1955）',
      slug: 'komoto-daisaku', order: 581, image: 'img/works/komoto-daisaku.jpg',
      credit: '河本大作の画像／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Koumoto_Daisaku.JPG',
      summary: '昭和初期の日本陸軍軍人。関東軍高級参謀として張作霖爆殺事件に関与した。'
    },
    gHankyuDensha: {
      title: '『阪急電車』', type: '小説', year: '2008', creator: '有川浩',
      slug: 'hankyu-densha', order: 582, image: 'img/works/hankyu-densha.jpg',
      credit: '作者 もんじゃ ( talk )／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Hanky%C5%AB_Imazu_Line.JPG',
      summary: '阪急今津線を舞台に、乗り合わせた人々の人生が交差する有川浩の連作小説。2008年に幻冬舎から刊行された。'
    },
    gJackLemmon: {
      title: 'ジャック・レモン', type: '人物', year: '1925', creator: '俳優（1925–2001）',
      slug: 'jack-lemmon', order: 583, image: 'img/works/jack-lemmon.jpg',
      credit: '作者 Wire photo／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Jack_Lemmon_-_1968.jpg',
      summary: 'アメリカの俳優。ビリー・ワイルダー監督の『お熱いのがお好き』で主演の一人を務めた。'
    },
    gWoodrowWilson: {
      title: 'ウッドロウ・ウィルソン', type: '人物', year: '1856', creator: '政治家・政治学者（1856–1924）',
      slug: 'woodrow-wilson', order: 584, image: 'img/works/woodrow-wilson.jpg',
      credit: '作者 Harris & Ewing, photographer／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:President_Woodrow_Wilson_Harris_%26_Ewing_(3x4_cropped_b).jpg',
      summary: 'アメリカ合衆国の政治家、政治学者。1913年から1921年まで第28代大統領を務めた。'
    },
    gDavidByrne: {
      title: 'デヴィッド・バーン', type: '人物', year: '1952', creator: 'ミュージシャン、音楽プロデューサー（1952–）',
      slug: 'david-byrne', order: 585, image: 'img/works/david-byrne.jpg',
      credit: '作者 Fred von Lohmann／CC BY 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:David_Byrne_2006.jpg',
      summary: 'トーキング・ヘッズの創設メンバーで、ソロでも活動するミュージシャン。音楽のほか、映画や舞台芸術にも取り組む。'
    },
    gYokoOno: {
      title: 'オノ・ヨーコ', type: '人物', year: '1933', creator: '芸術家・音楽家・平和活動家（1933–）',
      slug: 'yoko-ono', order: 586, image: 'img/works/yoko-ono.jpg',
      credit: '作者 Secretaría de Cultura de la Ciudad de México／CC BY-SA 2.0／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:MEX_MM_CONFERENCIA_YOKO_ONO_(cropped).jpg',
      summary: '東京生まれの日本人芸術家、音楽家、平和活動家。前衛芸術や音楽の分野で活動し、ジョン・レノンとは作品制作や平和運動でも協働した。'
    },
    gJordanBelfort: {
      title: 'ジョーダン・ベルフォート', type: '人物', year: '1962', creator: '作家・モチベーショナルスピーカー（1962–）',
      slug: 'jordan-belfort', order: 587, image: '',
      summary: '元株式ブローカーで、回顧録『ウォール街狂乱日記』を著したアメリカの作家・講演者。'
    },
    gLewisCarroll: {
      title: 'ルイス・キャロル', type: '人物', year: '1832', creator: '数学者・論理学者・写真家・作家・詩人（1832–1898）',
      slug: 'lewis-carroll', order: 588, image: 'img/works/lewis-carroll.jpg',
      credit: '作者 Lewis Carroll／Public domain／Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:LewisCarrollSelfPhoto.jpg',
      summary: '本名チャールズ・ラトウィッジ・ドジソン。オックスフォードで数学を教えながら、ルイス・キャロル名義で『不思議の国のアリス』などを書いた。'
    }
  };

  const AUTHOR = '編集部（見本）';
  const AI = '生成AI（初稿）';

  window.BC_SEED = [
    {
      id: 'seed-highest-highlow',
      createdAt: '2026-09-20T09:00:00.000Z',
      updatedAt: '2026-09-20T09:00:00.000Z',
      a: H2L,
      b: HIGHLOW,
      context: {
        routeName: '原作から再解釈へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '原作『King’s Ransom』',
        score: [3, 5, 5, 4],
        headline: '誘拐劇は、60年後に\nアメリカへ戻った。',
        slug: 'highest-2-lowest--high-and-low',
        relation: '黒澤明『天国と地獄』── 原作『King’s Ransom』── スパイク・リー『HIGHEST 2 LOWEST』',
        leftStation: 'HIGHEST 2 LOWEST',
        rightStation: '天国と地獄',
        author: AUTHOR,
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>同じ物語が、別の社会を走る。</strong></p>' +
          '<p>1963年に日本で映画化された誘拐劇が、時代と場所を越えて、現代のニューヨークへ戻ってきた。</p>' +
          '<p>二作品をつないでいるのは名前だけではない。原作の構造を受け継ぎながら、富を持つ者の責任、都市の格差、家族を守る選択をそれぞれの社会に問い直している。</p>' +
          '<h3>系譜</h3>' +
          '<p>エド・マクベイン『King’s Ransom』（1959）から、黒澤明『天国と地獄』（1963）へ。そこからさらに、スパイク・リー『Highest 2 Lowest』（2025）へ。アメリカ小説が日本映画になり、その日本映画がふたたびアメリカ映画になるという、珍しい往復運動である。</p>' +
          '<h3>共通する問い</h3>' +
          '<p>誘拐犯が間違えてさらったのは、主人公の息子ではなく、運転手の息子だった。全財産を失ってでも、他人の子を救うのか。二作品はいずれも、この一点に主人公を立たせる。</p>' +
          '<p>黒澤版の権藤は製靴会社の重役であり、その倫理は「良い靴を作る」ことに宿る。リー版のデヴィッド・キングは音楽業界の大物（レーベルの創業者）であり、それは「良い音を聴き分ける耳」に置き換えられている。どちらも単なる富裕層ではなく、自分の仕事に強い美学を持つ成功者である。</p>' +
          '<h3>高低差というタイトル</h3>' +
          '<p>黒澤は横浜を見下ろす高台の邸宅を「天国」、その下界を「地獄」として、都市の高低差をそのまま経済的な階級差に重ねた。スパイク・リーはそれを High and Low ではなく Highest 2 Lowest とし、頂点と最底辺の距離をさらに強調している。</p>'
      }
    },

    {
      id: 'seed-gould-kusamakura',
      createdAt: '2026-09-19T09:00:00.000Z',
      updatedAt: '2026-09-19T09:00:00.000Z',
      a: GOULD,
      b: KUSAMAKURA,
      context: {
        routeName: '非人情という共通言語',
        label: 'CONTEXT',
        kind: '事実',
        hub: '英訳『The Three-Cornered World』',
        score: [5, 4, 5, 4],
        headline: '枕元にあった二冊は、\n聖書と『草枕』だった。',
        slug: 'glenn-gould--kusamakura',
        relation: 'グレン・グールド ── 英訳『The Three-Cornered World』── 夏目漱石『草枕』',
        leftStation: 'グレン・グールド',
        rightStation: '草枕',
        author: AUTHOR,
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>意味の上での近さはない。あるのは、検証された事実である。</strong></p>' +
          '<p>カナダのピアニストと明治の日本文学に、本来なら接点はない。二人をつないでいるのは一冊の翻訳書という事実だけである。</p>' +
          '<h3>出会い</h3>' +
          '<p>グールドが読んだのは、アラン・ターニーによる英訳 The Three-Cornered World（1965年）である。1967年ごろに出会い、その後15年ほど強く惹かれ続けた。</p>' +
          '<p>『草枕』について37ページものノートを残し、英訳されていた漱石作品を次々に集め、最晩年には『草枕』をもとにしたラジオ作品まで構想していた。死去時、ベッドサイドにあった本が『聖書』と『草枕』だったとも伝えられている。</p>' +
          '<h3>非人情</h3>' +
          '<p>いちばん重要なのは「非人情」である。『草枕』の画工は、冒頭で「智に働けば角が立つ。情に棹させば流される。意地を通せば窮屈だ。」と語る。感情に流されず、しかし冷淡でもない場所から世界を眺めるという態度。</p>' +
          '<p>演奏会という場を離れ、録音というかたちで音楽と向き合うことを選んだグールドにとって、この作品は単なる愛読書ではなく、自分自身の芸術観を言語化してくれたものに近かったと考えると、二人の関係がよく見えてくる。</p>'
      }
    },

    {
      id: 'seed-kanyoro-zhou',
      createdAt: '2026-09-18T09:00:00.000Z',
      updatedAt: '2026-09-18T09:00:00.000Z',
      a: KANYO,
      b: ZHOU,
      context: {
        routeName: '若き日の東京',
        label: 'CONTEXT',
        kind: '事実',
        hub: '神田・神保町',
        score: [4, 4, 4, 3],
        headline: '百年前の留学生は、\n神田の街を歩いていた。',
        slug: 'kanyoro--zhou-tokyo-diary',
        relation: '周恩来『十九歳の東京日記』── 神田・神保町 ── 中国名菜『漢陽楼』',
        leftStation: '漢陽楼',
        rightStation: '十九歳の東京日記',
        author: AUTHOR,
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>一冊の日記と一軒の店が、同じ街の百年前を指している。</strong></p>' +
          '<p>1917年に日本へ渡った周恩来は、東京・神田に下宿し、東亜高等予備学校に通いながら受験勉強の日々を送った。のちに『十九歳の東京日記』としてまとめられた日記には、1918年1月27日、昼食のあと漢陽楼へ行き、同学会の月例会に出たことが書かれている。</p>' +
          '<h3>留学生の街</h3>' +
          '<p>当時の神田・神保町界隈には、中国からの留学生が数多く暮らしていた。明治四十四年創業を掲げる中国料理店「漢陽楼」は、そうした留学生たちが集った店のひとつで、その中に若き周恩来もいたと伝えられている。</p>' +
          '<h3>百年後に辿る</h3>' +
          '<p>日記を手に神田を歩き、同じ店の暖簾をくぐる。書かれた言葉と、いまも続く店とが、読む人の中で一本の線につながる。本と場所を結ぶコンテクストは、読むことをそのまま出かけることへ変えていく。</p>'
      }
    },

    {
      id: 'seed-highlow-kings',
      createdAt: '2026-09-17T09:00:00.000Z',
      updatedAt: '2026-09-17T09:00:00.000Z',
      a: HIGHLOW,
      b: KINGS,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '翻案',
        score: [2, 4, 5, 4],
        headline: '身代金の電話は、\n横浜の高台で鳴った。',
        slug: 'high-and-low--kings-ransom',
        relation: 'エド・マクベイン『King’s Ransom』（1959）── 黒澤明『天国と地獄』（1963）',
        leftStation: '天国と地獄',
        rightStation: 'キングの身代金',
        author: AUTHOR,
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>黒澤は、アメリカの警察小説を高度経済成長期の日本へ移した。</strong></p>' +
          '<p>『天国と地獄』は、まったくのオリジナル脚本ではない。原作は、エド・マクベインの〈87分署シリーズ〉の一作『King’s Ransom』（1959）である。</p>' +
          '<h3>取り違えられた子ども</h3>' +
          '<p>靴会社の重役のもとに「息子を誘拐した」という電話がかかる。ところが連れ去られたのは、彼の息子ではなく、運転手の息子だった。他人の子のために全財産を差し出すのか。物語の芯になるこの問いは、小説から映画へ受け継がれた。ただし小説のキングが支払いをぎりぎりまで渋るのに対し、映画の権藤は大金を支払い、その金はいったん犯人に奪われる。</p>' +
          '<h3>移し替えられたもの</h3>' +
          '<p>黒澤は舞台を横浜に移し、誘拐サスペンスを、階級の格差と高度経済成長期の日本社会を描く映画へと大きく広げた。高台の邸宅と、それを見上げる下界。その高低差が、日本語の題名『天国と地獄』そのものになっている。</p>' +
          '<p>そして約60年後、スパイク・リーは黒澤版を「再解釈」し、物語をふたたびアメリカへ、現代のニューヨークへと移した（『Highest 2 Lowest』、2025年）。リーは、この物語はまずアメリカの小説で、それを黒澤が映画にしたのだと語っている。</p>'
      }
    },

    {
      id: 'seed-kusamakura-nakoi',
      createdAt: '2026-09-16T09:00:00.000Z',
      updatedAt: '2026-09-16T09:00:00.000Z',
      a: KUSAMAKURA,
      b: NAKOI,
      context: {
        routeName: '小説の舞台を訪ねる',
        label: 'CONTEXT',
        kind: '事実',
        hub: '小天温泉',
        score: [3, 4, 4, 4],
        headline: '「那古井」は、\n地図の上にもあった。',
        slug: 'kusamakura--nakoikan',
        relation: '夏目漱石『草枕』（1906）── 熊本・小天温泉 ── 那古井館',
        leftStation: '草枕',
        rightStation: '那古井館',
        author: AUTHOR,
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>非人情の旅先には、モデルとされる土地がある。</strong></p>' +
          '<p>『草枕』の画工が逗留する山あいの温泉場「那古井」。そのモデルとされるのが、熊本の小天（おあま）温泉である。</p>' +
          '<h3>漱石の滞在</h3>' +
          '<p>熊本の第五高等学校で教えていた漱石は、明治30年の暮れから翌年の正月にかけて小天温泉を訪れ、この地の前田家の別邸に滞在したと伝えられる。そのときの見聞が、のちの『草枕』の温泉場に重ねられていった。</p>' +
          '<h3>名を受け継ぐ宿</h3>' +
          '<p>いま小天温泉には、小説の地名を名に掲げる宿「那古井館」がある。架空の温泉場の名が、現実の宿の看板になっているという往復が面白い。</p>' +
          '<p>グールドが英訳で読み込んだ『草枕』の世界は、こうして九州の一つの温泉地へもつながっていく。</p>'
      }
    },

    /* ---- ここから、前田先生の 50 タイトルをつないだ区間（生成AIの初稿） ----
       事実・ハブ・似ている・作者と作品 の四種。本文は先生のテキストが届いたら差し替える。 */
    {
      id: 'seed-highest-2-lowest--kings-ransom',
      createdAt: '2026-09-15T09:00:00.000Z',
      updatedAt: '2026-09-15T09:00:00.000Z',
      a: H2L,
      b: KINGS,
      context: {
        routeName: 'もう一本の源流',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『King’s Ransom』',
        score: [2, 4, 4, 4],
        headline: '黒澤の映画の前にも、\n一冊の小説があった。',
        slug: 'highest-2-lowest--kings-ransom',
        relation: 'エド・マクベイン『King’s Ransom』── スパイク・リー『HIGHEST 2 LOWEST』',
        leftStation: 'HIGHEST 2 LOWEST',
        rightStation: 'キングの身代金',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>リメイクではなく「再解釈」。そう紹介される映画には、もう一本の源流がある。</strong></p><p>『HIGHEST 2 LOWEST』は、黒澤明『天国と地獄』の再解釈として紹介されることが多い。けれども、黒澤の映画そのものにも原作がある。エド・マクベインの小説『King’s Ransom』（1959）である。スパイク・リー自身も、これはまずアメリカの小説で、それを黒澤が映画にしたのだと語っている。</p><p>二つの作品を並べると、黒澤を経由する線の奥に、アメリカの小説からアメリカの映画へ戻ってくる線が見えてくる。どちらの線も、他人の子のために全財産を差し出せるか、という同じ問いに行き着く。</p>'
      }
    },

    {
      id: 'seed-glenn-gould--goldberg-variations',
      createdAt: '2026-09-15T08:50:00.000Z',
      updatedAt: '2026-09-15T08:50:00.000Z',
      a: GOULD,
      b: W.goldberg,
      context: {
        routeName: 'デビューと再録音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '二度の録音',
        score: [2, 5, 5, 5],
        headline: 'デビュー盤と同じ曲を、\n死の前年に録り直した。',
        slug: 'glenn-gould--goldberg-variations',
        relation: 'グレン・グールド ── 1955年の録音／1981年の録音 ── 『ゴールドベルク変奏曲』',
        leftStation: 'グレン・グールド',
        rightStation: 'ゴールドベルク変奏曲',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>一人のピアニストが、同じ曲でデビューし、同じ曲の再録音を死の直前に世に送った。</strong></p><p>グレン・グールドは1955年にバッハの『ゴールドベルク変奏曲』を録音し、翌1956年に発売されたそのレコードでデビューした。演奏時間は約38分半。この録音は世界的な評価を得て、曲を広く知られるものにした。</p><p>1981年、グールドはもう一度この曲を録音する。演奏時間は約51分で、1955年盤より12分以上長い。そのレコードが発売されたのは1982年9月2日。翌月の10月4日、グールドは50歳で亡くなった。</p><p>ただし、これが最後の録音ではない。1982年9月初旬にも、グールドはリヒャルト・シュトラウスのピアノ・ソナタ ロ短調を録音している。1955年と1981年、二つの録音のあいだにある26年は、一人の演奏家の歩みそのものとも言える。</p>'
      }
    },

    {
      id: 'seed-goldberg-variations--brad-mehldau',
      createdAt: '2026-09-15T08:40:00.000Z',
      updatedAt: '2026-09-15T08:40:00.000Z',
      a: W.goldberg,
      b: W.mehldau,
      context: {
        routeName: 'バッハを経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'J・S・バッハ',
        score: [4, 4, 4, 4],
        headline: 'ゴールドベルクの主題に\nジャズ奏者が応えた。',
        slug: 'goldberg-variations--brad-mehldau',
        relation: 'J・S・バッハ ── ブラッド・メルドー『After Bach』（2018）／『After Bach II』（2024）',
        leftStation: 'ゴールドベルク変奏曲',
        rightStation: 'ブラッド・メルドー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>ハブはバッハ。ジャズのピアニストが、バッハの曲に自作の曲で応えた。</strong></p><p>ブラッド・メルドーは2018年のアルバム『After Bach』で、バッハの『平均律クラヴィーア曲集』から前奏曲とフーガを弾き、そのあとに、その曲に触発されて自分で書いた曲を続けて並べた。ライナーを書いたティモ・アンドレスは、このアルバムを、バッハとメルドーが鍵盤奏者・即興演奏家・作曲家として共有する地平を見渡すものだと記している。</p><p>2024年の『After Bach II』には、メルドーが作曲した「Variations on Bach’s Goldberg Theme」が収められている。アリア風の曲と6つの変奏からなる全7曲で、第4変奏は「Breakbeat」、第5変奏は「Jazz」と題されている。</p><p>ゴールドベルクの主題は、約280年を経て、ジャズのピアニストの手でもう一度変奏された。</p>'
      }
    },

    {
      id: 'seed-kusamakura--natsume-soseki',
      createdAt: '2026-09-15T08:30:00.000Z',
      updatedAt: '2026-09-15T08:30:00.000Z',
      a: KUSAMAKURA,
      b: W.soseki,
      context: {
        routeName: '旅が生んだ『草枕』',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 3, 5],
        headline: '「非人情」の小説には、\n漱石の芸術論が表れた。',
        slug: 'kusamakura--natsume-soseki',
        relation: '夏目漱石 ── 『草枕』（1906）',
        leftStation: '草枕',
        rightStation: '夏目漱石',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>『草枕』には、漱石自身の旅と芸術論が刻まれている。</strong></p><p>『草枕』は1906年（明治39年）9月、雑誌『新小説』に発表された。冒頭は「智に働けば角が立つ。情に棹させば流される。意地を通せば窮屈だ。」。一切の人間の事象を無私の目で見つめる「非人情」の美学をもとに書かれ、漱石自身の芸術論が色濃くあらわれた作品と紹介されている。</p><p>漱石は1896年4月に熊本の第五高等学校の講師となり、1897年の年末から年明けにかけて、同僚と小天温泉を旅した。宿は土地の名士、前田案山子の別邸である。この旅で出会った案山子と娘の卓が、小説の登場人物のモデルになったと、玉名市は紹介している。作家の暮らしと小説のあいだにも、一本の区間がある。</p>'
      }
    },

    {
      id: 'seed-natsume-soseki--zhou-tokyo-diary',
      createdAt: '2026-09-15T08:20:00.000Z',
      updatedAt: '2026-09-15T08:20:00.000Z',
      a: W.soseki,
      b: ZHOU,
      context: {
        routeName: '異国の都の記録',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '留学生の記録',
        score: [5, 4, 4, 3],
        headline: '漱石はロンドンで、\n周恩来は東京で書いた。',
        slug: 'natsume-soseki--zhou-tokyo-diary',
        relation: '夏目漱石のロンドン留学（1900–1902）── 周恩来『十九歳の東京日記』（1918）',
        leftStation: '夏目漱石',
        rightStation: '十九歳の東京日記',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。異国の都で、留学生が自分の学びと向き合いながら書いた。</strong></p><p>夏目漱石は1900年から約2年間、文部省の留学生としてロンドンに暮らした。下宿にこもって英文学と格闘し、神経をすり減らした日々は、漱石自身が『文学論』の序に書き残している。妻への手紙にも、ロンドンでの孤独を訴える言葉が見える。</p><p>その十数年後、今度は中国から周恩来が東京にやって来た。受験勉強と挫折、祖国への思いを綴った日記は、のちに『十九歳の東京日記』として読まれている。</p><p>日本から西洋へ向かった留学生と、中国から日本へ向かった留学生。向きは違っても、異国の都で自分の学びと向き合った記録として、二つは並べて読むことができる。</p>'
      }
    },

    {
      id: 'seed-zhou-enlai--zhou-tokyo-diary',
      createdAt: '2026-09-15T08:10:00.000Z',
      updatedAt: '2026-09-15T08:10:00.000Z',
      a: W.zhou,
      b: ZHOU,
      context: {
        routeName: '書き手と日記',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '日記の書き手',
        score: [2, 4, 4, 5],
        headline: 'のちの総理は、\n十九歳で東京にいた。',
        slug: 'zhou-enlai--zhou-tokyo-diary',
        relation: '周恩来 ── 『十九歳の東京日記』',
        leftStation: '周恩来',
        rightStation: '十九歳の東京日記',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>日記を書いたのは、まだ何者でもない青年だった。</strong></p><p>1917年秋に来日した周恩来は、東京・神田の東亜高等予備学校で日本語を学びながら、東京高等師範学校などの受験に備えた。『十九歳の東京日記』は、その翌1918年の1月1日から12月23日までの日記で、日比谷公園、靖国神社、浅草などを見て回った記録が残る。</p><p>1919年に帰国した青年は革命運動に加わり、1949年の建国から亡くなるまで、中華人民共和国の政務院総理、のち国務院総理を務めた。その人生のはじまりの一年が、東京という街とともに記録されている。</p>'
      }
    },

    {
      id: 'seed-tanaka-isson--kusamakura',
      createdAt: '2026-09-15T08:00:00.000Z',
      updatedAt: '2026-09-15T08:00:00.000Z',
      a: W.isson,
      b: KUSAMAKURA,
      context: {
        routeName: '世を離れて描く',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '非人情',
        score: [5, 4, 4, 4],
        headline: '小説の画工を、\n生きたかのような画家。',
        slug: 'tanaka-isson--kusamakura',
        relation: '夏目漱石『草枕』の画工 ── 田中一村',
        leftStation: '田中一村',
        rightStation: '草枕',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。事実のつながりではない。</strong></p><p>『草枕』の画工は、人の世のわずらわしさから離れ、世界を絵として眺めたいと願って山の温泉場へ旅をする。</p><p>田中一村は50歳で奄美大島に移り住み、紬工場の染色工として働きながら、亜熱帯の植物と鳥を描き続けた。中央の画壇と一線を画し、ひとり描くことを選んだ生き方は、小説の画工の願いを現実に生きたようにも見える。</p><p>二人を結ぶのは史実ではなく、「世を離れて描く」という態度そのものである。</p>'
      }
    },

    {
      id: 'seed-kotringo--kanashikute-yarikirenai',
      createdAt: '2026-09-15T07:50:00.000Z',
      updatedAt: '2026-09-15T07:50:00.000Z',
      a: W.kotringo,
      b: W.kanashikute,
      context: {
        routeName: '歌い直された歌',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『この世界の片隅に』',
        score: [3, 5, 4, 5],
        headline: '1968年の歌を、\n静かな声が歌い直した。',
        slug: 'kotringo--kanashikute-yarikirenai',
        relation: 'ザ・フォーク・クルセダーズ（1968）── コトリンゴ（2016）',
        leftStation: 'コトリンゴ',
        rightStation: '悲しくてやりきれない',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>半世紀近く前の歌が、新しい声で映画の冒頭に置かれた。</strong></p><p>「悲しくてやりきれない」は、1968年にザ・フォーク・クルセダーズが発表した歌で、作詞はサトウハチロー、作曲は加藤和彦。</p><p>『この世界の片隅に』（2016）は片渕須直監督のアニメーション映画で、音楽はコトリンゴが担当した。映画の冒頭に流れるのは、コトリンゴがカバーしたこの歌である。予告編で使われたカバーを、生楽器を中心にリアレンジしたものが映画に使われているという。</p><p>柔らかな声と生楽器の響きで、原曲の悲しみは、日々を生きる人のささやきのようにも聴こえる。</p>'
      }
    },

    {
      id: 'seed-kanashikute-yarikirenai--kono-sekai-no-katasumi-ni',
      createdAt: '2026-09-15T07:40:00.000Z',
      updatedAt: '2026-09-15T07:40:00.000Z',
      a: W.kanashikute,
      b: W.konosekai,
      context: {
        routeName: '映画のはじまりの歌',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'オープニング曲',
        score: [3, 5, 4, 4],
        headline: '戦時下の日常は、\nこの歌から始まる。',
        slug: 'kanashikute-yarikirenai--kono-sekai-no-katasumi-ni',
        relation: '「悲しくてやりきれない」── 『この世界の片隅に』',
        leftStation: '悲しくてやりきれない',
        rightStation: 'この世界の片隅に',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>悲しみを叫ぶのではなく、そっと差し出す歌。</strong></p><p>映画『この世界の片隅に』（2016）は、戦争の時代を生きたすずの暮らしを、配給物資が減っていくなかで食卓を工夫し、衣服を仕立て直す日々から描いていく。</p><p>そのオープニングで流れるのが、コトリンゴが歌う「悲しくてやりきれない」である。1968年にザ・フォーク・クルセダーズが発表した歌は、この映画の冒頭でも作品世界によく合うと評された。</p><p>どうにもならない悲しみを抱えながら、それでも日々は続いていく。歌の言葉は、映画がこれから描く時間をあらかじめ包んでいるようにも聴こえる。</p>'
      }
    },

    {
      id: 'seed-kono-sekai-no-katasumi-ni--kure',
      createdAt: '2026-09-15T07:30:00.000Z',
      updatedAt: '2026-09-15T07:30:00.000Z',
      a: W.konosekai,
      b: W.kure,
      context: {
        routeName: '嫁いだ先の町',
        label: 'CONTEXT',
        kind: '事実',
        hub: '物語の舞台',
        score: [2, 5, 5, 5],
        headline: 'すずは広島から、\n軍港の町へ嫁いだ。',
        slug: 'kono-sekai-no-katasumi-ni--kure',
        relation: '『この世界の片隅に』── 物語の舞台 ── 広島県呉市',
        leftStation: 'この世界の片隅に',
        rightStation: '呉',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>すずの暮らしを形づくる物語の舞台は、実在の軍港・呉である。</strong></p><p>広島市の江波に生まれたすずは、18歳で呉の北條家に嫁ぐ。呉は海軍の鎮守府が置かれ、戦艦大和を建造した海軍工廠のある町だった。</p><p>配給物資が減っていくなかで、すずは食卓を工夫し、段々畑から港を眺めて軍艦の絵を描く。やがてその町は空襲にさらされる。</p><p>映画を観たあとに呉を訪ねる人もいる。作品に描かれた場所は、いまの呉の地図の上にも辿ることができる。ただし、旧上長ノ木・畝原・惣付のあたりは道の細い住宅街で、公式サイトは「聖地巡礼」の目的地としないよう呼びかけているという。</p>'
      }
    },

    {
      id: 'seed-kure--torikawa-misoni',
      createdAt: '2026-09-15T07:20:00.000Z',
      updatedAt: '2026-09-15T07:20:00.000Z',
      a: W.kure,
      b: W.torikawa,
      context: {
        routeName: '呉の一皿',
        label: 'CONTEXT',
        kind: '事実',
        hub: '呉の名物',
        score: [4, 4, 4, 4],
        headline: '戦後の港町で生まれ、\n缶ひとつで旅をする味。',
        slug: 'kure--torikawa-misoni',
        relation: '広島県呉市 ── 名物 ── 鳥皮みそ煮',
        leftStation: '呉',
        rightStation: '鳥皮みそ煮',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>捨てずに食べる工夫が、呉の名物の一皿になった。</strong></p><p>鳥皮みそ煮は、広島県呉市の名物として知られる料理。鶏の皮を味噌で煮込んだ一品で、呉のとり屋（焼鳥店）では「味噌炊き」の名でも親しまれている。串のまま出す店、串から外して小鉢で出す店、こんにゃくなどと煮込む店と、店ごとに個性がある。</p><p>生まれたのは食料事情の悪かった戦後復興期。卵を産まなくなった親鳥の硬い皮を、捨てずに食べる方法を考えた結果だという。いまは広島市のヤマトフーズが、缶詰の商品にもしている。</p><p>『この世界の片隅に』で、すずが配給の食材をやりくりした町。映画が描く時代のあと、同じ町で食料の乏しさから生まれた味を、いまは缶詰でも味わえる。</p>'
      }
    },

    {
      id: 'seed-kono-sekai-no-katasumi-ni--look-back',
      createdAt: '2026-09-15T07:10:00.000Z',
      updatedAt: '2026-09-15T07:10:00.000Z',
      a: W.konosekai,
      b: W.lookback,
      context: {
        routeName: '描く手',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '描く手',
        score: [5, 5, 5, 4],
        headline: '描くことが好きな人が、\n喪失のあとを生きる。',
        slug: 'kono-sekai-no-katasumi-ni--look-back',
        relation: 'すずの絵 ── 藤野と京本の漫画',
        leftStation: 'この世界の片隅に',
        rightStation: 'ルックバック',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。二つの作品に直接の関係はない。</strong></p><p>『この世界の片隅に』のすずは、絵を描くことが好きな女性だった。けれども戦争は、そのすずの日々を大きく変えていく。</p><p>『ルックバック』は、小学生の藤野と不登校の京本が、漫画を描き続ける物語である。二人の時間は、ある日の突然の出来事によって断ち切られる。</p><p>どちらの作品も、描くことと深く結びついた人が、大切なものを失ったあとの時間を見つめている。絵や漫画を描くことが大切な意味を持つ二つの物語は、劇場アニメーションとして続けて観ることもできる。</p>'
      }
    },

    {
      id: 'seed-fujimoto-tatsuki--look-back',
      createdAt: '2026-09-15T07:00:00.000Z',
      updatedAt: '2026-09-15T07:00:00.000Z',
      a: W.fujimoto,
      b: W.lookback,
      context: {
        routeName: '描く人を描く',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        headline: '漫画家が、\n漫画を描く人を描いた。',
        slug: 'fujimoto-tatsuki--look-back',
        relation: '藤本タツキ ── 『ルックバック』（2021）',
        leftStation: '藤本タツキ',
        rightStation: 'ルックバック',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>描く人が、描く人を描いた。</strong></p><p>『ルックバック』は2021年に少年ジャンプ＋で公開された長編の読み切りで、公開直後から大きな反響を呼んだ。</p><p>小学生の藤野と、不登校の京本。互いの絵に打ちのめされ、励まされながら、二人は漫画を描き続ける。机に向かう背中を何度も描くこの作品には、描くことそのものへの作者の思いが刻まれている。2024年には押山清高監督によってアニメーション映画になった。</p>'
      }
    },

    {
      id: 'seed-fujimoto-tatsuki--chainsaw-man',
      createdAt: '2026-09-15T06:50:00.000Z',
      updatedAt: '2026-09-15T06:50:00.000Z',
      a: W.fujimoto,
      b: W.csm,
      context: {
        routeName: '悪魔を狩る少年',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        headline: 'チェンソーの心臓が、\n借金を負う少年に宿る。',
        slug: 'fujimoto-tatsuki--chainsaw-man',
        relation: '藤本タツキ ── 『チェンソーマン』（2018–2026）',
        leftStation: '藤本タツキ',
        rightStation: 'チェンソーマン',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>作者の名を広く知らしめた長編。</strong></p><p>『チェンソーマン』は2018年に週刊少年ジャンプで連載が始まった。父の借金を背負ったデンジは、チェンソーの悪魔ポチタと一体になり、公安のデビルハンターとして悪魔と戦うことになる。</p><p>第二部は2022年から少年ジャンプ＋に移り、2026年3月に最終回を迎えた。アニメはMAPPAが手がけた。累計発行部数は、2026年6月の時点で3600万部を超えている。</p><p>作者は『悪魔のいけにえ』『フリクリ』『ABARA』などからの影響を語っている。『ルックバック』についても、様々な映画からの影響を公言しており、タランティーノ作品などへのオマージュを含むとされる。</p>'
      }
    },

    {
      id: 'seed-chainsaw-man--parasyte',
      createdAt: '2026-09-15T06:40:00.000Z',
      updatedAt: '2026-09-15T06:40:00.000Z',
      a: W.csm,
      b: W.kiseiju,
      context: {
        routeName: '体に宿るもう一つの命',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '共生',
        score: [4, 4, 5, 4],
        headline: '悪魔の心臓と、\n右手の寄生生物。',
        slug: 'chainsaw-man--parasyte',
        relation: 'デンジとポチタ ── 泉新一とミギー',
        leftStation: 'チェンソーマン',
        rightStation: '寄生獣',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>『寄生獣』の泉新一は、脳を乗っ取りそこねた寄生生物を右手に宿し、自ら「ミギー」と名乗るその生き物と共に生きることになる。</p><p>『チェンソーマン』のデンジは、命を落としたところをポチタが心臓となって蘇らせ、一体になる。</p><p>どちらの少年も、自分の体の中に人間ではない相棒を抱えて戦う。『寄生獣』は、人間らしさとは何かという問いを、ミギーという相棒の存在を通して投げかけてくる。時代を隔てた二つの漫画には、少年の体に人ならぬ存在が宿るという共通点がある。</p>'
      }
    },

    {
      id: 'seed-koreeda-hirokazu--nobody-knows',
      createdAt: '2026-09-15T06:30:00.000Z',
      updatedAt: '2026-09-15T06:30:00.000Z',
      a: W.koreeda,
      b: W.daremo,
      context: {
        routeName: '見過ごされた子どもたち',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [2, 4, 4, 5],
        headline: '14歳が、カンヌで\n最年少の男優賞を得た。',
        slug: 'koreeda-hirokazu--nobody-knows',
        relation: '是枝裕和 ── 『誰も知らない』（2004）',
        leftStation: '是枝裕和',
        rightStation: '誰も知らない',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>実際の出来事から着想した映画。</strong></p><p>『誰も知らない』は、1988年に東京で起きた子ども置き去り事件に着想を得て、是枝裕和が長い時間をかけて形にした作品である。</p><p>母親に置いていかれた四人のきょうだいが、誰にも気づかれないまま暮らしていく。長男・明を演じた柳楽優弥は、2004年のカンヌ国際映画祭で、史上最年少の最優秀男優賞を受けた。</p>'
      }
    },

    {
      id: 'seed-koreeda-hirokazu--shoplifters',
      createdAt: '2026-09-15T06:20:00.000Z',
      updatedAt: '2026-09-15T06:20:00.000Z',
      a: W.koreeda,
      b: W.manbiki,
      context: {
        routeName: '家族とは何か',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [2, 4, 4, 5],
        headline: '日本映画が21年ぶりに\nパルム・ドールを得た。',
        slug: 'koreeda-hirokazu--shoplifters',
        relation: '是枝裕和 ── 『万引き家族』（2018）',
        leftStation: '是枝裕和',
        rightStation: '万引き家族',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>ドキュメンタリー出身の監督が、血のつながりは家族をつくるのに十分かと問い続けてきた、その主題を描いた作品。</strong></p><p>是枝裕和はテレビマンユニオンに入社後、ドキュメンタリーを多く手がけ、1995年に映画監督としてデビューした。</p><p>『万引き家族』は2018年のカンヌ国際映画祭でパルム・ドールを受けた。日本映画としては今村昌平『うなぎ』（1997）以来、21年ぶりのことだった。</p><p>血のつながらない人々が寄り添って暮らす家がある。彼らのあいだにあったものを、映画は丁寧に見つめる。</p>'
      }
    },

    {
      id: 'seed-nobody-knows--shoplifters',
      createdAt: '2026-09-15T06:10:00.000Z',
      updatedAt: '2026-09-15T06:10:00.000Z',
      a: W.daremo,
      b: W.manbiki,
      context: {
        routeName: '誰にも見えない家',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '見えない家族',
        score: [2, 5, 5, 5],
        headline: '社会の外側で、\n子どもたちは暮らした。',
        slug: 'nobody-knows--shoplifters',
        relation: '『誰も知らない』（2004）── 『万引き家族』（2018）',
        leftStation: '誰も知らない',
        rightStation: '万引き家族',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>同じ監督が、14年を隔てて同じ場所を見つめた。</strong></p><p>『誰も知らない』の子どもたちは、母に置いていかれ、学校にも通わず、アパートの一室で暮らす。『万引き家族』の少年と少女は、血のつながらない大人たちの家で、万引きを覚えながら育つ。</p><p>どちらの子どもも、制度の網から外れた場所にいる。周りの大人の目が届きにくいまま続いていく暮らしを、是枝裕和は、誰かを悪者にして断じることなく、近くで見つめる。二本を続けて観ると、そのまなざしがどちらにも通っているように見えてくる。</p>'
      }
    },

    {
      id: 'seed-shoplifters--apocalypse-now',
      createdAt: '2026-09-15T06:00:00.000Z',
      updatedAt: '2026-09-15T06:00:00.000Z',
      a: W.manbiki,
      b: W.apocalypse,
      context: {
        routeName: 'パルム・ドールの系譜',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'パルム・ドール',
        score: [5, 3, 4, 2],
        headline: 'ジャングルの奥の戦争と\n東京の片隅の家族。',
        slug: 'shoplifters--apocalypse-now',
        relation: '『地獄の黙示録』（1979）── カンヌ国際映画祭パルム・ドール ── 『万引き家族』（2018）',
        leftStation: '万引き家族',
        rightStation: '地獄の黙示録',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>ハブはカンヌ国際映画祭の最高賞。まったく違う二本が、同じ賞でつながる。</strong></p><p>コッポラの『地獄の黙示録』は1979年のパルム・ドールを受けた（『ブリキの太鼓』と同時受賞）。予算は倍増して2,500万ドルを超え、撮影も1年以上に延びた末に完成した、ベトナム戦争を舞台にした大作である。</p><p>39年後の2018年、日本映画として21年ぶりに同じ賞を受けたのは、東京で貧しさのなか身を寄せ合って暮らす一家を描いた『万引き家族』だった。</p><p>国家の戦争と、社会の片隅の暮らし。題材も規模も遠く離れた二本が、同じ賞を受けている。</p>'
      }
    },

    {
      id: 'seed-daiyame--domaine-tetta',
      createdAt: '2026-09-15T05:50:00.000Z',
      updatedAt: '2026-09-15T05:50:00.000Z',
      a: W.daiyame,
      b: W.tetta,
      context: {
        routeName: '名前が語る産地',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '名前に宿る土地',
        score: [4, 3, 3, 4],
        headline: '焼酎の名は晩酌の言葉、\nワイナリーの名は地名。',
        slug: 'daiyame--domaine-tetta',
        relation: '鹿児島の言葉「だいやめ」── 岡山・哲多の地名',
        leftStation: 'DAIYAME',
        rightStation: 'ドメーヌ・テッタ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>芋焼酎『だいやめ DAIYAME』の名は、晩酌して疲れを癒やすことを表す鹿児島の言葉から取られている。</p><p>ドメーヌ・テッタの「テッタ」は、ぶどう畑のある岡山県新見市哲多町の名である。</p><p>ひとつは暮らしの言葉から、ひとつは土地の名から。どちらも、名前をたどると生まれた場所に行き着く。南九州の蒸留酒と岡山のワインという遠い二本を、名前が結んでいる。</p>'
      }
    },

    {
      id: 'seed-daiyame--tanqueray-no-ten',
      createdAt: '2026-09-15T05:40:00.000Z',
      updatedAt: '2026-09-15T05:40:00.000Z',
      a: W.daiyame,
      b: W.tanqueray,
      context: {
        routeName: '香りで選ぶ蒸留酒',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '香り',
        score: [4, 3, 3, 4],
        headline: 'ライチのような芋焼酎と\n生の柑橘のジン。',
        slug: 'daiyame--tanqueray-no-ten',
        relation: '『DAIYAME』── タンカレー No.10',
        leftStation: 'DAIYAME',
        rightStation: 'タンカレー No.10',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>『DAIYAME』は、芋焼酎でありながらライチを思わせる華やかな香りで知られる。タンカレー No.10 は、柑橘を丸ごと蒸留し、フレッシュな柑橘の風味を立たせたジンである。</p><p>原料も国も違う二本の蒸留酒である。『DAIYAME』は独自の「香熟製法」で、タンカレー No.10 は小さな蒸留器「Tiny Ten」を使った小バッチの蒸留で、それぞれの香りを引き出す。香りを前面に出した酒であるという点で、二本は通じ合う。</p>'
      }
    },

    {
      id: 'seed-gyoza-sakaba-kachidoki--daiyame',
      createdAt: '2026-09-15T05:30:00.000Z',
      updatedAt: '2026-09-15T05:30:00.000Z',
      a: W.gyoza,
      b: W.daiyame,
      context: {
        routeName: '今夜のだいやめ',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '晩酌',
        score: [3, 5, 3, 4],
        headline: '「だいやめ」とは、\nつまり今夜の一杯だ。',
        slug: 'gyoza-sakaba-kachidoki--daiyame',
        relation: '餃子酒場（勝どき）── 晩酌 ── 『DAIYAME』',
        leftStation: '餃子酒場',
        rightStation: 'DAIYAME',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>「だいやめ」は、晩酌して疲れを癒やすことを表す鹿児島の言葉である。濵田酒造は、家族や友人と晩酌しながら、一日を無事に過ごせたことに感謝して明日を迎える習慣だと紹介している。</p><p>勝どきの餃子酒場は、勝どき駅から徒歩2分、手作りの焼餃子と約70種のドリンクを出す店である。</p><p>ひとつは瓶の名前に、ひとつは町の店に。どちらも、一日の終わりに杯を傾ける時間に結びついていると読める。</p>'
      }
    },

    {
      id: 'seed-kanyoro--gyoza-sakaba-kachidoki',
      createdAt: '2026-09-15T05:20:00.000Z',
      updatedAt: '2026-09-15T05:20:00.000Z',
      a: KANYO,
      b: W.gyoza,
      context: {
        routeName: '勝鬨と留学生',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '日露戦争',
        score: [5, 3, 4, 2],
        headline: '勝どきの名も、漢陽楼も\n日露戦争とつながる。',
        slug: 'kanyoro--gyoza-sakaba-kachidoki',
        relation: '中国名菜『漢陽楼』── 日露戦争 ── 餃子酒場（勝どき）',
        leftStation: '漢陽楼',
        rightStation: '餃子酒場',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>勝どきの地名と、神田の中国料理店のはじまりは、同じ戦争につながっている。</strong></p><p>勝どきは、勝鬨橋の名にちなむ町名である。中央区は、橋名を、日露戦争の旅順陥落の際に建てた「勝鬨の碑」と、その河岸に開いた「勝鬨の渡し」に由来するものと見ている。東京都建設局も、橋名は日露戦争の戦勝（勝ち鬨）を記念した命名だと説明する。</p><p>餃子酒場（勝どき店）は、ぐるなびの案内では勝どき2丁目にあり、勝どき駅から歩いて2分ほど。手作りの餃子と手羽先を看板にしている。</p><p>一方の漢陽楼は、1911年に神保町で始まり、いまは神田小川町にある。公式サイトによれば、初代の顧雲生はロシア銀行に勤めていたが、日露戦争をきっかけにその銀行は閉店した。職を失った初代は、留学生たちに店を出すよう勧められ、賄い付きの下宿から店を始めたという。</p><p>二つをつなぐのは、店どうしの縁ではなく、地名と創業の来歴である。勝鬨の名は町に残り、職を失った初代は留学生のための店を開いた。同じ戦争が、東京の二か所に、違う形で残っている。</p>'
      }
    },

    {
      id: 'seed-lumumba--heart-of-darkness',
      createdAt: '2026-09-15T05:10:00.000Z',
      updatedAt: '2026-09-15T05:10:00.000Z',
      a: W.lumumba,
      b: W.hod,
      context: {
        routeName: 'コンゴという土地',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'コンゴ',
        score: [4, 3, 5, 3],
        headline: '植民地の奥地と、\n独立の叫び。',
        slug: 'lumumba--heart-of-darkness',
        relation: 'コンラッド『闇の奥』（1899）── コンゴ ── 『ルムンバの叫び』',
        leftStation: 'ルムンバの叫び',
        rightStation: '闇の奥',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ハブはコンゴ。時代を隔てて、同じ土地が二度描かれた。</strong></p><p>コンラッドの『闇の奥』は、象牙貿易の奥地出張所にいるクルツを追って川を遡る船乗りの物語で、ベルギー国王の私領だったコンゴ自由国が舞台とされる。植民地主義の暗い側面を描いた小説である。</p><p>1960年、コンゴは独立し、パトリス・ルムンバが初代首相となった。だが翌年、ルムンバは殺害される。独立の前後の激動を描いたのが『ルムンバの叫び』である。</p><p>奥地へ向かう船乗りの物語と、独立を叫ぶコンゴの人の物語。同じ土地を、反対の側から見た二つの作品として並べて読める。</p>'
      }
    },

    {
      id: 'seed-joseph-conrad--heart-of-darkness',
      createdAt: '2026-09-15T05:00:00.000Z',
      updatedAt: '2026-09-15T05:00:00.000Z',
      a: W.conrad,
      b: W.hod,
      context: {
        routeName: '船乗りが見た川',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者の旅',
        score: [2, 3, 4, 5],
        headline: '作家は自分で、\nコンゴ川を遡っていた。',
        slug: 'joseph-conrad--heart-of-darkness',
        relation: 'ジョセフ・コンラッド ── 1890年のコンゴ行き ── 『闇の奥』',
        leftStation: 'コンラッド',
        rightStation: '闇の奥',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>小説の背後には、作者自身の旅がある。</strong></p><p>船乗りだったコンラッドは1890年、ベルギーの会社に雇われてコンゴに渡り、川を遡る蒸気船に乗った。そこで見たものと、体を壊して帰ってきた経験が、のちの『闇の奥』の土台になった。</p><p>語り手マーロウの旅は、作者の旅と重なりながら、一人の人間が文明の外側で壊れていく姿へと深まっていく。</p>'
      }
    },

    {
      id: 'seed-heart-of-darkness--apocalypse-now',
      createdAt: '2026-09-15T04:50:00.000Z',
      updatedAt: '2026-09-15T04:50:00.000Z',
      a: W.hod,
      b: W.apocalypse,
      context: {
        routeName: '川を遡る物語',
        label: 'CONTEXT',
        kind: '事実',
        hub: '翻案',
        score: [3, 4, 5, 4],
        headline: 'コンゴの川は、\nベトナムの川になった。',
        slug: 'heart-of-darkness--apocalypse-now',
        relation: 'コンラッド『闇の奥』── 翻案 ── コッポラ『地獄の黙示録』',
        leftStation: '闇の奥',
        rightStation: '地獄の黙示録',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>19世紀末の小説が、20世紀の戦争映画に移し替えられた。</strong></p><p>『地獄の黙示録』は、コンラッドの『闇の奥』を下敷きにしている。象牙交易の奥地は、ベトナム戦争のジャングルに置き換えられた。</p><p>川を遡り、奥地で王のように振る舞う男を訪ねるという骨組みはそのままに、クルツはカーツ大佐となった。小説が見つめた文明の闇を、映画は戦争の狂気として描き直している。</p><p>アメリカの小説が黒澤によって日本へ移された『天国と地獄』と同じく、ここでも物語は土地を移りながら、そのたびに新しい時代の問いを引き受けている。</p><p>前田先生は note で、子供の頃から何度もテレビで観たこの映画の核心を、原作の存在を知らないまま長らく正確に理解できずにいたと振り返る。両作品が示すものを深く考えさせられた、とも書いている。</p>'
      }
    },

    {
      id: 'seed-apocalypse-now--francis-ford-coppola',
      createdAt: '2026-09-15T04:40:00.000Z',
      updatedAt: '2026-09-15T04:40:00.000Z',
      a: W.apocalypse,
      b: W.coppola,
      context: {
        routeName: '監督も奥地へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [2, 4, 5, 5],
        headline: '映画の撮影そのものが、\n地獄の行軍になった。',
        slug: 'apocalypse-now--francis-ford-coppola',
        relation: 'フランシス・フォード・コッポラ ── 『地獄の黙示録』（1979）',
        leftStation: '地獄の黙示録',
        rightStation: 'コッポラ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>作品の裏に、もう一つの物語がある。</strong></p><p>コッポラはフィリピンで『地獄の黙示録』を撮影した。台風でセットが壊れ、主演のマーティン・シーンが撮影中に心臓発作で倒れ、撮影は予定を大きく超えて続いた。</p><p>その混乱は、妻エレノア・コッポラが現場で撮った映像をもとにしたドキュメンタリー『ハート・オブ・ダークネス コッポラの黙示録』（1991）に残されている。題名の Hearts of Darkness は、『地獄の黙示録』が着想を得たコンラッドの小説『闇の奥』（Heart of Darkness）に由来する。</p>'
      }
    },

    {
      id: 'seed-francis-ford-coppola--high-and-low',
      createdAt: '2026-09-15T04:30:00.000Z',
      updatedAt: '2026-09-15T04:30:00.000Z',
      a: W.coppola,
      b: HIGHLOW,
      context: {
        routeName: '黒澤明を経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '黒澤明',
        score: [5, 4, 5, 3],
        headline: 'コッポラとルーカスが、\n黒澤の映画を支えた。',
        slug: 'francis-ford-coppola--high-and-low',
        relation: 'フランシス・フォード・コッポラ ── 黒澤明 ── 『天国と地獄』',
        leftStation: 'コッポラ',
        rightStation: '天国と地獄',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ハブは黒澤明。</strong></p><p>黒澤明の『影武者』（1980）は、製作費の不足に直面していた。黒澤を敬愛していたジョージ・ルーカスとフランシス・フォード・コッポラは、その海外版に製作総指揮として名を連ねた。20世紀フォックスの出資を取りつけたのは主にルーカスで、コッポラも黒澤とともにサントリーのウイスキーCMに出演するなどして、製作を支えた。</p><p>『天国と地獄』でアメリカの小説を日本に移した黒澤は、今度はアメリカの監督たちに支えられて映画を撮ることになった。のちにスパイク・リーが『天国と地獄』を再解釈したことも含めて、黒澤とアメリカ映画のあいだには、何度も往復する線が引かれている。</p>'
      }
    },

    {
      id: 'seed-adan--tanaka-isson',
      createdAt: '2026-09-15T04:20:00.000Z',
      updatedAt: '2026-09-15T04:20:00.000Z',
      a: W.adan,
      b: W.isson,
      context: {
        routeName: '奄美の海辺',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「アダンの海辺」',
        score: [2, 4, 4, 5],
        headline: 'アダンの海辺は、一村の\n「閻魔大王への土産」。',
        slug: 'adan--tanaka-isson',
        relation: '田中一村 ──「アダンの海辺」── アダン',
        leftStation: 'アダン',
        rightStation: '田中一村',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>奄美の海辺の木が、一枚の絵の主役になった。</strong></p><p>アダンは、奄美や沖縄などの海辺に生えるタコノキ科の木で、パイナップルに似た実をつける。</p><p>50歳で奄美大島へ移り住んだ田中一村は、1969年の「アダンの海辺」で、この木を画面の正面に据え、浜辺の砂礫まで描き込んだ。一村は手紙にこの絵を「閻魔大王への土産」と記し、生涯手放さなかったという。</p><p>ありふれた海辺の木が、画家のまなざしによって、最高傑作の一つとされる絵の主役になった。</p>'
      }
    },

    {
      id: 'seed-tazawako--tsurunoyu',
      createdAt: '2026-09-15T04:10:00.000Z',
      updatedAt: '2026-09-15T04:10:00.000Z',
      a: W.tazawako,
      b: W.tsurunoyu,
      context: {
        routeName: '仙北の湖と秘湯',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '秋田県仙北市',
        score: [2, 4, 3, 4],
        headline: '日本一深い湖から、\n山の奥の湯宿へ。',
        slug: 'tazawako--tsurunoyu',
        relation: '田沢湖 ── 秋田県仙北市 ── 乳頭温泉郷「鶴の湯」',
        leftStation: '田沢湖',
        rightStation: '鶴の湯',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ハブは土地。同じ市の中にある、湖と湯宿。</strong></p><p>田沢湖は水深が日本一の湖で、湖畔には、永遠の美しさを願って龍になったという辰子の伝説が残る。</p><p>その湖から山へ入った先に、乳頭温泉郷がある。なかでも鶴の湯は、茅葺き屋根の長屋が並ぶ、郷でもっとも古いとされる湯宿である。</p><p>深く青い湖と、乳白色の湯。旅の一日に並べて訪ねられる二つが、ひとつの土地の表と奥を見せる。</p>'
      }
    },

    {
      id: 'seed-iris--tazawako',
      createdAt: '2026-09-15T04:00:00.000Z',
      updatedAt: '2026-09-15T04:00:00.000Z',
      a: W.iris,
      b: W.tazawako,
      context: {
        routeName: 'ロケ地になった湖',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ロケ地',
        score: [4, 4, 3, 2],
        headline: '韓国ドラマのロケ地に、\n秋田の田沢湖もあった。',
        slug: 'iris--tazawako',
        relation: '韓国ドラマ『アイリス』── ロケ地 ── 田沢湖',
        leftStation: 'アイリス',
        rightStation: '田沢湖',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>ドラマの舞台が、旅の目的地になる。</strong></p><p>イ・ビョンホン主演の韓国ドラマ『アイリス』（2009）は、同年3月に秋田県内の約20カ所で撮影が行われ、田沢湖や乳頭温泉などもロケ地となった。</p><p>放送後、秋田では「アイリス」効果が大きく、韓国との定期便の搭乗者数は2009年11月から2010年3月に前年比3.4倍となったと報じられている。作品が土地へ人を運ぶことは、作品と場所のあいだに区間を引くこのサービスの、分かりやすい例でもある。</p>'
      }
    },

    {
      id: 'seed-tsurunoyu--nakoikan',
      createdAt: '2026-09-15T03:50:00.000Z',
      updatedAt: '2026-09-15T03:50:00.000Z',
      a: W.tsurunoyu,
      b: NAKOI,
      context: {
        routeName: '湯宿と物語',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '古い湯宿',
        score: [4, 4, 4, 4],
        headline: '小説に描かれた湯と、\n山奥に守られた湯。',
        slug: 'tsurunoyu--nakoikan',
        relation: '小天温泉『那古井館』── 古い湯宿 ── 乳頭温泉郷「鶴の湯」',
        leftStation: '鶴の湯',
        rightStation: '那古井館',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>熊本の小天温泉は、漱石の『草枕』に描かれた那古井の温泉場のモデルとされ、宿は小説の地名を名に掲げている。</p><p>秋田の鶴の湯は、茅葺きの長屋と白い湯で、昔ながらの湯治場の姿を今に残している。</p><p>ひとつは物語によって、ひとつは建物と湯そのものによって、古い日本の湯の記憶を受け継いでいる。九州と東北にある二つの湯宿を結ぶのは、「残されてきた時間」である。</p>'
      }
    },

    {
      id: 'seed-pluribus--parasyte',
      createdAt: '2026-09-15T03:40:00.000Z',
      updatedAt: '2026-09-15T03:40:00.000Z',
      a: W.pluribus,
      b: W.kiseiju,
      context: {
        routeName: '内側から入れ替わる人類',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '内側からの侵略',
        score: [5, 4, 5, 3],
        headline: '隣の人が、\n昨日までの人ではない。',
        slug: 'pluribus--parasyte',
        relation: '『寄生獣』（1989）── 『プルリブス』（2025）',
        leftStation: 'プルリブス',
        rightStation: '寄生獣',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>『寄生獣』では、突如飛来した寄生生物が人間の頭に入り込み、その人になりすまして暮らし始める。見た目は同じでも、中身はもう人ではない。</p><p>『プルリブス』では、宇宙から来たウイルスによって、人類の大半の心がひとつに溶け合っていく。多くの人が穏やかで満ち足りた存在に変わるなか、主人公キャロルは免疫を持つごく少数のひとりとして、その輪に加われないまま取り残される。</p><p>外から来たものが、人間の内側から世界を入れ替えていく。変わっていく世界のなかで「人間であること」を問い直す作品として、三十年以上を隔てた二つは並べて読める。</p>'
      }
    },

    {
      id: 'seed-war-of-the-worlds-2005--reacher',
      createdAt: '2026-09-15T03:30:00.000Z',
      updatedAt: '2026-09-15T03:30:00.000Z',
      a: W.wotwfilm,
      b: W.reacher,
      context: {
        routeName: 'クルーズを経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'トム・クルーズ',
        score: [4, 4, 4, 2],
        headline: '『宇宙戦争』の主演は、\nリーチャーも演じた。',
        slug: 'war-of-the-worlds-2005--reacher',
        relation: 'スピルバーグ『宇宙戦争』（2005）── トム・クルーズ ── 『リーチャー』',
        leftStation: '宇宙戦争（映画）',
        rightStation: 'リーチャー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ハブは俳優トム・クルーズ。ドラマの前に、映画でリーチャーを演じていた。</strong></p><p>スピルバーグの『宇宙戦争』（2005）で、クルーズは港湾労働者のレイを演じた。別れた妻から子どもたちを預かっているあいだに異星の巨大な機械が現れ、父親は子どもたちを連れて逃げ出す。</p><p>2012年、クルーズはリー・チャイルドの小説『One Shot』を映画化した『アウトロー』（原題 Jack Reacher）で、ジャック・リーチャーを演じた。日本公開は2013年2月。2016年には続編『Jack Reacher: Never Go Back』も公開された。原作のリーチャーは身長6フィート5インチ（約196センチ）の大男で、原作ファンからは体格の違いを指摘する声も上がった。</p><p>2018年、チャイルドはBBCラジオで、クルーズとの仕事は楽しかったと述べたうえで、リーチャーの大きさは本当に重要だと語った。そして、クルーズ主演の映画はもう作らず、まったく新しい俳優でテレビシリーズにすると明かした。2020年9月にアラン・リッチソンの起用が発表され、ドラマ『リーチャー』は2022年2月に Prime Video で配信が始まった。</p><p>同じ役が、時代を変えて、二人の俳優に演じられている。</p>'
      }
    },

    {
      id: 'seed-highest-2-lowest--pluribus',
      createdAt: '2026-09-15T03:20:00.000Z',
      updatedAt: '2026-09-15T03:20:00.000Z',
      a: H2L,
      b: W.pluribus,
      context: {
        routeName: '同じ配信の窓',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'Apple TV',
        score: [3, 2, 2, 2],
        headline: '誘拐劇とSFが、\n同じ画面から届く。',
        slug: 'highest-2-lowest--pluribus',
        relation: '『HIGHEST 2 LOWEST』── Apple TV ── 『プルリブス』',
        leftStation: 'HIGHEST 2 LOWEST',
        rightStation: 'プルリブス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>ハブは配信サービス。</strong></p><p>『HIGHEST 2 LOWEST』はアメリカで劇場公開されたのち、2025年9月に Apple TV（当時の名称は Apple TV+）で配信された。『プルリブス』は、同年11月に Apple TV で配信が始まった Apple Original のドラマである。</p><p>作品どうしの内容は遠い。けれども、同じ配信サービスで、どちらも観ることができる。作品と作品をつなぐのは、物語だけではなく、それを届ける窓でもある。</p>'
      }
    },

    {
      id: 'seed-blade-runner--blade-runner-2049',
      createdAt: '2026-09-15T03:10:00.000Z',
      updatedAt: '2026-09-15T03:10:00.000Z',
      a: W.br,
      b: W.br2049,
      context: {
        routeName: '三十年後のロサンゼルス',
        label: 'CONTEXT',
        kind: '事実',
        hub: '続編',
        score: [1, 5, 5, 5],
        headline: '2019年の雨の街から、\n2049年の荒野へ。',
        slug: 'blade-runner--blade-runner-2049',
        relation: '『ブレードランナー』（1982）── 『ブレードランナー 2049』（2017）',
        leftStation: 'ブレードランナー',
        rightStation: '2049',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>35年を隔てて作られた続編が、物語の中でも30年後を描いた。</strong></p><p>『ブレードランナー』は、酸性雨の降る2019年のロサンゼルスで、人造人間レプリカントを追う男デッカードを描いた。公開当時は興行的に振るわなかったが、のちに多くの映画に影響を与える作品になった。</p><p>2017年、ドゥニ・ヴィルヌーヴ監督の続編『ブレードランナー 2049』が公開された。前作から30年後のロサンゼルスで、新たなブレードランナーKが、社会を揺るがしかねない長く埋もれた秘密を掘り起こし、30年間行方不明だったデッカードを探し始める。ハリソン・フォードは同じ役で再び登場した。</p>'
      }
    },

    {
      id: 'seed-blade-runner-2049--blade-runner-2099',
      createdAt: '2026-09-15T03:00:00.000Z',
      updatedAt: '2026-09-15T03:00:00.000Z',
      a: W.br2049,
      b: W.br2099,
      context: {
        routeName: 'さらに五十年後',
        label: 'CONTEXT',
        kind: '事実',
        hub: '続編',
        score: [1, 4, 3, 5],
        headline: '2049年の先に、\n2099年が続く。',
        slug: 'blade-runner-2049--blade-runner-2099',
        relation: '『ブレードランナー 2049』── 『ブレードランナー 2099』',
        leftStation: '2049',
        rightStation: '2099',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>映画から配信のシリーズへ、物語は30年、そして50年と先へ進む。</strong></p><p>『ブレードランナー 2099』は、『2049』からさらに50年後を舞台にしたドラマ・シリーズとして、2026年11月25日から Prime Video で配信される。リドリー・スコットが製作総指揮に名を連ね、ミシェル・ヨーとハンター・シェイファーが主演する。</p><p>1982年、2017年、そして次の作品へ。同じ世界が、30年後、さらに50年後へと引き延ばされていく。</p>'
      }
    },

    {
      id: 'seed-blade-runner--brazil',
      createdAt: '2026-09-15T02:50:00.000Z',
      updatedAt: '2026-09-15T02:50:00.000Z',
      a: W.br,
      b: W.brazil,
      context: {
        routeName: '八〇年代が描いた未来',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '壊れかけた未来',
        score: [3, 4, 4, 4],
        headline: '雨とネオンの未来と、\n書類に埋もれた未来。',
        slug: 'blade-runner--brazil',
        relation: '『ブレードランナー』（1982）── 『未来世紀ブラジル』（1985）',
        leftStation: 'ブレードランナー',
        rightStation: '未来世紀ブラジル',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>1982年の『ブレードランナー』は、降り続く雨と巨大なネオン広告の街を、企業への皮肉を込めて描いた。1985年の『未来世紀ブラジル』は、書類と配管と手続きに覆われた管理社会を、ブラックコメディとして描いた。</p><p>二つの映画を並べると、どちらも未来を磨き上げられた世界としてではなく、荒廃と機能不全を抱えたまま動き続ける世界として描いていることが見えてくる。</p><p>『ブレードランナー』の街並みは、『攻殻機動隊』など日本のアニメの未来像にも影響を与えたとされる。『未来世紀ブラジル』が官僚社会を風刺した世界も、のちの映画やテレビ作品に影響を残している。</p>'
      }
    },

    {
      id: 'seed-brazil--johnny-depp',
      createdAt: '2026-09-15T02:40:00.000Z',
      updatedAt: '2026-09-15T02:40:00.000Z',
      a: W.brazil,
      b: W.depp,
      context: {
        routeName: 'テリー・ギリアムを経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'テリー・ギリアム',
        score: [4, 3, 4, 3],
        headline: '夢を演じる俳優と、\n夢に逃げる役人の監督。',
        slug: 'brazil--johnny-depp',
        relation: '『未来世紀ブラジル』── テリー・ギリアム ── ジョニー・デップ',
        leftStation: '未来世紀ブラジル',
        rightStation: 'ジョニー・デップ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>ハブは監督テリー・ギリアム。</strong></p><p>『未来世紀ブラジル』を撮ったテリー・ギリアムは、のちにジョニー・デップを主演に『ラスベガスをやっつけろ』（1998）を撮った。デップは、ヒース・レジャーの急逝で未完成になりかけた『Dr.パルナサスの鏡』（2009）でも、ジュード・ロウ、コリン・ファレルとともに、レジャーが演じたトニーの別の姿を鏡の向こうの世界で演じた。</p><p>レジャーが演じた場面は、現実世界のトニーとしてそのまま残された。出演料は、三人ともレジャーの娘に贈られたと伝えられている。</p><p>『未来世紀ブラジル』の主人公は、現実を離れて、翼を持つ戦士になる夢の中へ逃げ込む。『Dr.パルナサスの鏡』の鏡の向こうは、人の想像が形になる世界である。ギリアムの映画を結ぶものは、現実のすぐ隣に夢の世界を置く構図だと読むこともできる。</p>'
      }
    },

    {
      id: 'seed-johnny-depp--minamata',
      createdAt: '2026-09-15T02:30:00.000Z',
      updatedAt: '2026-09-15T02:30:00.000Z',
      a: W.depp,
      b: W.minamata,
      context: {
        routeName: '写真家を演じる',
        label: 'CONTEXT',
        kind: '事実',
        hub: '主演',
        score: [3, 4, 4, 3],
        headline: '海賊を演じた俳優が、\n水俣の写真家になった。',
        slug: 'johnny-depp--minamata',
        relation: 'ジョニー・デップ ── 主演・製作 ── 『MINAMATA』（2020）',
        leftStation: 'ジョニー・デップ',
        rightStation: 'MINAMATA',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>俳優が、自ら製作にも名乗りを上げて演じた役。</strong></p><p>『MINAMATA』でジョニー・デップは、写真家W・ユージン・スミスを演じた。デップは製作にも名を連ねている。</p><p>『パイレーツ・オブ・カリビアン』のジャック・スパロウ役で知られる俳優が、かつて名を馳せながら隠遁していた写真家を演じる。映画が描くのは、熊本の水俣に移り住み、患者と家族の暮らしにカメラを向けたスミスの姿である。映画は2020年のベルリン国際映画祭でプレミア上映された。</p>'
      }
    },

    {
      id: 'seed-w-eugene-smith--minamata',
      createdAt: '2026-09-15T02:20:00.000Z',
      updatedAt: '2026-09-15T02:20:00.000Z',
      a: W.smith,
      b: W.minamata,
      context: {
        routeName: '水俣を撮った人',
        label: 'CONTEXT',
        kind: '事実',
        hub: '水俣',
        score: [2, 5, 5, 5],
        headline: '写真が、\n世界に水俣を伝えた。',
        slug: 'w-eugene-smith--minamata',
        relation: 'W・ユージン・スミス ── 水俣の写真 ── 『MINAMATA』',
        leftStation: 'ユージン・スミス',
        rightStation: 'MINAMATA',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>映画の主人公は、実在の写真家である。</strong></p><p>W・ユージン・スミスは1971年から、妻アイリーン・美緒子・スミスとともに熊本県水俣市に暮らし、水俣病の患者と家族を撮り続けた。その写真は「ライフ」誌などに発表され、写真集『MINAMATA』として世界に知られた。</p><p>映画『MINAMATA』は、その日々を描いている。音楽は坂本龍一が手がけた。写真と映画という二つのかたちで、同じ土地の出来事が語り継がれている。</p>'
      }
    },

    {
      id: 'seed-w-eugene-smith--kono-sekai-no-katasumi-ni',
      createdAt: '2026-09-15T02:10:00.000Z',
      updatedAt: '2026-09-15T02:10:00.000Z',
      a: W.smith,
      b: W.konosekai,
      context: {
        routeName: '1945年の空',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '1945年',
        score: [5, 4, 4, 3],
        headline: '同じ年の戦争を、\n前線と台所から見た。',
        slug: 'w-eugene-smith--kono-sekai-no-katasumi-ni',
        relation: 'W・ユージン・スミス（1945年、沖縄戦で負傷）── 『この世界の片隅に』（1945年の呉・広島）',
        leftStation: 'ユージン・スミス',
        rightStation: 'この世界の片隅に',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>従軍写真家だったユージン・スミスは、太平洋戦争の最前線を撮り、1945年の沖縄戦で重傷を負った。戦後は『ライフ』誌でフォト・エッセイを発表し、1971年には水俣に移り住んで公害を撮った。</p><p>同じ1945年、『この世界の片隅に』のすずは、広島の江波から嫁いだ呉で暮らしていた。海軍の拠点だった呉は、この年の3月に空襲にさらされる。</p><p>一方は戦場の最前線で、一方は配給が減っていくなか、食卓に工夫を凝らす暮らしの中で。同じ年の戦争を、まったく違う場所から見つめた二つのまなざしは、並べて読むと互いを照らし合うように見える。</p>'
      }
    },

    {
      id: 'seed-iwaaki-hitoshi--parasyte',
      createdAt: '2026-09-15T02:00:00.000Z',
      updatedAt: '2026-09-15T02:00:00.000Z',
      a: W.iwaaki,
      b: W.kiseiju,
      context: {
        routeName: '作者と代表作',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        headline: '右手に寄生した生き物が\n人間を問い直す。',
        slug: 'iwaaki-hitoshi--parasyte',
        relation: '岩明均 ── 『寄生獣』（1989–1995）',
        leftStation: '岩明均',
        rightStation: '寄生獣',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>作者の名を知らしめた長編。</strong></p><p>『寄生獣』は1989年に『モーニングオープン増刊』で連載が始まり、のちに『月刊アフタヌーン』へ移って、1995年2月号で完結した。人間を捕食する寄生生物と、それに右手だけを奪われた高校生の共生を通して、「人間とは何か」を問う物語である。</p><p>講談社漫画賞と星雲賞を受け、全世界の累計発行部数は2500万部を超える。</p><p>岩明均の作品には、残酷な描写と、哲学的でドラマティックな展開とを両立させたものが多いとされる。文化庁メディア芸術祭は、のちの『ヒストリエ』に「この作者特有の」突き放したような明るさと残酷さがあると評した。</p>'
      }
    },

    {
      id: 'seed-iwaaki-hitoshi--historie',
      createdAt: '2026-09-15T01:50:00.000Z',
      updatedAt: '2026-09-15T01:50:00.000Z',
      a: W.iwaaki,
      b: W.historie,
      context: {
        routeName: '古代を描く',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [2, 4, 4, 5],
        headline: '『寄生獣』の作者は、\n古代ギリシアを描いた。',
        slug: 'iwaaki-hitoshi--historie',
        relation: '岩明均 ── 『ヒストリエ』（2003–）',
        leftStation: '岩明均',
        rightStation: 'ヒストリエ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>SFから歴史へ。『ヒストリエ』には「この作者特有の」突き放したような明るさと残酷さがあると、文化庁メディア芸術祭は評した。</strong></p><p>『ヒストリエ』は『月刊アフタヌーン』で2003年3月号から連載が始まった歴史漫画で、紀元前4世紀の古代ギリシア世界を舞台に、のちにアレクサンドロス大王の書記官となるエウメネスの生涯を描く。</p><p>作中のエウメネスは、自分がスキタイ人の出身であることを知らずに、都市国家カルディアで育つ。ギリシアとスキタイ、二つの世界にまたがるその立場は、『寄生獣』で人間と寄生生物のあいだに立った新一と重ねて読むこともできる。</p>'
      }
    },

    /* ---- 100 タイトル版の区間（生成AIの初稿）。basis があるものは前田先生の note の読みを骨組みにした ---- */
    {
      id: 'seed-kill-your-friends--frida-sundemo',
      createdAt: '2026-09-14T09:00:00.000Z',
      updatedAt: '2026-09-14T09:00:00.000Z',
      a: W.maddrive,
      b: W.sundemo,
      context: {
        routeName: '争奪戦の新人バンド',
        label: 'CONTEXT',
        kind: '事実',
        hub: '作中のバンド「レイジーズ」',
        score: [4, 4, 5, 4],
        basis: '前田先生の note（2017–2018）',
        headline: '新人バンドの契約を、\n野心家の男が狙う。',
        slug: 'kill-your-friends--frida-sundemo',
        relation: '映画『マッド・ドライヴ』── 作中のバンド「レイジーズ」── フリーダ・サンデモ',
        leftStation: 'マッド・ドライヴ',
        rightStation: 'フリーダ・サンデモ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>映画の中の新人バンドのボーカルを、スウェーデンのシンガーソングライターが演じている。</strong></p><p>『マッド・ドライヴ』の原題は、ジョン・ニヴンの原作小説と同じ『Kill Your Friends』。1990年代のブリットポップに沸く英国で、レコード会社のA&R担当ステルフォックスが、成り上がるために道を踏み外していく。ある英国の映画評は、主人公が音楽も仕事も人生も憎んでいると書いた。</p><p>作中には、業界が競って契約を狙う、前評判の高い架空の新人バンド「レイジーズ」（The Lazies）が登場する。ステルフォックスも、同業のA&R担当と契約を競い合う。そのボーカルを演じるのが、フリーダ・サンデモである。本人は、その歌手役を「映画の中でほぼ唯一のいい人」と冗談めかして語っている。</p><p>前田先生は note で、この映画の鍵は「あえて目立たないよう配置されたアーティスト」、つまり彼女にあると書いた。先生によれば、主人公は、音楽を商売にする者に好みを聞くのは、投資家に銘柄を聞くのと同じで無意味だ、と嘯く。その直後、ライブハウスで彼女自身の曲が流れ、主人公は不用意にその音楽性に触れて、うろたえるという。</p><p>先生は、彼女の仕草や歌いぶりに、本人か監督のノスタルジーが強く表れていると見て、「同年代の私もホロリときてしまった」と書く。彼女の活躍と賞賛を、それまでに多大な努力をしたA&Rの人間への「手向けの花」と読んでいる。</p>'
      }
    },

    {
      id: 'seed-homme-less--happy-pharrell',
      createdAt: '2026-09-14T08:50:00.000Z',
      updatedAt: '2026-09-14T08:50:00.000Z',
      a: W.hommeless,
      b: W.happy,
      context: {
        routeName: '屋根のない部屋',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '屋根のない部屋',
        score: [5, 5, 4, 4],
        basis: '前田先生の note（2017–2018）',
        headline: '屋根のない部屋でも、\n手を叩ける。',
        slug: 'homme-less--happy-pharrell',
        relation: '映画『ホームレス ニューヨークと寝た男』── 屋根のない部屋 ── ファレル・ウィリアムス「HAPPY」',
        leftStation: 'ホームレス ニューヨークと寝た男',
        rightStation: 'HAPPY',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>ニューヨークの屋上で眠る男と、世界中で踊られた一曲。</strong></p><p>ファッション写真家で元モデルのマーク・レイは、華やかなパーティー会場を後に、友人のアパートの屋上で寝袋にくるまって朝を迎えていた。その暮らしは6年に及んだ。日々を追ったのが、2014年のドキュメンタリー『ホームレス ニューヨークと寝た男』である。</p><p>ファレル・ウィリアムスの「HAPPY」には、「屋根のない部屋」のような気分なら手を叩こう、という一節がある。2013年の24時間ぶんのミュージックビデオはロサンゼルスの街で撮影され、のちに世界各地の人々が同じ曲に合わせて踊る動画を次々に投稿した。その数は、2014年5月までに1,500本を超えたという。</p><p>前田先生は2018年8月の note「屋根のない部屋で見る＜夢と現実＞」で、この映画と「HAPPY」を結んでいる。先生はマーク・レイを「世界一華麗なホームレス」と呼び、世界中の人々が踊る様子が、ニューヨークにこだわる彼に重なると書く。そして映画を、都会が自分のアイデンティティの一部になった、いつまでも諦めずに希望を持つ人の象徴と見て、「まだまだ、これからなんだ。人生ってヤツは」と結ぶ。</p>'
      }
    },

    {
      id: 'seed-the-planets--the-war-of-the-worlds',
      createdAt: '2026-09-14T08:40:00.000Z',
      updatedAt: '2026-09-14T08:40:00.000Z',
      a: W.planets,
      b: W.wotw,
      context: {
        routeName: '火星、戦争をもたらす者',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '火星',
        score: [4, 4, 4, 4],
        basis: '前田先生の note（2017–2018）',
        headline: '組曲の最初の星は、\n戦争の神だった。',
        slug: 'the-planets--the-war-of-the-worlds',
        relation: 'ホルスト『惑星』第1曲「火星、戦争をもたらす者」── 火星 ── H・G・ウェルズ『宇宙戦争』',
        leftStation: '惑星',
        rightStation: '宇宙戦争（小説）',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。どちらも、火星を「戦争」として描いた英国の作品である。</strong></p><p>ホルストの組曲『惑星』は、第1曲「火星、戦争をもたらす者」の、執拗に刻まれる五拍子のリズムで始まる。作曲は1914年から1917年、第一次世界大戦のさなかである。ただし最初に書かれた「火星」は、開戦前に書き上げられていた。</p><p>その十数年前の1898年、H・G・ウェルズは『宇宙戦争』で、火星人が当時最大の植民地帝国だった英国に襲来し、軍隊の抵抗を押し切ってロンドンを含む南イングランドを蹂躙するさまを描いた。</p><p>惑星を占星術の性格で描いた組曲と、惑星からの侵略を描いた小説。宇宙を見上げながら、英国は二度、火星に戦争の顔を見ていたとも言える。「木星」の旋律は、のちに愛国歌「我は汝に誓う、我が祖国よ」になり、前田先生はこの曲を、英国人の気概を知る手がかりとして紹介している。</p>'
      }
    },

    {
      id: 'seed-tengoku-film--tengoku-book',
      createdAt: '2026-09-14T08:30:00.000Z',
      updatedAt: '2026-09-14T08:30:00.000Z',
      a: W.tengokufilm,
      b: W.tengokubook,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '原作',
        score: [2, 5, 5, 5],
        basis: '前田先生の note（2017–2018）',
        headline: '父の語った島を探す旅は\n映画で別の物語になる。',
        slug: 'tengoku-film--tengoku-book',
        relation: '森村桂『天国にいちばん近い島』（1966）── 映画化 ── 大林宣彦『天国にいちばん近い島』（1984）',
        leftStation: '天国にいちばん近い島（映画）',
        rightStation: '天国にいちばん近い島（旅行記）',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>若い女性の実体験の旅が、のちに、まったく別の物語として映画になった。</strong></p><p>森村桂は1964年、1ドルが360円で海外渡航にも制限があった時代に、亡き父が語った「天国にいちばん近い島」を探して、ひとりでニューカレドニアへ旅立った。船会社の社長に手紙で頼み、運搬船にただで乗せてもらっての旅で、その記録が1966年に刊行された『天国にいちばん近い島』である。前田先生の note によれば、旅先で盲腸になった彼女を助けたのは、日本人の血を引く無国籍の男性ムッシュ・ワタナベだった。</p><p>大林宣彦は1984年、原田知世の主演で、同じ題名の映画を撮った。主人公は父を亡くした高校生の桂木万里で、筋は原作とまったく異なる。映画には、戦争で夫を亡くした女性（石川貞）が、夫の亡くなった海を主人公と訪れる場面がある。前田先生の note によれば、これは原作にない挿話で、未亡人は近海で沈んだ日本の潜水艦の兵士の慰霊碑を供養に訪れる。先生は、大林監督が戦争や政治の重い影をあえて前面に出さず、日本との暗い過去とのつながりをさりげなく挿入した、と読んでいる。</p>'
      }
    },

    {
      id: 'seed-tengoku-book--rebellion-ordre-et-morale',
      createdAt: '2026-09-14T08:20:00.000Z',
      updatedAt: '2026-09-14T08:20:00.000Z',
      a: W.tengokubook,
      b: W.rebellion,
      context: {
        routeName: '天国の島の裏側',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ニューカレドニア',
        score: [5, 4, 5, 3],
        basis: '前田先生の note（2017–2018）',
        headline: '天国にいちばん近い島は\n人質事件の島でもある。',
        slug: 'tengoku-book--rebellion-ordre-et-morale',
        relation: '森村桂『天国にいちばん近い島』── ニューカレドニア ── 映画『裏切りの戦場 葬られた誓い』',
        leftStation: '天国にいちばん近い島（旅行記）',
        rightStation: '裏切りの戦場 葬られた誓い',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>ハブはニューカレドニア。同じ土地の、光と影。</strong></p><p>ニューカレドニアはフランスの海外領土で、世界有数のニッケルの産地である。明治の半ばから多くの日本人が鉱山の労働者として渡り、現地の女性と所帯を持って暮らす人も少なくなかった。しかし太平洋戦争が始まると、日本人移民の多くは「敵性外国人」としてオーストラリアなどへ強制移送された。妻子を現地に残したまま、戦後に日本へ送還された人もいた。</p><p>森村桂の『天国にいちばん近い島』は、そんな歴史を背負う土地の、穏やかでやさしい顔を描いた旅行記と読める。前田先生の note によれば、本に登場する実在の人物ムッシュ・ワタナベは、フランス国籍を得られず差別された無国籍の人びとの一人だった。</p><p>一方、映画『裏切りの戦場 葬られた誓い』が描くのは、1988年、独立を求めるカナックの人々がウベア島で憲兵を人質にとった事件である。ウベア島は、森村桂の本と、同じ題名の映画（1984年）に導かれて日本人が多く訪れるようになった島でもある。</p><p>前田先生は、この土地について note の冒頭に「ニューカレドニアは、天国に近い島は植民地で、戦場であり続ける」と書いている。二つの作品は、その土地を反対の側から照らしている。</p>'
      }
    },

    {
      id: 'seed-tengoku-film--harada-tomoyo',
      createdAt: '2026-09-14T08:10:00.000Z',
      updatedAt: '2026-09-14T08:10:00.000Z',
      a: W.tengokufilm,
      b: W.harada,
      context: {
        routeName: '主演',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '主演',
        score: [1, 4, 3, 5],
        headline: '亡き父の言葉を頼りに、\n少女は南の島へ向かう。',
        slug: 'tengoku-film--harada-tomoyo',
        relation: '原田知世 ── 主演 ── 大林宣彦『天国にいちばん近い島』',
        leftStation: '天国にいちばん近い島（映画）',
        rightStation: '原田知世',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>大林宣彦監督のもとで、原田知世は二年続けて主演した。</strong></p><p>原田知世は1983年7月公開の『時をかける少女』（大林宣彦監督、角川春樹事務所製作）で、映画に初主演した。その翌年、1984年12月15日に公開されたのが、同じ監督のもとで主演した『天国にいちばん近い島』である。</p><p>亡き父の言葉を頼りに、南の島へ向かう少女。原作の森村桂『天国にいちばん近い島』は、著者自身のニューカレドニア旅行を描いた旅行記だが、映画はまったく別の筋の物語で、主人公は父を亡くした高校生・桂木万里である。前田先生の note は、若い女性が飛行機で海外を旅するという映画の設定を、原作の旅があった1964年には考えられなかったことだと指摘している。</p><p>その万里を原田知世が演じ、同名の主題歌も歌った。主題歌は公開に先立つ1984年10月にシングルとして発売され、オリコン週間ランキングで1位になっている。</p>'
      }
    },

    {
      id: 'seed-shooting-an-elephant--nineteen-eighty-four',
      createdAt: '2026-09-14T08:00:00.000Z',
      updatedAt: '2026-09-14T08:00:00.000Z',
      a: W.elephant,
      b: W.n1984,
      context: {
        routeName: 'ビルマから『1984年』へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ジョージ・オーウェル',
        score: [3, 4, 5, 5],
        basis: '前田先生の note（2017–2018）',
        headline: '『象を撃つ』の作者は、\n後に監視国家を書いた。',
        slug: 'shooting-an-elephant--nineteen-eighty-four',
        relation: 'ジョージ・オーウェル『象を撃つ』── オーウェル ── 『1984年』',
        leftStation: '象を撃つ',
        rightStation: '1984年',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>ハブは書き手オーウェル。権力の側に立った経験から、権力の物語が生まれた。</strong></p><p>本名エリック・ブレアは、1920年代に英領ビルマで警察官をしていた。『象を撃つ』は、暴れた象を、群衆の期待に押されて撃たねばならなくなった警官の「私」を書いたエッセイである。作者自身の体験に基づくとされるが、事実か創作かは確定していない。オーウェルはやがて警官を辞め、ビルマを舞台にした小説『ビルマの日々』を書いた。前田先生は note で、この小説にも『象を撃つ』と同じく統治する側の人間の内面的な敗北が描かれていて、それこそ警官を辞めた理由そのものだと書いている。</p><p>オーウェルの目は、『動物農場』『1984年』で、国家が人を支配するしくみそのものへ向かっていく。前田先生の2018年の note によれば、ビルマ（現ミャンマー）では少し前まで、この二冊が出版禁止の「禁書」だった。軍事独裁の暗い歴史を予言し、批判する内容だったからだという。</p><p>エマ・ラーキンは『Finding George Orwell in Burma』で、この二冊がビルマの軍事独裁を予見していたと論じている。ラーキンが旅した当時のビルマには、オーウェルを「予言者」と呼ぶ人がいたという。</p>'
      }
    },

    {
      id: 'seed-shooting-an-elephant--heart-of-darkness',
      createdAt: '2026-09-14T07:50:00.000Z',
      updatedAt: '2026-09-14T07:50:00.000Z',
      a: W.elephant,
      b: W.hod,
      context: {
        routeName: '支配する側の闇',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '支配する側の内面',
        score: [4, 4, 5, 4],
        headline: '植民地を統べる者の\n心の奥。',
        slug: 'shooting-an-elephant--heart-of-darkness',
        relation: 'ジョセフ・コンラッド『闇の奥』── 植民地支配 ── ジョージ・オーウェル『象を撃つ』',
        leftStation: '象を撃つ',
        rightStation: '闇の奥',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>コンラッドの『闇の奥』は、1899年に連載された。船乗りマーロウが、象牙取引の奥地コンゴで消息を絶ったクルツを探しに向かう。文明の使者であるはずのクルツが壊れていくさまを、欧州の側から描いた。</p><p>オーウェルの『象を撃つ』（1936）は、ビルマで、権威ある白人警官であることを群衆に示すために象を撃つ「私」を描いた。笑われまいとして引き金を引く「私」は、白人が暴君になるとき壊されるのは自分自身の自由だ、と書き留める。</p><p>どちらも、支配される側ではなく、支配する側の人間の内面に目を向けている。前田先生は2018年8月の二つの note で、『象を撃つ』に権力の側にある人間の内面的な敗北を、『闇の奥』（Heart of Darkness）に「（自称）文明人の心の闇」を読んでいる。帝国の時代を内側から見つめた英語の二つの作品は、並べて読むことで互いの輪郭をはっきりさせる。</p>'
      }
    },

    {
      id: 'seed-nineteen-eighty-four--think-different',
      createdAt: '2026-09-14T07:40:00.000Z',
      updatedAt: '2026-09-14T07:40:00.000Z',
      a: W.n1984,
      b: W.think,
      context: {
        routeName: '1984年は『1984年』のようにはならない',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'アップルの広告「1984」',
        score: [4, 4, 4, 4],
        headline: 'ビッグ・ブラザーを、\nハンマーが打ち砕いた。',
        slug: 'nineteen-eighty-four--think-different',
        relation: 'ジョージ・オーウェル『1984年』── アップルの広告「1984」── アップル「Think Different」',
        leftStation: '1984年',
        rightStation: 'Think Different',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>ハブは、1984年のアップルの広告。</strong></p><p>1984年1月22日、アップルはスーパーボウルの中継で、2日後に発表する最初の Macintosh のテレビ広告を流した。オーウェルの『1984年』を下敷きにしたこの広告では、画面の独裁者に向かって女性がハンマーを投げつける。監督はリドリー・スコット、女性を演じたのはアニャ・メジャーである。</p><p>13年後の1997年、アップルは「Think Different」で、世界を変えた「クレイジーな人たち」を讃えた。1984年の広告は Chiat/Day が、1997年の「Think Different」は TBWA\\Chiat\\Day のロサンゼルス事務所が手がけた。「1984」は体制に挑む一人の女性を、「Think Different」は世界を変える「クレイジーな人たち」を主役にしている。</p><p>群衆ではなく個人に光を当てた広告として、二つは並べて読める。</p>'
      }
    },

    {
      id: 'seed-nineteen-eighty-four--blade-runner',
      createdAt: '2026-09-14T07:30:00.000Z',
      updatedAt: '2026-09-14T07:30:00.000Z',
      a: W.n1984,
      b: W.br,
      context: {
        routeName: 'リドリー・スコットを経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'リドリー・スコット',
        score: [5, 3, 4, 4],
        headline: '広告「1984」も、\nスコットが撮っていた。',
        slug: 'nineteen-eighty-four--blade-runner',
        relation: 'ジョージ・オーウェル『1984年』── リドリー・スコットの広告「1984」── 『ブレードランナー』',
        leftStation: '1984年',
        rightStation: 'ブレードランナー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ハブは監督リドリー・スコット。</strong></p><p>『ブレードランナー』（1982）で、酸性雨の降る管理社会を描いたリドリー・スコットは、オーウェルの『1984年』を下敷きにしたアップルのテレビ広告「1984」も監督した。広告が全米に流れたのは、『ブレードランナー』公開から約1年半後の1984年1月22日である。</p><p>灰色の群衆と、巨大な画面から語りかける独裁者。広告会社の Chiat/Day が探していたのは、SFに強い監督だった。スコットが選ばれたのは、前作『ブレードランナー』に、狙っていたディストピアの感触があったからだと、アンディ・ハーツフェルドは記している。</p><p>この広告は、1995年に広告専門誌 Advertising Age が選んだ「最高のコマーシャル50選」で第1位になった。</p>'
      }
    },

    {
      id: 'seed-nineteen-eighty-four--brazil',
      createdAt: '2026-09-14T07:20:00.000Z',
      updatedAt: '2026-09-14T07:20:00.000Z',
      a: W.n1984,
      b: W.brazil,
      context: {
        routeName: '1984½',
        label: 'CONTEXT',
        kind: '事実',
        hub: '仮題『1984½』',
        score: [4, 4, 5, 5],
        headline: 'はじめの題は、\n『1984½』だった。',
        slug: 'nineteen-eighty-four--brazil',
        relation: 'ジョージ・オーウェル『1984年』── 仮題『1984½』── テリー・ギリアム『未来世紀ブラジル』',
        leftStation: '1984年',
        rightStation: '未来世紀ブラジル',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>『未来世紀ブラジル』の仮題『1984½』は、迫りくる1984年と、フェリーニへの敬意から生まれた。</strong></p><p>テリー・ギリアムは『未来世紀ブラジル』の制作中、『1984½』という題を考えていた。本人の説明によれば、敬愛するフェリーニと、迫りくる1984年を重ねた題である。フェリーニの『8½』にならった題で、英語版Wikipediaは、オーウェルの『1984年』への目配せでもあったと紹介している。</p><p>書類と配管と手続きにがんじがらめになった社会で、夢に逃げ込むしかない役人。ギリアムは自作を「1984年版『1984年』」と呼び、小説の再現ではなく、今日の視点から未来を描いたと説明している。一方、2003年のインタビューでは、オーウェルの小説を読んだのは映画のあとだったとも話している。</p><p>1985年に公開されたこの映画は、「1984年」が現実に過ぎ去ったあとに、なお終わらないディストピアを描いていると読める。</p>'
      }
    },

    {
      id: 'seed-breaking-bad--better-call-saul',
      createdAt: '2026-09-14T07:10:00.000Z',
      updatedAt: '2026-09-14T07:10:00.000Z',
      a: W.bb,
      b: W.bcs,
      context: {
        routeName: 'スピンオフ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'スピンオフ',
        score: [2, 5, 5, 5],
        basis: '前田先生の note（2017–2018）',
        headline: '悪徳弁護士には、\n別の名前の頃があった。',
        slug: 'breaking-bad--better-call-saul',
        relation: 'ドラマ『ブレイキング・バッド』── スピンオフ ── 『ベター・コール・ソウル』',
        leftStation: 'ブレイキング・バッド',
        rightStation: 'ベター・コール・ソウル',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>本編以上とも言われたスピンオフ。</strong></p><p>『ベター・コール・ソウル』は、『ブレイキング・バッド』に登場する悪徳弁護士ソウル・グッドマンが、まだジミー・マッギルという名だった頃から始まる。前田先生は、この作品について書いた note に「大ヒットドラマ『Breaking Bad』以上のスピンオフ作品」という題をつけた。</p><p>先生の読みでは、『ブレイキング・バッド』の主人公ウォルター・ホワイトは、正義より家族を、やがて家族よりもアイデンティティにこだわった。『ベター・コール・ソウル』の人物たちも、家族や正義、会社や名誉、アイデンティティにこだわって精一杯生きているが、達成感はなく、苛立ちや不安に苛まれている。</p><p>先生は、視聴者にはジミーの運の巡りの悪さばかりがユーモラスに映るだろうが、登場人物たちのやるせなさは、悪意を伴わないまま、いずれ『ブレイキング・バッド』の凶悪な犯罪に結びつき、それを加速させる、と読む。</p><p>そしてこの連関を考えると、このドラマは、米国の社会規範をより不明瞭にする現代の「不正義の起源」あるいは避けられない悪行の正当性を暗に主張する、危険なエンターテインメントにすら思える、と書いている。</p>'
      }
    },

    {
      id: 'seed-breaking-bad--pluribus',
      createdAt: '2026-09-14T07:00:00.000Z',
      updatedAt: '2026-09-14T07:00:00.000Z',
      a: W.bb,
      b: W.pluribus,
      context: {
        routeName: 'ヴィンス・ギリガンを経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ヴィンス・ギリガン',
        score: [3, 4, 4, 4],
        headline: '化学教師の物語の作者が\nのちに描く「私たち」。',
        slug: 'breaking-bad--pluribus',
        relation: 'ドラマ『ブレイキング・バッド』── ヴィンス・ギリガン ── 『プルリブス』',
        leftStation: 'ブレイキング・バッド',
        rightStation: 'プルリブス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>ハブは作り手ヴィンス・ギリガン。</strong></p><p>『ブレイキング・バッド』を生んだヴィンス・ギリガンは、『ベター・コール・ソウル』を経て、Apple TV の『プルリブス』を手がけた。</p><p>ひとりの男が善悪の境を越えていく物語から、人々の心がひとつに溶け合う世界で「ひとりであること」を問う物語へ。ギリガンは『ベター・コール・ソウル』の制作中にこの着想を得たと語る。悪人を主人公にしてきた作り手が、心がひとつになった世界で、それに加われないひとりを主人公に据えた。</p>'
      }
    },

    {
      id: 'seed-better-call-saul--pluribus',
      createdAt: '2026-09-14T06:50:00.000Z',
      updatedAt: '2026-09-14T06:50:00.000Z',
      a: W.bcs,
      b: W.pluribus,
      context: {
        routeName: 'レイ・シーホーンを経由して',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'レイ・シーホーン',
        score: [4, 5, 4, 4],
        headline: '13人の免疫者の一人を\nキム役の俳優が演じる。',
        slug: 'better-call-saul--pluribus',
        relation: 'ドラマ『ベター・コール・ソウル』── 俳優レイ・シーホーン ── 『プルリブス』',
        leftStation: 'ベター・コール・ソウル',
        rightStation: 'プルリブス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>ハブは俳優レイ・シーホーン。</strong></p><p>『ベター・コール・ソウル』で、ジミーの恋人であり、有能な弁護士キム・ウェクスラーを演じたのがレイ・シーホーンである。</p><p>ヴィンス・ギリガンは『プルリブス』で、彼女を主役に据えた。キャロルという役は、ギリガンがシーホーンを念頭に書いたものだという。人々の心がひとつになった世界で、それに加われない13人のひとりが、作家のキャロルである。前作でジミーの隣にいた俳優が、次の作品の真ん中に立った。</p>'
      }
    },

    {
      id: 'seed-interstellar--the-grapes-of-wrath',
      createdAt: '2026-09-14T06:40:00.000Z',
      updatedAt: '2026-09-14T06:40:00.000Z',
      a: W.interstellar,
      b: W.grapes,
      context: {
        routeName: 'ダストボウル',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ダストボウル',
        score: [4, 5, 5, 4],
        basis: '前田先生の note（2017–2018）',
        headline: '砂嵐の農場から、\n星の海へ。',
        slug: 'interstellar--the-grapes-of-wrath',
        relation: 'ジョン・スタインベック『怒りの葡萄』── ダストボウル ── クリストファー・ノーラン『インターステラー』',
        leftStation: 'インターステラー',
        rightStation: '怒りの葡萄',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>前田先生は、『インターステラー』を現代版の『怒りの葡萄』として読む。</strong></p><p>『インターステラー』の冒頭には、砂嵐の記憶を語る老人たちのインタビューが流れる。これは、1930年代にアメリカのグレートプレーンズ（大平原）を襲った砂嵐「ダストボウル」を実際に体験した人々の証言で、ケン・バーンズのドキュメンタリーから引かれている。</p><p>ダストボウルで土地を追われ、カリフォルニアへ向かった農民一家を描いたのが、スタインベックの『怒りの葡萄』である。</p><p>先生は、『地獄の黙示録』が『闇の奥』に着想を得たように、『インターステラー』も『怒りの葡萄』を下敷きにつくられたと見ている。アメリカ人が過酷な環境から「這いずり出るように」アイデンティティーを得てきたのと同じく、この映画も「民衆の生き続けるたくましさ」をたたえるかのようだ、と書いている。</p>'
      }
    },

    {
      id: 'seed-interstellar--christopher-nolan',
      createdAt: '2026-09-14T06:30:00.000Z',
      updatedAt: '2026-09-14T06:30:00.000Z',
      a: W.interstellar,
      b: W.nolan,
      context: {
        routeName: '監督と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [1, 4, 4, 5],
        headline: '父と娘の時間のずれを、\n兄弟で書いた。',
        slug: 'interstellar--christopher-nolan',
        relation: 'クリストファー・ノーラン ── 監督 ── 『インターステラー』',
        leftStation: 'インターステラー',
        rightStation: 'クリストファー・ノーラン',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>弟ジョナサンとの共同脚本。</strong></p><p>『インターステラー』は、弟のジョナサン・ノーランが書いていた脚本を、クリストファー・ノーランが引き継いで監督した作品である。</p><p>時間の流れが星ごとに違う宇宙で、父と娘の時間がずれていく。『メメント』『インセプション』『TENET』と、時間の構造そのものを物語にしてきたノーランの関心が、ここでは家族の物語として結晶している。</p>'
      }
    },

    {
      id: 'seed-the-war-of-the-worlds--war-of-the-worlds-2005',
      createdAt: '2026-09-14T06:20:00.000Z',
      updatedAt: '2026-09-14T06:20:00.000Z',
      a: W.wotw,
      b: W.wotwfilm,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '原作',
        score: [2, 4, 5, 4],
        basis: '前田先生の note（2017–2018）',
        headline: '異星人の侵略は、\n父と子の逃避行になる。',
        slug: 'the-war-of-the-worlds--war-of-the-worlds-2005',
        relation: 'H・G・ウェルズ『宇宙戦争』（1898）── 映画化 ── スピルバーグ『宇宙戦争』（2005）',
        leftStation: '宇宙戦争（小説）',
        rightStation: '宇宙戦争（映画）',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>同じ侵略、違う問い。</strong></p><p>ウェルズの『宇宙戦争』は、火星人の襲来でロンドンの秩序がたちまち崩れ、人々が逃げ惑うさまを、思索する語り手の目で描いた。前田先生はこれを、人類が地球という閉じた空間での覇権を簡単に失いうることを示した警句として読み直している。</p><p>スピルバーグの映画は、舞台を現代のアメリカに移し、原作にない父と子の物語を加えた。離婚した父親レイが、二人の子どもを連れて逃げる。映画が重心を置くのは、家族を一つにつなぎとめることだ。前田先生は、原作のような深い思索までは表現し切れていないとしつつ、この逃避行に「危機の中で突然芽生えた父親としての使命感」を見る。圧倒的な相手を前に、人間は「どう生きて、戦うべきか」。映画はそれを考えさせてくれる、と書いている。</p><p>同じ侵略を描きながら、原作は人類の覇権の行方を、映画は一つの家族の行方を見つめている、と読める。</p>'
      }
    },

    {
      id: 'seed-war-of-the-worlds-2005--interstellar',
      createdAt: '2026-09-14T06:10:00.000Z',
      updatedAt: '2026-09-14T06:10:00.000Z',
      a: W.wotwfilm,
      b: W.interstellar,
      context: {
        routeName: 'スピルバーグを経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'スティーヴン・スピルバーグ',
        score: [5, 4, 4, 4],
        headline: '守る父を撮った監督は、\n旅立つ父の企画にいた。',
        slug: 'war-of-the-worlds-2005--interstellar',
        relation: 'スピルバーグ『宇宙戦争』── スティーヴン・スピルバーグ ── 『インターステラー』',
        leftStation: '宇宙戦争（映画）',
        rightStation: 'インターステラー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ハブはスティーヴン・スピルバーグ。</strong></p><p>『インターステラー』は、はじめスピルバーグが監督する予定で企画が進められていた。脚本を書いていたのはジョナサン・ノーランで、のちに兄のクリストファーが監督を引き継いだ。前田先生は note で、『怒りの葡萄』のSF版にあたるこの映画の監督を、スピルバーグが若い世代のクリストファー・ノーランに譲ったことになる、と書いている。</p><p>スピルバーグが『宇宙戦争』で描いたのは、地球の危機のなかで子どもたちを連れて逃げる父だった。『インターステラー』は、地球の危機のなかで父が子のために旅立つ物語になった。二つの作品は、スティーヴン・スピルバーグという名でつながっている。守ろうとする父と、旅立つ父。向きの違う二人の父が、その名の両側に立つ。</p>'
      }
    },

    {
      id: 'seed-interstellar--spaceship-earth',
      createdAt: '2026-09-14T06:00:00.000Z',
      updatedAt: '2026-09-14T06:00:00.000Z',
      a: W.interstellar,
      b: W.spaceship,
      context: {
        routeName: '地球という船',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '宇宙船地球号',
        score: [4, 4, 4, 4],
        headline: '人類は、\n船を乗り換えられるか。',
        slug: 'interstellar--spaceship-earth',
        relation: 'バックミンスター・フラー『宇宙船地球号 操縦マニュアル』── 地球 ── 『インターステラー』',
        leftStation: 'インターステラー',
        rightStation: '宇宙船地球号',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>バックミンスター・フラーは、地球を、限られた資源で宇宙を航行する一隻の船にたとえ、人類はその操縦法を学ばねばならないと説いた。</p><p>『インターステラー』の人類は、その船がもう持たないと知り、乗り換える先を探しに星の海へ出る。</p><p>操縦法を学べなかった未来と、学ぼうとする現在。フラーの言葉は、映画を観たあとに読むと、半世紀前からの警告として響く。</p>'
      }
    },

    {
      id: 'seed-washida-kiyokazu--jidai-no-kishimi',
      createdAt: '2026-09-14T05:50:00.000Z',
      updatedAt: '2026-09-14T05:50:00.000Z',
      a: W.washida,
      b: W.kishimi,
      context: {
        routeName: '書き手と本',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        basis: '前田先生の note（2017–2018）',
        headline: '時代を拒むほど、\n時代に絡めとられる。',
        slug: 'washida-kiyokazu--jidai-no-kishimi',
        relation: '鷲田清一 ──『時代のきしみ——〈わたし〉と国家のあいだ』',
        leftStation: '鷲田清一',
        rightStation: '〈わたし〉と国家のあいだ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>前田先生が note に書き写した一節から。</strong></p><p>書き写されたのは鷲田清一の文章で、note の日付は2017年12月30日。出典には『＜わたし＞と国家のあいだ』とある。『時代のきしみ』の副題と同じ題だ。</p><p>文章は、こう始まる。「ひとは時代を拒否し、時代から遁走しようとすればするだけ、より緻密に時代に絡みとられてゆく。」法律や制度、習俗や縁といった生の背景が、もはや背景ではすまなくなるからだ、と鷲田は書く。</p><p>鷲田はさらに、わたしたちの存在を編んでいる意味の糸が、思考や欲望のかたちを左右するだけでなく、システムの貫通や包囲をかわそうとする「抵抗のスタイル」までも規定している、と述べる。結びの一文はこうだ。「その意味で、時代を拒否するとは、ほとんどじぶんの存在を脱臼させるにひとしい。」</p>'
      }
    },

    {
      id: 'seed-jidai-no-kishimi--hannah-arendt',
      createdAt: '2026-09-14T05:40:00.000Z',
      updatedAt: '2026-09-14T05:40:00.000Z',
      a: W.kishimi,
      b: W.arendt,
      context: {
        routeName: '個人と国家',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '個人と国家',
        score: [3, 4, 4, 4],
        headline: '〈わたし〉と国家の\nあいだに立つ。',
        slug: 'jidai-no-kishimi--hannah-arendt',
        relation: '鷲田清一『時代のきしみ——〈わたし〉と国家のあいだ』── 個人と国家 ── ハンナ・アーレント',
        leftStation: '〈わたし〉と国家のあいだ',
        rightStation: 'ハンナ・アーレント',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>ハンナ・アーレントは『全体主義の起原』で、全体主義が個人の生活のあらゆる面を支配しようとするしくみを分析し、アイヒマン裁判の報告では、自分の頭で考えることをやめた凡庸な人間が、巨大な悪に加担しうることを論じた。</p><p>鷲田清一の『時代のきしみ』は、副題に〈わたし〉と国家のあいだを掲げる。前田先生が note に書き写した一節も、出典を『＜わたし＞と国家のあいだ』としている。鷲田はその一節で、時代を拒もうとするほど「より緻密に時代に絡みとられてゆく」と書き、システムをかわそうとする「抵抗のスタイル」さえ、存在を編む意味の糸が規定している、と述べる。</p><p>個人は国家の外に立てるのか。二人の思想家は、半世紀ほどを隔てて、どちらも〈わたし〉と国家のあいだで考えた、とも言える。</p>'
      }
    },

    {
      id: 'seed-washida-kiyokazu--homme-less',
      createdAt: '2026-09-14T05:30:00.000Z',
      updatedAt: '2026-09-14T05:30:00.000Z',
      a: W.washida,
      b: W.hommeless,
      context: {
        routeName: '服を着る哲学',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'ファッション',
        score: [5, 4, 4, 3],
        headline: '哲学者は、\n服を着ることを考えた。',
        slug: 'washida-kiyokazu--homme-less',
        relation: '鷲田清一『モードの迷宮』── ファッション ── 映画『ホームレス ニューヨークと寝た男』',
        leftStation: '鷲田清一',
        rightStation: 'ホームレス ニューヨークと寝た男',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>鷲田清一は『モードの迷宮』で、衣服とそれを身にまとう自分とは何かを問い、『ちぐはぐな身体』では身体の〈境界〉という問題にも触れてきた。</p><p>『ホームレス ニューヨークと寝た男』のマーク・レイは、元モデルのファッション写真家で、スーツを着こなす。外から見れば華やかなニューヨークの暮らしを続けながら、夜は屋上の片隅で眠っていた。</p><p>マーク・レイ本人は2016年の来日時、MODE PRESS の取材に「助けを求めている人間だと思われたくなかったんだ。見た目に関してはプライドもあった。だからビルの屋上でひどい夜を過ごした後でさえ、僕は身なりを整えた」と語っている。衣服とそれを身にまとう自分とは何か。哲学者の問いと、一人の男の暮らしが、重なって見える。</p>'
      }
    },

    {
      id: 'seed-do-androids-dream--blade-runner',
      createdAt: '2026-09-14T05:20:00.000Z',
      updatedAt: '2026-09-14T05:20:00.000Z',
      a: W.androids,
      b: W.br,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '原作',
        score: [2, 5, 5, 5],
        basis: '前田先生の note（2017–2018）',
        headline: '電気羊の夢は、\n酸性雨の街になった。',
        slug: 'do-androids-dream--blade-runner',
        relation: 'フィリップ・K・ディック『アンドロイドは電気羊の夢を見るか？』（1968）── 映画化 ── 『ブレードランナー』（1982）',
        leftStation: 'アンドロイドは電気羊の夢を見るか？',
        rightStation: 'ブレードランナー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>原作の題は、問いの形をしている。</strong></p><p>ディックの小説で、賞金稼ぎリック・デッカードが追うのは、人間と見分けのつかないアンドロイドである。本物の動物を飼うことが豊かさのしるしになった世界で、彼は電気仕掛けの羊を飼っている。</p><p>リドリー・スコットの『ブレードランナー』は、題も舞台も大きく変え、ロサンゼルスの酸性雨の夜を描いた。それでも、共感できることが人間の証なのかという原作の問いは、形を変えながら、映画の終盤の雨の場面にまで流れている。</p><p>前田先生は note で、ディックの別の長編『去年を待ちながら』（1966）から、主人公が自律走行タクシーに問いかける場面を引いている。重病で回復の見込みのない妻を捨てるのか、それともそばにいるのか。そう尋ねられたタクシーは、自分には妻がいないと断ったうえで、「わたしならそばにいてやりますね」と言い切る。答えを先に口にしたのは機械で、主人公はそのあと、自分も妻のそばにいることにする。共感が人間の証なのだとすれば、この機械はどちら側に立つのだろう。</p><p>原作者のディックは1981年、アンドロイドを「生理的には人間なのに、人間らしくふるまわない人々」の比喩だと語った。同じ年の終わりごろ、完成前の映画の一部を見たあと、「原作と映画は戦わず、互いを補強する」と述べている。</p>'
      }
    },

    {
      id: 'seed-isaac-asimov--do-androids-dream',
      createdAt: '2026-09-14T05:10:00.000Z',
      updatedAt: '2026-09-14T05:10:00.000Z',
      a: W.asimov,
      b: W.androids,
      context: {
        routeName: '人に似せて作られたもの',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '人に似せて作られたもの',
        score: [3, 4, 4, 4],
        headline: '人に仕えるロボットと、\n紛れ込むアンドロイド。',
        slug: 'isaac-asimov--do-androids-dream',
        relation: 'アイザック・アシモフ ── 人に似せて作られた機械 ── フィリップ・K・ディック『アンドロイドは電気羊の夢を見るか？』',
        leftStation: 'アイザック・アシモフ',
        rightStation: 'アンドロイドは電気羊の夢を見るか？',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>アシモフは、人間に危害を加えないことなどを定めた「ロボット工学三原則」を打ち出し、ロボットが人間と共に生きる物語を数多く書いた。</p><p>ディックのアンドロイドは、人間になりすまし、見分けるには、共感の反応を測る検査が頼りになる。ディック自身は、アンドロイドを「生理的には人間なのに、人間らしくふるまわない人々」の比喩だと語っている。</p><p>人間に仕える機械と、人間に紛れ込む機械。アシモフが三原則を示した1942年から二十数年を隔てて、同じアメリカのSFが、人に似せて作られたものを正反対の方向から描いた。</p>'
      }
    },

    {
      id: 'seed-greg-egan--blade-runner-2049',
      createdAt: '2026-09-14T05:00:00.000Z',
      updatedAt: '2026-09-14T05:00:00.000Z',
      a: W.egan,
      b: W.br2049,
      context: {
        routeName: '記憶は誰のものか',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '記憶と自己',
        score: [4, 4, 4, 4],
        headline: '植えつけられた記憶でも\nそれは自分なのか。',
        slug: 'greg-egan--blade-runner-2049',
        relation: 'グレッグ・イーガン ── 複製された意識と記憶 ── 『ブレードランナー 2049』',
        leftStation: 'グレッグ・イーガン',
        rightStation: '2049',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>グレッグ・イーガンは『順列都市』（1994）や『ディアスポラ』（1997）で、コンピュータの中に写し取られた意識や、自分のコピーと向き合う人間を、数学と物理の言葉で描いてきた。</p><p>『ブレードランナー 2049』の主人公Kはレプリカントで、レプリカント用の記憶を作る専門家アナ・ステリンを訪ねる。作りものかもしれない記憶を抱えたまま、Kは自分が何者なのかを追っていく。</p><p>作られた記憶や複製された意識でも、それを生きる自分は本物なのか。イーガンの小説とヴィルヌーヴの映画は、近い問いを別々の道具で掘り下げているとも読める。</p>'
      }
    },

    {
      id: 'seed-terry-gilliam--the-zero-theorem',
      createdAt: '2026-09-14T04:50:00.000Z',
      updatedAt: '2026-09-14T04:50:00.000Z',
      a: W.gilliam,
      b: W.zero,
      context: {
        routeName: '監督と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [2, 4, 4, 5],
        headline: '『ブラジル』の監督が、\n今の世界の一端を描く。',
        slug: 'terry-gilliam--the-zero-theorem',
        relation: 'テリー・ギリアム ── 監督 ──『ゼロの未来』',
        leftStation: 'テリー・ギリアム',
        rightStation: 'ゼロの未来',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>『未来世紀ブラジル』『12モンキーズ』に続くディストピア。</strong></p><p>『ゼロの未来』は、巨大企業の管理のもとで「ゼロの定理」の証明を命じられた孤独なプログラマーの物語である。『未来世紀ブラジル』『12モンキーズ』と並べて、ディストピア三部作と呼ばれることがあるが、監督自身の発言は時期によって揺れている。</p><p>ギリアムは、『ブラジル』では当時の世界の姿を描こうとし、『ゼロの未来』は今の世界の一端だと述べている。書類の社会から、画面とネットワークの社会へ。およそ30年を隔てて、同じ監督が時代の道具に合わせて管理社会を描き直した、と読むこともできる。</p>'
      }
    },

    {
      id: 'seed-terry-gilliam--brazil',
      createdAt: '2026-09-14T04:40:00.000Z',
      updatedAt: '2026-09-14T04:40:00.000Z',
      a: W.gilliam,
      b: W.brazil,
      context: {
        routeName: '監督と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [1, 4, 5, 5],
        headline: '夢に逃げ込む役人を、\nブラックな笑いで描く。',
        slug: 'terry-gilliam--brazil',
        relation: 'テリー・ギリアム ── 監督 ──『未来世紀ブラジル』',
        leftStation: 'テリー・ギリアム',
        rightStation: '未来世紀ブラジル',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>ハリウッドと戦った一本。</strong></p><p>『未来世紀ブラジル』は、結末をめぐって配給会社ユニバーサルと対立したことで知られる。ギリアムは『デイリー・バラエティ』紙に全面広告を出し、親会社MCAの社長シド・シェインバーグに宛てて「私の映画『ブラジル』をいつ公開するのか」と問いかけた。</p><p>ギリアムは自作を「ウォルター・ミティとフランツ・カフカの出会い」と呼んだ。主人公は情報局の小官吏サム。彼は、ヒーローになって天使のような娘と大空を飛ぶ夢想に耽る。情報管理社会に生きるそんな役人を、モンティ・パイソン出身のギリアムはブラックコメディとして描いた。</p><p>管理社会を描いた監督が、自作の公開をめぐって大手スタジオと争った。この重なりに、ギリアムの作家としての姿勢を読み取ることもできる。</p>'
      }
    },

    {
      id: 'seed-the-zero-theorem--brazil',
      createdAt: '2026-09-14T04:30:00.000Z',
      updatedAt: '2026-09-14T04:30:00.000Z',
      a: W.zero,
      b: W.brazil,
      context: {
        routeName: '二つの管理社会',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'ギリアムのディストピア',
        score: [3, 4, 4, 5],
        headline: '書類の迷宮から、\n画面の迷宮へ。',
        slug: 'the-zero-theorem--brazil',
        relation: 'テリー・ギリアム『未来世紀ブラジル』（1985）── ディストピア ──『ゼロの未来』（2013）',
        leftStation: 'ゼロの未来',
        rightStation: '未来世紀ブラジル',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。同じ監督が、およそ30年を隔てて、似た悪夢を描いた。</strong></p><p>『未来世紀ブラジル』の役人サムは、書類と配管の迷宮の中で、大空を飛ぶ夢想に耽る。</p><p>『ゼロの未来』のプログラマー、コーエンは、画面とデータの迷宮の中で、人生の意味を告げる電話を待ち続ける。</p><p>ギリアムは、『ブラジル』では当時の世界の姿を描こうとし、『ゼロの未来』は今の世界の一端だと述べている。紙の官僚制から、ネットワークの管理へ。道具は変わっても、個人が巨大なしくみの中で、救いや意味を求めてさまよう構図は重なって見える。</p>'
      }
    },

    {
      id: 'seed-foundation--isaac-asimov',
      createdAt: '2026-09-14T04:20:00.000Z',
      updatedAt: '2026-09-14T04:20:00.000Z',
      a: W.foundation,
      b: W.asimov,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        headline: '帝国の崩壊を、\n数学が予言した。',
        slug: 'foundation--isaac-asimov',
        relation: 'アイザック・アシモフ ──『ファウンデーション』',
        leftStation: 'ファウンデーション',
        rightStation: 'アイザック・アシモフ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>ローマ帝国の衰亡史に着想を得た銀河の物語。</strong></p><p>アシモフは、ギボンの『ローマ帝国衰亡史』から着想を得て、銀河帝国の崩壊と、その後の暗黒時代を短くしようとする人々の物語を書いた。</p><p>個人の運命ではなく、人類全体のふるまいを統計で予測する「心理歴史学」。のちにアシモフは、この物語を自身のロボットものとも結びつけ、ひとつの未来史にまとめていった。</p>'
      }
    },

    {
      id: 'seed-foundation--pluribus',
      createdAt: '2026-09-14T04:10:00.000Z',
      updatedAt: '2026-09-14T04:10:00.000Z',
      a: W.foundation,
      b: W.pluribus,
      context: {
        routeName: '同じ配信の窓',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'Apple TV',
        score: [3, 3, 3, 3],
        headline: '銀河の帝国と、\nひとつになった世界。',
        slug: 'foundation--pluribus',
        relation: 'アイザック・アシモフ『ファウンデーション』── Apple TV ── 『プルリブス』',
        leftStation: 'ファウンデーション',
        rightStation: 'プルリブス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ハブは配信サービス Apple TV（2025年10月に Apple TV+ から改称）。</strong></p><p>『ファウンデーション』のドラマ版は2021年9月24日に Apple TV+ で、『プルリブス』は2025年11月7日に Apple TV で、それぞれ配信が始まった。</p><p>数学者ハリ・セルダンが「心理歴史学」で銀河帝国の崩壊を予見する物語と、感染によってほぼすべての人の心がひとつにつながる世界の物語。個人を超えた「全体」をめぐる主題で、この二作を並べて読むこともできる。</p>'
      }
    },

    {
      id: 'seed-youssou-ndour--peter-gabriel',
      createdAt: '2026-09-14T04:00:00.000Z',
      updatedAt: '2026-09-14T04:00:00.000Z',
      a: W.youssou,
      b: W.gabriel,
      context: {
        routeName: '「イン・ユア・アイズ」',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「イン・ユア・アイズ」',
        score: [3, 5, 4, 5],
        headline: 'セネガルの声が、\n英国の曲の最後を歌う。',
        slug: 'youssou-ndour--peter-gabriel',
        relation: 'ピーター・ガブリエル「イン・ユア・アイズ」── 共演 ── ユッスー・ンドゥール',
        leftStation: 'ユッスー・ンドゥール',
        rightStation: 'ピーター・ガブリエル',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>二人は何度も同じ舞台に立った。</strong></p><p>ピーター・ガブリエルの1986年のアルバム『So』に収められた「イン・ユア・アイズ」では、終盤でユッスー・ンドゥールがウォロフ語で歌う。ガブリエルはユッスーの声を「液体の黄金」（liquid gold）と形容し、この曲で彼が歌い出す場面を素晴らしい瞬間だと語っている。</p><p>共演は録音だけでは終わらなかった。1986〜87年の This Way Up ツアーでは、おもに北米公演で、ガブリエルがこの曲をユッスーとのデュエットで歌った。1988年のアムネスティ・インターナショナルの巡回公演『Human Rights Now!』には二人とも出演者として名を連ね、2014年には、ガブリエルがロックの殿堂入りを果たした式典で、二人が長いデュエットを披露している。この一曲の録音が、二人の長い共演の入り口になったとも言える。</p>'
      }
    },

    {
      id: 'seed-peter-gabriel--david-bowie',
      createdAt: '2026-09-14T03:50:00.000Z',
      updatedAt: '2026-09-14T03:50:00.000Z',
      a: W.gabriel,
      b: W.bowie,
      context: {
        routeName: '「ヒーローズ」',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「ヒーローズ」',
        score: [3, 4, 4, 4],
        headline: 'ボウイ「ヒーローズ」を\nガブリエルが歌い直す。',
        slug: 'peter-gabriel--david-bowie',
        relation: 'デヴィッド・ボウイ「ヒーローズ」── カバー ── ピーター・ガブリエル',
        leftStation: 'ピーター・ガブリエル',
        rightStation: 'デヴィッド・ボウイ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>ハブは一曲の歌。</strong></p><p>デヴィッド・ボウイの「ヒーローズ」（1977）は、ベルリンの壁のそばで逢う恋人たちを歌った曲である。</p><p>ピーター・ガブリエルは2010年のアルバム『スクラッチ・マイ・バック』で、この曲をオーケストラだけの伴奏で歌い直した。二人の音楽家が、一曲の歌を通じて向き合っている。</p>'
      }
    },

    {
      id: 'seed-david-bowie--merry-christmas-mr-lawrence',
      createdAt: '2026-09-14T03:40:00.000Z',
      updatedAt: '2026-09-14T03:40:00.000Z',
      a: W.bowie,
      b: W.merryxmas,
      context: {
        routeName: '出演',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '出演',
        score: [2, 5, 4, 5],
        headline: 'ロックスターは、\n捕虜の少佐になった。',
        slug: 'david-bowie--merry-christmas-mr-lawrence',
        relation: 'デヴィッド・ボウイ ── 出演 ── 大島渚『戦場のメリークリスマス』',
        leftStation: 'デヴィッド・ボウイ',
        rightStation: '戦場のメリークリスマス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>音楽や笑いの世界の人びとが俳優として並んだ映画。</strong></p><p>大島渚の『戦場のメリークリスマス』で、デヴィッド・ボウイは捕虜の英国人少佐セリアズを演じた。収容所長ヨノイ大尉を演じたのは坂本龍一、ハラ軍曹を演じたのはビートたけしである。</p><p>ボウイはすでに1976年の『地球に落ちて来た男』で主演していたが、坂本龍一にとってこの映画は、映画音楽と俳優の両方のデビューだった。ビートたけしは当時、テレビのバラエティ番組で活躍する芸人として知られていた。異なる世界から集まった顔ぶれが、国と文化の違いのなかで向き合う男たちの物語に、独特の緊張を与えているとも言える。</p>'
      }
    },

    {
      id: 'seed-merry-christmas-mr-lawrence--the-seed-and-the-sower',
      createdAt: '2026-09-14T03:30:00.000Z',
      updatedAt: '2026-09-14T03:30:00.000Z',
      a: W.merryxmas,
      b: W.seed,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '原作',
        score: [2, 5, 5, 5],
        headline: '捕虜の記憶が、\n一つの映画になった。',
        slug: 'merry-christmas-mr-lawrence--the-seed-and-the-sower',
        relation: 'ローレンス・ヴァン・デル・ポスト『影の獄にて』（1963）── 映画化 ── 大島渚『戦場のメリークリスマス』（1983）',
        leftStation: '戦場のメリークリスマス',
        rightStation: '影の獄にて',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>作者自身の捕虜体験が原点にある。</strong></p><p>ヴァン・デル・ポストは第二次世界大戦中、ジャワで日本軍の捕虜になった。その体験をもとに書かれたのが『影の獄にて』である。</p><p>大島渚はこの物語を、日本人と英国人、看守と捕虜のあいだに生まれる、名づけようのない感情の映画にした。敵同士でありながら互いを理解しようとした人間の記憶が、小説から映画へ受け渡されている。</p>'
      }
    },

    {
      id: 'seed-merry-christmas-mr-lawrence--minamata',
      createdAt: '2026-09-14T03:20:00.000Z',
      updatedAt: '2026-09-14T03:20:00.000Z',
      a: W.merryxmas,
      b: W.minamata,
      context: {
        routeName: '坂本龍一を経由して',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '坂本龍一',
        score: [4, 5, 4, 4],
        headline: '37年を隔てて、\n音楽は同じ作曲家だ。',
        slug: 'merry-christmas-mr-lawrence--minamata',
        relation: '大島渚『戦場のメリークリスマス』── 坂本龍一 ── 映画『MINAMATA』',
        leftStation: '戦場のメリークリスマス',
        rightStation: 'MINAMATA',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>ハブは音楽家・坂本龍一。</strong></p><p>『戦場のメリークリスマス』（1983）の音楽は、ヨノイ大尉を演じた坂本龍一が作曲した。そのテーマ曲は、代表曲のひとつとして知られている。</p><p>坂本龍一は、2020年にベルリン国際映画祭で初上映された映画『MINAMATA』でも音楽を担当した。戦争の傷と、公害の傷。ジャワの捕虜収容所を舞台にした映画と、水俣病を伝えた写真家W・ユージン・スミスを描いた映画に、同じ作曲家が音を与えている。</p>'
      }
    },

    {
      id: 'seed-minakata-kumagusu--minakata-mandala',
      createdAt: '2026-09-14T03:10:00.000Z',
      updatedAt: '2026-09-14T03:10:00.000Z',
      a: W.minakata,
      b: W.mandala,
      context: {
        routeName: '書き手と図',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        headline: '世界のつながりを、\n一枚の図に描いた。',
        slug: 'minakata-kumagusu--minakata-mandala',
        relation: '南方熊楠 ── 南方曼荼羅',
        leftStation: '南方熊楠',
        rightStation: '南方曼荼羅',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>博物学者が描いた、世界のしくみの図。</strong></p><p>南方熊楠は1903年7月18日、真言宗の僧・土宜法龍に宛てた手紙の中で、多くの線を使った一枚の図を描いた。熊楠は、世界では因果関係が交錯し、それがさらに連鎖して、さまざまな現象になって現れる、と説明した。のちに「南方曼荼羅」と呼ばれる図である。</p><p>線が交わる図の中心を、熊楠は「萃点」（すいてん）と名付けた。南方熊楠記念館の解説によれば、熊楠は帰国後の那智時代に、真言密教の曼荼羅や粘菌の生活史を用いて森羅万象を表す図を示した。粘菌が重要な研究対象になりはじめたのも、この頃である。</p><p>粘菌という小さな生き物の観察と、密教の曼荼羅。その二つが出会う場所で、熊楠は世界の全体を図にしようとした、と読むこともできる。</p>'
      }
    },

    {
      id: 'seed-minakata-mandala--minakata-toki-letters',
      createdAt: '2026-09-14T03:00:00.000Z',
      updatedAt: '2026-09-14T03:00:00.000Z',
      a: W.mandala,
      b: W.letters,
      context: {
        routeName: '手紙の中の曼荼羅',
        label: 'CONTEXT',
        kind: '事実',
        hub: '往復書簡',
        score: [3, 4, 5, 5],
        headline: 'その図は、\n手紙に描かれていた。',
        slug: 'minakata-mandala--minakata-toki-letters',
        relation: '南方曼荼羅 ──『南方熊楠 土宜法竜 往復書簡』',
        leftStation: '南方曼荼羅',
        rightStation: '南方熊楠 土宜法竜 往復書簡',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>曼荼羅は、ひとりの僧に宛てた手紙のなかで生まれた。</strong></p><p>南方熊楠と土宜法龍は、1893年にロンドンで出会い、連日のように宗教を語り合った。法竜がパリへ渡ったあとは文通が始まり、手紙のやりとりは約30年にわたって続いた。</p><p>出会いから10年ほどのち、1903年7月18日付の法竜宛ての手紙のなかで、熊楠は南方曼荼羅の図を描いた。因果関係が交錯する世界のありさまを、多くの線で示した図である。</p><p>南方熊楠記念館は、こうした法竜宛ての書簡を、西洋の近代自然科学の因果律に仏教思想の偶然性を取り入れたものと解説する。熊楠の最も重要な学問論ともいわれる。二人の往復書簡は、『南方熊楠 土宜法竜 往復書簡』（八坂書房、1990年）にまとめられている。</p>'
      }
    },

    {
      id: 'seed-minakata-kumagusu--natsume-soseki',
      createdAt: '2026-09-14T02:50:00.000Z',
      updatedAt: '2026-09-14T02:50:00.000Z',
      a: W.minakata,
      b: W.soseki,
      context: {
        routeName: 'ロンドンの入れ違い',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ロンドン',
        score: [5, 4, 5, 3],
        headline: '同じ年生まれの二人は、\nロンドンで入れ違った。',
        slug: 'minakata-kumagusu--natsume-soseki',
        relation: '南方熊楠（1867年生まれ）── ロンドン ── 夏目漱石（1867年生まれ）',
        leftStation: '南方熊楠',
        rightStation: '夏目漱石',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>ハブはロンドン。同じ年に生まれた二人の、入れ違い。</strong></p><p>南方熊楠と夏目漱石は、どちらも1867年に生まれた。熊楠は1892年から1900年までロンドンに住み、大英博物館に通って学んだ。</p><p>熊楠がロンドンを離れたのは1900年9月。その翌月の10月末、入れ替わるように漱石が留学生としてロンドンに着く。</p><p>漱石は下宿先を転々とし、神経衰弱に陥った。熊楠は博物館で蔵書を筆写し、そのノート『ロンドン抜書』は52冊に及んだ。同じ都市で対照的な留学生活を送った二人は、そこでは顔を合わせないまま入れ違いになった。二人は1884年、ともに大学予備門に入学した同窓でもあった。</p>'
      }
    },

    {
      id: 'seed-james-j-gibson--affordance',
      createdAt: '2026-09-14T02:40:00.000Z',
      updatedAt: '2026-09-14T02:40:00.000Z',
      a: W.gibson,
      b: W.affordance,
      context: {
        routeName: '名づけた人',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '造語',
        score: [1, 4, 4, 5],
        headline: '椅子は「座る」ことを\n差し出している。',
        slug: 'james-j-gibson--affordance',
        relation: 'ジェームズ・J・ギブソン ── アフォーダンス',
        leftStation: 'ジェームズ・J・ギブソン',
        rightStation: 'アフォーダンス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>知覚の心理学に新しい見方をもたらした言葉。</strong></p><p>ギブソンは、知覚とは頭の中で情報を組み立てることではなく、環境にある情報を直接とらえることだと考えた。環境は動物に、行為の可能性を差し出している。たとえば椅子は「座る」ことを、取っ手は「つかむ」ことを差し出す。英語の afford から、その可能性を「アフォーダンス」と名づけた。</p><p>この言葉は1988年、ドナルド・ノーマンがデザインの世界に紹介して広まった。ただしデザインでの使われ方は、ギブソン本来の意味とは異なる。ギブソンにとってアフォーダンスは環境と動物の関係であり、見えていなくても、知られていなくても存在する。ノーマン自身も、のちに「知覚されたアフォーダンス」と言うべきだったと述べている。</p>'
      }
    },

    {
      id: 'seed-affordance--martin-heidegger',
      createdAt: '2026-09-14T02:30:00.000Z',
      updatedAt: '2026-09-14T02:30:00.000Z',
      a: W.affordance,
      b: W.heidegger,
      context: {
        routeName: '道具の哲学',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '道具',
        score: [4, 4, 4, 4],
        headline: '金槌は、\n使うときにだけ現れる。',
        slug: 'affordance--martin-heidegger',
        relation: 'マルティン・ハイデッガー『存在と時間』── 道具 ── アフォーダンス',
        leftStation: 'アフォーダンス',
        rightStation: 'ハイデッガー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>ハイデッガーは『存在と時間』で、わたしたちは金槌を「物」として眺める前に、まず手になじむ道具として使っている、と書いた。手もとの道具が道具としての姿を現すのは、それを使っているときだけだ。</p><p>ギブソンのアフォーダンスも、環境を、行為の可能性として知覚されるものとして捉える。ハイデッガー研究者の Mark Wrathall は、手もとにあるものがそれぞれの場面で特定の行為を可能にしているとして、『存在と時間』の用語 Bewandtnis に affordance という訳語を提案している。編著『The Cambridge Heidegger Lexicon』（2021年）には、本人による「Affordance (Bewandtnis)」の項もある。</p><p>世界を観察の対象としてではなく、行為の手がかりとして見る。哲学と心理学が、別々の道から近い地点に立っているように見える。</p>'
      }
    },

    {
      id: 'seed-affordance--minakata-mandala',
      createdAt: '2026-09-14T02:20:00.000Z',
      updatedAt: '2026-09-14T02:20:00.000Z',
      a: W.affordance,
      b: W.mandala,
      context: {
        routeName: '見て、飲む',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '見て、飲む',
        score: [4, 4, 4, 3],
        headline: '物との関わりを、二人は\n「飲む」を例に書いた。',
        slug: 'affordance--minakata-mandala',
        relation: 'アフォーダンス ── 見て、飲む ── 南方曼荼羅',
        leftStation: 'アフォーダンス',
        rightStation: '南方曼荼羅',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>ものとの関わりを説くのに、二つの文章は「飲む」を例にした。</strong></p><p>1903年8月8日、那智の南方熊楠は、真言宗の僧・土宜法龍に宛てた手紙で自分の曼荼羅を説いた。心と物が反応して事が生じる、という考えである。例に引いたのは酒だ。熊楠（心）が酒（物）を見る。酒のよさを人から聞いたことを思い出し、飲む。</p><p>ジェームズ・J・ギブソンは、1979年の『生態学的視覚論』第8章で、アフォーダンスを「環境が動物に差し出すもの」と定義した。辞書にない自分の造語だと断り、動物と環境が補い合うことを含む、と書いた。</p><p>同じ章でギブソンは、ゲシュタルト心理学者コフカ（1935年）の一節も引く。果物は「私を食べろ」と言い、水は「私を飲め」と言う。</p><p>ここで結ぶのは影響関係ではなく、同じ「飲む」という例である。76年を隔てた二つの文章は、説明の道すじが違う。熊楠の例には、人から聞いた話を思い出す一段が入る。ギブソンは、ものの価値や意味は直接知覚できる、という仮説を立てた。</p>'
      }
    },

    {
      id: 'seed-martin-heidegger--hannah-arendt',
      createdAt: '2026-09-14T02:10:00.000Z',
      updatedAt: '2026-09-14T02:10:00.000Z',
      a: W.heidegger,
      b: W.arendt,
      context: {
        routeName: '師と弟子',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'マールブルク大学',
        score: [3, 5, 5, 4],
        headline: '哲学者と、\nその学生だった哲学者。',
        slug: 'martin-heidegger--hannah-arendt',
        relation: 'マルティン・ハイデッガー ── マールブルク大学 ── ハンナ・アーレント',
        leftStation: 'ハイデッガー',
        rightStation: 'ハンナ・アーレント',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>半世紀にわたって続いた、複雑な関係。</strong></p><p>1924年、18歳のハンナ・アーレントはマールブルク大学でハイデッガーに学び始め、翌1925年から二人は恋愛関係になった。この出会いは、アーレントの思想に長く影響を残した。</p><p>やがてハイデッガーはナチスに加わり、ユダヤ人のアーレントはドイツを逃れる。それでも戦後、二人は再会し、アーレントはアメリカでのハイデッガーの著作の刊行を支えた。批判者からハイデッガーを擁護したこともある。</p>'
      }
    },

    {
      id: 'seed-hannah-arendt--nineteen-eighty-four',
      createdAt: '2026-09-14T02:00:00.000Z',
      updatedAt: '2026-09-14T02:00:00.000Z',
      a: W.arendt,
      b: W.n1984,
      context: {
        routeName: '全体主義',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '全体主義',
        score: [3, 4, 5, 5],
        headline: '人を丸ごと呑み込む\n国家のしくみ。',
        slug: 'hannah-arendt--nineteen-eighty-four',
        relation: 'ハンナ・アーレント『全体主義の起原』── 全体主義 ── ジョージ・オーウェル『1984年』',
        leftStation: 'ハンナ・アーレント',
        rightStation: '1984年',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>オーウェルの『1984年』は、全体主義を風刺した小説として1949年に刊行された。アーレントの『全体主義の起原』は、その2年後の1951年に出た。どちらも第二次世界大戦のあとの書物である。</p><p>アーレントは、ナチズムとスターリニズムを歴史と政治の言葉で分析した。孤独を全体主義的支配の前提条件とし、イデオロギーとテロルによる新しい統治の形としてとらえた。オーウェルは、共産主義やファシズムに見られる歪みを、物語の言葉で描いた。</p><p>分析と物語。同じ時代の二つの書物は、全体主義という同じ主題を、別々の方法で扱っている。</p>'
      }
    },

    {
      id: 'seed-buckminster-fuller--spaceship-earth',
      createdAt: '2026-09-14T01:50:00.000Z',
      updatedAt: '2026-09-14T01:50:00.000Z',
      a: W.fuller,
      b: W.spaceship,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        headline: '地球には、\n操縦マニュアルがない。',
        slug: 'buckminster-fuller--spaceship-earth',
        relation: 'バックミンスター・フラー ──『宇宙船地球号 操縦マニュアル』',
        leftStation: 'バックミンスター・フラー',
        rightStation: '宇宙船地球号',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>「宇宙船地球号」を広めた一冊。</strong></p><p>フラーは1969年、『宇宙船地球号 操縦マニュアル』で、地球を限られた資源で航行する船にたとえ、この船には操縦の説明書が付いていないと指摘した。そして、人類は細分化された専門の知ではなく、全体を見渡す知でその船を操縦すべきだと説いた。</p><p>ジオデシック・ドームで知られ、「より少ないもので、より多くを」を唱えたフラー。その影響は、1968年に創刊された『ホール・アース・カタログ』にも及んでいる。創刊号には、フラーの洞察がこのカタログを始動させたと記されている。</p>'
      }
    },

    {
      id: 'seed-buckminster-fuller--think-different',
      createdAt: '2026-09-14T01:40:00.000Z',
      updatedAt: '2026-09-14T01:40:00.000Z',
      a: W.fuller,
      b: W.think,
      context: {
        routeName: 'クレイジーな人たち',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「クレイジーな人たち」',
        score: [4, 4, 4, 4],
        headline: '世界を変えられると\n本気で信じる一人。',
        slug: 'buckminster-fuller--think-different',
        relation: 'バックミンスター・フラー ── 広告に登場 ── アップル「Think Different」',
        leftStation: 'バックミンスター・フラー',
        rightStation: 'Think Different',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>広告に登場した一人。</strong></p><p>1997年のアップルの「Think Different」のテレビ広告（60秒版）には、アインシュタイン、キング牧師、ガンディー、ピカソらとともに、バックミンスター・フラーの姿が映る。</p><p>フラーの肩書きは、思想家、建築家、発明家、詩人など、ひとつに収まらない。広告は、自分が世界を変えられると本気で信じる人たちこそが、実際に世界を変えている、と語りかける。フラーは、その「クレイジーな人たち」の一人として登場する。</p>'
      }
    },

    {
      id: 'seed-the-outsider--colin-wilson',
      createdAt: '2026-09-14T01:30:00.000Z',
      updatedAt: '2026-09-14T01:30:00.000Z',
      a: W.outsider,
      b: W.wilson,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [1, 4, 4, 5],
        headline: '24歳の作家は、\n図書館で書いた。',
        slug: 'the-outsider--colin-wilson',
        relation: 'コリン・ウィルソン ──『アウトサイダー』',
        leftStation: 'アウトサイダー',
        rightStation: 'コリン・ウィルソン',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>無名の青年のデビュー作が、ベストセラーになった。</strong></p><p>コリン・ウィルソンは、定職を持たず、野宿をしながら大英博物館の閲覧室に通って『アウトサイダー』を書いた。1956年に出版されると、たちまち話題になった。</p><p>社会の中に居場所を見いだせない人間。カミュやドストエフスキー、ゴッホやニジンスキーの中にその姿を見いだしたこの本は、作者自身の姿でもあった。</p>'
      }
    },

    {
      id: 'seed-the-outsider--tanaka-isson',
      createdAt: '2026-09-14T01:20:00.000Z',
      updatedAt: '2026-09-14T01:20:00.000Z',
      a: W.outsider,
      b: W.isson,
      context: {
        routeName: '中央から離れて',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'アウトサイダー',
        score: [5, 4, 4, 4],
        headline: '画壇の外で、\n描き続けた画家。',
        slug: 'the-outsider--tanaka-isson',
        relation: 'コリン・ウィルソン『アウトサイダー』── アウトサイダー ── 田中一村',
        leftStation: 'アウトサイダー',
        rightStation: '田中一村',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>ウィルソンの『アウトサイダー』は、社会の中に居場所を見いだせず、それでも自分の見たものを表現しようとした人々をたどった。</p><p>田中一村は、中央の画壇に認められないまま50歳で奄美大島に渡り、大島紬の染色工として働きながら、亜熱帯の植物と鳥を描き続けた。その作品が広く知られたのは、亡くなったあとのことである。</p><p>一村の生き方は、ウィルソンが描いたアウトサイダーの、日本のひとつの姿のように見える。</p>'
      }
    },

    {
      id: 'seed-the-outsider--k-pax',
      createdAt: '2026-09-14T01:10:00.000Z',
      updatedAt: '2026-09-14T01:10:00.000Z',
      a: W.outsider,
      b: W.kpax,
      context: {
        routeName: '外から来た者',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '外から来た者',
        score: [4, 4, 3, 3],
        headline: '彼は、\n遠い星から来たと言う。',
        slug: 'the-outsider--k-pax',
        relation: 'コリン・ウィルソン『アウトサイダー』── 外から来た者 ──『光の旅人 K-PAX』',
        leftStation: 'アウトサイダー',
        rightStation: '光の旅人 K-PAX',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>『光の旅人 K-PAX』のプロートは、自分は K-PAX という星から来たと語り、精神科医のもとに送られる。けれども彼は、天体物理学者を戸惑わせるほどの知識を見せ、ほかの患者たちからは疑いなく信じられていく。</p><p>ウィルソンの『アウトサイダー』が論じるのは、社会からの疎外を感じ、絶望のなかにありながら、ときに訪れる明晰な瞬間に、物事に意味があると感じる人びとである。</p><p>プロートを、外から来た者のまなざしで内側の人間の生き方を照らす存在として読むと、ウィルソンが論じたアウトサイダーの姿と重なって見える。映画の原作はジーン・ブリュワーの小説で、ウィルソンの評論との直接のつながりを示す資料は見当たらない。</p>'
      }
    },

    {
      id: 'seed-yasuhiko-yoshikazu--gundam-the-origin',
      createdAt: '2026-09-14T01:00:00.000Z',
      updatedAt: '2026-09-14T01:00:00.000Z',
      a: W.yasuhiko,
      b: W.origin,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [2, 5, 4, 5],
        headline: 'ガンダムを、\n自分の手で描き直す。',
        slug: 'yasuhiko-yoshikazu--gundam-the-origin',
        relation: '安彦良和 ──『機動戦士ガンダム THE ORIGIN』',
        leftStation: '安彦良和',
        rightStation: 'ガンダム THE ORIGIN',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>アニメ版の作り手の一人が、その物語を漫画で描き直した。</strong></p><p>安彦良和は、1979年のテレビアニメ『機動戦士ガンダム』でキャラクターデザインと作画監督をつとめた。</p><p>2001年から2011年まで雑誌『ガンダムエース』に連載された『機動戦士ガンダム THE ORIGIN』は、安彦自身が描き直したガンダムの物語で、アニメではほとんど描かれなかったシャアとセイラの過去も描かれている。</p>'
      }
    },

    {
      id: 'seed-yasuhiko-yoshikazu--niji-iro-no-trotsky',
      createdAt: '2026-09-14T00:50:00.000Z',
      updatedAt: '2026-09-14T00:50:00.000Z',
      a: W.yasuhiko,
      b: W.trotsky,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作者',
        score: [2, 4, 4, 5],
        headline: '満州の大学に、\n青年が送り込まれる。',
        slug: 'yasuhiko-yoshikazu--niji-iro-no-trotsky',
        relation: '安彦良和 ──『虹色のトロツキー』',
        leftStation: '安彦良和',
        rightStation: '虹色のトロツキー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>ガンダムの作り手が描いた、満州の歴史。</strong></p><p>『虹色のトロツキー』は、1938年の満州を舞台に、日本人とモンゴル人の血を引く青年ウムボルトが、建国大学に送り込まれ、トロツキーを満州に招くという謀略に巻き込まれていく物語である。</p><p>石原莞爾ら実在の人物が登場し、ノモンハン事件へと向かう歴史を背景にしている。安彦良和は、アニメーターから漫画家に転じたあと、『王道の狗』『天の血脈』など、歴史を題材にした作品を数多く手がけている。</p>'
      }
    },

    {
      id: 'seed-niji-iro-no-trotsky--historie',
      createdAt: '2026-09-14T00:40:00.000Z',
      updatedAt: '2026-09-14T00:40:00.000Z',
      a: W.trotsky,
      b: W.historie,
      context: {
        routeName: '二つの民族のあいだで',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '二つの出自',
        score: [4, 4, 5, 5],
        headline: 'どちらの民族にも、\n属しきれない主人公。',
        slug: 'niji-iro-no-trotsky--historie',
        relation: '安彦良和『虹色のトロツキー』── 二つの出自 ── 岩明均『ヒストリエ』',
        leftStation: '虹色のトロツキー',
        rightStation: 'ヒストリエ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>意味の上での近さから結ばれた区間。</strong></p><p>『虹色のトロツキー』のウムボルトは、日本人の父とモンゴル人の母のあいだに生まれた。混血ゆえの曖昧なアイデンティティを抱え、満州で周囲とぶつかり合いながら、自分が何者かを求めていく。</p><p>『ヒストリエ』のエウメネスは、作中ではスキタイ人の子として生まれながら、ギリシア人として育てられ、その出自が周囲に暴かれたとき、居場所を失う。</p><p>歴史の大きなうねりの中で、二つの民族のあいだに立つ若者。時代も場所も違う二つの歴史漫画が、似た主人公像を持っている。</p>'
      }
    },

    {
      id: 'seed-sobagome-jiru--grechka',
      createdAt: '2026-09-14T00:30:00.000Z',
      updatedAt: '2026-09-14T00:30:00.000Z',
      a: W.sobagome,
      b: W.grechka,
      context: {
        routeName: 'そばの実',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'そばの実',
        score: [5, 4, 4, 4],
        headline: '麺にしないそばを、\n祖谷もロシアも食べる。',
        slug: 'sobagome-jiru--grechka',
        relation: '徳島県「そば米汁」── そばの実 ── ロシア「グレーチカ」',
        leftStation: 'そば米汁',
        rightStation: 'グレーチカ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ハブはそばの実。</strong></p><p>日本でそばといえば麺だが、徳島県の山深い祖谷地方では、そばの実を塩ゆでして乾かした「そば米」を、鶏肉や野菜と煮込んだ汁にして食べてきた。「そば米雑炊」の名でも知られ、農林水産省の「うちの郷土料理」も、祖谷地域でよく食べられる郷土料理として挙げている。</p><p>ロシアでは、そばの実は「グレーチカ」と呼ばれ、粥（カーシャ）にして食べられる。カーシャは、穀物や豆などを煮た粥の総称だ。「シチーとカーシャ、日々の糧」ということわざは、日本でいう飯と味噌汁にあたる組み合わせを表すという。</p><p>祖谷は高い山に囲まれ、米が育ちにくい土地だった。ヒエやムギとともにそばが育てられ、そばを主食とする文化が根づいたという。ロシアは、世界最大のそばの生産国でもある。遠く離れた二つの土地の料理が、同じ一粒でつながっている。</p>'
      }
    },

    /* ---- 前田先生の確認を受けて足した区間（ヌルンジ＝赤坂の韓国料理店）。先頭の iris--nurungji は 2026.10.27 iris--tsurunoyu（鶴の湯）に組み直した ---- */
    {
      id: 'seed-iris--tsurunoyu',
      createdAt: '2026-09-28T09:00:00.000Z',
      updatedAt: '2026-09-28T09:00:00.000Z',
      a: W.iris,
      b: W.tsurunoyu,
      context: {
        routeName: '画面の中の湯宿',
        label: 'CONTEXT',
        kind: '事実',
        hub: '秋田ロケ',
        score: [4, 4, 4, 3],
        headline: '主役二人の温泉デートは\n秋田の湯宿で撮られた。',
        slug: 'iris--tsurunoyu',
        relation: '韓国ドラマ『アイリス』── 秋田ロケ ── 乳頭温泉郷「鶴の湯」',
        leftStation: 'アイリス',
        rightStation: '鶴の湯',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>主人公二人の温泉デートは、秋田の湯宿・鶴の湯で撮られた。</strong></p><p>『アイリス』は、国家安全局の要員を主人公に、アクションと恋愛を描いた韓国ドラマ。2009年10月に韓国で放送が始まった。秋田ロケはその年の3月、県内の約20カ所で行われている。</p><p>2009年12月の記念パネル展（北秋田市商工会・仙北市商工会主催）には、田沢湖や乳頭温泉などのロケ写真43点が並んだ。鶴の湯については、秋田県観光連盟の「IRIS 秋田ロケ地を巡る旅マップ」が、二人の温泉デートの場面を撮った宿として載せていた。韓国の京郷新聞も2010年3月の旅行記で同じ場所を紹介し、入口にはロケ地を知らせる看板と、二人の場面のかまくらがあると記す。2013年の韓国の旅行記事も、乳頭温泉郷を入浴場面の撮影地としている。</p><p>鶴の湯は、寛永15年（1638年）に二代目秋田藩主・佐竹義隆が湯治に訪れたといわれる宿。茅葺き屋根の本陣は、そのとき警護の者が詰めた建物だという。京郷新聞の旅行記はもう一つ、温泉の場面で脱衣所の入口に使われたのが、田沢湖畔のたつこ像に近い公衆トイレだったとも書く。撮影のときは表示を外し、「鳥の湯」の看板だけを掛けたという。湯宿と湖が、ひとつの場面の中でつながっている。</p>'
      }
    },

    {
      id: 'seed-kanyoro--nurungji',
      createdAt: '2026-09-28T08:50:00.000Z',
      updatedAt: '2026-09-28T08:50:00.000Z',
      a: KANYO,
      b: W.nurungji,
      context: {
        routeName: '東京の中の隣国',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '東京にある隣国の食卓',
        score: [4, 3, 3, 4],
        headline: '神田の中国料理と、\n赤坂の韓国料理。',
        slug: 'kanyoro--nurungji',
        relation: '中国名菜『漢陽楼』（神田）── 隣国の食卓 ── 「ヌルンジ」（赤坂）',
        leftStation: '漢陽楼',
        rightStation: 'ヌルンジ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>東京には、隣の国の台所がいくつもある。</strong></p><p>神田の「漢陽楼」は、明治四十四年創業を掲げる中国料理店。中国からの留学生が集った店で、その中に若き周恩来もいたと伝えられている。</p><p>赤坂の「ヌルンジ」は韓国料理店。2019年1月に放送されたテレビ東京『出没！アド街ック天国』は、赤坂を「韓国料理密集地帯」として取り上げ、その一軒としてこの店を紹介した。店名と同じ「ヌルンジ」は、釜の底にできるおこげを指す韓国語である。</p><p>百年以上前、留学生たちは神田の漢陽楼に集った。故郷の味を出す店は、遠い国とこの街をつなぐ場所のひとつなのかもしれない。赤坂のヌルンジも、そんな場所のひとつとして読むことができる。</p>'
      }
    },

    /* ---- 125 タイトル版の区間（生成AIの初稿） ---- */
    {
      id: 'seed-think-different--uniqlock',
      createdAt: '2026-09-30T09:00:00.000Z',
      updatedAt: '2026-09-30T09:00:00.000Z',
      a: W.think,
      b: W.uniqlock,
      context: {
        routeName: '時代を刻んだ広告',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'ブランドの世界観',
        score: [4, 4, 4, 4],
        headline: '商品の説明をせず、\nブランドを語った。',
        slug: 'think-different--uniqlock',
        relation: 'アップル「Think Different」── ブランドの世界観 ── ユニクロ「UNIQLOCK」',
        leftStation: 'Think Different',
        rightStation: 'UNIQLOCK',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>商品の説明をせずに、世界観で記憶に残る。</strong></p><p>1997年のアップル「Think Different」の60秒版は、白黒の映像に、アインシュタインやガンディーら20世紀を象徴する17人の姿を並べた。人物のポートレートを使った印刷広告には、アップルの製品への言及がなかった。</p><p>2007年6月、ポロシャツのキャンペーンの一環として登場したユニクロ「UNIQLOCK」は、服の説明はせず、ユニクロの服を着たダンサーの踊りと音楽で時刻を刻み続けた。ブログに貼れる時計として世界各国に広まり、2008年にはカンヌ国際広告祭のチタニウム部門とサイバー部門でグランプリを受けた。</p><p>二つの広告に共通するのは、ブランドの世界観を発信しようとしたことだ。</p>'
      }
    },

    {
      id: 'seed-downfall--bruno-ganz',
      createdAt: '2026-09-30T08:50:00.000Z',
      updatedAt: '2026-09-30T08:50:00.000Z',
      a: W.downfall,
      b: W.ganz,
      context: {
        routeName: 'ヒトラーを演じた人',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '主演',
        score: [4, 4, 5, 4],
        headline: '天使を演じた俳優が、\n独裁者を演じた。',
        slug: 'downfall--bruno-ganz',
        relation: 'ブルーノ・ガンツ ── 主演 ── 『ヒトラー〜最期の12日間〜』',
        leftStation: 'ヒトラー 最期の12日間',
        rightStation: 'ブルーノ・ガンツ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>同じ俳優が、天使と独裁者を演じた。</strong></p><p>『ヒトラー〜最期の12日間〜』でヒトラーを演じたのは、スイス出身のブルーノ・ガンツ。怒鳴り、震え、ときに穏やかな老人にも見える姿は、それまでの「悪の記号」としてのヒトラー像を揺さぶった。</p><p>その17年前、ガンツは『ベルリン・天使の詩』で、人間を見守る天使ダミエルを演じていた。同じベルリンを舞台に、同じ俳優が、人を見つめる側と、人を滅ぼした側の両方を生きたことになる。</p>'
      }
    },

    {
      id: 'seed-bruno-ganz--wings-of-desire',
      createdAt: '2026-09-30T08:40:00.000Z',
      updatedAt: '2026-09-30T08:40:00.000Z',
      a: W.ganz,
      b: W.wings,
      context: {
        routeName: '天使ダミエル',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '出演',
        score: [4, 5, 5, 5],
        headline: '人の心の声を聞く天使は\nやがて人間になった。',
        slug: 'bruno-ganz--wings-of-desire',
        relation: 'ブルーノ・ガンツ ── 天使ダミエル ── 『ベルリン・天使の詩』',
        leftStation: 'ブルーノ・ガンツ',
        rightStation: 'ベルリン・天使の詩',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>永遠の命よりも、人間として生きることを選ぶ。</strong></p><p>『ベルリン・天使の詩』で、ブルーノ・ガンツは天使ダミエルを演じ、この役で好意的な評価を受けた。ダミエルは、ベルリンの人々の心の声に耳を澄ませながら、人間に直接かかわることはできない存在だ。</p><p>サーカスの空中ブランコ乗りマリオンに恋したダミエルは、永遠の命を捨てて人間になる。天使たちの視界はモノクロの映像で描かれ、ダミエルが人間に近づくにつれて、映像は色を帯びていく。人間になった彼は、食べ物を味わい、コーヒーを飲む。</p>'
      }
    },

    {
      id: 'seed-anthony-hopkins--the-bunker',
      createdAt: '2026-10-22T09:40:00.000Z',
      updatedAt: '2026-10-22T09:40:00.000Z',
      a: W.hopkins,
      b: W.bunker,
      context: {
        routeName: 'ヒトラーとレクター',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'ヒトラー役',
        score: [5, 3, 4, 4],
        headline: 'レクター博士も、\nヒトラーを演じていた。',
        slug: 'anthony-hopkins--the-bunker',
        relation: 'アンソニー・ホプキンス ── ヒトラー役 ── 『ザ・バンカー』（1981）',
        leftStation: 'アンソニー・ホプキンス',
        rightStation: 'ザ・バンカー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>エミー賞を受けたヒトラー役。</strong></p><p>1981年、アメリカの CBS が放送したテレビ映画『ザ・バンカー』で、アンソニー・ホプキンスはヒトラーを演じた。ベルリンの総統地下壕で過ごした最後の日々を、ジャーナリストのジェームズ・P・オドネルの著書をもとに描いた作品だ。</p><p>ホプキンスはこの役で、エミー賞の主演男優賞を受けている。</p><p>その十年後の1991年、彼は『羊たちの沈黙』でハンニバル・レクターを演じ、翌年アカデミー主演男優賞を受ける。独裁者と、檻の中の精神科医。閉ざされた空間にいる人物を、二度演じたことになる。</p>'
      }
    },

    {
      id: 'seed-the-bunker--downfall',
      createdAt: '2026-10-22T09:30:00.000Z',
      updatedAt: '2026-10-22T09:30:00.000Z',
      a: W.bunker,
      b: W.downfall,
      context: {
        routeName: '同じ地下壕',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '総統地下壕',
        score: [4, 3, 4, 5],
        headline: '地下壕の最後の日々を、\n二本の映画が描いた。',
        slug: 'the-bunker--downfall',
        relation: '『ザ・バンカー』（1981）── 総統地下壕 ── 『ヒトラー〜最期の12日間〜』（2004）',
        leftStation: 'ザ・バンカー',
        rightStation: 'ヒトラー 最期の12日間',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>同じ地下壕のヒトラーを、二人の俳優が演じている。</strong></p><p>『ザ・バンカー』（1981）と『ヒトラー〜最期の12日間〜』（2004）は、どちらもベルリン陥落直前の総統地下壕を舞台に、ヒトラーの最後の日々を描いている。</p><p>前者でヒトラーを演じたのはアンソニー・ホプキンス、後者はブルーノ・ガンツ。アメリカのテレビ映画と、ドイツの劇場映画。同じ地下の閉ざされた空間を、二十三年をへだてて、ちがう国の作り手が、それぞれ別の資料をもとに描いた。</p>'
      }
    },

    {
      id: 'seed-the-silence-of-the-lambs--jonathan-demme',
      createdAt: '2026-09-30T08:20:00.000Z',
      updatedAt: '2026-09-30T08:20:00.000Z',
      a: W.lambs,
      b: W.demme,
      context: {
        routeName: '監督と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [3, 4, 5, 4],
        headline: 'ライブ映画の監督が、\nサスペンスを撮った。',
        slug: 'the-silence-of-the-lambs--jonathan-demme',
        relation: 'ジョナサン・デミ ── 監督 ── 『羊たちの沈黙』',
        leftStation: '羊たちの沈黙',
        rightStation: 'ジョナサン・デミ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>音楽を愛した監督が、沈黙を撮った。</strong></p><p>ジョナサン・デミは、トーキング・ヘッズのライブ映画『ストップ・メイキング・センス』で知られた監督だった。</p><p>その彼が撮った『羊たちの沈黙』は、アカデミー賞の作品・監督・主演男優・主演女優・脚色の主要5部門を独占した。俳優の顔を正面から捉えるカメラが、観客を登場人物と一対一で向き合わせる。</p>'
      }
    },

    {
      id: 'seed-the-silence-of-the-lambs--anthony-hopkins',
      createdAt: '2026-09-30T08:10:00.000Z',
      updatedAt: '2026-09-30T08:10:00.000Z',
      a: W.lambs,
      b: W.hopkins,
      context: {
        routeName: 'レクター博士',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'ハンニバル・レクター',
        score: [3, 4, 5, 5],
        headline: '16分ほどの出演で、\n主演男優賞をとった。',
        slug: 'the-silence-of-the-lambs--anthony-hopkins',
        relation: 'アンソニー・ホプキンス ── ハンニバル・レクター ── 『羊たちの沈黙』',
        leftStation: '羊たちの沈黙',
        rightStation: 'アンソニー・ホプキンス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>出番の短さは、役の評価を妨げなかった。</strong></p><p>ギネス世界記録によると、アンソニー・ホプキンスが演じたハンニバル・レクターが画面に登場する時間は、16分あまり。それでも彼はアカデミー主演男優賞を受け、主演男優賞の受賞者のなかで最も出演時間が短い例として記録されている。</p><p>ホプキンスは、2021年の英国版『GQ』のインタビューで、監督のジョナサン・デミに演じ方を聞かれ、「ほとんど動かない人物だと思う」と答えたと振り返っている。収監中の身でありながら、レクターは見返りを求め、会話の主導権を握る。その静けさが、短い出演時間を濃くしているとも言える。</p>'
      }
    },

    {
      id: 'seed-the-silence-of-the-lambs--jodie-foster',
      createdAt: '2026-09-30T08:00:00.000Z',
      updatedAt: '2026-09-30T08:00:00.000Z',
      a: W.lambs,
      b: W.foster,
      context: {
        routeName: 'クラリス・スターリング',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '主演',
        score: [3, 4, 5, 5],
        headline: '怪物と向き合ったのは、\n一人の訓練生だった。',
        slug: 'the-silence-of-the-lambs--jodie-foster',
        relation: 'ジョディ・フォスター ── クラリス・スターリング ── 『羊たちの沈黙』',
        leftStation: '羊たちの沈黙',
        rightStation: 'ジョディ・フォスター',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>恐怖の物語の中心にいるのは、若い女性の勇気だ。</strong></p><p>ジョディ・フォスターは、FBI訓練生クラリス・スターリングを演じ、二度目のアカデミー主演女優賞を受けた。最初の受賞は『告発の行方』による第61回（1989年）、二度目がこの作品の第64回（1992年）である。</p><p>男性が多い周囲のなかで、少数派の女性であるクラリスは、レクターと取引し、自分の過去を差し出して助言を得る。その役を演じたフォスターの演技は批評家から広く称賛され、作品は作品賞・監督賞・主演男優賞・主演女優賞・脚色賞の5部門を制した。</p>'
      }
    },

    {
      id: 'seed-wings-of-desire--wim-wenders',
      createdAt: '2026-09-30T07:50:00.000Z',
      updatedAt: '2026-09-30T07:50:00.000Z',
      a: W.wings,
      b: W.wenders,
      context: {
        routeName: '監督と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [3, 4, 5, 5],
        headline: '壁のあった街を、\n天使の目で撮った。',
        slug: 'wings-of-desire--wim-wenders',
        relation: 'ヴィム・ヴェンダース ── 監督 ── 『ベルリン・天使の詩』',
        leftStation: 'ベルリン・天使の詩',
        rightStation: 'ヴィム・ヴェンダース',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>街を見守る天使のまなざしは、監督のまなざしとも重なって見える。</strong></p><p>ヴィム・ヴェンダースは、アメリカで『パリ、テキサス』を撮ったあと、故国ドイツに戻って『ベルリン・天使の詩』を撮った。8年間のアメリカ滞在を経た「帰郷」の作品で、舞台は壁で東西に分かれていた時代のベルリンだ。</p><p>天使のまなざしの世界はモノクロで描かれ、天使ダミエルが人間になると、世界は色を帯びはじめる。人間になった彼が知るのは、人生の小さな楽しみだ。</p><p>のちに東京で撮る『PERFECT DAYS』（2023）の主人公は、トイレの清掃員として質素に暮らす男だ。ヴェンダースは、『ベルリン・天使の詩』でもすでに、ありふれた日常の輝きを見つめていた、とも言える。</p>'
      }
    },

    {
      id: 'seed-wings-of-desire--peter-falk',
      createdAt: '2026-09-30T07:40:00.000Z',
      updatedAt: '2026-09-30T07:40:00.000Z',
      a: W.wings,
      b: W.falk,
      context: {
        routeName: '本人役の元天使',
        label: 'CONTEXT',
        kind: '事実',
        hub: '本人役',
        score: [5, 5, 4, 5],
        headline: 'コロンボ役の俳優は、\n劇中では元天使だった。',
        slug: 'wings-of-desire--peter-falk',
        relation: 'ピーター・フォーク ── 本人役 ── 『ベルリン・天使の詩』',
        leftStation: 'ベルリン・天使の詩',
        rightStation: 'ピーター・フォーク',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>映画の中のピーター・フォークは、ピーター・フォーク自身が演じる、半ば虚構の「ピーター・フォーク」だ。</strong></p><p>『ベルリン・天使の詩』に、『刑事コロンボ』で知られるピーター・フォークが本人役で登場する。映画の撮影でベルリンを訪れている俳優という設定だ。</p><p>ところが物語が進むと、彼もかつては天使で、人間になることを選んだのだとわかる。姿の見えない天使ダミエルの気配を感じ取り、人間の暮らしの楽しみを語りかけるフォークは、映画に温かさをもたらす存在と評される。</p>'
      }
    },

    {
      id: 'seed-wings-of-desire--peter-handke',
      createdAt: '2026-09-30T07:30:00.000Z',
      updatedAt: '2026-09-30T07:30:00.000Z',
      a: W.wings,
      b: W.handke,
      context: {
        routeName: '天使の言葉',
        label: 'CONTEXT',
        kind: '事実',
        hub: '脚本',
        score: [4, 4, 5, 5],
        headline: '劇中の詩を書いたのは\nのちのノーベル賞作家。',
        slug: 'wings-of-desire--peter-handke',
        relation: 'ペーター・ハントケ ── 脚本 ── 『ベルリン・天使の詩』',
        leftStation: 'ベルリン・天使の詩',
        rightStation: 'ペーター・ハントケ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>映画の詩は、作家の手で書かれた。</strong></p><p>『ベルリン・天使の詩』の脚本には、オーストリアの作家ペーター・ハントケが加わった。映画のなかで繰り返される「子どもが子どもだったころ」という詩も、ハントケの言葉だ。</p><p>ハントケは2019年にノーベル文学賞を受ける。映画の天使たちが語る言葉は、文学の言葉でもあった。</p>'
      }
    },

    {
      id: 'seed-peter-handke--nobel-literature-laureates',
      createdAt: '2026-09-30T07:20:00.000Z',
      updatedAt: '2026-09-30T07:20:00.000Z',
      a: W.handke,
      b: W.nobel,
      context: {
        routeName: '2019年の受賞',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2019年',
        score: [3, 3, 4, 4],
        headline: '『天使の詩』の脚本家が\nノーベル文学賞を得た。',
        slug: 'peter-handke--nobel-literature-laureates',
        relation: 'ペーター・ハントケ ── 2019年 ── ノーベル文学賞',
        leftStation: 'ペーター・ハントケ',
        rightStation: 'ノーベル文学賞',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>映画の脚本家の一人は、小説家であり劇作家でもある。</strong></p><p>ペーター・ハントケはオーストリアの作家で、『ベルリン・天使の詩』ではヴィム・ヴェンダースらとともに脚本に名を連ねている。デビュー小説『Die Hornissen』（1966）や、俳優が観客を罵る劇『観客罵倒』で、早くから文壇に名を刻んだ。</p><p>2019年、ハントケはノーベル文学賞を受けた。授賞理由は、「言語的な独創性によって、人間の経験の周縁と特殊性を探究した、影響力のある作品」である。</p><p>授賞には批判もあった。ハントケの政治的な発言をめぐり、ボスニアやコソボで反発の声が上がり、アルバニアやトルコを含む複数の国が授賞式のボイコットや欠席を表明した。スウェーデン・アカデミー側は、授賞を擁護した。</p>'
      }
    },

    {
      id: 'seed-t-s-eliot--nobel-literature-laureates',
      createdAt: '2026-09-30T07:10:00.000Z',
      updatedAt: '2026-09-30T07:10:00.000Z',
      a: W.eliot,
      b: W.nobel,
      context: {
        routeName: '1948年の受賞',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1948年',
        score: [3, 3, 4, 4],
        headline: '『荒地』の詩人は、\n1948年に受賞した。',
        slug: 't-s-eliot--nobel-literature-laureates',
        relation: 'T・S・エリオット ── 1948年 ── ノーベル文学賞',
        leftStation: 'T・S・エリオット',
        rightStation: 'ノーベル文学賞',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>現代の詩の形を変えた詩人が、世界に認められた。</strong></p><p>T・S・エリオットは1948年にノーベル文学賞を受けた。授賞理由は、「現代詩への卓越した先駆的貢献」だった。アメリカに生まれ、1927年に英国に帰化した詩人である。</p><p>『荒地』（1922）では、近代文明の不毛と無力を、モザイクのような技法で描いた。『うつろな人々』（1925）も、英語で書かれた詩のなかでよく知られた作品のひとつだ。授賞時に書かれた紹介文は、エリオットの詩は難解だが、現代の詩の言葉への影響は計り知れないと記している。</p>'
      }
    },

    {
      id: 'seed-the-grapes-of-wrath--nobel-literature-laureates',
      createdAt: '2026-09-30T07:00:00.000Z',
      updatedAt: '2026-09-30T07:00:00.000Z',
      a: W.grapes,
      b: W.nobel,
      context: {
        routeName: '1962年の受賞',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ジョン・スタインベック',
        score: [3, 3, 4, 4],
        headline: '砂嵐の時代を描く作家は\nノーベル文学賞を得た。',
        slug: 'the-grapes-of-wrath--nobel-literature-laureates',
        relation: 'ジョン・スタインベック『怒りの葡萄』── 作者 ── ノーベル文学賞（1962）',
        leftStation: '怒りの葡萄',
        rightStation: 'ノーベル文学賞',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>土地を追われた人々の物語は、授賞式で、作者の名と最も強く結びつく大作と紹介された。</strong></p><p>『怒りの葡萄』は、干ばつと砂嵐、そして差し押さえで土地を追われ、オクラホマからカリフォルニアへ向かう一家を描いた。出版は1939年。</p><p>作者ジョン・スタインベックは、その23年後の1962年にノーベル文学賞を受けた。授賞は特定の一作ではなく、作品全体に対するものだった。理由は、「共感に満ちたユーモアと鋭い社会観察を併せもつ、写実的で想像力に富んだ作品」である。社会の底辺で生きる人々への共感は、スタインベックの作品を特徴づけている。</p>'
      }
    },

    {
      id: 'seed-elmer-gantry--nobel-literature-laureates',
      createdAt: '2026-09-30T06:50:00.000Z',
      updatedAt: '2026-09-30T06:50:00.000Z',
      a: W.elmer,
      b: W.nobel,
      context: {
        routeName: '1930年の受賞',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'シンクレア・ルイス',
        score: [4, 3, 4, 4],
        headline: '伝道者を皮肉る作家は、\nアメリカ初の受賞者。',
        slug: 'elmer-gantry--nobel-literature-laureates',
        relation: 'シンクレア・ルイス（原作）── 1930年 ── ノーベル文学賞',
        leftStation: 'エルマー・ガントリー',
        rightStation: 'ノーベル文学賞',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>原作の小説家は、アメリカで最初のノーベル文学賞作家だった。</strong></p><p>映画「エルマー・ガントリー」の原作は、シンクレア・ルイスの同名小説（1927）。宗教を商売にする伝道者の姿を皮肉に描いた。</p><p>ルイスは1930年、アメリカの作家として初めてノーベル文学賞を受けた。アメリカ社会の俗物根性を鋭く描いた作家である。</p>'
      }
    },

    {
      id: 'seed-cats--t-s-eliot',
      createdAt: '2026-09-30T06:40:00.000Z',
      updatedAt: '2026-09-30T06:40:00.000Z',
      a: W.cats,
      b: W.eliot,
      context: {
        routeName: '猫の詩集',
        label: 'CONTEXT',
        kind: '事実',
        hub: '原作の詩集',
        score: [5, 5, 4, 4],
        headline: '『荒地』の詩人が、\n猫の詩も書いていた。',
        slug: 'cats--t-s-eliot',
        relation: 'T・S・エリオットの詩集 ── 原作 ── ミュージカル『キャッツ』',
        leftStation: 'キャッツ',
        rightStation: 'T・S・エリオット',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>難解な詩で知られる詩人が、子どもたちへの手紙に猫の詩を書いた。</strong></p><p>ミュージカル『キャッツ』の原作は、T・S・エリオットの詩集『Old Possum’s Book of Practical Cats』（1939）。エリオットは1930年代、自分が名付け親を務めた子どもたちへの手紙に、この猫の詩を添えていた。ユーモラスな軽い詩を集めた一冊だ。</p><p>アンドリュー・ロイド・ウェバーはその詩に曲をつけ、1981年にロンドンで舞台にした。代表曲「メモリー」の歌詞は、演出家のトレヴァー・ナンが、エリオットの別の詩『Rhapsody on a Windy Night』に着想を得て書いたものだ。</p><p>『荒地』の詩人と、ロンドンで21年、ブロードウェイで18年も上演されたミュージカル。意外な二つは、エリオットという一人の詩人でつながっている。</p>'
      }
    },

    {
      id: 'seed-t-s-eliot--the-waste-land',
      createdAt: '2026-09-30T06:30:00.000Z',
      updatedAt: '2026-09-30T06:30:00.000Z',
      a: W.eliot,
      b: W.wasteland,
      context: {
        routeName: '詩人と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '代表作',
        score: [3, 4, 5, 5],
        headline: '四月は、\nいちばん残酷な月。',
        slug: 't-s-eliot--the-waste-land',
        relation: 'T・S・エリオット ── 代表作 ── 『荒地』',
        leftStation: 'T・S・エリオット',
        rightStation: '荒地',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>戦争のあとの荒れ果てた世界を、言葉の断片で描いた詩として読まれてきた。</strong></p><p>『荒地』は1922年に発表された。冒頭の一行は「四月はいちばん残酷な月」だ。ラテン語やギリシア語、ドイツ語、フランス語、サンスクリット語など、さまざまな言語の引用と酒場の会話が、切り替わりを示さないまま並べられる。</p><p>筋を追うよりも、崩れた文明の破片を拾い集めるように読む詩だと言える。断片を並べるこの手法は、20世紀の詩と文学に大きな影響を与えたとされる。</p>'
      }
    },

    {
      id: 'seed-ezra-pound--the-waste-land',
      createdAt: '2026-09-30T06:20:00.000Z',
      updatedAt: '2026-09-30T06:20:00.000Z',
      a: W.pound,
      b: W.wasteland,
      context: {
        routeName: '削った友人',
        label: 'CONTEXT',
        kind: '事実',
        hub: '草稿の編集',
        score: [5, 4, 4, 5],
        headline: '友人の赤ペンが、\n『荒地』を形にした。',
        slug: 'ezra-pound--the-waste-land',
        relation: 'エズラ・パウンド ── 草稿を削る ── 『荒地』',
        leftStation: 'エズラ・パウンド',
        rightStation: '荒地',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>『荒地』は、もっと長い詩だった。</strong></p><p>エリオットは『荒地』の草稿を、友人の詩人エズラ・パウンドに見せた。パウンドは大胆に手を入れ、詩はおよそ半分の長さになった。</p><p>1925年の再刊で、エリオットはこの詩をパウンドに捧げ、「より優れた匠」（il miglior fabbro）という献辞を添えた。ダンテ『神曲』煉獄篇に由来する言葉だ。一篇の詩の後ろには、もう一人の詩人の手がある。</p>'
      }
    },

    {
      id: 'seed-t-s-eliot--the-hollow-men',
      createdAt: '2026-09-30T06:10:00.000Z',
      updatedAt: '2026-09-30T06:10:00.000Z',
      a: W.eliot,
      b: W.hollow,
      context: {
        routeName: '詩人と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '詩',
        score: [3, 4, 4, 5],
        headline: '爆発ではなく、\nすすり泣きで。',
        slug: 't-s-eliot--the-hollow-men',
        relation: 'T・S・エリオット ── 詩 ── 『うつろな人々』',
        leftStation: 'T・S・エリオット',
        rightStation: 'うつろな人々',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>世界は派手には終わらない、とこの詩は言う。</strong></p><p>『うつろな人々』（1925）は、「わたしたちはうつろな人間」と始まり、「世界の終わりはこうだ、爆発ではなく、すすり泣きで」と結ばれる。</p><p>中身を失った人々の姿を描いたこの詩は、のちに映画『地獄の黙示録』（1979）や小説『Children of the Dust』（1985）でも引用された。</p>'
      }
    },

    {
      id: 'seed-the-hollow-men--apocalypse-now',
      createdAt: '2026-09-30T06:00:00.000Z',
      updatedAt: '2026-09-30T06:00:00.000Z',
      a: W.hollow,
      b: W.apocalypse,
      context: {
        routeName: 'カーツ大佐の朗読',
        label: 'CONTEXT',
        kind: '事実',
        hub: '引用',
        score: [5, 4, 5, 5],
        headline: 'ジャングルの奥で、\nカーツ大佐が詩を読む。',
        slug: 'the-hollow-men--apocalypse-now',
        relation: '『うつろな人々』── カーツ大佐の朗読 ── 『地獄の黙示録』',
        leftStation: 'うつろな人々',
        rightStation: '地獄の黙示録',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>映画の終盤、狂気の王国で詩が読まれる。</strong></p><p>『地獄の黙示録』のカーツ大佐（マーロン・ブランド）は、ジャングルの奥の王国で、エリオットの『うつろな人々』の一節を朗読する。戦争の果てにたどり着いた空虚を、コッポラは一篇の詩に託したとも読める。</p><p>エリオットとの接点は、朗読だけではない。カーツの手もとには、フレイザー『金枝篇』とウェストン『祭祀からロマンスへ』が置かれている。どちらもエリオットが『荒地』の典拠に挙げた本だ。</p>'
      }
    },

    {
      id: 'seed-the-hollow-men--heart-of-darkness',
      createdAt: '2026-09-30T05:50:00.000Z',
      updatedAt: '2026-09-30T05:50:00.000Z',
      a: W.hollow,
      b: W.hod,
      context: {
        routeName: '題辞',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「カーツ氏—死んだ」',
        score: [5, 4, 4, 5],
        headline: '詩の冒頭に、\n小説の一行がある。',
        slug: 'the-hollow-men--heart-of-darkness',
        relation: 'コンラッド『闇の奥』── 題辞 ── 『うつろな人々』',
        leftStation: 'うつろな人々',
        rightStation: '闇の奥',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>同じ「カーツ」が、小説から詩へ、そして映画へ渡っていく。</strong></p><p>エリオットは『うつろな人々』の冒頭に、「Mistah Kurtz—he dead（カーツの旦那—死んだよ）」という一行を掲げた。コンラッド『闇の奥』で、カーツの死を告げる言葉だ。</p><p>『闇の奥』は『地獄の黙示録』の下敷きになった小説でもある。小説、詩、映画が、カーツという一人の人物でつながっている。</p>'
      }
    },

    {
      id: 'seed-lorenzos-oil--adrenoleukodystrophy',
      createdAt: '2026-09-30T05:40:00.000Z',
      updatedAt: '2026-09-30T05:40:00.000Z',
      a: W.lorenzo,
      b: W.ald,
      context: {
        routeName: '実話の病',
        label: 'CONTEXT',
        kind: '事実',
        hub: '実話',
        score: [3, 5, 4, 4],
        headline: '息子を救う方法を、\n両親は自ら探した。',
        slug: 'lorenzos-oil--adrenoleukodystrophy',
        relation: '副腎白質ジストロフィー（ALD）── 実話 ── 映画「ロレンツォのオイル」',
        leftStation: 'ロレンツォのオイル',
        rightStation: 'ALD',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>医師ではない両親が、治療法を探しはじめた。</strong></p><p>映画「ロレンツォのオイル」は、息子ロレンツォが副腎白質ジストロフィー（ALD）と診断された、オドーネ夫妻の実話をもとにしている。</p><p>当時、有効な治療法はほとんどなかった。映画では、夫妻が医学図書館に通いつめて文献を読み込み、専門家に働きかけ、食事療法に使うオイルの開発にたどり着く姿が描かれる。</p><p>この映画は、病気そのものだけでなく、知ろうとし続けることの力を描いた作品とも言える。ただし、オイルはすでに発症した子どもの神経症状の進行を止められないとされ、効果についてはその後も議論が続いている。</p>'
      }
    },

    {
      id: 'seed-elmer-gantry--anti-intellectualism-in-american-life',
      createdAt: '2026-09-30T05:30:00.000Z',
      updatedAt: '2026-09-30T05:30:00.000Z',
      a: W.elmer,
      b: W.aibook,
      context: {
        routeName: '信仰復興運動',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '伝道者と大衆',
        score: [4, 3, 4, 5],
        headline: '熱狂させる伝道者を、\n映画も歴史書も描いた。',
        slug: 'elmer-gantry--anti-intellectualism-in-american-life',
        relation: '映画「エルマー・ガントリー」── 信仰復興運動 ── 『アメリカの反知性主義』',
        leftStation: 'エルマー・ガントリー',
        rightStation: 'アメリカの反知性主義',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>同じアメリカの風景を、物語と歴史書が描いている。</strong></p><p>映画「エルマー・ガントリー」（1960）の主人公は、巧みな弁舌で人々を熱狂させる信仰復興運動の伝道者だ。原作はシンクレア・ルイスの1927年の小説で、1920年代の福音伝道の世界を風刺している。映画は第33回アカデミー賞で、主演男優賞など3部門を受賞した。</p><p>ホーフスタッター『アメリカの反知性主義』（1963）には、福音主義の精神を扱う章と、福音主義と信仰復興運動の伝道者たちを扱う章がある。ホーフスタッターは、福音主義的なプロテスタンティズムの伝統を、アメリカで知性への不信が育った源流の一つとして論じている。そこでは、知的な厳密さより、霊的なものが重んじられたという。</p><p>映画が一人の男の物語として描いたものを、歴史書は社会全体の流れとしてたどった。二つは、同じ主題の近くに立つ作品として並べて読める。</p>'
      }
    },

    {
      id: 'seed-anti-intellectualism--anti-intellectualism-in-american-life',
      createdAt: '2026-09-30T05:20:00.000Z',
      updatedAt: '2026-09-30T05:20:00.000Z',
      a: W.antiintel,
      b: W.aibook,
      context: {
        routeName: '言葉と本',
        label: 'CONTEXT',
        kind: '事実',
        hub: '言葉を論じた本',
        score: [3, 4, 4, 5],
        headline: 'ひとつの言葉を、\n一冊の本が論じた。',
        slug: 'anti-intellectualism--anti-intellectualism-in-american-life',
        relation: '「反知性主義」── 言葉を論じた本 ── 『アメリカの反知性主義』',
        leftStation: '反知性主義',
        rightStation: 'アメリカの反知性主義',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>「反知性主義」という言葉を、そのまま題名に掲げた歴史書がある。</strong></p><p>「反知性主義」は、知性や知識人に対する反発や不信を表す言葉だ。</p><p>その歴史書が、リチャード・ホーフスタッター『アメリカの反知性主義』（1963）である。この言葉をテーマに、アメリカ社会の歴史を一冊で論じ、ピュリッツァー賞を受けた。ホーフスタッターは、反知性主義を知的生活への憤りと言い表している。</p><p>日本では2015年に、論壇などでこの言葉が盛んに使われ、一種の流行語になった。ただ、単に知性のない者を批判する言葉として使われることも多いとされる。この言葉がもともとどんな議論のなかで語られていたのか。それを確かめる手がかりの一つが、この本である。</p>'
      }
    },

    {
      id: 'seed-anti-intellectualism-in-american-life--richard-hofstadter',
      createdAt: '2026-09-30T05:10:00.000Z',
      updatedAt: '2026-09-30T05:10:00.000Z',
      a: W.aibook,
      b: W.hofstadter,
      context: {
        routeName: '著者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '著者',
        score: [3, 3, 4, 5],
        headline: 'ピュリッツァー賞を\n二度受けた歴史家。',
        slug: 'anti-intellectualism-in-american-life--richard-hofstadter',
        relation: 'リチャード・ホーフスタッター ── 著者 ── 『アメリカの反知性主義』',
        leftStation: 'アメリカの反知性主義',
        rightStation: 'ホーフスタッター',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>歴史家は、自分の国に根づく知性への不信を、歴史をさかのぼって論じた。</strong></p><p>リチャード・ホーフスタッターはコロンビア大学の歴史家。『改革の時代』と『アメリカの反知性主義』で、二度ピュリッツァー賞を受けた。</p><p>ホーフスタッターによれば、「反知性主義」という言葉が急に使われはじめたのは1950年代。背景には、マッカーシズムと1952年の大統領選挙があった。1963年の『アメリカの反知性主義』で彼は、ニューイングランドの成立からのアメリカ史をたどり、この言葉が登場する前から反知性主義はアメリカにあったと論じた。</p>'
      }
    },

    {
      id: 'seed-crime-and-punishment--fyodor-dostoevsky',
      createdAt: '2026-09-30T05:00:00.000Z',
      updatedAt: '2026-09-30T05:00:00.000Z',
      a: W.crime,
      b: W.dost,
      context: {
        routeName: '作家と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '代表作',
        score: [3, 4, 5, 5],
        headline: '理屈で殺した青年を、\n罪の意識が追いつめる。',
        slug: 'crime-and-punishment--fyodor-dostoevsky',
        relation: 'ドストエフスキー ── 代表作 ── 『罪と罰』',
        leftStation: '罪と罰',
        rightStation: 'ドストエフスキー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>罪は、法よりも先に心を裁く。</strong></p><p>ドストエフスキーの代表作の一つ『罪と罰』は、1866年に雑誌『ロシア報知』に連載された。主人公ラスコーリニコフは、非凡な人間には法を踏み越える権利があるという自分の理屈で老婆を殺す。</p><p>しかし罪の意識は、予審判事ポルフィーリーの追及より先に、彼を追いつめていく。ドストエフスキーは、熱に浮かされたような心の揺れを描いた。ポルフィーリーとの三度の論戦は、推理小説の対決のようにも読める。</p>'
      }
    },

    {
      id: 'seed-the-outsider--fyodor-dostoevsky',
      createdAt: '2026-09-30T04:50:00.000Z',
      updatedAt: '2026-09-30T04:50:00.000Z',
      a: W.outsider,
      b: W.dost,
      context: {
        routeName: 'アウトサイダーの系譜',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'アウトサイダー',
        score: [4, 3, 4, 5],
        headline: '着想の日の回想に、\nラスコーリニコフの名。',
        slug: 'the-outsider--fyodor-dostoevsky',
        relation: 'コリン・ウィルソン『アウトサイダー』── 論じた作家 ── ドストエフスキー',
        leftStation: 'アウトサイダー',
        rightStation: 'ドストエフスキー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>『アウトサイダー』の着想は、ラスコーリニコフに自分を重ねた日に生まれた。</strong></p><p>コリン・ウィルソンの『アウトサイダー』（1956）は、社会の外側に立つ作家や芸術家、思想家たちを論じた本だ。そのなかで、ドストエフスキーも取り上げられている。</p><p>ウィルソン自身の回想によれば、1954年のクリスマス、彼は一人きりの部屋で日記を書きはじめた。社会から完全に切り離された自分は、好きな小説の登場人物たちと同じ立場にいる。ドストエフスキーのラスコーリニコフ、リルケ『マルテの手記』のマルテ、ハムスン『飢え』の若い作家。それを書き進めるうちに、これは一冊の本になると気づいた。日記の後ろのページの冒頭には、「文学におけるアウトサイダー」という本のためのノートと書きつけた。</p><p>『罪と罰』のラスコーリニコフは、非凡な人間には法を踏み越える権利があると考えて老婆を殺し、やがて社会から切り離されていく。ウィルソンが自分の姿を重ねたのは、そうして孤立していく青年だったとも読める。</p>'
      }
    },

    {
      id: 'seed-titanic-1997--rms-titanic',
      createdAt: '2026-11-28T09:00:00.000Z',
      updatedAt: '2026-11-28T09:00:00.000Z',
      a: W.lTitanicFilm,
      b: W.lTitanic,
      context: {
        routeName: '本物の船を撮る',
        label: 'CONTEXT',
        kind: '事実',
        hub: '海底の船体',
        score: [3, 4, 4, 4],
        headline: '冒頭の沈没船は、\n海の底で撮った。',
        slug: 'titanic-1997--rms-titanic',
        relation: 'ジェームズ・キャメロン『タイタニック』 ── 海底の船体 ── タイタニック号',
        leftStation: 'タイタニック（1997）',
        rightStation: 'タイタニック号',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>映画『タイタニック』の冒頭に映る沈没船は、セットではなく、北大西洋の海底に眠る本物の船体である。</strong></p>' +
          '<p>タイタニック号は1912年4月、処女航海の途中で氷山に衝突して沈んだ。船体は長く行方が分からず、1985年に海底で見つかった。</p>' +
          '<p>ジェームズ・キャメロン監督は撮影に入る前から、潜水艇で船体まで何度も潜った。1995年、撮影班は沈没船を12回にわたって撮影している。映画は、海底の船内を探る現代の場面から始まり、生き残った老女の語りで1912年へさかのぼっていく。</p>' +
          '<p>完成した映画は1997年に公開された。撮影所で組んだ船と、海の底の船体。二つのタイタニック号が、一本の映画の中でつながっている。</p>'
      }
    },

    {
      id: 'seed-rms-titanic--encyclopedia-titanica',
      createdAt: '2026-11-28T08:59:00.000Z',
      updatedAt: '2026-11-28T08:59:00.000Z',
      a: W.lTitanic,
      b: W.lEt,
      context: {
        routeName: '全員にページを',
        label: 'CONTEXT',
        kind: '事実',
        hub: '乗客名簿',
        score: [3, 3, 4, 3],
        headline: '乗っていた全員に、\n一人一ページ。',
        slug: 'rms-titanic--encyclopedia-titanica',
        relation: 'タイタニック号 ── 乗客名簿 ── エンサイクロペディア・タイタニカ',
        leftStation: 'タイタニック号',
        rightStation: 'タイタニカ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>タイタニック号に乗っていた乗客と乗員の一人ひとりに、それぞれのページを設けたウェブサイトがある。</strong></p>' +
          '<p>1912年4月10日、タイタニック号はサウサンプトンを出てニューヨークへ向かった。4月15日未明に沈み、1,500人以上が亡くなった。</p>' +
          '<p>エンサイクロペディア・タイタニカは、フィリップ・ハインドがつくり、1996年9月1日に公開した。乗客と乗員の伝記、甲板の図面、歴史家や愛好家が寄せた記事を集めている。乗客と乗員にはそれぞれ独立したページがあり、名前から一人の人生へたどっていける。</p>' +
          '<p>訪問は2024年までに200万回を超えた。船の名前だけで語られがちな事故を、乗っていた人の数だけの物語として読み直す場所になっている。</p>'
      }
    },

    {
      id: 'seed-encyclopedia-titanica--hosono-masabumi',
      createdAt: '2026-11-28T08:58:00.000Z',
      updatedAt: '2026-11-28T08:58:00.000Z',
      a: W.lEt,
      b: W.lMasabumi,
      context: {
        routeName: '二等船室の日本人',
        label: 'CONTEXT',
        kind: '事実',
        hub: '10号ボート',
        score: [4, 4, 4, 4],
        headline: '名簿のなかに、\n日本人が一人。',
        slug: 'encyclopedia-titanica--hosono-masabumi',
        relation: 'エンサイクロペディア・タイタニカ ── 10号ボート ── 細野正文',
        leftStation: 'タイタニカ',
        rightStation: '細野正文',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>エンサイクロペディア・タイタニカの乗客名簿をたどると、一人の日本人に行き当たる。鉄道院の官吏、細野正文である。</strong></p>' +
          '<p>細野は1912年、ロシアの鉄道を視察した帰りだった。ロンドンからサウサンプトンへ出て、二等船室の客としてタイタニック号に乗った。沈没の夜、10号ボートに乗り込み、救助船カルパチア号に助けられた。</p>' +
          '<p>生還ののち、細野は日本で、男が助かったことを責められた。生存者の手記には、10号ボートの「密航者」として書かれた記録もある。</p>' +
          '<p>サイトには2003年、研究者マーガレット・メールの論考「The Last of the Last」が載った。名簿の一行は、こうして一人の生涯の記録へとつながっている。</p>'
      }
    },

    {
      id: 'seed-hosono-masabumi--hosono-haruomi',
      createdAt: '2026-11-28T08:57:00.000Z',
      updatedAt: '2026-11-28T08:57:00.000Z',
      a: W.lMasabumi,
      b: W.lHaruomi,
      context: {
        routeName: '祖父の手紙',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'タイタニック号の便箋',
        score: [5, 5, 4, 4],
        headline: '祖父の便箋が、\n家の名を晴らした。',
        slug: 'hosono-masabumi--hosono-haruomi',
        relation: '細野正文 ── タイタニック号の便箋 ── 細野晴臣',
        leftStation: '細野正文',
        rightStation: '細野晴臣',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>音楽家・細野晴臣の祖父は、タイタニック号から生還した細野正文である。</strong></p>' +
          '<p>正文は出航の日から、船の便箋に英語で妻への手紙を書きはじめていた。救助されたカルパチア号の上では、同じ紙に日本語で、沈没の夜の出来事を書きとめている。</p>' +
          '<p>生還した正文は、男が助かったことを責められた。手紙は没後に公にされ、1990年代の終わり、映画『タイタニック』が話題になったころ、細野家は改めて報道機関に公開した。</p>' +
          '<p>そのとき晴臣は、名誉が回復されたと安堵を語ったと伝えられる。本人が書き残した記録が、80年以上たって家の名を晴らした。</p>'
      }
    },

    {
      id: 'seed-hosono-haruomi--yellow-magic-orchestra',
      createdAt: '2026-11-28T08:56:00.000Z',
      updatedAt: '2026-11-28T08:56:00.000Z',
      a: W.lHaruomi,
      b: W.lYmo,
      context: {
        routeName: 'ファイアークラッカー',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「ファイアークラッカー」',
        score: [3, 4, 4, 4],
        headline: '始まりは、\n一曲のカバー計画。',
        slug: 'hosono-haruomi--yellow-magic-orchestra',
        relation: '細野晴臣 ── 「ファイアークラッカー」 ── イエロー・マジック・オーケストラ',
        leftStation: '細野晴臣',
        rightStation: 'YMO',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>イエロー・マジック・オーケストラの出発点には、細野晴臣が温めていた一曲のカバーの構想があった。</strong></p>' +
          '<p>細野は、マーティン・デニーの「ファイアークラッカー」を新しい形で演奏する計画を考えていた。林立夫や佐藤博と組む案は実を結ばなかったが、この曲がYMO結成の直接のヒントになったことはよく知られている。</p>' +
          '<p>YMOは1978年2月、細野晴臣、坂本龍一、高橋幸宏の3人で結成された。デニーの曲は、のちに「Firecracker」としてYMOのアルバムに収められている。</p>' +
          '<p>南洋の異国趣味の音楽を、シンセサイザーとコンピューターで鳴らす。一曲のカバー案から始まった発想が、3人のバンドの形になった。</p>'
      }
    },

    {
      id: 'seed-hosono-haruomi--happy-end',
      createdAt: '2026-11-28T08:55:00.000Z',
      updatedAt: '2026-11-28T08:55:00.000Z',
      a: W.lHaruomi,
      b: W.lHappyend,
      context: {
        routeName: '日本語のロック',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '日本語ロック',
        score: [3, 4, 4, 4],
        headline: 'ロックを、\n日本語で歌った。',
        slug: 'hosono-haruomi--happy-end',
        relation: '細野晴臣 ── 日本語ロック ── はっぴいえんど',
        leftStation: '細野晴臣',
        rightStation: 'はっぴいえんど',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>細野晴臣が最初に名を知られたのは、日本語でロックを歌ったバンド、はっぴいえんどのベーシストとしてである。</strong></p>' +
          '<p>はっぴいえんどは1969年、細野晴臣、大瀧詠一、松本隆、鈴木茂の4人で結成された。日本語で歌う最初のロックバンドといわれ、そのデビュー作は、ロックを日本語で歌うべきかをめぐる「日本語ロック論争」のきっかけになった。</p>' +
          '<p>1971年の2作目『風街ろまん』は、日本語のロックが根づくことを示した作品とされ、のちに日本のロックの最高のアルバムに選ばれている。</p>' +
          '<p>細野はその後、イエロー・マジック・オーケストラを結成する。日本語のロックから電子音楽へ。その道のりの最初の駅が、このバンドだった。</p>'
      }
    },

    {
      id: 'seed-happy-end--matsuda-seiko',
      createdAt: '2026-11-28T08:54:00.000Z',
      updatedAt: '2026-11-28T08:54:00.000Z',
      a: W.lHappyend,
      b: W.lSeiko,
      context: {
        routeName: 'ガラスの林檎',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「ガラスの林檎」',
        score: [4, 5, 4, 3],
        headline: 'アイドルの名曲を、\n元バンド仲間が書いた。',
        slug: 'happy-end--matsuda-seiko',
        relation: 'はっぴいえんど ── 「ガラスの林檎」 ── 松田聖子',
        leftStation: 'はっぴいえんど',
        rightStation: '松田聖子',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>松田聖子の「ガラスの林檎」は、はっぴいえんどの元メンバー二人がつくった曲である。</strong></p>' +
          '<p>1983年に発売されたこの曲は、作詞が松本隆、作曲が細野晴臣。はっぴいえんどで、松本はドラムと作詞を、細野はベースを担っていた。</p>' +
          '<p>細野が松田聖子に曲を書いたのは、同じ1983年4月の「天国のキッス」が最初とされる。バンドの活動が終わってから10年あまり。日本語でロックを歌った二人が、80年代を代表するアイドルの歌で再び組んだことになる。</p>' +
          '<p>松田聖子は、デビューした1980年に「青い珊瑚礁」をヒットさせていた。その3年後、はっぴいえんどの言葉と音が、彼女の歌に流れ込んだ。</p>'
      }
    },

    {
      id: 'seed-titanic-1997--the-sinking-of-the-titanic',
      createdAt: '2026-11-28T08:53:00.000Z',
      updatedAt: '2026-11-28T08:53:00.000Z',
      a: W.lTitanicFilm,
      b: W.lSinking,
      context: {
        routeName: '最後の曲',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '楽団の最後の曲',
        score: [5, 4, 4, 4],
        headline: '楽団の最後の曲は、\nどちらだったのか。',
        slug: 'titanic-1997--the-sinking-of-the-titanic',
        relation: 'ジェームズ・キャメロン『タイタニック』 ── 楽団の最後の曲 ── ギャビン・ブライヤーズ『タイタニック号の沈没』',
        leftStation: 'タイタニック（1997）',
        rightStation: 'タイタニック号の沈没',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>沈みゆくタイタニック号で、楽団は最後に何を弾いたのか。映画『タイタニック』とギャビン・ブライヤーズの曲は、別々の答えを選んでいる。</strong></p>' +
          '<p>1997年の映画では、楽団長ウォレス・ハートリーが仲間と「主よ御許に近づかん」を弾く。広く知られた言い伝えに沿った場面である。</p>' +
          '<p>一方、無線通信士のハロルド・ブライドは1912年、ニューヨーク・タイムズに、そのとき彼らは「オータム」を弾いていたと語った。ブライヤーズは『タイタニック号の沈没』で、この賛美歌「オータム」を曲の土台にした。楽団の音が海の中でどう響き続けたかを想像した曲で、1975年、ブライアン・イーノのオブスキュア・レーベルの第1作として録音された。</p>' +
          '<p>最後の曲は今も確かめられていない。映画は言い伝えを、作曲家は証言を選んだ。</p>'
      }
    },

    {
      id: 'seed-the-outsider--barbusse-l-enfer',
      createdAt: '2026-11-28T08:52:00.000Z',
      updatedAt: '2026-11-28T08:52:00.000Z',
      a: W.outsider,
      b: W.lHell,
      context: {
        routeName: '壁の穴から',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『地獄』',
        score: [4, 3, 4, 4],
        headline: '壁の穴から、\n世界を覗いた男。',
        slug: 'the-outsider--barbusse-l-enfer',
        relation: 'コリン・ウィルソン『アウトサイダー』 ── 『地獄』 ── アンリ・バルビュス『地獄』',
        leftStation: 'アウトサイダー',
        rightStation: '地獄',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>コリン・ウィルソンの『アウトサイダー』の第1章には、壁の穴から隣の部屋を覗く男が登場する。アンリ・バルビュスの小説『地獄』の主人公である。</strong></p>' +
          '<p>1908年に出た『地獄』の主人公は、パリの下宿に部屋を借りた独り身の男だ。壁に小さな穴を見つけた彼は、隣の部屋で起きる誕生や死、密会を覗き続け、やがてその穴の前から離れられなくなる。</p>' +
          '<p>1956年、24歳のウィルソンは第1章「盲人の国」でこの小説を取り上げ、続けてウェルズやサルトルを読んでいく。</p>' +
          '<p>社会の中に住みながら、壁一枚へだてた場所から人間を見ている男。ウィルソンがアウトサイダーと呼んだ人々の姿が、この覗き穴にすでに表れている。</p>'
      }
    },

    {
      id: 'seed-the-outsider--h-g-wells',
      createdAt: '2026-11-28T08:51:00.000Z',
      updatedAt: '2026-11-28T08:51:00.000Z',
      a: W.outsider,
      b: W.lWells,
      context: {
        routeName: '盲人の国',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「盲人の国」',
        score: [4, 3, 4, 4],
        headline: '第1章の題は、\nウェルズの短編から。',
        slug: 'the-outsider--h-g-wells',
        relation: 'コリン・ウィルソン『アウトサイダー』 ── 「盲人の国」 ── H・G・ウェルズ',
        leftStation: 'アウトサイダー',
        rightStation: 'H・G・ウェルズ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>『アウトサイダー』の第1章の題「盲人の国」は、H・G・ウェルズの短編と同じ名前である。</strong></p>' +
          '<p>ウェルズの「盲人の国」は1904年に発表された。山で道を失った男が、住人がみな目の見えない谷に迷い込む。「盲人の国では片目の男が王になる」ということわざとは逆に、ただ一人見える男は、谷の人々に受け入れられない。</p>' +
          '<p>コリン・ウィルソンはこの章で、この短編と、ウェルズ晩年の著作『Mind at the End of Its Tether』（1945）を取り上げた。</p>' +
          '<p>見えない人々の中で、ひとりだけ見えてしまう者はどう生きるのか。『宇宙戦争』の作家の短編が、本の最初の問いに名前を与えている。</p>'
      }
    },

    {
      id: 'seed-the-outsider--la-nausee',
      createdAt: '2026-11-28T08:50:00.000Z',
      updatedAt: '2026-11-28T08:50:00.000Z',
      a: W.outsider,
      b: W.lNausea,
      context: {
        routeName: '吐き気',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ロカンタン',
        score: [3, 3, 4, 5],
        headline: '世界がただ在ることに、\n吐き気がした。',
        slug: 'the-outsider--la-nausee',
        relation: 'コリン・ウィルソン『アウトサイダー』 ── ロカンタン ── サルトル『嘔吐』',
        leftStation: 'アウトサイダー',
        rightStation: '嘔吐',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>コリン・ウィルソンは『アウトサイダー』の第1章で、サルトルの『嘔吐』を読んでいる。物がただそこに在ることに耐えられなくなる男の小説である。</strong></p>' +
          '<p>1938年に出た『嘔吐』の主人公ロカンタンは、港町ブーヴィルで歴史の研究をしている。浜辺で小石を拾ったとき、彼は説明のつかない吐き気に襲われる。やがて公園のマロニエの根を前にして、物が理由もなくそこに在ること自体が吐き気の正体だと気づく。</p>' +
          '<p>ウィルソンはバルビュス、ウェルズに続いてこの小説を取り上げた。社会からはみ出した人というより、世界そのものに違和感を覚えてしまう人。その姿が、本の前半の軸になっている。</p>'
      }
    },

    {
      id: 'seed-the-outsider--l-etranger',
      createdAt: '2026-11-28T08:49:00.000Z',
      updatedAt: '2026-11-28T08:49:00.000Z',
      a: W.outsider,
      b: W.lStranger,
      context: {
        routeName: '同じ英題',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'The Outsider',
        score: [5, 4, 4, 5],
        headline: '英訳の題も、\nアウトサイダー。',
        slug: 'the-outsider--l-etranger',
        relation: 'コリン・ウィルソン『アウトサイダー』 ── The Outsider ── カミュ『異邦人』',
        leftStation: 'アウトサイダー',
        rightStation: '異邦人',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>カミュの『異邦人』は、英国では『The Outsider』の題で訳された。コリン・ウィルソンの本と同じ題である。</strong></p>' +
          '<p>1942年に出た『異邦人』の主人公ムルソーは、母の葬儀でも涙を見せない。その後、浜辺でアラブ人を撃ち、裁判では殺人そのものより、葬儀での態度を責められていく。</p>' +
          '<p>1946年、スチュアート・ギルバートの英訳は、英国では『The Outsider』、米国では『The Stranger』の題で出た。10年後の1956年、ウィルソンは同じ『The Outsider』を題にした本を出し、第2章「価値のない世界」でカミュのこの小説を取り上げている。</p>' +
          '<p>一つの英語の題が、フランスの小説と英国の評論を結んでいる。</p>'
      }
    },

    {
      id: 'seed-la-nausee--l-etranger',
      createdAt: '2026-11-28T08:48:00.000Z',
      updatedAt: '2026-11-28T08:48:00.000Z',
      a: W.lNausea,
      b: W.lStranger,
      context: {
        routeName: '書評の往復',
        label: 'CONTEXT',
        kind: '事実',
        hub: '書評',
        score: [4, 3, 4, 4],
        headline: '互いの小説を、\n書評しあった二人。',
        slug: 'la-nausee--l-etranger',
        relation: 'サルトル『嘔吐』 ── 書評 ── カミュ『異邦人』',
        leftStation: '嘔吐',
        rightStation: '異邦人',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>サルトルとカミュは、互いの最初の長編を書評で論じあっている。</strong></p>' +
          '<p>1938年10月20日、カミュはアルジェの新聞『アルジェ・レピュブリカン』で、サルトルの『嘔吐』を書評した。</p>' +
          '<p>4年後、カミュの『異邦人』が出ると、今度はサルトルが論じる番だった。1943年2月、雑誌『カイエ・デュ・シュッド』に載った「『異邦人』解説」は、ムルソーを善でも悪でもない「不条理な人間」として読み解き、カミュの名を広めるとともに、この小説の読まれ方を長く方向づけた。</p>' +
          '<p>のちに二人は激しく対立し、袂を分かつ。その前に、二つの小説は書評を通して向き合っていた。</p>'
      }
    },

    {
      id: 'seed-the-outsider--vaslav-nijinsky',
      createdAt: '2026-11-28T08:47:00.000Z',
      updatedAt: '2026-11-28T08:47:00.000Z',
      a: W.outsider,
      b: W.lNijinsky,
      context: {
        routeName: '最も不快な記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ニジンスキーの手記』',
        score: [4, 3, 4, 4],
        headline: 'いちばん不快な記録と\n呼ばれた手記。',
        slug: 'the-outsider--vaslav-nijinsky',
        relation: 'コリン・ウィルソン『アウトサイダー』 ── 『ニジンスキーの手記』 ── ヴァーツラフ・ニジンスキー',
        leftStation: 'アウトサイダー',
        rightStation: 'ニジンスキー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>コリン・ウィルソンは『アウトサイダー』で、ニジンスキーの手記を、この本で触れなければならない最も不快な記録と呼んだ。</strong></p>' +
          '<p>ヴァーツラフ・ニジンスキーはバレエ・リュスの踊り手として跳躍で喝采を浴び、『牧神の午後』などの振付も手がけた。1919年、心を病んで舞台を去る直前の数週間に、彼は手記を書いている。</p>' +
          '<p>ウィルソンは第4章「自己を制御する試み」で、この手記を、T・E・ロレンスやゴッホとともに取り上げた。章の題が示すとおり、三人は自分自身を制御しようとして苦しんだ人として並んでいる。</p>' +
          '<p>舞台の上で最も自由に見えた踊り手の、最も苦しい言葉。その落差が、本の後半を支える一章になった。</p>'
      }
    },

    {
      id: 'seed-the-outsider--vincent-van-gogh',
      createdAt: '2026-11-28T08:46:00.000Z',
      updatedAt: '2026-11-28T08:46:00.000Z',
      a: W.outsider,
      b: W.lVangogh,
      context: {
        routeName: '星月夜と最後の言葉',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『星月夜』',
        score: [4, 5, 4, 4],
        headline: '『星月夜』と、\n最後の言葉のあいだ。',
        slug: 'the-outsider--vincent-van-gogh',
        relation: 'コリン・ウィルソン『アウトサイダー』 ── 『星月夜』 ── フィンセント・ファン・ゴッホ',
        leftStation: 'アウトサイダー',
        rightStation: 'ゴッホ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>コリン・ウィルソンは、ゴッホの『星月夜』と、ゴッホの最後の言葉とされるものとのあいだに、アウトサイダーの問題が凝縮されていると考えた。</strong></p>' +
          '<p>『星月夜』は1889年、南仏サン＝レミの療養院で描かれた。渦を巻く夜空が、圧倒的な肯定の感覚で画面を満たしている。</p>' +
          '<p>一方、1890年に37歳で世を去ったゴッホの最後の言葉として、悲しみは永遠に続く、という一句が伝えられている。ウィルソンは『アウトサイダー』で、この絵と言葉の落差を取り上げた。</p>' +
          '<p>一枚の絵に表れた肯定と、言葉に残った絶望。その両方を抱えてしまう人を、ウィルソンはアウトサイダーと呼んだ。</p>'
      }
    },

    {
      id: 'seed-the-outsider--t-e-lawrence',
      createdAt: '2026-11-28T08:45:00.000Z',
      updatedAt: '2026-11-28T08:45:00.000Z',
      a: W.outsider,
      b: W.lTelawrence,
      context: {
        routeName: '名前を捨てた英雄',
        label: 'CONTEXT',
        kind: '事実',
        hub: '偽名の入隊',
        score: [4, 4, 4, 4],
        headline: '英雄は、\n名前を捨てて兵卒に。',
        slug: 'the-outsider--t-e-lawrence',
        relation: 'コリン・ウィルソン『アウトサイダー』 ── 偽名の入隊 ── T・E・ロレンス',
        leftStation: 'アウトサイダー',
        rightStation: 'T・E・ロレンス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>「アラビアのロレンス」と呼ばれた英雄は、戦後、名前を変えて一兵卒として軍に入り直した。コリン・ウィルソンは『アウトサイダー』でそのロレンスを論じている。</strong></p>' +
          '<p>T・E・ロレンスは第一次世界大戦でアラブの反乱に加わり、その体験を『知恵の七柱』に書いた。名声を得たのち、1922年にジョン・ヒューム・ロスの名で空軍に入り、正体が知られると、今度はT・E・ショーの名で陸軍の戦車部隊に入った。1927年には正式にショーと改名している。</p>' +
          '<p>ウィルソンは第4章「自己を制御する試み」で、『知恵の七柱』を手がかりに、ロレンスをゴッホやニジンスキーと並べた。</p>' +
          '<p>英雄の名を自ら手放した男の振る舞いは、この本の主題にそのまま重なる。</p>'
      }
    },

    {
      id: 'seed-t-e-lawrence--lawrence-of-arabia',
      createdAt: '2026-11-28T08:44:00.000Z',
      updatedAt: '2026-11-28T08:44:00.000Z',
      a: W.lTelawrence,
      b: W.lLawrenceFilm,
      context: {
        routeName: '本人が止めた映画',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画化権',
        score: [4, 4, 4, 4],
        headline: '本人が生前に、\n止めていた映画。',
        slug: 't-e-lawrence--lawrence-of-arabia',
        relation: 'T・E・ロレンス ── 映画化権 ── デヴィッド・リーン『アラビアのロレンス』',
        leftStation: 'T・E・ロレンス',
        rightStation: 'アラビアのロレンス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>T・E・ロレンス本人は、自分が映画になることを望んでいなかった。</strong></p>' +
          '<p>1934年12月、アレクサンダー・コルダの映画会社は、ロレンスの著作を管理する人々と映画化の契約を結んだ。同じ年、ロレンスは空軍の政務次官フィリップ・サスーンへの手紙で、コルダという映画商人が『アラビアのロレンス』という映画を作ると言っている、と書いている。</p>' +
          '<p>コルダの企画は実現しないまま、1935年、ロレンスはオートバイの事故で亡くなった。コルダは1959年に権利を製作者サム・スピーゲルに売り、スピーゲルは『知恵の七柱』の映画化権も手に入れた。</p>' +
          '<p>デヴィッド・リーン監督、ピーター・オトゥール主演の映画は1962年に完成し、アカデミー賞7部門を受けた。本人が嫌った映画が、その名をいちばん広く知らせることになった。</p>'
      }
    },

    {
      id: 'seed-rudyard-kipling--the-white-mans-burden',
      createdAt: '2026-11-28T08:43:00.000Z',
      updatedAt: '2026-11-28T08:43:00.000Z',
      a: W.lKipling,
      b: W.lBurden,
      context: {
        routeName: '米国への呼びかけ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '「白人の責務」',
        score: [3, 3, 4, 4],
        headline: '英国の詩人が、\n米国に呼びかけた。',
        slug: 'rudyard-kipling--the-white-mans-burden',
        relation: 'ラドヤード・キップリング ── 「白人の責務」 ── キップリング「白人の責務」',
        leftStation: 'キップリング',
        rightStation: '白人の責務',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>キップリングの詩「白人の責務」は、英国ではなく米国に向けて書かれた。</strong></p>' +
          '<p>1899年2月に発表されたこの詩は、米西戦争ののち米国が手に入れたフィリピンを、米国自身が治めるよう促すものだった。</p>' +
          '<p>「白人の責務を担え」と繰り返す詩句は、文明を広めることを白人の使命とみなす考えを表し、のちに帝国主義を象徴する言葉として引かれるようになる。</p>' +
          '<p>8年後の1907年、キップリングは英語で書く作家として初めて、また41歳という史上最年少で、ノーベル文学賞を受けた。</p>'
      }
    },

    {
      id: 'seed-rudyard-kipling--rabindranath-tagore',
      createdAt: '2026-11-28T08:42:00.000Z',
      updatedAt: '2026-11-28T08:42:00.000Z',
      a: W.lKipling,
      b: W.lTagore,
      context: {
        routeName: 'インドの二人',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'インド',
        score: [3, 3, 4, 3],
        headline: 'インドから生まれた、\n二つの「初めて」。',
        slug: 'rudyard-kipling--rabindranath-tagore',
        relation: 'ラドヤード・キップリング ── インド ── ラビンドラナート・タゴール',
        leftStation: 'キップリング',
        rightStation: 'タゴール',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>ノーベル文学賞の早い時期に、インドにゆかりのある二人が、続けて「初めて」の記録をつくった。</strong></p>' +
          '<p>1907年のキップリングは、インドのボンベイで生まれた英国の作家である。英語で書く作家として初めての受賞者で、41歳での受賞は今も最年少とされる。</p>' +
          '<p>その6年後の1913年、ベンガルの詩人タゴールが、ヨーロッパ以外の人として初めて受賞した。決め手になったのは、自ら英語に訳した詩集『ギーターンジャリ』だった。</p>' +
          '<p>インドで生まれた英国人と、インドの詩人。帝国を治める側と治められる側から、二つの「初めて」が生まれている。</p>'
      }
    },

    {
      id: 'seed-rabindranath-tagore--w-b-yeats',
      createdAt: '2026-11-28T08:41:00.000Z',
      updatedAt: '2026-11-28T08:41:00.000Z',
      a: W.lTagore,
      b: W.lYeats,
      context: {
        routeName: '序文を書いた詩人',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ギーターンジャリ』',
        score: [4, 4, 4, 4],
        headline: '受賞作の序文は、\nイェイツが書いた。',
        slug: 'rabindranath-tagore--w-b-yeats',
        relation: 'ラビンドラナート・タゴール ── 『ギーターンジャリ』 ── W・B・イェイツ',
        leftStation: 'タゴール',
        rightStation: 'イェイツ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>タゴールのノーベル賞につながった英訳詩集『ギーターンジャリ』には、アイルランドの詩人イェイツが序文を寄せている。</strong></p>' +
          '<p>1912年6月、タゴールはロンドンで、自ら英語に訳した詩を文学者たちに読み聞かせた。イェイツはこの6月に初めてタゴールに会い、詩集の序文を書いた。</p>' +
          '<p>詩集は1912年、ロンドンのインド協会から750部限定で出て売り切れ、翌1913年3月にマクミラン社から再刊された。同じ年の11月、タゴールはヨーロッパ以外で初めてのノーベル文学賞受賞者となる。</p>' +
          '<p>序文を書いたイェイツ自身が受賞したのは、その10年後の1923年だった。</p>'
      }
    },

    {
      id: 'seed-rabindranath-tagore--romain-rolland',
      createdAt: '2026-11-28T08:40:00.000Z',
      updatedAt: '2026-11-28T08:40:00.000Z',
      a: W.lTagore,
      b: W.lRolland,
      context: {
        routeName: '一通の手紙から',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「精神の独立宣言」',
        score: [4, 4, 4, 4],
        headline: '一通の手紙が、\n東西の友をつくった。',
        slug: 'rabindranath-tagore--romain-rolland',
        relation: 'ラビンドラナート・タゴール ── 「精神の独立宣言」 ── ロマン・ロラン',
        leftStation: 'タゴール',
        rightStation: 'ロマン・ロラン',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>ロマン・ロランとタゴールの友情は、一通の署名の依頼から始まった。</strong></p>' +
          '<p>1919年4月10日、スイスのヴィルヌーヴにいたロランは、タゴールに初めて手紙を書き、ロランが呼びかけていた「精神の独立宣言」への署名を求めた。第一次世界大戦が終わった翌年のことである。</p>' +
          '<p>改まったやりとりはすぐ親しい友情に変わり、二人は1940年まで手紙と電報を交わした。1921年に初めて会い、1926年6月から7月には、タゴールがヴィルヌーヴのロランのもとに滞在している。</p>' +
          '<p>1913年の受賞者と1915年の受賞者。アジアとヨーロッパの二人の作家が、戦争のあとの一通の手紙でつながった。</p>'
      }
    },

    {
      id: 'seed-w-b-yeats--george-bernard-shaw',
      createdAt: '2026-11-28T08:39:00.000Z',
      updatedAt: '2026-11-28T08:39:00.000Z',
      a: W.lYeats,
      b: W.lShaw,
      context: {
        routeName: '断られた戯曲',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ジョン・ブルのもう一つの島』',
        score: [4, 3, 4, 4],
        headline: 'イェイツが頼み、\nそして断った戯曲。',
        slug: 'w-b-yeats--george-bernard-shaw',
        relation: 'W・B・イェイツ ── 『ジョン・ブルのもう一つの島』 ── ジョージ・バーナード・ショー',
        leftStation: 'イェイツ',
        rightStation: 'バーナード・ショー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>ショーの戯曲『ジョン・ブルのもう一つの島』は、イェイツに頼まれて書かれ、イェイツに断られた。</strong></p>' +
          '<p>ショーは序文で、この戯曲を1904年、アイルランド文芸劇場の上演作として、イェイツの求めに応じて書いたと記している。ところがイェイツは、長すぎるうえに上演が難しいとして受け取らなかった。</p>' +
          '<p>戯曲は同じ1904年の11月1日、ロンドンのロイヤル・コート劇場で初演された。アイルランドを舞台にイングランド人とアイルランド人を描いた作品が、ダブリンではなくロンドンで幕を開けたことになる。</p>' +
          '<p>二人はともにダブリンの生まれで、のちにそろってノーベル文学賞を受ける。1923年のイェイツ、1925年のショーである。</p>'
      }
    },

    {
      id: 'seed-george-bernard-shaw--john-galsworthy',
      createdAt: '2026-11-28T08:38:00.000Z',
      updatedAt: '2026-11-28T08:38:00.000Z',
      a: W.lShaw,
      b: W.lGalsworthy,
      context: {
        routeName: 'ロイヤル・コート',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ロイヤル・コート劇場',
        score: [3, 3, 4, 4],
        headline: '同じ劇場から、\n二人の受賞者。',
        slug: 'george-bernard-shaw--john-galsworthy',
        relation: 'ジョージ・バーナード・ショー ── ロイヤル・コート劇場 ── ジョン・ゴールズワージー',
        leftStation: 'バーナード・ショー',
        rightStation: 'ゴールズワージー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>ロンドンのロイヤル・コート劇場は、20世紀のはじめ、ショーとゴールズワージーの新作を相次いで世に出した。</strong></p>' +
          '<p>1904年から1907年まで、この劇場はJ・E・ヴェドレンヌとハーリー・グランヴィル＝バーカーの運営のもとで新作を上演した。ショーの『ジョン・ブルのもう一つの島』や『バーバラ少佐』も、ここで初演されている。</p>' +
          '<p>1906年9月25日には、ゴールズワージーの最初の戯曲『銀の箱』が幕を開けた。酒に酔った金持ちの息子の盗みと、貧しい男の盗みを並べ、裁きの不公平を描いた作品である。</p>' +
          '<p>同じ舞台から出た二人の劇作家は、1925年と1932年に、それぞれノーベル文学賞を受けた。</p>'
      }
    },

    {
      id: 'seed-thomas-mann--der-zauberberg',
      createdAt: '2026-11-28T08:37:00.000Z',
      updatedAt: '2026-11-28T08:37:00.000Z',
      a: W.lMann,
      b: W.lZauberberg,
      context: {
        routeName: '名前の出なかった傑作',
        label: 'CONTEXT',
        kind: '事実',
        hub: '受賞理由',
        score: [5, 4, 4, 4],
        headline: '受賞理由に、\n『魔の山』はなかった。',
        slug: 'thomas-mann--der-zauberberg',
        relation: 'トーマス・マン ── 受賞理由 ── トーマス・マン『魔の山』',
        leftStation: 'トーマス・マン',
        rightStation: '魔の山',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>トーマス・マンのノーベル文学賞の受賞理由に、『魔の山』の名は入らなかった。</strong></p>' +
          '<p>1929年、スウェーデン・アカデミーはマンに賞を贈った。理由は「主としてその偉大な小説『ブッデンブローク家の人びと』に対して」。1901年に出た最初の長編である。</p>' +
          '<p>1924年の『魔の山』は、のちにマンの代表作とみなされるようになるが、授賞式で選考委員フレドリク・ベークが述べた祝辞では、軽く触れられただけだった。選考委員会は、この小説を初期の作品ほど優れていないとみていたとされる。</p>' +
          '<p>マン自身、受賞に心残りがあったとすれば、『魔の山』が受賞理由でほとんど顧みられなかったことだったと伝えられる。</p>'
      }
    },

    {
      id: 'seed-rudyard-kipling--pearl-s-buck',
      createdAt: '2026-11-28T08:36:00.000Z',
      updatedAt: '2026-11-28T08:36:00.000Z',
      a: W.lKipling,
      b: W.lBuck,
      context: {
        routeName: 'アジアで育つ',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'アジアの子ども時代',
        score: [3, 3, 3, 3],
        headline: 'アジアで育った、\n二人の受賞者。',
        slug: 'rudyard-kipling--pearl-s-buck',
        relation: 'ラドヤード・キップリング ── アジアの子ども時代 ── パール・S・バック',
        leftStation: 'キップリング',
        rightStation: 'パール・S・バック',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>キップリングとパール・S・バックは、ともにアジアで幼い日々を過ごしたノーベル文学賞受賞者である。</strong></p>' +
          '<p>キップリングは1865年、インドのボンベイで生まれた。1907年、英語で書く作家として初めて受賞している。</p>' +
          '<p>バックは1892年に米国で生まれ、宣教師の両親に連れられて、赤ん坊のころ中国へ渡った。長江沿いの鎮江で、英語を母から、土地の言葉を中国の遊び仲間から学んで育った。中国の農民の暮らしを描いた作品などで、1938年、米国の女性として初めて受賞した。</p>' +
          '<p>インドと中国。異国で育った子どもが、のちにその土地を英語で書き、世界に届けた。</p>'
      }
    },

    {
      id: 'seed-did-someone-happen-to-mention-me--yakusho-koji',
      createdAt: '2026-11-28T08:35:00.000Z',
      updatedAt: '2026-11-28T08:35:00.000Z',
      a: W.lOreno,
      b: W.lYakusho,
      context: {
        routeName: '忘れられた名優',
        label: 'CONTEXT',
        kind: '事実',
        hub: '高瀬川玄',
        score: [3, 4, 4, 4],
        headline: '世界の名優が演じる、\n忘れられた名優。',
        slug: 'did-someone-happen-to-mention-me--yakusho-koji',
        relation: '『俺のこと、なんか言ってた？』 ── 高瀬川玄 ── 役所広司',
        leftStation: '俺のこと、なんか言ってた？',
        rightStation: '役所広司',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>Netflixの『俺のこと、なんか言ってた？』で役所広司が演じるのは、世間から忘れられてしまった名優である。</strong></p>' +
          '<p>主人公の高瀬川玄は、ロンドンのシェイクスピア・グローブ座で、日本人として初めて『リア王』の主演を務めた俳優という設定だ。パンデミックを経て2年ぶりに帰国すると、世間からも家族からも忘れられていた。高瀬川はサウナの住み込みのアルバイトをしながら、エキストラとして新しい一歩を踏み出す。</p>' +
          '<p>演じる役所広司は2023年、ヴィム・ヴェンダース監督の『PERFECT DAYS』でカンヌ国際映画祭の男優賞を受けた。世界の映画祭で認められた俳優が、名声を失った俳優を演じている。</p>' +
          '<p>配信は2026年10月22日に始まった。</p>'
      }
    },

    {
      id: 'seed-did-someone-happen-to-mention-me--kudo-kankuro',
      createdAt: '2026-11-28T08:34:00.000Z',
      updatedAt: '2026-11-28T08:34:00.000Z',
      a: W.lOreno,
      b: W.lKudo,
      context: {
        routeName: '承認欲求',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '「承認欲求」',
        score: [3, 4, 4, 4],
        headline: '宮藤官九郎が描く、\n「承認欲求」。',
        slug: 'did-someone-happen-to-mention-me--kudo-kankuro',
        relation: '『俺のこと、なんか言ってた？』 ── 「承認欲求」 ── 宮藤官九郎',
        leftStation: '俺のこと、なんか言ってた？',
        rightStation: '宮藤官九郎',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>『俺のこと、なんか言ってた？』は、宮藤官九郎が脚本を書き、「承認欲求」をテーマにしたNetflixのシリーズである。</strong></p>' +
          '<p>題名そのものが、自分の噂を気にせずにいられない人の口ぐせのようだ。主人公は、ロンドンで『リア王』を成功させながら、帰国すると誰にも覚えられていなかった俳優・高瀬川玄である。</p>' +
          '<p>企画とプロデュースは磯山晶。宮藤とはTBSの『不適切にもほどがある！』や、Netflixの『離婚しようよ』でも組んできた。今作は、磯山がTBSを退社してから初めてのNetflix作品にあたる。</p>' +
          '<p>高瀬川のかつてのライバルで、いまも売れっ子の俳優・壬生大也を演じるのは濵田雅功。16年ぶりのドラマ出演である。</p>'
      }
    },

    {
      id: 'seed-did-someone-happen-to-mention-me--king-lear',
      createdAt: '2026-11-28T08:33:00.000Z',
      updatedAt: '2026-11-28T08:33:00.000Z',
      a: W.lOreno,
      b: W.lLear,
      context: {
        routeName: 'リア王の俳優',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『リア王』',
        score: [4, 4, 4, 4],
        headline: '王座を失う王を演じ、\n自分も忘れられた。',
        slug: 'did-someone-happen-to-mention-me--king-lear',
        relation: '『俺のこと、なんか言ってた？』 ── 『リア王』 ── シェイクスピア『リア王』',
        leftStation: '俺のこと、なんか言ってた？',
        rightStation: 'リア王',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>『俺のこと、なんか言ってた？』の主人公がロンドンで主演した芝居は、シェイクスピアの『リア王』である。</strong></p>' +
          '<p>『リア王』は、老いた王が国を娘たちに分け与え、そのあとで居場所を失っていく悲劇だ。</p>' +
          '<p>ドラマの高瀬川玄は、シェイクスピア・グローブ座で日本人初の主演としてリアを演じ、喝采を浴びた。ところがパンデミックを経て帰国すると、世間からも家族からも忘れられていた。役所広司が劇中で『リア王』まで演じ分けることは、予告でも紹介されている。</p>' +
          '<p>国を手放して見捨てられる王と、名声を失って忘れられる俳優。劇中の役と主人公の境遇が、重なって見える。</p>'
      }
    },

    {
      id: 'seed-king-lear--william-shakespeare',
      createdAt: '2026-11-28T08:32:00.000Z',
      updatedAt: '2026-11-28T08:32:00.000Z',
      a: W.lLear,
      b: W.lShakespeare,
      context: {
        routeName: '王の前の初演',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '1606年の上演',
        score: [3, 3, 4, 3],
        headline: '記録に残る初演は、\n王の前だった。',
        slug: 'king-lear--william-shakespeare',
        relation: 'シェイクスピア『リア王』 ── 1606年の上演 ── ウィリアム・シェイクスピア',
        leftStation: 'リア王',
        rightStation: 'シェイクスピア',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>シェイクスピアの『リア王』で記録に残る最初の上演は、1606年12月26日、国王ジェームズ1世の前で行われた。</strong></p>' +
          '<p>書籍業組合の登録簿には、聖ステファノの日にジェームズ王の御前で上演されたことが記されている。国を分ける王の悲劇を、実際の王が観たことになる。</p>' +
          '<p>作品は1603年から1606年のあいだに書かれたと考えられている。1608年に四つ折り版が、1623年に作品集のフォリオ版が出たが、両者には大きな違いがある。四つ折り版にはフォリオにない285行があり、フォリオには四つ折り版にない約100行がある。</p>' +
          '<p>それから400年あまり。2026年の日本のドラマでは、ロンドンのグローブ座でリアを演じた俳優が主人公になった。</p>'
      }
    },

    {
      id: 'seed-rms-titanic--night-on-the-galactic-railroad',
      createdAt: '2026-11-28T11:00:00.000Z',
      updatedAt: '2026-11-28T11:00:00.000Z',
      a: W.lTitanic,
      b: W.xGinga,
      context: {
        routeName: '氷山の客船',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '氷山に沈んだ客船',
        score: [5, 5, 5, 4],
        headline: '銀河鉄道に乗ってきた、\n沈んだ船の姉弟。',
        slug: 'rms-titanic--night-on-the-galactic-railroad',
        relation: 'タイタニック号 ── 氷山に沈んだ客船 ── 宮沢賢治『銀河鉄道の夜』',
        leftStation: 'タイタニック号',
        rightStation: '銀河鉄道の夜',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>宮沢賢治『銀河鉄道の夜』で、列車の途中から乗りこんでくる青年と幼い姉弟は、氷山にぶつかって沈んだ客船の乗客だった。</strong></p>' +
          '<p>青年は姉弟の家庭教師で、気がつくと三人でこの鉄道に乗っていたという。タイタニック号の沈没をモチーフにした場面とされる。</p>' +
          '<p>草稿の一つには、賛美歌「主よみもとに近づかん」の歌詞が書かれていた。1912年、沈みゆくタイタニック号の上で楽団が演奏したと伝えられる曲である。物語は1924年ごろに書きはじめられ、賢治の死後、1934年に初めて刊行された。</p>'
      }
    },

    {
      id: 'seed-hosono-haruomi--night-on-the-galactic-railroad',
      createdAt: '2026-11-28T10:59:00.000Z',
      updatedAt: '2026-11-28T10:59:00.000Z',
      a: W.lHaruomi,
      b: W.xGinga,
      context: {
        routeName: '運命の映画音楽',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1985年のアニメ映画',
        score: [5, 5, 5, 5],
        headline: '生還者の孫が、\n銀河鉄道に音をつけた。',
        slug: 'hosono-haruomi--night-on-the-galactic-railroad',
        relation: '細野晴臣 ── 1985年のアニメ映画 ── 宮沢賢治『銀河鉄道の夜』',
        leftStation: '細野晴臣',
        rightStation: '銀河鉄道の夜',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1985年、ますむらひろしの描く猫のキャラクターで作られたアニメ映画『銀河鉄道の夜』の音楽を、細野晴臣が担当した。</strong></p>' +
          '<p>物語には、氷山にぶつかって沈んだ客船の乗客が出てくる。タイタニック号の沈没をモチーフにした場面だ。そして細野の祖父・細野正文は、そのタイタニック号から生還した日本人だった。</p>' +
          '<p>公開当時、この組み合わせは奇縁として紹介された。細野自身も、偶然ではなく運命的なものと受けとめたと語っている。映画は、この船の場面だけを猫の世界ではなく人間の世界の出来事として描いた。</p>'
      }
    },

    {
      id: 'seed-der-zauberberg--the-wind-rises',
      createdAt: '2026-11-28T10:58:00.000Z',
      updatedAt: '2026-11-28T10:58:00.000Z',
      a: W.lZauberberg,
      b: W.xKazetachinu,
      context: {
        routeName: '軽井沢の魔の山',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'カストルプ',
        score: [5, 4, 5, 5],
        headline: '二郎が軽井沢で会った\nカストルプという男。',
        slug: 'der-zauberberg--the-wind-rises',
        relation: 'トーマス・マン『魔の山』 ── カストルプ ── 宮崎駿『風立ちぬ』',
        leftStation: '魔の山',
        rightStation: '風立ちぬ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>宮崎駿『風立ちぬ』（2013年）で、堀越二郎は避暑地・軽井沢のホテルで、カストルプと呼ばれるドイツ人に出会う。</strong></p>' +
          '<p>トーマス・マン『魔の山』の主人公の名も、ハンス・カストルプである。『魔の山』は、スイスの高原の結核療養所で七年を過ごす青年の物語だ。</p>' +
          '<p>映画の菜穂子もまた、結核を患っている。宮崎は療養の地・軽井沢を『魔の山』の舞台に重ねたとされる。ナチスに批判的なカストルプは、やがて国家に追われる人物として描かれる。</p>'
      }
    },

    {
      id: 'seed-matsuda-seiko--the-wind-rises',
      createdAt: '2026-11-28T10:57:00.000Z',
      updatedAt: '2026-11-28T10:57:00.000Z',
      a: W.lSeiko,
      b: W.xKazetachinu,
      context: {
        routeName: 'もう一つの風立ちぬ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '堀辰雄『風立ちぬ』',
        score: [4, 5, 4, 4],
        headline: '聖子とジブリが、\n同じ小説の題を借りた。',
        slug: 'matsuda-seiko--the-wind-rises',
        relation: '松田聖子 ── 堀辰雄『風立ちぬ』 ── 宮崎駿『風立ちぬ』',
        leftStation: '松田聖子',
        rightStation: '風立ちぬ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>松田聖子の「風立ちぬ」（1981年）と、宮崎駿の『風立ちぬ』（2013年）。題はどちらも、堀辰雄の小説『風立ちぬ』から来ている。</strong></p>' +
          '<p>聖子の曲は、堀辰雄の小説が大好きだったというプロデューサー若松宗雄の企画だった。作詞の松本隆は、軽井沢の万平ホテルの風が抜けるカフェテラスを思い浮かべて詞を書いたという。作曲は、松本とはっぴいえんどで組んでいた大瀧詠一。大瀧が作曲した聖子のシングルは、この一曲だけである。</p>' +
          '<p>宮崎の映画は、堀辰雄の小説と航空技術者・堀越二郎の半生を重ねた物語で、やはり軽井沢が大切な舞台になる。</p>'
      }
    },

    {
      id: 'seed-t-e-lawrence--george-bernard-shaw',
      createdAt: '2026-11-28T10:56:00.000Z',
      updatedAt: '2026-11-28T10:56:00.000Z',
      a: W.lTelawrence,
      b: W.lShaw,
      context: {
        routeName: '借りた名前',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'T・E・ショー',
        score: [5, 4, 4, 3],
        headline: 'アラビアのロレンスは、\nショーを名乗った。',
        slug: 't-e-lawrence--george-bernard-shaw',
        relation: 'T・E・ロレンス ── T・E・ショー ── ジョージ・バーナード・ショー',
        leftStation: 'T・E・ロレンス',
        rightStation: 'バーナード・ショー',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>「アラビアのロレンス」ことT・E・ロレンスは、1923年から「T・E・ショー」という名で生きた。</strong></p>' +
          '<p>名声を避けて偽名で空軍に入ったロレンスは、正体が知られて除隊させられる。その翌月、陸軍の戦車隊に入り直すときに名乗ったのがショーだった。劇作家バーナード・ショーとその妻シャーロットとの親交から取ったとみられている。</p>' +
          '<p>ショーは『知恵の七柱』の編集を手伝い、ロレンスは序文でその助けに謝意を記した。シャーロットには数多くの手紙を書き送っている。砂漠の英雄は、友人の劇作家の名の陰で暮らした。</p>'
      }
    },

    {
      id: 'seed-john-galsworthy--joseph-conrad',
      createdAt: '2026-11-28T10:55:00.000Z',
      updatedAt: '2026-11-28T10:55:00.000Z',
      a: W.lGalsworthy,
      b: W.conrad,
      context: {
        routeName: 'トレンズ号の航海士',
        label: 'CONTEXT',
        kind: '事実',
        hub: '帆船トレンズ号',
        score: [5, 4, 4, 4],
        headline: '船の一等航海士は、\nまだ作家ではなかった。',
        slug: 'john-galsworthy--joseph-conrad',
        relation: 'ジョン・ゴールズワージー ── 帆船トレンズ号 ── ジョセフ・コンラッド',
        leftStation: 'ゴールズワージー',
        rightStation: 'コンラッド',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1893年、アデレードからケープタウンへ向かう帆船トレンズ号で、25歳の弁護士ゴールズワージーは一人の一等航海士と知り合った。のちの作家ジョセフ・コンラッドである。</strong></p>' +
          '<p>コンラッドはまだ作家として歩みだしてもいなかった。二人は生涯の友となり、ゴールズワージーが書いた初期の小説には、コンラッドをモデルにした一等航海士が登場する。</p>' +
          '<p>のちに『闇の奥』を書くコンラッドは、暮らしに困るとゴールズワージーにも金を借りた。ゴールズワージーはコンラッドの没後、『コンラッドについての二つのエッセイ』（1930年）も出している。</p>'
      }
    },

    {
      id: 'seed-rudyard-kipling--t-s-eliot',
      createdAt: '2026-11-28T10:54:00.000Z',
      updatedAt: '2026-11-28T10:54:00.000Z',
      a: W.lKipling,
      b: W.eliot,
      context: {
        routeName: '詩人が選んだ詩',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『キップリング詩選』',
        score: [4, 3, 4, 4],
        headline: '荒地の詩人が、\nキップリングを選んだ。',
        slug: 'rudyard-kipling--t-s-eliot',
        relation: 'ラドヤード・キップリング ── 『キップリング詩選』 ── T・S・エリオット',
        leftStation: 'キップリング',
        rightStation: 'T・S・エリオット',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>『荒地』の詩人T・S・エリオットは1941年、自ら作品を選んだ『キップリング詩選』を出した。</strong></p>' +
          '<p>巻頭の長い評論で、エリオットはキップリングに向けられた非難を一つずつ退けている。人種の優越を説いたという批判には、その根拠を見いだせないと書いた。</p>' +
          '<p>そのうえで、偉大な詩を書いた詩人は多くても、偉大な韻文の書き手と呼べる人はごくわずかで、キップリングはその中でも高い位置にいると評した。二人はともにノーベル文学賞を受けている。キップリングは1907年、エリオットは1948年だった。</p>'
      }
    },

    {
      id: 'seed-the-white-mans-burden--shooting-an-elephant',
      createdAt: '2026-11-28T10:53:00.000Z',
      updatedAt: '2026-11-28T10:53:00.000Z',
      a: W.lBurden,
      b: W.elephant,
      context: {
        routeName: '帝国の内側',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'オーウェルのキップリング論',
        score: [4, 4, 4, 5],
        headline: '帝国の詩の裏側を、\nビルマの警官が書いた。',
        slug: 'the-white-mans-burden--shooting-an-elephant',
        relation: 'キップリング「白人の責務」 ── オーウェルのキップリング論 ── ジョージ・オーウェル『象を撃つ』',
        leftStation: '白人の責務',
        rightStation: '象を撃つ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>キップリングは1899年、詩「白人の責務」で、植民地を治めることを白人の重い務めとうたった。</strong></p>' +
          '<p>ジョージ・オーウェルは1920年代、英領ビルマで警察官をしていた。その経験から書いたとされる『象を撃つ』（1936年）で、語り手は見物する群衆の期待に押され、撃ちたくない象を撃つ。白人が暴君になるとき、失うのは自分自身の自由だ、と作中にある。</p>' +
          '<p>のちにオーウェルはエリオットが編んだキップリングの詩選を論じ、キップリングを好戦的な帝国主義者と呼んだ。そのうえで、なぜその詩が今も生き残るのかを問いつづけた。</p>'
      }
    },

    {
      id: 'seed-w-b-yeats--ezra-pound',
      createdAt: '2026-11-28T10:52:00.000Z',
      updatedAt: '2026-11-28T10:52:00.000Z',
      a: W.lYeats,
      b: W.pound,
      context: {
        routeName: '石の家の冬',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ストーン・コテージ',
        score: [4, 3, 4, 4],
        headline: '秘書の若い詩人が、\n能の遺稿を持っていた。',
        slug: 'w-b-yeats--ezra-pound',
        relation: 'W・B・イェイツ ── ストーン・コテージ ── エズラ・パウンド',
        leftStation: 'イェイツ',
        rightStation: 'エズラ・パウンド',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>1913年から1916年まで、W・B・イェイツとエズラ・パウンドは、イングランド南部の森にある小さな家「ストーン・コテージ」で冬を過ごした。</strong></p>' +
          '<p>目の弱ってきたイェイツのために、パウンドは名目上の秘書を務めた。そのころパウンドは、日本美術の研究で知られるフェノロサの未亡人から、漢詩と能についての遺稿を託されていた。</p>' +
          '<p>パウンドはイェイツとともにこの遺稿を用い、東アジアの文学への関心を広めていく。1916年、イェイツは能に強く影響を受けた最初の英語劇とされる『鷹の井戸』を初演した。</p>'
      }
    },

    {
      id: 'seed-romain-rolland--thomas-mann',
      createdAt: '2026-11-28T10:51:00.000Z',
      updatedAt: '2026-11-28T10:51:00.000Z',
      a: W.lRolland,
      b: W.lMann,
      context: {
        routeName: '戦争をめぐる論争',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『非政治的人間の考察』',
        score: [4, 3, 4, 4],
        headline: 'ロランの非難に、\nマンは一冊で答えた。',
        slug: 'romain-rolland--thomas-mann',
        relation: 'ロマン・ロラン ── 『非政治的人間の考察』 ── トーマス・マン',
        leftStation: 'ロマン・ロラン',
        rightStation: 'トーマス・マン',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>第一次世界大戦が始まると、トーマス・マンはドイツの戦争を擁護する文章を書いた。これを公然と批判したのが、フランスの作家ロマン・ロランだった。</strong></p>' +
          '<p>ロランは評論集『戦いを超えて』に収めた「偶像」で、マンの軍国主義と狂信を非難した。この非難は、マンが『非政治的人間の考察』（1918年）を書きはじめる大きなきっかけになった。</p>' +
          '<p>のちに二人ともノーベル文学賞を受ける。ロランは大戦さなかの1915年、マンは1929年だった。</p>'
      }
    },

    {
      id: 'seed-yakusho-koji--wim-wenders',
      createdAt: '2026-11-28T10:50:00.000Z',
      updatedAt: '2026-11-28T10:50:00.000Z',
      a: W.lYakusho,
      b: W.wenders,
      context: {
        routeName: '東京のトイレ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『PERFECT DAYS』',
        score: [3, 5, 4, 4],
        headline: '天使の街の監督が、\n東京の清掃員を撮った。',
        slug: 'yakusho-koji--wim-wenders',
        relation: '役所広司 ── 『PERFECT DAYS』 ── ヴィム・ヴェンダース',
        leftStation: '役所広司',
        rightStation: 'ヴィム・ヴェンダース',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>『ベルリン・天使の詩』の監督ヴィム・ヴェンダースは2023年、役所広司を主演に、東京で『PERFECT DAYS』を撮った。</strong></p>' +
          '<p>役所が演じたのは、東京の公共トイレを清掃して暮らす平山という男。ほとんど同じことを繰り返す毎日を、映画は静かに追っていく。日本とドイツの合作で、日本語の映画である。</p>' +
          '<p>作品はカンヌ国際映画祭のコンペティション部門で上映され、役所は男優賞を受けた。日本人俳優の男優賞は、是枝裕和『誰も知らない』の柳楽優弥以来、19年ぶり二人目だった。翌年にはアカデミー賞の国際長編映画賞にノミネートされている。</p>'
      }
    },

    {
      id: 'seed-king-lear--anthony-hopkins',
      createdAt: '2026-11-28T10:49:00.000Z',
      updatedAt: '2026-11-28T10:49:00.000Z',
      a: W.lLear,
      b: W.hopkins,
      context: {
        routeName: '八十歳の王',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2018年の『リア王』',
        score: [3, 4, 4, 4],
        headline: 'レクター博士は、\n八十歳でリアになった。',
        slug: 'king-lear--anthony-hopkins',
        relation: 'シェイクスピア『リア王』 ── 2018年の『リア王』 ── アンソニー・ホプキンス',
        leftStation: 'リア王',
        rightStation: 'アンソニー・ホプキンス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『羊たちの沈黙』のレクター博士で知られるアンソニー・ホプキンスは、2018年、80歳でリア王を演じた。</strong></p>' +
          '<p>リチャード・エアが監督したテレビ映画『リア王』は、物語を軍事色の濃い21世紀に移し、115分に縮めて、英国のBBC Twoで放送された。</p>' +
          '<p>ホプキンスは若いころ、ローレンス・オリヴィエに誘われて英国の国立劇場に入った。そこで出演した舞台にも『リア王』がある。</p>'
      }
    },

    {
      id: 'seed-william-shakespeare--natsume-soseki',
      createdAt: '2026-11-28T10:48:00.000Z',
      updatedAt: '2026-11-28T10:48:00.000Z',
      a: W.lShakespeare,
      b: W.soseki,
      context: {
        routeName: 'クレイグ先生',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ロンドンの個人教授',
        score: [4, 5, 4, 3],
        headline: '漱石の個人教授は、\nシェイクスピア学者。',
        slug: 'william-shakespeare--natsume-soseki',
        relation: 'ウィリアム・シェイクスピア ── ロンドンの個人教授 ── 夏目漱石',
        leftStation: 'シェイクスピア',
        rightStation: '夏目漱石',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>ロンドンに留学した夏目漱石は、大学の講義をやめて、シェイクスピア研究家ウィリアム・クレイグの個人教授を受けた。</strong></p>' +
          '<p>漱石は『永日小品』の「クレイグ先生」で、この老学者を描いている。先生は燕のように建物の四階に住み、青表紙の手帳十冊ほどに、シェイクスピアの字引をこつこつ書きためていた。</p>' +
          '<p>帰国して二年ほどたったころ、漱石は文芸雑誌でクレイグの死を知る。記事にはシェイクスピアの専門学者だったと二、三行あるだけだった。漱石は、あの字引は完成されずに反故になってしまったのかと考えた。</p>'
      }
    },

    {
      id: 'seed-hosono-haruomi--shoplifters',
      createdAt: '2026-11-28T10:47:00.000Z',
      updatedAt: '2026-11-28T10:47:00.000Z',
      a: W.lHaruomi,
      b: W.manbiki,
      context: {
        routeName: '家族の音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画音楽',
        score: [3, 4, 4, 3],
        headline: '万引き家族の音楽は、\n細野晴臣だった。',
        slug: 'hosono-haruomi--shoplifters',
        relation: '細野晴臣 ── 映画音楽 ── 是枝裕和『万引き家族』',
        leftStation: '細野晴臣',
        rightStation: '万引き家族',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>2018年にカンヌ国際映画祭でパルム・ドールを受けた是枝裕和監督の『万引き家族』。その音楽を手がけたのは細野晴臣だった。</strong></p>' +
          '<p>映画は、東京の下町で、年金と万引きで暮らしをつなぐ家族を描く。細野の音楽は日本アカデミー賞の最優秀音楽賞を受けた。</p>' +
          '<p>はっぴいえんど、YMOを経た細野は、1985年のアニメ映画『銀河鉄道の夜』をはじめ、映画の音楽も数多く書いてきた。</p>'
      }
    },

    {
      id: 'seed-yellow-magic-orchestra--merry-christmas-mr-lawrence',
      createdAt: '2026-11-28T10:46:00.000Z',
      updatedAt: '2026-11-28T10:46:00.000Z',
      a: W.lYmo,
      b: W.merryxmas,
      context: {
        routeName: 'ヨノイ大尉',
        label: 'CONTEXT',
        kind: '事実',
        hub: '坂本龍一',
        score: [3, 5, 4, 3],
        headline: 'YMOの坂本龍一が、\n収容所の大尉になった。',
        slug: 'yellow-magic-orchestra--merry-christmas-mr-lawrence',
        relation: 'イエロー・マジック・オーケストラ ── 坂本龍一 ── 大島渚『戦場のメリークリスマス』',
        leftStation: 'YMO',
        rightStation: '戦場のメリークリスマス',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>大島渚『戦場のメリークリスマス』（1983年）で、日本軍の捕虜収容所を率いるヨノイ大尉を演じたのは、YMOの坂本龍一だった。</strong></p>' +
          '<p>坂本は出演に加えて音楽も作曲・演奏した。主題曲には、デヴィッド・シルヴィアンが詞を書いて歌った「禁じられた色彩」もある。</p>' +
          '<p>YMOは細野晴臣、高橋幸宏、坂本龍一の三人組。映画が公開された1983年、YMOは「散開」した。</p>'
      }
    },

    {
      id: 'seed-t-s-eliot--henri-bergson',
      createdAt: '2026-11-28T10:45:00.000Z',
      updatedAt: '2026-11-28T10:45:00.000Z',
      a: W.eliot,
      b: W.xBergson,
      context: {
        routeName: 'パリの聴講生',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'パリでの講義',
        score: [3, 3, 4, 4],
        headline: '若いエリオットは、\nベルクソンを聴いた。',
        slug: 't-s-eliot--henri-bergson',
        relation: 'T・S・エリオット ── パリでの講義 ── アンリ・ベルクソン',
        leftStation: 'T・S・エリオット',
        rightStation: 'ベルクソン',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>1910年から翌年にかけて、ハーバードで学んでいたT・S・エリオットはパリに渡り、哲学を学びながらアンリ・ベルクソンの講義に出ていた。</strong></p>' +
          '<p>ベルクソンは、時計で測れる時間とは別の、意識の内側で流れる時間を「持続」と呼んだ哲学者である。</p>' +
          '<p>エリオットはのちにベルクソンの考えを批判する側にも回る。それでも二人は、ともにノーベル文学賞を受けた。哲学者のベルクソンが1927年、エリオットが1948年である。</p>'
      }
    },

    {
      id: 'seed-henri-bergson--marcel-proust',
      createdAt: '2026-11-28T10:44:00.000Z',
      updatedAt: '2026-11-28T10:44:00.000Z',
      a: W.xBergson,
      b: W.xProust,
      context: {
        routeName: '結婚式の付添人',
        label: 'CONTEXT',
        kind: '事実',
        hub: '花嫁のいとこ',
        score: [5, 3, 4, 4],
        headline: 'ベルクソンの結婚式に、\n若いプルーストがいた。',
        slug: 'henri-bergson--marcel-proust',
        relation: 'アンリ・ベルクソン ── 花嫁のいとこ ── マルセル・プルースト',
        leftStation: 'ベルクソン',
        rightStation: 'プルースト',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>哲学者アンリ・ベルクソンが結婚した相手ルイーズ・ヌーベルジェは、マルセル・プルーストのいとこだった。結婚式で付添人を務めたのは、そのプルーストである。</strong></p>' +
          '<p>プルーストはまだ二十歳ほど。のちに『失われた時を求めて』で、ふとした味や匂いからよみがえる記憶と時間を書きつくす作家になる。</p>' +
          '<p>ベルクソンは、時計で測る時間とは異なる、意識の内側で流れる時間を「持続」と呼んだ。二人の時間の考え方はしばしば並べて語られてきたが、どこまで影響があったのかは研究者の間でも意見が分かれている。</p>'
      }
    },

    {
      id: 'seed-anatole-france--marcel-proust',
      createdAt: '2026-11-28T10:43:00.000Z',
      updatedAt: '2026-11-28T10:43:00.000Z',
      a: W.xFrance,
      b: W.xProust,
      context: {
        routeName: '最初の本の序文',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『楽しみと日々』',
        score: [4, 3, 4, 4],
        headline: '最初の本の序文は、\nアナトール・フランス。',
        slug: 'anatole-france--marcel-proust',
        relation: 'アナトール・フランス ── 『楽しみと日々』 ── マルセル・プルースト',
        leftStation: 'アナトール・フランス',
        rightStation: 'プルースト',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1896年、マルセル・プルーストは初めての本『楽しみと日々』を出した。序文を書いたのは、すでに名の知られた作家アナトール・フランスだった。</strong></p>' +
          '<p>散文詩と短い小説を集めたこの本は、のちの大長編からはまだ遠い、若い書き手の最初の一冊である。</p>' +
          '<p>やがて書かれる『失われた時を求めて』には、語り手が憧れる作家ベルゴットが登場する。そのモデルはアナトール・フランスだと広く考えられている。フランスは1921年にノーベル文学賞を受けた。</p>'
      }
    },

    {
      id: 'seed-vincent-van-gogh--akira-kurosawas-dreams',
      createdAt: '2026-11-28T10:42:00.000Z',
      updatedAt: '2026-11-28T10:42:00.000Z',
      a: W.lVangogh,
      b: W.xYume,
      context: {
        routeName: '鴉',
        label: 'CONTEXT',
        kind: '事実',
        hub: '第五話「鴉」',
        score: [5, 4, 5, 4],
        headline: '黒澤の夢のゴッホを、\nスコセッシが演じた。',
        slug: 'vincent-van-gogh--akira-kurosawas-dreams',
        relation: 'フィンセント・ファン・ゴッホ ── 第五話「鴉」 ── 黒澤明『夢』',
        leftStation: 'ゴッホ',
        rightStation: '夢',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>黒澤明の『夢』（1990年）は、黒澤が実際に繰り返し見た夢をもとにした八つの短い話でできている。その一つ「鴉」で、ゴッホを演じたのは映画監督のマーティン・スコセッシだった。</strong></p>' +
          '<p>絵を学ぶ若者が、ゴッホの絵の中に入りこみ、麦畑で画家本人に出会って言葉を交わす。若者を演じたのは寺尾聰である。スコセッシは『グッドフェローズ』を監督していたさなかに来日し、北海道・女満別町の麦畑でのロケに加わった。</p>' +
          '<p>『夢』は、黒澤が45年ぶりにひとりで脚本を書いた映画でもあった。</p>'
      }
    },

    {
      id: 'seed-george-bernard-shaw--bob-dylan',
      createdAt: '2026-11-28T10:41:00.000Z',
      updatedAt: '2026-11-28T10:41:00.000Z',
      a: W.lShaw,
      b: W.xDylan,
      context: {
        routeName: '二つの賞',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ノーベル文学賞とアカデミー賞',
        score: [5, 4, 4, 3],
        headline: 'ノーベル賞とオスカー、\n両方を持つ二人。',
        slug: 'george-bernard-shaw--bob-dylan',
        relation: 'ジョージ・バーナード・ショー ── ノーベル文学賞とアカデミー賞 ── ボブ・ディラン',
        leftStation: 'バーナード・ショー',
        rightStation: 'ボブ・ディラン',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>ノーベル文学賞とアカデミー賞の両方を受けた人は、これまでに二人しかいないとされる。劇作家ジョージ・バーナード・ショーと、ボブ・ディランである。</strong></p>' +
          '<p>ショーは1925年にノーベル文学賞を受け、1938年の映画『ピグマリオン』の脚本でアカデミー賞を受けた。原作は自身の戯曲で、のちのミュージカル『マイ・フェア・レディ』のもとになった作品だ。</p>' +
          '<p>ディランは2001年、映画『ワンダー・ボーイズ』のための「シングス・ハヴ・チェンジド」でアカデミー歌曲賞を受けた。そして2016年、ノーベル文学賞を受けている。</p>'
      }
    },

    {
      id: 'seed-happy-end--lost-in-translation',
      createdAt: '2026-11-28T10:40:00.000Z',
      updatedAt: '2026-11-28T10:40:00.000Z',
      a: W.lHappyend,
      b: W.xLit,
      context: {
        routeName: '東京の夜の歌',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「風をあつめて」',
        score: [4, 5, 4, 4],
        headline: '東京に迷う二人に、\nはっぴいえんどの歌。',
        slug: 'happy-end--lost-in-translation',
        relation: 'はっぴいえんど ── 「風をあつめて」 ── ソフィア・コッポラ『ロスト・イン・トランスレーション』',
        leftStation: 'はっぴいえんど',
        rightStation: 'ロスト・イン・トランスレーション',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>ソフィア・コッポラ監督の『ロスト・イン・トランスレーション』（2003年）には、はっぴいえんどの「風をあつめて」が使われている。</strong></p>' +
          '<p>映画は、東京のホテルに滞在するアメリカ人の中年俳優と若い女性が、言葉の通じない街で心を通わせる物語。サウンドトラックには、ジーザス＆メリー・チェインやマイ・ブラッディ・ヴァレンタインの曲と並んで、はっぴいえんどの曲が選ばれた。</p>' +
          '<p>「風をあつめて」は1971年のアルバム『風街ろまん』の一曲で、作詞は松本隆、作曲は細野晴臣である。</p>'
      }
    },

    {
      id: 'seed-lost-in-translation--francis-ford-coppola',
      createdAt: '2026-11-28T10:39:00.000Z',
      updatedAt: '2026-11-28T10:39:00.000Z',
      a: W.xLit,
      b: W.coppola,
      context: {
        routeName: 'ウイスキーの広告',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'サントリーの広告',
        score: [4, 4, 4, 3],
        headline: '父と黒澤のCMが、\n娘の映画の設定に。',
        slug: 'lost-in-translation--francis-ford-coppola',
        relation: 'ソフィア・コッポラ『ロスト・イン・トランスレーション』 ── サントリーの広告 ── フランシス・フォード・コッポラ',
        leftStation: 'ロスト・イン・トランスレーション',
        rightStation: 'コッポラ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>『ロスト・イン・トランスレーション』でビル・マーレイが演じる俳優は、サントリーのウイスキーの広告を撮るために東京へ来ている。</strong></p>' +
          '<p>この設定は、監督ソフィア・コッポラの父フランシス・フォード・コッポラと黒澤明による、1970年代のサントリーウイスキーの広告から思いついたものだという。</p>' +
          '<p>『地獄の黙示録』の監督である父は、ジョージ・ルーカスとともに、黒澤の『影武者』の海外版で製作総指揮にも名を連ねた。父の日本での記憶が、娘の映画の一場面に入りこんでいる。</p>'
      }
    },

    {
      id: 'seed-la-nausee--nobel-literature-laureates',
      createdAt: '2026-11-28T10:38:00.000Z',
      updatedAt: '2026-11-28T10:38:00.000Z',
      a: W.lNausea,
      b: W.nobel,
      context: {
        routeName: '辞退した作家',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1964年の辞退',
        score: [4, 4, 4, 3],
        headline: '『嘔吐』の作家は、\nノーベル賞を断った。',
        slug: 'la-nausee--nobel-literature-laureates',
        relation: 'サルトル『嘔吐』 ── 1964年の辞退 ── ノーベル文学賞受賞者',
        leftStation: '嘔吐',
        rightStation: 'ノーベル文学賞',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1964年、ノーベル文学賞はジャン＝ポール・サルトルに贈られた。しかしサルトルは、それを辞退しようとした。</strong></p>' +
          '<p>理由は、公的な栄誉はいつも断ってきたこと、そして作家は自分を制度にしてはならない、という考えだった。賞はそれでも授与されたものとして記録されている。</p>' +
          '<p>サルトルの最初の小説『嘔吐』（1938年）は、港町に暮らす男の日記の形をとる。七年前の1957年には、サルトルが書評で論じた『異邦人』の作者カミュが、44歳で同じ賞を受けていた。</p>'
      }
    },

    {
      id: 'seed-diem-xua--tendo-yoshimi',
      createdAt: '2026-11-28T12:00:00.000Z',
      updatedAt: '2026-11-28T12:00:00.000Z',
      a: W.vDiemxua,
      b: W.vTendo,
      context: {
        routeName: '紅白のトリ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '第54回NHK紅白歌合戦',
        score: [5, 5, 4, 4],
        headline: '紅白の紅組のトリは、\nベトナムの歌だった。',
        slug: 'diem-xua--tendo-yoshimi',
        relation: 'チン・コン・ソン「美しい昔」 ── 第54回NHK紅白歌合戦 ── 天童よしみ',
        leftStation: '美しい昔',
        rightStation: '天童よしみ',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>2003年の第54回NHK紅白歌合戦で、紅組のトリを務めた天童よしみが歌ったのは「美しい昔」。ベトナムの作曲家チン・コン・ソンが1960年に作った「Diem Xua」の日本語版だった。</strong></p>' +
          '<p>1970年、来日したベトナムの歌手カイン・リーが、大阪万博のステージでこの歌を歌っている。1979年には、近藤紘一のノンフィクションを原作とするNHKドラマ『サイゴンから来た妻と娘』の主題歌になり、「美しい昔」と改題された。</p>' +
          '<p>2002年、天童はNHKの番組でこの曲のルーツを訪ねた。翌年アルバムに収め、その年の紅白で歌った。外国の曲が紅白のトリで歌われたのは、これが初めてだったとされる。</p>'
      }
    },

    {
      id: 'seed-tran-anh-hung--norwegian-wood',
      createdAt: '2026-11-28T11:59:00.000Z',
      updatedAt: '2026-11-28T11:59:00.000Z',
      a: W.vTran,
      b: W.vNorwegian,
      context: {
        routeName: '四年かかった許可',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『ノルウェイの森』（2010年）',
        score: [4, 5, 4, 4],
        headline: 'ダナン生まれの監督が\n撮ったノルウェイの森。',
        slug: 'tran-anh-hung--norwegian-wood',
        relation: 'トラン・アン・ユン ── 映画『ノルウェイの森』（2010年） ── 村上春樹『ノルウェイの森』',
        leftStation: 'トラン・アン・ユン',
        rightStation: 'ノルウェイの森',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>2010年の映画『ノルウェイの森』を撮ったのは、ベトナム・ダナン生まれの監督トラン・アン・ユンだった。</strong></p>' +
          '<p>トランは12歳のころ、戦争を逃れて家族とフランスへ渡った。1993年の長編第一作『青いパパイヤの香り』で、カンヌ国際映画祭のカメラ・ドールを受けている。</p>' +
          '<p>監督とプロデューサーによれば、村上春樹から映画化の許可を得るまでに4年かかった。主演は松山ケンイチ、菊地凛子、水原希子。ビートルズの原曲「ノルウェーの森」の使用も、異例の許諾を得た。レコード店の店長を細野晴臣、療養所の門番を高橋幸宏が演じている。</p>'
      }
    },

    {
      id: 'seed-phan-boi-chau--asaba-sakitaro',
      createdAt: '2026-11-28T11:58:00.000Z',
      updatedAt: '2026-11-28T11:58:00.000Z',
      a: W.vPhan,
      b: W.vAsaba,
      context: {
        routeName: '報恩の碑',
        label: 'CONTEXT',
        kind: '事実',
        hub: '常林寺の記念碑',
        score: [5, 5, 4, 4],
        headline: '恩人の死を知り、\n海を渡って碑を建てた。',
        slug: 'phan-boi-chau--asaba-sakitaro',
        relation: 'ファン・ボイ・チャウ ── 常林寺の記念碑 ── 浅羽佐喜太郎',
        leftStation: 'ファン・ボイ・チャウ',
        rightStation: '浅羽佐喜太郎',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>1918年、静岡県の東浅羽村（いまの袋井市）の常林寺に、高さ2.7メートルの石碑が建った。建てたのはベトナムの民族運動家ファン・ボイ・チャウ。8年前に亡くなった医師・浅羽佐喜太郎への報恩の碑だった。</strong></p>' +
          '<p>ファンは1905年に来日し、ベトナムの若者を日本に留学させる東遊運動を起こした。資金に苦しむファンに、浅羽は1700円もの大金を提供したと伝わる。</p>' +
          '<p>1909年、フランスの働きかけで留学生は国外退去を命じられ、二人は再会を約して別れた。浅羽は翌年、43歳で亡くなる。中国でその死を知ったファンは、1917年に偽名で日本に入り、翌年、村の人々の援助を得て碑を建てた。</p>'
      }
    },

    {
      id: 'seed-fujiko-f-fujio--doraemon-vietnam',
      createdAt: '2026-11-28T11:57:00.000Z',
      updatedAt: '2026-11-28T11:57:00.000Z',
      a: W.vFujiko,
      b: W.vDoremon,
      context: {
        routeName: '印税の行き先',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ドラえもん教育基金',
        score: [5, 5, 4, 4],
        headline: '受け取るはずの印税を、\n作者は子どもに託した。',
        slug: 'fujiko-f-fujio--doraemon-vietnam',
        relation: '藤子・F・不二雄 ── ドラえもん教育基金 ── ベトナム語版『ドラえもん』（Đôrêmon）',
        leftStation: '藤子・F・不二雄',
        rightStation: 'ベトナム語版ドラえもん',
        author: AI,
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>ベトナムでは1992年、キムドン出版社が『ドラえもん』を「Đôrêmon」の題で出しはじめた。正規版より前に出回った版は、1000万部以上売れたとされる。</strong></p>' +
          '<p>正規の契約を結ぶにあたり、ベトナム側はそれまでの印税を作者に支払いたいと申し出た。藤子・F・不二雄の答えは、そのお金を現地の子どもたちのために役立ててほしい、というものだった。</p>' +
          '<p>1996年1月、作者も立ち会って、ドラえもんの名を冠した子どものための教育基金が調印された。基金は貧しい家庭の子どもに奨学金を贈りつづけ、2026年に30年を迎えた。訪問先で四次元ポケットは持っていないのかと聞かれた作者は、ドラえもんの分と予備の二つしかないから、と答えたという。</p>'
      }
    },

    {
      id: 'seed-did-someone-happen-to-mention-me--william-shakespeare',
      createdAt: '2026-12-04T07:35:45.906Z',
      updatedAt: '2026-12-04T07:35:45.906Z',
      a: W.lOreno,
      b: W.lShakespeare,
      context: {
        routeName: 'グローブ座の『リア王』',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『リア王』のグローブ座公演',
        score: [3, 3, 4, 4],
        headline: '配信ドラマの幕開けは、\nシェイクスピアの舞台。',
        slug: 'did-someone-happen-to-mention-me--william-shakespeare',
        relation: '『俺のこと、なんか言ってた？』 ── 『リア王』のグローブ座公演 ── ウィリアム・シェイクスピア',
        leftStation: '『俺のこと、なんか言ってた？』',
        rightStation: 'ウィリアム・シェイクスピア',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>ドラマ『俺のこと、なんか言ってた？』の主人公は、ロンドンのグローブ座でシェイクスピア『リア王』の主役を演じる。</strong></p>' +
          '<p>Netflixの公式紹介によると、高瀬川玄はロンドン公演で成功を収めて帰国する俳優だ。予告編では、グローブ座で拍手を浴びる『リア王』の舞台が、彼の栄光の頂点として描かれる。</p>' +
          '<p>グローブ座は、シェイクスピアの名を冠したロンドンの劇場である。ドラマはその舞台に彼の戯曲を置き、現代の俳優の物語を始める。1564年生まれの劇作家と2026年の配信ドラマは、作品の上演という一点でつながっている。</p>'
      }
    },

    {
      id: 'seed-rms-titanic--hosono-masabumi',
      createdAt: '2026-12-05T07:08:44.490Z',
      updatedAt: '2026-12-05T07:08:44.490Z',
      a: W.lTitanic,
      b: W.lMasabumi,
      context: {
        routeName: '遭難手記の航路',
        label: 'CONTEXT',
        kind: '事実',
        hub: '船内便箋の手記',
        score: [3, 4, 4, 5],
        headline: '沈む船から届いた\n便箋の記録',
        slug: 'rms-titanic--hosono-masabumi',
        relation: 'タイタニック号 ── 船内便箋の手記 ── 細野正文',
        leftStation: 'タイタニック号',
        rightStation: '細野正文',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>タイタニック号の二等船客だった細野正文は、救助後、船内の便箋に遭難の経験を書き残した。</strong></p>' +
          '<p>細野はロシア留学から帰る途中、サウサンプトンで乗船した。氷山衝突後の混乱や、救命ボートから見た船の沈没、救助船カルパチアでの様子を、便箋の表裏に記したという。</p>' +
          '<p>その便箋はホワイト・スター・ラインの印と船名、会社名の透かしが入る資料で、細野の子孫から横浜みなと博物館に寄託された。船の名が印刷された紙に、船客自身の航海の記録が残った。</p>'
      }
    },

    {
      id: 'seed-tengoku-book--harada-tomoyo',
      createdAt: '2026-12-05T10:09:45.878Z',
      updatedAt: '2026-12-05T10:09:45.878Z',
      a: W.tengokubook,
      b: W.harada,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '1984年の映画化',
        score: [2, 4, 5, 4],
        headline: '小説の島へ、\n原田知世が旅立つ。',
        slug: 'tengoku-book--harada-tomoyo',
        relation: '森村桂『天国にいちばん近い島』 ── 1984年の映画化 ── 原田知世',
        leftStation: '森村桂の小説',
        rightStation: '原田知世',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>森村桂の小説『天国にいちばん近い島』は、1984年に原田知世主演の映画となった。</strong></p>' +
          '<p>KADOKAWAの作品情報によれば、映画は1984年12月15日公開。原田知世が出演者の筆頭に記され、原作は森村桂、監督は大林宣彦とある。</p>' +
          '<p>小説の刊行は1966年、映画公開はその18年後だ。原作の旅の物語は、映画では原田知世が演じる少女・万里の旅として描かれた。書名を共有するだけでなく、原作と主演者という形で、二つは一本の映画を介して結ばれている。</p>'
      }
    },

    {
      id: 'seed-johnny-depp--the-zero-theorem',
      createdAt: '2026-12-06T00:00:54.755Z',
      updatedAt: '2026-12-06T00:00:54.755Z',
      a: W.depp,
      b: W.zero,
      context: {
        routeName: '幻の再会',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'テリー・ギリアム',
        score: [4, 3, 4, 4],
        headline: 'デップがいた企画\nギリアムが撮った未来',
        slug: 'johnny-depp--the-zero-theorem',
        relation: 'ジョニー・デップ ── テリー・ギリアム ── テリー・ギリアム『ゼロの未来』',
        leftStation: 'ジョニー・デップ',
        rightStation: 'ゼロの未来',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>ジョニー・デップは、テリー・ギリアムの『ゼロの未来』に先立ち、別のギリアム映画で主演する予定だった。</strong></p>' +
          '<p>その作品は、ミゲル・デ・セルバンテスの小説をもとにした『ドン・キホーテを殺した男』である。2000年に撮影が始まったが、制作は初週のうちに深刻な問題に直面して中断したと、ギリアム作品のプレス資料は記している。</p>' +
          '<p>ギリアムは2012年、撮影地をブカレストに定めて『ゼロの未来』を再始動させた。こちらの主演はクリストフ・ヴァルツで、デップは出演していない。ひとりの監督を介して、完成に至らなかった企画と、後に完成した映画がつながる。</p>'
      }
    },

    {
      id: 'seed-the-wind-rises--thomas-mann',
      createdAt: '2026-12-06T03:02:27.320Z',
      updatedAt: '2026-12-06T03:02:27.320Z',
      a: W.xKazetachinu,
      b: W.lMann,
      context: {
        routeName: 'カストルプの橋',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『魔の山』のハンス・カストルプ',
        score: [4, 3, 4, 4],
        headline: 'マンの主人公が、\nジブリ映画に現れる。',
        slug: 'the-wind-rises--thomas-mann',
        relation: '宮崎駿『風立ちぬ』 ── 『魔の山』のハンス・カストルプ ── トーマス・マン',
        leftStation: '風立ちぬ',
        rightStation: 'トーマス・マン',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>『風立ちぬ』に現れるドイツ人カストルプは、トーマス・マンの小説『魔の山』の主人公と同じ名を持つ。</strong></p>' +
          '<p>映画では、カストルプが二郎に滞在先を「魔の山」と呼び、日本とドイツの行く末を語る。新潮社の記事も、人物名とこの台詞を『魔の山』への明確な手がかりとして紹介している。</p>' +
          '<p>さらにシネマトゥデイが紹介する企画書には、二郎の人物像を「トーマス・マン（とヘッセ）を愛読」と記した箇所がある。マン本人が映画に関わったわけではないが、作品の中で主人公の名と小説の題がつながり、作者へ線が伸びている。</p>'
      }
    },

    {
      id: 'seed-the-war-of-the-worlds--h-g-wells',
      createdAt: '2026-12-06T06:03:26.247Z',
      updatedAt: '2026-12-06T06:03:26.247Z',
      a: W.wotw,
      b: W.lWells,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '1898年の初版',
        score: [1, 4, 3, 5],
        headline: '火星人を描いた作者、\n初版の余白にも。',
        slug: 'the-war-of-the-worlds--h-g-wells',
        relation: 'H・G・ウェルズ『宇宙戦争』 ── 1898年の初版 ── H・G・ウェルズ',
        leftStation: '『宇宙戦争』',
        rightStation: 'ウェルズ',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>H・G・ウェルズは『宇宙戦争』を書き、1898年にロンドンのウィリアム・ハイネマン社から初版を刊行した。</strong></p>' +
          '<p>この小説はその前年、英国の『ピアソンズ・マガジン』と米国の『コスモポリタン』で連載されている。単行本は連載を経て刊行された形であり、初版の記録は作者と作品の結びつきを書誌の上でも確かめさせる。</p>' +
          '<p>シドニー大学図書館所蔵の初版本を紹介するページには、ウェルズが雑誌版の挿絵に批評を書き加えた二頁も掲載されている。作者の名は表紙の署名にとどまらず、物語の視覚的な受け止め方にまで関わっていた。</p>'
      }
    },

    {
      id: 'seed-gyoza-sakaba-kachidoki--zhou-tokyo-diary',
      createdAt: '2026-12-06T09:04:55.453Z',
      updatedAt: '2026-12-06T09:04:55.453Z',
      a: W.gyoza,
      b: ZHOU,
      context: {
        routeName: '神田の食卓',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '中国名菜『漢陽楼』',
        score: [4, 3, 3, 3],
        headline: '勝どきの餃子から\n周恩来の日記へ',
        slug: 'gyoza-sakaba-kachidoki--zhou-tokyo-diary',
        relation: '餃子酒場（勝どき店） ── 中国名菜『漢陽楼』 ── 周恩来『十九歳の東京日記』',
        leftStation: '餃子酒場',
        rightStation: '十九歳の東京日記',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>勝どきの餃子酒場と周恩来の日記は、神田の中国料理店「漢陽楼」を介してつながる。</strong></p>' +
          '<p>餃子酒場（勝どき店）の公式案内には、餃子三種盛りや水餃子、刀削麺が並ぶ。店は中央区勝どき二丁目にあり、駅から徒歩三分と案内されている。</p>' +
          '<p>一方、周恩来が東京留学中につけた日記には、1918年1月27日に友人と漢陽楼で食事をした記録がある。漢陽楼は1911年に料理店として始まり、周が訪ねた当時の店は現在の神保町古書店街付近にあったという。勝どきの一皿と日記の一行は、東京の中華料理店という縁で結ばれている。</p>'
      }
    },

    {
      id: 'seed-heart-of-darkness--john-galsworthy',
      createdAt: '2026-12-07T00:01:06.896Z',
      updatedAt: '2026-12-07T00:01:06.896Z',
      a: W.hod,
      b: W.lGalsworthy,
      context: {
        routeName: 'トーレンス号の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'トーレンス号',
        score: [4, 3, 4, 3],
        headline: '船上の出会いが\n友情と文学を結ぶ',
        slug: 'heart-of-darkness--john-galsworthy',
        relation: 'ジョセフ・コンラッド『闇の奥』 ── トーレンス号 ── ジョン・ゴールズワージー',
        leftStation: '闇の奥',
        rightStation: 'ゴールズワージー',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>『闇の奥』の作者コンラッドとゴールズワージーは、1893年に帆船トーレンス号で出会い、生涯にわたる友情を結んだ。</strong></p>' +
          '<p>ゴールズワージーはオーストラリアから南アフリカへ向かう航海中、船員だったコンラッドと知り合った。コンラッドは当時すでに小説を書きはじめていたが、二人ともまだ作家として世に出る前だった。</p>' +
          '<p>コンラッドは後年の手紙で、二人の親しい友情はその航海に始まり、ゴールズワージーはケープタウンで下船した後、ロンドンで自分を訪ねてきたと記している。ゴールズワージーも追悼文で、文学を学びはじめた自分にコンラッドが親切だったと振り返った。1899年刊の『闇の奥』より六年前、海上の出会いが二人の文学者を結んでいた。</p>'
      }
    },

    {
      id: 'seed-parasyte--historie',
      createdAt: '2026-12-07T03:01:11.233Z',
      updatedAt: '2026-12-07T03:01:11.233Z',
      a: W.kiseiju,
      b: W.historie,
      context: {
        routeName: '岩明均の二作',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '岩明均',
        score: [2, 3, 4, 5],
        headline: '現代の寄生生物から、\n古代の歴史を描く。',
        slug: 'parasyte--historie',
        relation: '岩明均『寄生獣』 ── 岩明均 ── 岩明均『ヒストリエ』',
        leftStation: '寄生獣',
        rightStation: 'ヒストリエ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>『寄生獣』と『ヒストリエ』は、岩明均が描いた二作である。前者は1993年に講談社漫画賞を受賞し、後者は文化庁メディア芸術祭マンガ部門大賞を受賞した。</strong></p>' +
          '<p>岩明は1960年、東京都に生まれた。1985年に『ゴミの海』でデビューし、『寄生獣』は月刊『アフタヌーン』連載中の1993年に第17回講談社漫画賞を受けた。</p>' +
          '<p>『ヒストリエ』は紀元前の古代オリエントを舞台に、後にアレクサンダー大王の書記官となるエウメネスの生涯を描く歴史漫画だ。文化庁メディア芸術祭の紹介文は、これを岩明が漫画家デビュー前から温めていた物語と記している。二作を結ぶのは同じ作者だが、その先には現代の生命を問う物語と、古代の記録に残る人々を描く物語が並ぶ。</p>'
      }
    },

    {
      id: 'seed-lumumba--joseph-conrad',
      createdAt: '2026-12-07T06:01:36.627Z',
      updatedAt: '2026-12-07T06:01:36.627Z',
      a: W.lumumba,
      b: W.conrad,
      context: {
        routeName: 'コンゴ表象',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'コンゴの歴史',
        score: [4, 3, 4, 4],
        headline: '小説から映画へ\nコンゴを描く',
        slug: 'lumumba--joseph-conrad',
        relation: 'ラウル・ペック『ルムンバの叫び』 ── コンゴの歴史 ── ジョセフ・コンラッド',
        leftStation: 'ルムンバの叫び',
        rightStation: 'ジョセフ・コンラッド',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>ラウル・ペックの映画『ルムンバの叫び』とコンラッドの小説は、コンゴをめぐる歴史を描いた作品として結びつく。</strong></p>' +
          '<p>コンラッドの『闇の奥』は、植民地時代のコンゴを舞台にした小説だ。ペックの映画は、1960年の独立後に初代首相となったパトリス・ルムンバの生涯を描く。作品の時代は異なるが、コンゴの植民地支配とその後を考える入口になる。</p>' +
          '<p>映画のプレスキットによれば、ペックは当初、欧州人が「地獄への下降」を経験して帰還する筋書きの脚本を提案されていた。彼はその案に応じず、自らが知る国と、身近な人物であるルムンバを主題に選んだ。後年の研究論文は、コンラッドからペックまで、コンゴがアフリカの歴史的変化を描く文化表現に繰り返し登場してきたと位置づける。</p>'
      }
    },

    {
      id: 'seed-kanyoro--zhou-enlai',
      createdAt: '2026-12-07T09:02:22.906Z',
      updatedAt: '2026-12-07T09:02:22.906Z',
      a: KANYO,
      b: W.zhou,
      context: {
        routeName: '日記に残る店',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1918年1月27日の日記',
        score: [3, 4, 3, 3],
        headline: '留学生の日記に、\n店の名が刻まれた。',
        slug: 'kanyoro--zhou-enlai',
        relation: '中国名菜『漢陽楼』 ── 1918年1月27日の日記 ── 周恩来',
        leftStation: '漢陽楼',
        rightStation: '周恩来',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>周恩来は留学中の日記に、友人と漢陽楼へ食事に行ったことを記している。</strong></p>' +
          '<p>日中友好新聞の記事によれば、その日付は1918年1月27日である。漢陽楼が開店したのは1911年。東京に来た周恩来と、留学生たちの食事や宿を支えた店が、日記の一行で結ばれる。</p>' +
          '<p>その日記は後に『周恩来「十九歳の東京日記」』として刊行され、店名が実名で記されたことで漢陽楼が注目を集めた。店の公式サイトも、日記に漢陽楼の名が登場すると紹介している。食卓の記録は、店の歴史をたどる手がかりにもなった。</p>'
      }
    },

    {
      id: 'seed-rms-titanic--hosono-haruomi',
      createdAt: '2026-12-08T01:22:45.025Z',
      updatedAt: '2026-12-08T01:22:45.025Z',
      a: W.lTitanic,
      b: W.lHaruomi,
      context: {
        routeName: '生還者の孫',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '細野正文',
        score: [4, 4, 3, 4],
        headline: '沈没船の記憶は、\n孫の音楽へ渡った。',
        slug: 'rms-titanic--hosono-haruomi',
        relation: 'タイタニック号 ── 細野正文 ── 細野晴臣',
        leftStation: 'タイタニック号',
        rightStation: '細野晴臣',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>細野晴臣の祖父・細野正文は、タイタニック号の遭難から生還した乗客である。</strong></p>' +
          '<p>細野晴臣本人は、祖父がタイタニック号から助かった一人だという話を受け、船にまつわる想像をインタビューで語っている。PAPERSKYの記事には、クイーン・エリザベス号に乗ったら沈むかもしれない、という冗談も記録されている。</p>' +
          '<p>細野正文の孫という縁は、映画『銀河鉄道の夜』を介してさらに船の記憶に重なる。文春オンラインの記事によれば、細野は同作の音楽を担当し、原作にもタイタニック遭難を思わせるエピソードがある。船から孫へ、家族の来歴と作品の音が一本につながる。</p>'
      }
    },

    {
      id: 'seed-der-zauberberg--romain-rolland',
      createdAt: '2026-12-08T05:09:07.274Z',
      updatedAt: '2026-12-08T05:09:07.274Z',
      a: W.lZauberberg,
      b: W.lRolland,
      context: {
        routeName: '戦時の論争',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『非政治的人間の考察』',
        score: [4, 3, 4, 3],
        headline: '戦時論争の余波が\n『魔の山』へ続く',
        slug: 'der-zauberberg--romain-rolland',
        relation: 'トーマス・マン『魔の山』 ── 『非政治的人間の考察』 ── ロマン・ロラン',
        leftStation: '魔の山',
        rightStation: 'ロマン・ロラン',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>ロマン・ロランは第一次世界大戦中、トーマス・マンの論考を批判し、その反応は『非政治的人間の考察』を経て『魔の山』の成立背景へ連なる。</strong></p>' +
          '<p>1914年の「戦争における思索」でマンはドイツの戦争を擁護し、ロランはその論考に強く反発した。マンは1918年の『非政治的人間の考察』でロランを批判し、ドイツの伝統に基づく非政治性を論じた。</p>' +
          '<p>ドイツ伝記アカデミーの略伝は、マンが『非政治的人間の考察』でロランら批判者に応じたのち、思想を変化させ、1924年刊の『魔の山』を完成させたと記す。二人が直接会った記録は確認されていない。つながりは親交ではなく、戦時の論争がマンの思想の転換をはさみ、小説へ至る経路にある。</p>'
      }
    },

    {
      id: 'seed-hosono-masabumi--titanic-1997',
      createdAt: '2026-12-08T08:09:13.708Z',
      updatedAt: '2026-12-08T08:09:13.708Z',
      a: W.lMasabumi,
      b: W.lTitanicFilm,
      context: {
        routeName: '生還の再注目',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1997年の映画公開',
        score: [4, 4, 4, 5],
        headline: '映画が呼び戻した、\n生存者の手紙。',
        slug: 'hosono-masabumi--titanic-1997',
        relation: '細野正文 ── 1997年の映画公開 ── ジェームズ・キャメロン『タイタニック』',
        leftStation: '細野正文',
        rightStation: '映画『タイタニック』',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>1997年、ジェームズ・キャメロン監督の『タイタニック』公開で細野正文への関心が再燃し、遺族は妻宛ての手紙を公表した。</strong></p>' +
          '<p>細野は1912年、タイタニック号から救命ボートで救助された唯一の日本人乗客だった。帰国後には非難を浴びたが、船上での経験を自ら記した手紙が家族に残されていた。</p>' +
          '<p>映画の公開後、遺族がその手紙を公にしたことで、細野の生還をめぐる経緯は本人の記録から読み直されることになった。映画の物語に細野が登場するわけではない。だが1997年の作品は、彼の記憶を社会に再び結びつける契機となった。</p>'
      }
    },

    {
      id: 'seed-war-of-the-worlds-2005--christopher-nolan',
      createdAt: '2026-12-09T02:17:24.410Z',
      updatedAt: '2026-12-09T02:17:24.410Z',
      a: W.wotwfilm,
      b: W.nolan,
      context: {
        routeName: '助言のバトン',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ダンケルク』への助言',
        score: [4, 3, 4, 3],
        headline: '宇宙侵略を撮った監督が\n戦争映画の調査を助言',
        slug: 'war-of-the-worlds-2005--christopher-nolan',
        relation: 'スピルバーグ『宇宙戦争』 ── 『ダンケルク』への助言 ── クリストファー・ノーラン',
        leftStation: '『宇宙戦争』',
        rightStation: 'ノーラン',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>『宇宙戦争』を監督したスティーヴン・スピルバーグは、『ダンケルク』の準備中、クリストファー・ノーランに歴史調査を優先するよう助言した。</strong></p>' +
          '<p>スピルバーグは、第二次世界大戦を描いた『プライベート・ライアン』を手がけた経験を踏まえ、想像力よりも調査に重きを置くよう伝えたという。ノーランはその助言を受け、ダンケルク撤退作戦を描く映画の制作に臨んだ。</p>' +
          '<p>この二作の接点は、宇宙人の侵略と実際の戦争を重ねることではなく、戦争映画を作った監督から次の監督へ渡された助言にある。『宇宙戦争』では現代の家族の視点から侵略を描いたスピルバーグが、ノーランには史実を扱う姿勢を伝えている。</p>'
      }
    },

    {
      id: 'seed-minakata-toki-letters--minakata-kumagusu',
      createdAt: '2026-12-09T08:18:41.936Z',
      updatedAt: '2026-12-09T08:18:41.936Z',
      a: W.letters,
      b: W.minakata,
      context: {
        routeName: '宛先の曼荼羅',
        label: 'CONTEXT',
        kind: '事実',
        hub: '土宜法竜宛書簡',
        score: [3, 4, 4, 5],
        headline: '書簡の宛先に、\n熊楠の宇宙図。',
        slug: 'minakata-toki-letters--minakata-kumagusu',
        relation: '『南方熊楠 土宜法竜 往復書簡』 ── 土宜法竜宛書簡 ── 南方熊楠',
        leftStation: '土宜法竜往復書簡',
        rightStation: '南方熊楠',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>往復書簡集が収めた熊楠の土宜法竜宛書簡には、後に「南方マンダラ」と呼ばれる図が描かれている。</strong></p>' +
          '<p>国立国会図書館の書誌によれば、この本は1990年刊で、熊楠から土宜宛の24通と、土宜から熊楠宛の31通を収録する。二人のやりとりを編集した書籍であり、南方熊楠の名は単なる解説上の共通語ではない。</p>' +
          '<p>田辺市の南方熊楠顕彰館は、1903年7月18日と8月8日付の土宜宛書簡に、南方マンダラと呼ばれる二つの図が描かれていると紹介する。書簡集は、熊楠がその宇宙観を相手に向けて記した手紙を伝える媒体でもある。</p>'
      }
    },

    {
      id: 'seed-kono-sekai-no-katasumi-ni--kotringo',
      createdAt: '2026-12-09T11:18:52.501Z',
      updatedAt: '2026-12-09T11:18:52.501Z',
      a: W.konosekai,
      b: W.kotringo,
      context: {
        routeName: '音楽を託す',
        label: 'CONTEXT',
        kind: '事実',
        hub: '劇伴・主題歌',
        score: [2, 4, 4, 5],
        headline: '一曲の縁が、\n映画の音を託す。',
        slug: 'kono-sekai-no-katasumi-ni--kotringo',
        relation: '『この世界の片隅に』 ── 劇伴・主題歌 ── コトリンゴ',
        leftStation: 'この世界の片隅に',
        rightStation: 'コトリンゴ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>2016年公開の映画『この世界の片隅に』では、コトリンゴが主題歌と作品全体の音楽を担当した。</strong></p>' +
          '<p>きっかけは、コトリンゴが2010年9月に片渕須直監督へ渡したカバーアルバム「picnic album 1」だった。公式プロダクションノートによると、監督は収録曲「悲しくてやりきれない」を制作中に聴き続け、パイロットフィルムや特報に使ったのち、映画全体の音楽も彼女に託した。</p>' +
          '<p>コトリンゴはインタビューで、すずの日常を描く映画に合わせて大きな編成を避け、ピアノを軸に監督と編成を相談したと話している。料理の場面では菜箸をリズムに使うなど、音楽は物語の暮らしの手触りにも結びついた。アルバムに入っていた一曲が、映画の音楽を担う関係へつながったのである。</p>'
      }
    },

    {
      id: 'seed-la-nausee--colin-wilson',
      createdAt: '2026-12-10T08:21:30.879Z',
      updatedAt: '2026-12-10T08:21:30.879Z',
      a: W.lNausea,
      b: W.wilson,
      context: {
        routeName: '批評の交差点',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『アウトサイダー』での論考',
        score: [3, 3, 4, 4],
        headline: '小説の吐き気を、\nウィルソンが読み解く。',
        slug: 'la-nausee--colin-wilson',
        relation: 'サルトル『嘔吐』 ── 『アウトサイダー』での論考 ── コリン・ウィルソン',
        leftStation: 'サルトル『嘔吐』',
        rightStation: 'コリン・ウィルソン',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>コリン・ウィルソンは『アウトサイダー』で、サルトル『嘔吐』を取り上げ、主人公ロカンタンの経験を論じた。</strong></p>' +
          '<p>1956年刊の『アウトサイダー』は、世界に居場所を感じられない「アウトサイダー」を文学作品から考察する本である。ウィルソン自身の回顧によれば、執筆初期の三章はバルビュス、サルトル、H・G・ウェルズの順に論じる構成だった。</p>' +
          '<p>同書の作品別案内では、『嘔吐』は第一章「盲人の国」で扱われる。ウィルソンは後年の文章で、ロカンタンの「吐き気」を、意識が世界をどう捉えるかという問題として読み直し、サルトルの悲観的な解釈に異議を唱えている。小説の感覚描写は、ウィルソンにとって思想を検討する具体的な足場でもあった。</p>'
      }
    },

    {
      id: 'seed-rms-titanic--the-sinking-of-the-titanic',
      createdAt: '2026-12-10T11:21:43.541Z',
      updatedAt: '2026-12-10T11:21:43.541Z',
      a: W.lTitanic,
      b: W.lSinking,
      context: {
        routeName: '沈没の旋律',
        label: 'CONTEXT',
        kind: '事実',
        hub: '船上楽団の賛美歌',
        score: [3, 4, 4, 5],
        headline: '沈む船の上で\n旋律は続いた。',
        slug: 'rms-titanic--the-sinking-of-the-titanic',
        relation: 'タイタニック号 ── 船上楽団の賛美歌 ── ギャビン・ブライヤーズ『タイタニック号の沈没』',
        leftStation: 'タイタニック号',
        rightStation: 'ブライヤーズの曲',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>タイタニック号の船上楽団が沈没時にも演奏を続けたという証言が、ギャビン・ブライヤーズの1969年の曲『タイタニック号の沈没』の出発点になった。</strong></p>' +
          '<p>船が沈む間、楽団は何を演奏したのか。無線士ハロルド・ブライドは、船が沈みゆく最後に「Autumn」を聴いたと証言した一方、別の証言や記録には「Nearer, My God, to Thee（主よ、みもとに近づかん）」も現れ、曲目には異説が残る。</p>' +
          '<p>ブライヤーズはこの食い違いも作品に取り込み、「Autumn」を軸に複数の旋律を扱った。初期の構想では、音楽が水中に沈んだ船とともに響きつづけるという想像も重ねられている。史実の断片と海底の余韻が、船そのものを音楽の素材へ変えたのである。</p>'
      }
    },

    {
      id: 'seed-john-galsworthy--lumumba',
      createdAt: '2026-12-11T03:02:26.703Z',
      updatedAt: '2026-12-11T03:02:26.703Z',
      a: W.lGalsworthy,
      b: W.lumumba,
      context: {
        routeName: 'コンラッド経由',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ジョセフ・コンラッド',
        score: [4, 3, 4, 3],
        headline: '豪州の船上で出会う\n百年後、映画へ続く',
        slug: 'john-galsworthy--lumumba',
        relation: 'ジョン・ゴールズワージー ── ジョセフ・コンラッド ── ラウル・ペック『ルムンバの叫び』',
        leftStation: 'ゴールズワージー',
        rightStation: 'ルムンバの叫び',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>1893年、豪州アデレードでジョン・ゴールズワージーは船員ジョセフ・コンラッドと出会い、そのコンゴ体験は後にラウル・ペックの映画『ルムンバの叫び』へつながる。</strong></p>' +
          '<p>ゴールズワージーはクリッパー船トレンス号でコンラッドと数週間を過ごした。コンラッドは当時、すでに小説を書き始めていたが、二人ともまだ小説家として世に出る前だった。ゴールズワージーは後年、コンラッドが自分の文学修業を支えてくれたと記している。</p>' +
          '<p>コンラッドは船員としてコンゴ川をさかのぼった経験を持ち、その経験をもとに小説『闇の奥』を書いた。約百年後、ハイチ出身の映画監督ラウル・ペックは、1960年のコンゴ独立とパトリス・ルムンバを描く映画を監督した。二人を結ぶのは、同じ人物との友情と、コンラッドが記録したコンゴの記憶である。</p>'
      }
    },

    {
      id: 'seed-shoplifters--hosono-masabumi',
      createdAt: '2026-12-11T07:24:16.448Z',
      updatedAt: '2026-12-11T07:24:16.448Z',
      a: W.manbiki,
      b: W.lMasabumi,
      context: {
        routeName: '音楽と血縁',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '細野晴臣',
        score: [4, 3, 4, 2],
        headline: '映画に流れる音楽、\n祖父はタイタニックに。',
        slug: 'shoplifters--hosono-masabumi',
        relation: '是枝裕和『万引き家族』 ── 細野晴臣 ── 細野正文',
        leftStation: '万引き家族',
        rightStation: '細野正文',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>是枝裕和『万引き家族』の音楽を担当した細野晴臣は、タイタニック号から生還した細野正文の孫である。</strong></p>' +
          '<p>映画の公式サイトは、細野晴臣を音楽担当として紹介している。2018年公開の本作で、彼は登場人物の感情の揺れを「優しく慎ましやかに」奏でた。</p>' +
          '<p>一方、細野正文は1912年、タイタニック号に乗った日本人乗客で、事故を生き延びた。報道記事は正文を晴臣の父方の祖父と記す。映画の音楽からたどると、作品のクレジットは海難史を生きた人物の家族史へつながる。</p>'
      }
    },

    {
      id: 'seed-nakoikan--glenn-gould',
      createdAt: '2026-12-12T03:01:39.967Z',
      updatedAt: '2026-12-12T03:01:39.967Z',
      a: NAKOI,
      b: GOULD,
      context: {
        routeName: '草枕を読む道',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '夏目漱石『草枕』',
        score: [4, 4, 4, 5],
        headline: '湯宿からカナダの\nピアニストへ',
        slug: 'nakoikan--glenn-gould',
        relation: '小天温泉『那古井館』 ── 夏目漱石『草枕』 ── グレン・グールド',
        leftStation: '那古井館',
        rightStation: 'グレン・グールド',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>那古井館の近くに残る漱石ゆかりの宿が『草枕』を生み、その小説を愛読したグレン・グールドは一章をラジオで朗読した。</strong></p>' +
          '<p>那古井館の公式案内から歩いて約二分の前田家別邸は、漱石が熊本五高の教師だった1898年に滞在した場所である。宿の公式ページも、近隣の前田家別邸を「夏目漱石ゆかりのみどころ」として紹介している。</p>' +
          '<p>熊本大学の漱石・八雲教育研究センターによれば、グールドは『草枕』を愛読し、ラジオ番組のために一章を朗読した。録音には小説の舞台である那古井も登場する。温泉宿の近くで生まれた小説が、海を越えたピアニストの声に乗り、また那古井の名を響かせたのである。</p>'
      }
    },

    {
      id: 'seed-der-zauberberg--rabindranath-tagore',
      createdAt: '2026-12-12T06:01:45.597Z',
      updatedAt: '2026-12-12T06:01:45.597Z',
      a: W.lZauberberg,
      b: W.lTagore,
      context: {
        routeName: 'ミュンヘンの邂逅',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'クルト・ヴォルフ邸',
        score: [4, 3, 4, 3],
        headline: '出版年の三年前\n二人はミュンヘンで',
        slug: 'der-zauberberg--rabindranath-tagore',
        relation: 'トーマス・マン『魔の山』 ── クルト・ヴォルフ邸 ── ラビンドラナート・タゴール',
        leftStation: '魔の山',
        rightStation: 'タゴール',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>『魔の山』刊行の三年前、トーマス・マンはミュンヘンのクルト・ヴォルフ邸でタゴールと顔を合わせていた。</strong></p>' +
          '<p>タゴールは1921年にドイツを訪れ、文学者クルト・ヴォルフの家で朗読した。その場にはマンも居合わせ、日記にはタゴールの印象を書き留めている。二人の接点は、後年の作品をめぐる交流ではなく、出版人の邸宅での一度の対面だった。</p>' +
          '<p>『魔の山』は1913年に執筆が始まり、第一次世界大戦による中断を経て1924年に刊行された。タゴールとの出会いはその完成より前にあたる。刊行年が同じというだけではない、作品の成立期に記録された作者と受賞詩人の接点である。</p>'
      }
    },

    {
      id: 'seed-romain-rolland--the-wind-rises',
      createdAt: '2026-12-12T09:03:19.965Z',
      updatedAt: '2026-12-12T09:03:19.965Z',
      a: W.lRolland,
      b: W.xKazetachinu,
      context: {
        routeName: '反戦の余韻',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '堀辰雄の文学世界',
        score: [4, 3, 4, 3],
        headline: 'ロランの余韻は、\n映画の原作へ続く。',
        slug: 'romain-rolland--the-wind-rises',
        relation: 'ロマン・ロラン ── 堀辰雄の文学世界 ── 宮崎駿『風立ちぬ』',
        leftStation: 'ロマン・ロラン',
        rightStation: '風立ちぬ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>ロマン・ロランの作品に惹かれた日本の知識人たちの文学的潮流に、堀辰雄の詩の世界も位置づけられている。</strong></p>' +
          '<p>関西大学の研究紀要は、軍国主義に背を向けた知識人たちがロランの作品や内面の抒情へ沈潜したと述べ、その流れと同じ根を持つものとして堀辰雄の詩の世界を挙げる。これはロランと堀辰雄の直接の交友を示す記録ではなく、日本で受容された文学の潮流を介するつながりである。</p>' +
          '<p>宮崎駿の映画『風立ちぬ』は、堀辰雄の同名小説の作者に敬意を込めた作品だ。映画データベースとスタジオジブリの作品紹介は、2013年公開、宮崎駿が原作・脚本・監督を担ったことを確認できる。ロランから堀辰雄の文学的環境へ、さらに映画へと、線は二段階で延びる。</p>'
      }
    },

    {
      id: 'seed-war-of-the-worlds-2005--h-g-wells',
      createdAt: '2026-12-13T00:02:06.553Z',
      updatedAt: '2026-12-13T00:02:06.553Z',
      a: W.wotwfilm,
      b: W.lWells,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『宇宙戦争』',
        score: [2, 4, 4, 5],
        headline: '火星人襲来、\nウェルズから映画へ',
        slug: 'war-of-the-worlds-2005--h-g-wells',
        relation: 'スピルバーグ『宇宙戦争』 ── 『宇宙戦争』 ── H・G・ウェルズ',
        leftStation: 'スピルバーグ版',
        rightStation: 'ウェルズ',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>スピルバーグの2005年映画『宇宙戦争』は、H・G・ウェルズの1898年刊行小説をもとにした作品である。</strong></p>' +
          '<p>映画の公式制作会社アンブリンは、作品をウェルズの古典を現代に語り直したものと紹介し、監督をスティーヴン・スピルバーグ、脚本をジョシュ・フリードマンとデヴィッド・コープと記している。AFIの映画カタログも、1898年ロンドン刊の小説を原作として明記する。</p>' +
          '<p>ウェルズの小説は1897年に雑誌連載が始まり、翌年に書籍として刊行された。舞台をヴィクトリア朝の英国から現代の米国へ移しながら、映画は地球外からの侵略という物語の核を受け継いだ。百年以上の距離を越えて、同じ題名が別の時代のスクリーンに現れた。</p>'
      }
    },

    {
      id: 'seed-la-nausee--vaslav-nijinsky',
      createdAt: '2026-12-13T03:03:08.040Z',
      updatedAt: '2026-12-13T03:03:08.040Z',
      a: W.lNausea,
      b: W.lNijinsky,
      context: {
        routeName: 'アウトサイダー論',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'コリン・ウィルソン『アウトサイダー』',
        score: [3, 3, 3, 3],
        headline: '小説の主人公と踊り手、\n一冊が結んだ二つの孤独',
        slug: 'la-nausee--vaslav-nijinsky',
        relation: 'サルトル『嘔吐』 ── コリン・ウィルソン『アウトサイダー』 ── ヴァーツラフ・ニジンスキー',
        leftStation: 'サルトル『嘔吐』',
        rightStation: 'ニジンスキー',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>コリン・ウィルソンは『アウトサイダー』で、サルトルの小説の主人公たちとニジンスキーを、時代の「疎外された者」を描く同じ議論に並べた。</strong></p>' +
          '<p>1956年刊のこの本は、文学や実在の人物を通じて、深く考えすぎる孤独な人物像を組み立てる。研究者ピーター・オズボーンも、ウィルソンがニジンスキーやサルトル作品の主人公らを、亡命者・異邦人・周縁者という現代の英雄像を描くために集めたと整理している。</p>' +
          '<p>ここで結ばれるのは、サルトルとニジンスキーの直接の交友ではない。小説の人物と舞踊家を並べたウィルソンの編集の仕事である。存在の偶然性を見つめる小説と、身体で舞台を切り開いた踊り手は、同じ「アウトサイダー」という見取り図に置かれた。</p>'
      }
    },

    {
      id: 'seed-rms-titanic--shoplifters',
      createdAt: '2026-12-13T06:03:11.781Z',
      updatedAt: '2026-12-13T06:03:11.781Z',
      a: W.lTitanic,
      b: W.manbiki,
      context: {
        routeName: '細野家の航路',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '細野晴臣',
        score: [4, 4, 5, 3],
        headline: '沈没船から映画へ\n細野家がつないだ音',
        slug: 'rms-titanic--shoplifters',
        relation: 'タイタニック号 ── 細野晴臣 ── 是枝裕和『万引き家族』',
        leftStation: 'タイタニック号',
        rightStation: '万引き家族',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>タイタニック号の生存者・細野正文は、映画『万引き家族』の音楽を手がけた細野晴臣の祖父である。</strong></p>' +
          '<p>1912年、細野正文はタイタニック号の沈没を生き延びた。細野晴臣はその孫にあたり、船上での体験を記した正文の手記は、タイタニック号の便箋に残されている。</p>' +
          '<p>一世紀あまり後、晴臣は是枝裕和監督の映画『万引き家族』（2018）の音楽を担当した。公式サイトにも「音楽 細野晴臣」と記されている。船から孫へ、そして映画へ。家族の名が、海難の記録と現代のスクリーンを一本につないでいる。</p>'
      }
    },

    {
      id: 'seed-affordance--bob-dylan',
      createdAt: '2026-12-13T09:03:16.718Z',
      updatedAt: '2026-12-13T09:03:16.718Z',
      a: W.affordance,
      b: W.xDylan,
      context: {
        routeName: '音楽の知覚',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '音楽的アフォーダンス',
        score: [4, 3, 4, 4],
        headline: '知覚の理論が、\n音楽の聴き方へ。',
        slug: 'affordance--bob-dylan',
        relation: 'アフォーダンス ── 音楽的アフォーダンス ── ボブ・ディラン',
        leftStation: 'アフォーダンス',
        rightStation: 'ボブ・ディラン',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>ギブソンのアフォーダンス理論は、音楽を聴くことにも応用され、ボブ・ディランの歌も「聴き手が何を感じ、どう応じるか」という知覚と行為の関係から考えられる。</strong></p>' +
          '<p>ジェームズ・J・ギブソンは1979年の著書『The Ecological Approach to Visual Perception』で、環境が生き物に提供する行為の可能性をアフォーダンスとして論じた。音楽研究ではこの考えを引き継ぎ、音楽を、聴き手が時間のなかで探索し応答する対象として扱う議論がある。</p>' +
          '<p>ボブ・ディランは2016年、アメリカの歌の伝統に新しい詩的表現をもたらしたとしてノーベル文学賞を受けた。二者に直接の交流があったという記録ではなく、知覚と行為をめぐる理論が、ディランのような歌を聴く経験を考える枠組みにも広がったというつながりである。</p>'
      }
    },

    {
      id: 'seed-apocalypse-now--lost-in-translation',
      createdAt: '2026-12-14T00:00:53.969Z',
      updatedAt: '2026-12-14T00:00:53.969Z',
      a: W.apocalypse,
      b: W.xLit,
      context: {
        routeName: '父の撮影現場',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'フィリピンでの撮影',
        score: [4, 4, 5, 4],
        headline: '幼い娘は、\n父の現場にいた。',
        slug: 'apocalypse-now--lost-in-translation',
        relation: 'コッポラ『地獄の黙示録』 ── フィリピンでの撮影 ── ソフィア・コッポラ『ロスト・イン・トランスレーション』',
        leftStation: '地獄の黙示録',
        rightStation: 'ロスト・イン・トランスレーション',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>ソフィア・コッポラは幼いころ、父フランシスの『地獄の黙示録』撮影にフィリピンで居合わせ、その記憶を後年の映画づくりへ持ち帰った。</strong></p>' +
          '<p>『地獄の黙示録』は1979年公開のフランシス・フォード・コッポラ監督作で、撮影の大部分はフィリピンで行われた。ソフィアは当時、父の撮影現場にいた子どもたちの一人だった。</p>' +
          '<p>彼女は後年、父の映画のセットで多くの時間を過ごしたと振り返っている。『ロスト・イン・トランスレーション』は2003年公開、ソフィアが脚本・監督を務めた作品である。父の現場で映画を見て育った少女が、東京を舞台に自らの映画を撮るまで、二つの作品は撮影現場という記憶で結ばれている。</p>'
      }
    },

    {
      id: 'seed-look-back--w-eugene-smith',
      createdAt: '2026-12-14T03:01:17.179Z',
      updatedAt: '2026-12-14T03:01:17.179Z',
      a: W.lookback,
      b: W.smith,
      context: {
        routeName: '描く背中',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '創作を続けること',
        score: [4, 4, 4, 3],
        headline: '描き続ける背中、\n写真と漫画に。',
        slug: 'look-back--w-eugene-smith',
        relation: '藤本タツキ『ルックバック』 ── 創作を続けること ── W・ユージン・スミス',
        leftStation: 'ルックバック',
        rightStation: 'W・ユージン・スミス',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>漫画家を描いた『ルックバック』と、写真家W・ユージン・スミスを結ぶのは、創作を続ける人の背中である。</strong></p>' +
          '<p>『ルックバック』では、藤野と京本が漫画への思いを通じて結ばれ、描き続ける日々が物語の軸になる。藤本タツキは公式インタビューで、作品に自身の経験を反映したと語り、中学生のころ、同年代で絵のうまい人を探していたことを明かしている。</p>' +
          '<p>スミスは戦地や各地の暮らしを撮り、写真エッセイを切り開いた写真家だ。京都国立近代美術館は、彼が被写体を深く理解し、写真を通じて現実の背後にある真実を表そうとしたと紹介する。</p>' +
          '<p>漫画と写真、描く対象も表現の手段も違う。それでも、作り手が対象に向き合い、手を動かし続ける時間を作品の中に刻む点に、二つの表現の接点が見える。</p>'
      }
    },

    {
      id: 'seed-rabindranath-tagore--thomas-mann',
      createdAt: '2026-12-14T06:02:05.815Z',
      updatedAt: '2026-12-14T06:02:05.815Z',
      a: W.lTagore,
      b: W.lMann,
      context: {
        routeName: 'ミュンヘンの朗読',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1921年6月8日の朗読会',
        score: [3, 3, 4, 2],
        headline: '朗読会に並んだ二人、\nマンは彼を見ていた。',
        slug: 'rabindranath-tagore--thomas-mann',
        relation: 'ラビンドラナート・タゴール ── 1921年6月8日の朗読会 ── トーマス・マン',
        leftStation: 'タゴール',
        rightStation: 'トーマス・マン',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>1921年6月8日、ミュンヘンの出版社クルト・ヴォルフ宅で、タゴールが作品を朗読した場にトーマス・マンもいた。</strong></p>' +
          '<p>会場は、タゴールのドイツ語圏での出版を担ったヴォルフの自宅だった。タゴールの旅程を記録した年表は、この朗読会の聴衆にマンが含まれていたと記している。</p>' +
          '<p>同じ年の別の会合では、マンはタゴールに紹介された際、妻に会話を任せたと日記に書き残した。二人の接点は、文学的な交流が深まった証拠というより、1921年のドイツで交差した作家たちの具体的な一場面としてたどれる。</p>'
      }
    },

    {
      id: 'seed-barbusse-l-enfer--anatole-france',
      createdAt: '2026-12-15T00:01:36.159Z',
      updatedAt: '2026-12-15T00:01:36.159Z',
      a: W.lHell,
      b: W.xFrance,
      context: {
        routeName: '一冊への賛辞',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『地獄』への評',
        score: [4, 3, 3, 3],
        headline: 'バルビュスの初期作に\nフランスが賛辞を贈る',
        slug: 'barbusse-l-enfer--anatole-france',
        relation: 'アンリ・バルビュス『地獄』 ── 『地獄』への評 ── アナトール・フランス',
        leftStation: 'バルビュス『地獄』',
        rightStation: 'アナトール・フランス',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>アナトール・フランスは、アンリ・バルビュスの小説『地獄』を「ひとりの男の本」と評したと記録されている。</strong></p>' +
          '<p>この言葉を伝えるのは、バルビュス没後25年を記念した1960年の講演記録である。講演者は、バルビュスが『地獄』を発表したのち、戦争を描く『火』で広く知られるようになった経緯を振り返り、初期作へのフランスの賛辞を引いている。</p>' +
          '<p>『地獄』は1908年刊行の小説である。フランスの短い評は、その作品を後年の反戦作家としての名声から切り離し、ひとりの書き手の力を早くから見ていた言葉として残った。</p>'
      }
    },

    {
      id: 'seed-night-on-the-galactic-railroad--shoplifters',
      createdAt: '2026-12-15T03:01:54.755Z',
      updatedAt: '2026-12-15T03:01:54.755Z',
      a: W.xGinga,
      b: W.manbiki,
      context: {
        routeName: '怪物の廃線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '是枝裕和監督作『怪物』',
        score: [4, 4, 4, 4],
        headline: '銀河鉄道の旅が、\n廃線の秘密基地へ。',
        slug: 'night-on-the-galactic-railroad--shoplifters',
        relation: '宮沢賢治『銀河鉄道の夜』 ── 是枝裕和監督作『怪物』 ── 是枝裕和『万引き家族』',
        leftStation: '銀河鉄道の夜',
        rightStation: '万引き家族',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>是枝裕和は『怪物』の秘密基地を『銀河鉄道の夜』から着想し、その廃線跡の撮影場所は『万引き家族』のロケ地も見つけたスタッフが探した。</strong></p>' +
          '<p>2023年の『怪物』で、湊と依里が過ごす秘密基地は、宮沢賢治の小説をイメージして脚本を読んだ是枝監督が二人の子役にも読むよう勧めた場面だ。撮影は長野県諏訪市で行われた。</p>' +
          '<p>制作部スタッフの後藤一郎は、『怪物』の水路のあるトンネルと、『万引き家族』で見えない花火が上がる家を見つけた人物として、是枝監督から紹介されている。銀河を走る列車のイメージと、東京の一家の家を探した仕事は、是枝作品の現場で同じスタッフの仕事を介してつながる。</p>'
      }
    },

    {
      id: 'seed-asaba-sakitaro--okuma-shigenobu',
      createdAt: '2026-12-16T23:22:23.107Z',
      updatedAt: '2026-12-16T23:22:23.107Z',
      a: W.vAsaba,
      b: W.gOkumaShigenobu,
      context: {
        routeName: '東遊運動の支援',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ファン・ボイ・チャウ支援',
        score: [3, 3, 4, 3],
        headline: '独立運動を支えた医師、\n外交の重圧に向き合う。',
        slug: 'asaba-sakitaro--okuma-shigenobu',
        relation: '浅羽佐喜太郎 ── ファン・ボイ・チャウ支援 ── 大隈重信',
        leftStation: '浅羽佐喜太郎',
        rightStation: '大隈重信',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>浅羽佐喜太郎と大隈重信は、ともにベトナム独立運動家ファン・ボイ・チャウの日本での活動に関わった。</strong></p>' +
          '<p>ファンはベトナムの青年を日本へ送る東遊運動を進めた。浅羽は留学生に資金援助をし、大隈はファンに人材育成を説いたと、文部科学省の試験問題は説明している。</p>' +
          '<p>1907年の日仏協約後、留学生の監視が強まり、1909年には国外退去となった。衆議院の会議録では、当時の首脳だった大隈らが浅羽に圧力をかけたと語られている。一方、浅羽が大隈を酷評したという記述はウィキペディアにあるが、今回確認できた公的資料では裏づけられなかった。</p>'
      }
    },

    {
      id: 'seed-the-grapes-of-wrath--henry-fonda',
      createdAt: '2026-12-16T23:43:52.905Z',
      updatedAt: '2026-12-16T23:43:52.905Z',
      a: W.grapes,
      b: W.gHenryFonda,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1940年の映画『怒りの葡萄』',
        score: [2, 4, 5, 5],
        headline: '小説の翌年、\nフォンダが旅に出た。',
        slug: 'the-grapes-of-wrath--henry-fonda',
        relation: 'ジョン・スタインベック『怒りの葡萄』 ── 1940年の映画『怒りの葡萄』 ── ヘンリー・フォンダ',
        leftStation: '怒りの葡萄',
        rightStation: 'ヘンリー・フォンダ',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>1939年12月17日、ヘンリー・フォンダは30歳だった。翌1940年、ジョン・スタインベックの小説『怒りの葡萄』の映画化で、彼は主人公トム・ジョードを演じた。</strong></p>' +
          '<p>映画はジョン・フォードが監督し、1940年3月15日に公開された。AFIの記録によれば、フォンダは公開前にトム役に決まり、20世紀フォックスと7年契約を結んでいる。小説の刊行からわずか一年後、物語はスクリーンへ移った。</p>' +
          '<p>フォンダの演技はアカデミー主演男優賞にノミネートされ、作品は監督賞と助演女優賞を受賞した。日付をたどると、誕生日の翌年に役を得た俳優と、刊行翌年に映画となった小説が、同じ一本の映画で交わる。</p>'
      }
    },

    {
      id: 'seed-koreeda-hirokazu--hagiwara-kenichi',
      createdAt: '2026-12-17T00:08:55.178Z',
      updatedAt: '2026-12-17T00:08:55.178Z',
      a: W.koreeda,
      b: W.gHagiwaraKenichi,
      context: {
        routeName: 'テレビの原風景',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『前略おふくろ様』『傷だらけの天使』',
        score: [3, 4, 4, 4],
        headline: '少年の夕方に\nショーケンがいた',
        slug: 'koreeda-hirokazu--hagiwara-kenichi',
        relation: '是枝裕和 ── 『前略おふくろ様』『傷だらけの天使』 ── 萩原健一',
        leftStation: '是枝裕和',
        rightStation: '萩原健一',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>是枝裕和は、萩原健一主演のテレビドラマ『前略おふくろ様』と『傷だらけの天使』を、幼い頃に見た作品のなかで最も大きな影響を受けたものとして挙げている。</strong></p>' +
          '<p>是枝はインタビューで、萩原が好きだったと語り、『傷だらけの天使』を夕方の再放送でよく見た記憶にも触れた。画面の中の萩原は、是枝が映画監督になる前、テレビっ子だった時代の風景にいた。</p>' +
          '<p>『前略おふくろ様』は1975〜76年放送。萩原演じる青年が山形から上京し、下町の料亭で板前修業をするドラマで、脚本は倉本聰である。是枝の言葉がつなぐのは、俳優と監督という肩書だけではない。茶の間で見たドラマが、後年の作り手の記憶に残り続けたという、テレビから始まる一本の道である。</p>'
      }
    },

    {
      id: 'seed-t-s-eliot--nishiwaki-junzaburo',
      createdAt: '2026-12-17T00:34:07.517Z',
      updatedAt: '2026-12-17T00:34:07.517Z',
      a: W.eliot,
      b: W.gNishiwakiJunzaburo,
      context: {
        routeName: '海を越えた詩',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『荒地』の翻訳',
        score: [3, 4, 4, 5],
        headline: 'ロンドンの詩が\n小千谷の声になる',
        slug: 't-s-eliot--nishiwaki-junzaburo',
        relation: 'T・S・エリオット ── 『荒地』の翻訳 ── 西脇順三郎',
        leftStation: 'エリオット',
        rightStation: '西脇順三郎',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>ロンドンで生まれたエリオットの詩『荒地』は、1952年、西脇順三郎の日本語訳で刊行された。</strong></p>' +
          '<p>西脇は1922年に慶應義塾の留学生として渡英し、1925年にロンドンで英詩集『Spectrum』を刊行して帰国した。エリオットの『荒地』が世に出た1922年、彼はロンドンにいた。</p>' +
          '<p>その後、西脇は英文学者としてエリオットを論じ、詩人としてその作品を訳した。慶應義塾大学の年譜には、1952年の訳書刊行と、翌年にその翻訳を理由に文学部長を辞したことが記されている。海を渡った留学の経験は、のちに日本語でエリオットを読む道にも結びついた。</p>'
      }
    },

    {
      id: 'seed-blade-runner-2049--vladimir-nabokov',
      createdAt: '2026-12-17T00:59:24.553Z',
      updatedAt: '2026-12-17T00:59:24.553Z',
      a: W.br2049,
      b: W.gVladimirNabokov,
      context: {
        routeName: '引用の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『青白い炎』の詩句',
        score: [4, 3, 4, 3],
        headline: '心理テストに残る\nナボコフの詩句',
        slug: 'blade-runner-2049--vladimir-nabokov',
        relation: 'ヴィルヌーヴ『ブレードランナー 2049』 ── 『青白い炎』の詩句 ── ウラジーミル・ナボコフ',
        leftStation: 'ブレードランナー 2049',
        rightStation: 'ウラジーミル・ナボコフ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>『ブレードランナー 2049』の心理状態を測るテストでは、ナボコフの小説『青白い炎』にある言葉が繰り返される。</strong></p>' +
          '<p>Ｋが精神状態のチェックを受ける場面で使われるのは、「高く白い噴水」という語句である。新潮社の対談記事は、この言葉が『青白い炎』から取られたと説明している。</p>' +
          '<p>ナボコフの小説は1962年刊で、詩人の長い詩と、その友人による序文や注釈を組み合わせた構成を持つ。映画に残ったのはその小説の構造全体ではなく、検査の反復句として切り出された短い言葉だ。文学の引用は、未来の人工的な検査場面に置かれ、別の役目を担っている。</p>'
      }
    },

    {
      id: 'seed-blade-runner--philip-k-dick',
      createdAt: '2026-12-17T01:24:06.998Z',
      updatedAt: '2026-12-17T01:24:06.998Z',
      a: W.br,
      b: W.gPhilipKDick,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『アンドロイドは電気羊の夢を見るか？』',
        score: [2, 4, 4, 5],
        headline: '小説の作者は、\n映画の完成を見ず。',
        slug: 'blade-runner--philip-k-dick',
        relation: 'リドリー・スコット『ブレードランナー』 ── 『アンドロイドは電気羊の夢を見るか？』 ── フィリップ・K・ディック',
        leftStation: 'ブレードランナー',
        rightStation: 'フィリップ・K・ディック',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>リドリー・スコット監督の『ブレードランナー』は、フィリップ・K・ディックの小説『アンドロイドは電気羊の夢を見るか？』を原作とする映画である。</strong></p>' +
          '<p>ディックは1928年にシカゴで生まれ、SF小説を36作、短編集を5冊残した。映画の製作中、彼は脚本や映像をめぐって製作陣と意見を交わし、公開前には特殊効果の試写映像を見て、映画が自分の頭の中をどう知ったのかと語ったと、製作を取材したポール・M・サモンは回想している。</p>' +
          '<p>ディックは1982年3月に亡くなり、映画の公開は同年6月だった。原作小説から映画へ渡ったのは筋書きだけではない。人間らしさや共感をどう見分けるかという問いも、映画の中心に受け継がれている。</p>'
      }
    },

    {
      id: 'seed-hosono-masabumi--tama-cemetery',
      createdAt: '2026-12-17T01:48:58.107Z',
      updatedAt: '2026-12-17T01:48:58.107Z',
      a: W.lMasabumi,
      b: W.gTamaCemetery,
      context: {
        routeName: '墓所をたどる',
        label: 'CONTEXT',
        kind: '事実',
        hub: '10区1種18側81番',
        score: [2, 3, 3, 2],
        headline: 'タイタニックの生還者、\n眠る場所は武蔵野の森。',
        slug: 'hosono-masabumi--tama-cemetery',
        relation: '細野正文 ── 10区1種18側81番 ── 多磨霊園',
        leftStation: '細野正文',
        rightStation: '多磨霊園',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>タイタニック号から生還した細野正文の墓所は、多磨霊園の10区1種18側81番にある。</strong></p>' +
          '<p>墓所の番地は、霊園を歩くための手がかりにもなる。多磨霊園は1923年に開園した都立霊園で、東京都公園協会は、新宿の西方約20キロ、武蔵野の面影を残す128ヘクタールの公園墓地と紹介している。</p>' +
          '<p>園内にはアカマツや雑木林、桜並木が点在し、各界の著名人の墓所も多い。細野の名をたどると、巨大な船の生還者の物語は、森に囲まれた区画の一角へ続いている。</p>'
      }
    },

    {
      id: 'seed-night-on-the-galactic-railroad--hosono-masabumi',
      createdAt: '2026-12-17T02:14:24.843Z',
      updatedAt: '2026-12-17T02:14:24.843Z',
      a: W.xGinga,
      b: W.lMasabumi,
      context: {
        routeName: 'タイタニック線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'タイタニック号',
        score: [4, 4, 4, 3],
        headline: '銀河鉄道に乗った\n遭難者の祖父',
        slug: 'night-on-the-galactic-railroad--hosono-masabumi',
        relation: '宮沢賢治『銀河鉄道の夜』 ── タイタニック号 ── 細野正文',
        leftStation: '銀河鉄道の夜',
        rightStation: '細野正文',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>『銀河鉄道の夜』にはタイタニック号の沈没を語る場面があり、細野正文はその事故から生還した乗客だった。</strong></p>' +
          '<p>原作では、銀河鉄道に乗り合わせた家庭教師の青年が、沈没時に子どもたちと姉弟を助けようとした経緯を語る。作品本文にはタイタニックの名は出ないが、遭難した客船をめぐる物語が置かれている。</p>' +
          '<p>細野正文は、タイタニック号に乗船していた日本人客で、生還者として記録されている。つまり二つを結ぶのは、船の事故を物語に取り入れた賢治と、その実際の遭難を生き延びた細野という、作品と歴史の接点である。</p>'
      }
    },

    {
      id: 'seed-hosono-haruomi--titanic-1997',
      createdAt: '2026-12-17T02:40:22.157Z',
      updatedAt: '2026-12-17T02:40:22.157Z',
      a: W.lHaruomi,
      b: W.lTitanicFilm,
      context: {
        routeName: '祖父から映画へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '細野正文',
        score: [4, 4, 4, 3],
        headline: '祖父の航海が、\n映画の記憶と結ぶ。',
        slug: 'hosono-haruomi--titanic-1997',
        relation: '細野晴臣 ── 細野正文 ── ジェームズ・キャメロン『タイタニック』',
        leftStation: '細野晴臣',
        rightStation: 'キャメロン版タイタニック',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>細野晴臣は、1912年のタイタニック号沈没を生き延びた細野正文の孫であり、正文の体験は1997年公開の映画『タイタニック』をめぐる文章でも語られてきた。</strong></p>' +
          '<p>細野正文は鉄道院の在外研究員としてロシアでの調査を終え、イギリスから日本へ帰る途中にタイタニック号へ乗船した。救命ボートに移って生還した経験を、自身の手記に記録している。</p>' +
          '<p>映画公開翌年の1998年、細野晴臣はウォルター・ロード『タイタニック号の最期』再刊時に、祖父についての文章を寄せたと紹介されている。映画が描く大事故の歴史は、晴臣にとって家族の記録にも接する出来事だった。</p>'
      }
    },

    {
      id: 'seed-downfall--wolfsschanze',
      createdAt: '2026-12-17T03:06:35.541Z',
      updatedAt: '2026-12-17T03:06:35.541Z',
      a: W.downfall,
      b: W.gWolfsschanze,
      context: {
        routeName: '秘書の始まり',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'トラウドル・ユンゲ',
        score: [4, 3, 4, 4],
        headline: '映画の冒頭は、\n狼の巣から始まる。',
        slug: 'downfall--wolfsschanze',
        relation: '映画『ヒトラー〜最期の12日間〜』 ── トラウドル・ユンゲ ── ヴォルフスシャンツェ',
        leftStation: 'ヒトラー〜最期の12日間〜',
        rightStation: 'ヴォルフスシャンツェ',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>映画『ヒトラー〜最期の12日間〜』は、秘書トラウドル・ユンゲがヴォルフスシャンツェで採用される場面から始まる。</strong></p>' +
          '<p>舞台は1942年11月。東プロイセンのラステンブルクに置かれた総統大本営の一つで、ユンゲはヒトラーの秘書採用試験を受ける。映画はこの出会いを入口に、ベルリンでの最後の日々へ進んでいく。</p>' +
          '<p>ヴォルフスシャンツェは1941年に建設が始まり、ヒトラーが総統大本営のなかで最も長く滞在した場所だ。映画の中心となる1945年のベルリンとは別の場所だが、ユンゲの物語をたどれば、狼の巣はその始点として結びついている。</p>'
      }
    },

    {
      id: 'seed-fujimoto-tatsuki--quentin-tarantino',
      createdAt: '2026-12-17T03:36:43.307Z',
      updatedAt: '2026-12-17T03:36:43.307Z',
      a: W.fujimoto,
      b: W.gQuentinTarantino,
      context: {
        routeName: '映画の引用',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『ルックバック』',
        score: [4, 4, 5, 4],
        headline: '漫画に映った\nタランティーノ',
        slug: 'fujimoto-tatsuki--quentin-tarantino',
        relation: '藤本タツキ ── 『ルックバック』 ── クエンティン・タランティーノ',
        leftStation: '藤本タツキ',
        rightStation: 'クエンティン',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>映画の引用が話題の『ルックバック』には、藤本タツキがオマージュしたタランティーノ作品の痕跡が描き込まれている。</strong></p>' +
          '<p>日本語版ウィキペディアは、藤本が『ルックバック』でタランティーノ監督作品をオマージュし、映画からの影響を公言していると記す。NiEWの記事は、具体的に『ワンス・アポン・ア・タイム・イン・ハリウッド』をモチーフの一つとし、作中の背景にパッケージらしきものがあると指摘する。</p>' +
          '<p>同作は、1969年のシャロン・テート殺人事件を扱うタランティーノ監督作である。『ルックバック』は事件そのものを再現するのでなく、現実の悲劇をフィクションで書き換える映画の手つきを、漫画のなかに引用している。</p>'
      }
    },

    {
      id: 'seed-romain-rolland--victor-hugo',
      createdAt: '2026-12-17T03:57:35.496Z',
      updatedAt: '2026-12-17T03:57:35.496Z',
      a: W.lRolland,
      b: W.gVictorHugo,
      context: {
        routeName: 'ヴィルヌーヴの邂逅',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1883年8月19日、ホテル・バイロン',
        score: [3, 4, 4, 4],
        headline: '十六歳のロラン、\nユーゴーを見た夏。',
        slug: 'romain-rolland--victor-hugo',
        relation: 'ロマン・ロラン ── 1883年8月19日、ホテル・バイロン ── ヴィクトル・ユーゴー',
        leftStation: 'ロマン・ロラン',
        rightStation: 'ヴィクトル・ユーゴー',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>1883年8月19日、十六歳のロマン・ロランはスイスのヴィルヌーヴで、憧れていたヴィクトル・ユーゴーを目にした。</strong></p>' +
          '<p>ロランは母とともにホテル・ポールに一泊し、翌日、ユーゴーがホテル・バイロンにいると聞いて母と公園へ向かった。人々の歓声に応えるユーゴーを、ロランは木々の下で待ち、ついに垣間見たと、後年の文章に記している。</p>' +
          '<p>出会いは短いものだったが、ロランにとっては青年期の記憶に刻まれる出来事となった。スイス文学アーカイブも、1883年のヴィルヌーヴ滞在中にホテル・バイロンでユーゴーと出会ったと記録する。ユーゴーが亡くなるのはその二年後、1885年である。</p>'
      }
    },

    {
      id: 'seed-fujiko-f-fujio--takeda-tetsuya',
      createdAt: '2026-12-17T04:24:05.549Z',
      updatedAt: '2026-12-17T04:24:05.549Z',
      a: W.vFujiko,
      b: W.gTakedaTetsuya,
      context: {
        routeName: '雲へ届く歌',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画ドラえもんの主題歌',
        score: [3, 4, 4, 5],
        headline: '雲の王国へ\n武田鉄矢の歌',
        slug: 'fujiko-f-fujio--takeda-tetsuya',
        relation: '藤子・F・不二雄 ── 映画ドラえもんの主題歌 ── 武田鉄矢',
        leftStation: '藤子・F・不二雄',
        rightStation: '武田鉄矢',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>藤子・F・不二雄が原作を描いた映画ドラえもんに、武田鉄矢は歌で参加し、雲の上の世界へ向かう物語に「雲がゆくのは…」を添えた。</strong></p>' +
          '<p>テレビ朝日の映画作品紹介では、1992年公開の『のび太と雲の王国』の主題歌として、武田鉄矢の「雲がゆくのは…」が記録されている。雲の上に夢の国を作るという物語の終わりに、空へ伸びる歌声が置かれた。</p>' +
          '<p>藤子が描いた大長編を原作とする映画群に、武田は複数の歌を届けた。日本コロムビアの主題歌集には、1985年の「少年期」、1990年の「天までとどけ」、そして「雲がゆくのは…」が収録されている。漫画の世界を映画の音へ渡す、その繰り返しが二人を結んでいる。</p>'
      }
    },

    {
      id: 'seed-look-back--sharon-tate',
      createdAt: '2026-12-17T04:49:24.376Z',
      updatedAt: '2026-12-17T04:49:24.376Z',
      a: W.lookback,
      b: W.gSharonTate,
      context: {
        routeName: '映画の書き換え',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『ワンス・アポン・ア・タイム・イン・ハリウッド』',
        score: [4, 4, 5, 4],
        headline: '悲劇の歴史を\n別の筋書きへ',
        slug: 'look-back--sharon-tate',
        relation: '藤本タツキ『ルックバック』 ── 『ワンス・アポン・ア・タイム・イン・ハリウッド』 ── シャロン・テート',
        leftStation: 'ルックバック',
        rightStation: 'シャロン・テート',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>2021年の漫画『ルックバック』は、2019年の米映画を通じて、1969年ロサンゼルスのシャロン・テート殺害事件と結びつく。</strong></p>' +
          '<p>藤本タツキの漫画には、映画『ワンス・アポン・ア・タイム・イン・ハリウッド』のDVDパッケージらしきものが描かれる。批評家・天野龍太郎は、両作が暴力的な事件をフィクションの中で別の可能性へ導く点を論じている。</p>' +
          '<p>タランティーノ監督も、観客がテートの史実上の運命を知っていることが映画に切実さを与えると語った。映画はその歴史を背景に、テートを物語の人物として描く。漫画と映画が過去をなかったことにするのではなく、創作の中に異なる筋書きを置く。その接点に、実在した女優の名がある。</p>'
      }
    },

    {
      id: 'seed-thomas-mann--kita-morio',
      createdAt: '2026-12-17T05:14:57.841Z',
      updatedAt: '2026-12-17T05:14:57.841Z',
      a: W.lMann,
      b: W.gKitaMorio,
      context: {
        routeName: '小説から名前へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『トーニオ・クレーゲル』',
        score: [4, 4, 4, 3],
        headline: 'マンの小説が\n北の名になった',
        slug: 'thomas-mann--kita-morio',
        relation: 'トーマス・マン ── 『トーニオ・クレーゲル』 ── 北杜夫',
        leftStation: 'トーマス・マン',
        rightStation: '北杜夫',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>北杜夫のペンネーム「杜夫」は、学生時代から親しんだトーマス・マンの小説『トーニオ・クレーゲル』にちなむ。</strong></p>' +
          '<p>北は旧制松本高校から東北大学へ進む時期にマンの作品を読み、作品中の名「トニオ」をもとに「杜二夫」と名づけようとした。漢字の印象を考えて「二」を外し、「杜夫」としたという。</p>' +
          '<p>「北」は松本や仙台など北の地方で過ごしたことに由来する。マンの小説は北の愛読書にとどまらず、ペンネームの一部に形を変えて残った。『トーニオ・クレーゲル』の名が、日本の作家の署名へ渡ったのである。</p>'
      }
    },

    {
      id: 'seed-do-androids-dream--philip-k-dick',
      createdAt: '2026-12-17T05:39:21.352Z',
      updatedAt: '2026-12-17T05:39:21.352Z',
      a: W.androids,
      b: W.gPhilipKDick,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '1968年の刊行',
        score: [1, 5, 2, 5],
        headline: '二十二冊の先に、\n初のハードカバー',
        slug: 'do-androids-dream--philip-k-dick',
        relation: 'フィリップ・K・ディック『アンドロイドは電気羊の夢を見るか？』 ── 1968年の刊行 ── フィリップ・K・ディック',
        leftStation: '『アンドロイドは電気羊』',
        rightStation: 'フィリップ・K・ディック',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>ディックは1968年、本作をダブルデイから刊行した。コーネル大学図書館によれば、これは彼にとって初めてハードカバーで刊行された小説の一つだった。</strong></p>' +
          '<p>刊行時までにディックは二十二作の小説を発表していたが、そのうちハードカバーで初めて出たのは四作だけだったという。大半はエース・ブックスなどからペーパーバックで刊行されており、ダブルデイによる本作のハードカバー版は、1960年代に高まった評価を示すものとして図書館の展示で紹介されている。</p>' +
          '<p>同じ展示は、1964年の短編「小さな黒い箱」を本作の主要な源の一つに挙げる。そこに描かれたマーサー教と共感ボックスは、小説で共感を探るための重要な要素になった。刊行年と先行作をたどると、この一冊はディックの仕事の積み重ねの中に位置づけられる。</p>'
      }
    },

    {
      id: 'seed-wim-wenders--kamakura',
      createdAt: '2026-12-17T06:06:04.773Z',
      updatedAt: '2026-12-17T06:06:04.773Z',
      a: W.wenders,
      b: W.gKamakura,
      context: {
        routeName: '小津を訪ねる',
        label: 'CONTEXT',
        kind: '事実',
        hub: '小津安二郎の墓',
        score: [4, 4, 4, 5],
        headline: '東京を撮った映画人、\n鎌倉で小津を訪ねる。',
        slug: 'wim-wenders--kamakura',
        relation: 'ヴィム・ヴェンダース ── 小津安二郎の墓 ── 鎌倉',
        leftStation: 'ヴェンダース',
        rightStation: '鎌倉',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>ヴィム・ヴェンダースは『東京画』で、鎌倉にある小津安二郎の墓を訪ねた。</strong></p>' +
          '<p>1985年のドキュメンタリー『東京画』は、ヴェンダースが敬愛する小津の映画と、変わりゆく東京をたどる旅の記録である。ハーバード・フィルム・アーカイブの紹介によれば、彼は小津の撮影監督に話を聞き、墓所にも足を運ぶ。</p>' +
          '<p>小津の墓があるのは、北鎌倉の円覚寺だ。東京の街を探る映画が、電車で少し離れた鎌倉の静かな墓所へ向かう。そこでは、作品に残る東京と、映画を作った人の不在が同じ画面に触れている。『東京画』は街の観察であると同時に、ひとりの映画作家を訪ねる旅でもある。</p>'
      }
    },

    {
      id: 'seed-l-etranger--colin-wilson',
      createdAt: '2026-12-17T06:30:21.319Z',
      updatedAt: '2026-12-17T06:30:21.319Z',
      a: W.lStranger,
      b: W.wilson,
      context: {
        routeName: '異邦人を読む',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『アウトサイダー』',
        score: [3, 3, 4, 5],
        headline: '十一歳の少年が、\n後年その小説を論じた。',
        slug: 'l-etranger--colin-wilson',
        relation: 'カミュ『異邦人』 ── 『アウトサイダー』 ── コリン・ウィルソン',
        leftStation: 'カミュ『異邦人』',
        rightStation: 'コリン・ウィルソン',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>コリン・ウィルソンは『アウトサイダー』で、カミュの『異邦人』を論じた。</strong></p>' +
          '<p>ウィルソンはインタビューで、カミュの『ペスト』を読んだ後、『異邦人』に出会ったと振り返っている。イギリスで同作が『The Outsider』と訳されていることにも触れ、自身の著書で扱う「アウトサイダー」の一人としてカミュを位置づけた。</p>' +
          '<p>この接点は、1942年刊の小説と、1956年刊の批評書を結ぶ。小説の刊行時、ウィルソンはまだ十一歳だった。後年、彼はその作品を読み、人物と主題を手がかりに自著を組み立てていった。</p>'
      }
    },

    {
      id: 'seed-hosono-masabumi--the-sinking-of-the-titanic',
      createdAt: '2026-12-17T06:55:24.757Z',
      updatedAt: '2026-12-17T06:55:24.757Z',
      a: W.lMasabumi,
      b: W.lSinking,
      context: {
        routeName: '沈没を記す音',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'タイタニック号沈没',
        score: [4, 3, 4, 4],
        headline: '生還者の手記と、\n水底に残る音楽。',
        slug: 'hosono-masabumi--the-sinking-of-the-titanic',
        relation: '細野正文 ── タイタニック号沈没 ── ギャビン・ブライヤーズ『タイタニック号の沈没』',
        leftStation: '細野正文',
        rightStation: 'ブライヤーズの曲',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1912年4月のタイタニック号沈没を、細野正文は救助船上で手記に記し、ギャビン・ブライヤーズは音楽として描いた。</strong></p>' +
          '<p>鉄道事業の研究を終えた細野は、帰国途上の1912年4月、サウサンプトンからニューヨークへ向かうタイタニック号に二等船客として乗り、遭難した。救助されたカルパチア号の船内で、船に備え付けの便箋に氷山衝突後の混乱や沈没の様子を書き残した。</p>' +
          '<p>1969年、英国の作曲家ブライヤーズはこの事故を題材に『タイタニック号の沈没』の草稿を書いた。船上楽団が沈没の最後まで賛美歌を演奏したという報告を出発点にし、後の録音には生存者のインタビュー断片も取り入れた。手記と曲は、同じ災害を記録する異なる方法である。</p>'
      }
    },

    {
      id: 'seed-kono-sekai-no-katasumi-ni--ministry-of-education-culture-sports-science-and-technology',
      createdAt: '2026-12-17T07:23:10.724Z',
      updatedAt: '2026-12-17T07:23:10.724Z',
      a: W.konosekai,
      b: W.gMinistryOfEducationCultureSportsScienceAndTechnology,
      context: {
        routeName: '映画の公的選定',
        label: 'CONTEXT',
        kind: '事実',
        hub: '文部科学省選定',
        score: [3, 3, 3, 2],
        headline: '戦時の日々描く映画\n文科省が映画を選定',
        slug: 'kono-sekai-no-katasumi-ni--ministry-of-education-culture-sports-science-and-technology',
        relation: '『この世界の片隅に』 ── 文部科学省選定 ── 文部科学省',
        leftStation: 'この世界の片隅に',
        rightStation: '文部科学省',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>『この世界の片隅に』は、文部科学省から少年・青年・成人・家庭向きの選定を受けた映画だ。</strong></p>' +
          '<p>同省の教育映像等審査制度は、映画などの映像作品から、教育上価値が高く、学校教育や社会教育で広く使うのが適当と認めた作品を選ぶ仕組みである。選定は、映画を「学校で上映すべき」と一律に命じるものではなく、対象別に審査される。</p>' +
          '<p>戦時下の呉で暮らす人々を描いた本作は、文化庁メディア芸術祭の紹介によれば、文献や地図、現地調査、当時を知る人への聞き取りを重ねて街並みを再現した。映画の物語と考証を、教育向け作品の審査制度が公的に評価した接点がある。</p>'
      }
    },

    {
      id: 'seed-apocalypse-now--yukio-mishima',
      createdAt: '2026-12-17T07:49:08.880Z',
      updatedAt: '2026-12-17T07:49:08.880Z',
      a: W.apocalypse,
      b: W.gYukioMishima,
      context: {
        routeName: '編集室の読書',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『豊饒の海』四部作',
        score: [4, 3, 4, 3],
        headline: '編集の合間に\n三島を読んだ',
        slug: 'apocalypse-now--yukio-mishima',
        relation: 'コッポラ『地獄の黙示録』 ── 『豊饒の海』四部作 ── 三島由紀夫',
        leftStation: '地獄の黙示録',
        rightStation: '三島由紀夫',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『地獄の黙示録』の編集を進めていたコッポラは、合間に三島由紀夫の『豊饒の海』四部作を読み続けていた。</strong></p>' +
          '<p>この読書の記録は、監督の妻エレノア・コッポラが撮影と製作の現場を綴った回想録に基づく。映画の画面に三島作品が引用されたという話ではなく、編集作業の時間と読書が隣り合っていたという記録である。</p>' +
          '<p>『豊饒の海』は『春の雪』『奔馬』『暁の寺』『天人五衰』からなる連作長編だ。撮影後の編集室でコッポラが何を読み、どんな時間を過ごしたかを通じて、映画の完成を支えたもう一つの物語が見えてくる。</p>'
      }
    },

    {
      id: 'seed-johnny-depp--keith-richards',
      createdAt: '2026-12-17T08:37:48.032Z',
      updatedAt: '2026-12-17T08:37:48.032Z',
      a: W.depp,
      b: W.gKeithRichards,
      context: {
        routeName: '海賊のギター線',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『パイレーツ・オブ・カリビアン』',
        score: [3, 4, 5, 5],
        headline: 'ギターの音から、\n海賊の身ぶりへ。',
        slug: 'johnny-depp--keith-richards',
        relation: 'ジョニー・デップ ── 『パイレーツ・オブ・カリビアン』 ── キース・リチャーズ',
        leftStation: 'ジョニー・デップ',
        rightStation: 'キース・リチャーズ',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>ジョニー・デップは『パイレーツ・オブ・カリビアン』のジャック・スパロウを、キース・リチャーズを手がかりに作った。やがてリチャーズ自身も、映画に海賊として現れる。</strong></p>' +
          '<p>リチャーズによれば、デップは撮影前に電話をかけ、「あなたをまねた」と先に打ち明けた。二人はリチャーズの息子マーロンの友人を通じて知り合い、デップはギターを集め、弾く人でもあったという。</p>' +
          '<p>2007年の第三作でリチャーズが演じたのは、ジャックの父キャプテン・ティーグである。第四作にも同じ役で戻り、デップは彼が「重要な着想の一つ」だったと説明した。ロックのギターから借りた揺れる身ぶりが、映画の海賊の姿になり、本人までその世界に乗り込んだのだ。</p>'
      }
    },

    {
      id: 'seed-yellow-magic-orchestra--seiji-ozawa',
      createdAt: '2026-12-17T09:28:17.166Z',
      updatedAt: '2026-12-17T09:28:17.166Z',
      a: W.lYmo,
      b: W.gSeijiOzawa,
      context: {
        routeName: '髪型の着想',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '北京のオーケストラ',
        score: [4, 4, 4, 3],
        headline: '小澤征爾の指揮姿が\nYMOの髪型の種に',
        slug: 'yellow-magic-orchestra--seiji-ozawa',
        relation: 'イエロー・マジック・オーケストラ ── 北京のオーケストラ ── 小澤征爾',
        leftStation: 'YMO',
        rightStation: '小澤征爾',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>小澤征爾が北京のオーケストラを指揮するテレビ番組を見たことが、YMOの「テクノカット」の着想につながった。</strong></p>' +
          '<p>細野晴臣によれば、メンバー三人でテレビを見ていたとき、小澤が北京中央楽団を指揮する番組が流れていた。演奏家たちの短く刈り込んだ髪型と、生き生きと演奏する姿が細野の印象に残ったという。</p>' +
          '<p>その後、細野は美容師の本多三記夫に中国風のイメージを伝え、髪型を整えてもらった。高橋幸宏と坂本龍一も同じ髪型にし、やがて「テクノカット」と呼ばれるスタイルとして広がった。小澤の指揮そのものを模したのではなく、テレビに映った楽団の姿が、YMOの視覚的なイメージへと受け継がれたのである。</p>'
      }
    },

    {
      id: 'seed-hosono-haruomi--the-sinking-of-the-titanic',
      createdAt: '2026-12-17T11:07:46.178Z',
      updatedAt: '2026-12-17T11:07:46.178Z',
      a: W.lHaruomi,
      b: W.lSinking,
      context: {
        routeName: 'ライナーノーツ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '1994年版CDのライナーノーツ',
        score: [4, 3, 4, 4],
        headline: '沈没の音楽に、\n孫の声が添う。',
        slug: 'hosono-haruomi--the-sinking-of-the-titanic',
        relation: '細野晴臣 ── 1994年版CDのライナーノーツ ── ギャビン・ブライヤーズ『タイタニック号の沈没』',
        leftStation: '細野晴臣',
        rightStation: 'タイタニック号の沈没',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>細野晴臣は、ギャビン・ブライヤーズの《タイタニック号の沈没》1994年版CDの日本盤ライナーノーツで、祖父・細野正文に関する質疑に答えている。</strong></p>' +
          '<p>細野正文は、タイタニック号に乗船して生還した日本人である。細野晴臣はその孫として、祖父の経験と作品を結ぶ場所に言葉を寄せた。</p>' +
          '<p>ブライヤーズによれば、この曲は1969年に構想され、沈没の最終局面で船上の楽団が賛美歌を演奏したという報告を出発点の一つとした。1994年版CDの日本盤ライナーノーツは、沈没を音にした作品と、その出来事を家族の歴史として受け継ぐ細野晴臣が交わる記録である。</p>'
      }
    },

    {
      id: 'seed-heart-of-darkness--kong-skull-island-2017',
      createdAt: '2026-12-17T11:33:05.908Z',
      updatedAt: '2026-12-17T11:33:05.908Z',
      a: W.hod,
      b: W.gKongSkullIsland2017,
      context: {
        routeName: '川を遡る物語',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『闇の奥』の着想',
        score: [4, 3, 4, 4],
        headline: '怪獣映画の芯に、\n『闇の奥』がいた。',
        slug: 'heart-of-darkness--kong-skull-island-2017',
        relation: 'ジョセフ・コンラッド『闇の奥』 ── 『闇の奥』の着想 ── 『キングコング:髑髏島の巨神』',
        leftStation: '『闇の奥』',
        rightStation: '髑髏島の巨神',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>『髑髏島の巨神』の脚本家と監督は、川を遡る物語の発想に『闇の奥』があったと語っている。</strong></p>' +
          '<p>脚本家マックス・ボレンスタインは、当初、第一次世界大戦期を舞台にした川遡行の物語を考えたという。その時代設定を「『闇の奥』の時代」と結びつけ、作品の構想を説明した。</p>' +
          '<p>監督ジョーダン・ヴォート＝ロバーツも、主人公たちを川に送り込む発想の「背骨」として、コンラッドとマーロウの名が提案されたと話す。映画は1970年代の島へ舞台を移したが、古典の川旅は、巨大怪獣と対面する冒険の出発点に残った。</p>'
      }
    },

    {
      id: 'seed-war-of-the-worlds-2005--tom-cruise',
      createdAt: '2026-12-17T11:59:13.754Z',
      updatedAt: '2026-12-17T11:59:13.754Z',
      a: W.wotwfilm,
      b: W.gTomCruise,
      context: {
        routeName: '再タッグの現場',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『宇宙戦争』（2005）',
        score: [2, 4, 4, 4],
        headline: '二度目の共演で\n侵略に立ち向かう',
        slug: 'war-of-the-worlds-2005--tom-cruise',
        relation: 'スピルバーグ『宇宙戦争』 ── 『宇宙戦争』（2005） ── トム・クルーズ',
        leftStation: 'スピルバーグ『宇宙戦争』',
        rightStation: 'トム・クルーズ',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>2005年の『宇宙戦争』で、トム・クルーズはスピルバーグ監督と再び組み、地球侵略に直面する父親を演じた。</strong></p>' +
          '<p>二人の最初の共同作業は、2002年の『マイノリティ・リポート』だった。次の作品に選ばれたのが、H・G・ウェルズの小説を現代に移した『宇宙戦争』である。</p>' +
          '<p>クルーズが演じるレイは、子どもたちを守ろうとする港湾労働者だ。アメリカの一家の視点から侵略を描く物語で、スピルバーグは異星人との戦いを家族の逃避行として見せた。公開当時の二人の再タッグは、旧作の再映画化でありながら、親子の関係を物語の軸に据えた。</p>'
      }
    },

    {
      id: 'seed-harada-tomoyo--sanada-hiroyuki',
      createdAt: '2026-12-17T12:24:13.274Z',
      updatedAt: '2026-12-17T12:24:13.274Z',
      a: W.harada,
      b: W.gSanadaHiroyuki,
      context: {
        routeName: '憧れの相手役',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『伊賀忍法帖』ヒロイン募集',
        score: [4, 4, 4, 3],
        headline: '憧れの俳優へ、\n原田知世は応募した。',
        slug: 'harada-tomoyo--sanada-hiroyuki',
        relation: '原田知世 ── 『伊賀忍法帖』ヒロイン募集 ── 真田広之',
        leftStation: '原田知世',
        rightStation: '真田広之',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>1982年、原田知世は真田広之の相手役を選ぶ『伊賀忍法帖』ヒロイン募集に応募し、特別賞を受けた。</strong></p>' +
          '<p>原田は後年、真田のファンで、映画の相手役募集を知って応募したと振り返っている。東映の創立70周年特別寄稿も、真田主演の『伊賀忍法帖』のヒロイン募集に原田が応募し、特別賞を受けた経緯を記す。</p>' +
          '<p>この募集は、原田にとって俳優として歩み出す入口となった。真田に会えるかもしれないという憧れから始まった一歩が、二人を同じ映画の企画の上に結びつけたのである.</p>'
      }
    },

    {
      id: 'seed-seiji-ozawa--haruki-murakami',
      createdAt: '2026-12-17T12:48:33.093Z',
      updatedAt: '2026-12-17T12:48:33.093Z',
      a: W.gSeijiOzawa,
      b: W.gHarukiMurakami,
      context: {
        routeName: '対話の響き',
        label: 'CONTEXT',
        kind: '事実',
        hub: '一年に及ぶロング・インタビュー',
        score: [3, 5, 4, 5],
        headline: '指揮者の記憶を、\n小説家が書きとめた。',
        slug: 'seiji-ozawa--haruki-murakami',
        relation: '小澤征爾 ── 一年に及ぶロング・インタビュー ── 村上春樹',
        leftStation: '小澤征爾',
        rightStation: '村上春樹',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>小澤征爾の音楽人生を、村上春樹が一年に及ぶ対話で聞き取り、一冊の本に書きとめた。</strong></p>' +
          '<p>『小澤征爾さんと、音楽について話をする』は、2011年に刊行された小澤と村上の共著である。東京、ハワイ、スイスで行われたインタビューでは、ベートーヴェンの協奏曲やカーネギー・ホールでの復活公演、次の世代の演奏家たちについて語り合った。</p>' +
          '<p>村上は問いを重ね、その言葉を書き起こした。指揮台から鳴る音の話が、聞き手の手を経て本のページに移る。対話は第11回小林秀雄賞を受けた。二人を結ぶのは、音楽をめぐる話し声を、読める記録に変えた共同作業である。</p>'
      }
    },

    {
      id: 'seed-akira-kurosawas-dreams--martin-scorsese',
      createdAt: '2026-12-17T13:13:54.917Z',
      updatedAt: '2026-12-17T13:13:54.917Z',
      a: W.xYume,
      b: W.gMartinScorsese,
      context: {
        routeName: '海を越えた出演',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『夢』のゴッホ役',
        score: [3, 4, 4, 3],
        headline: '北海道の麦畑で、\n監督はゴッホになった。',
        slug: 'akira-kurosawas-dreams--martin-scorsese',
        relation: '黒澤明『夢』 ── 『夢』のゴッホ役 ── マーティン・スコセッシ',
        leftStation: '黒澤明『夢』',
        rightStation: 'マーティン・スコセッシ',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>1990年、北海道女満別。アメリカの映画監督マーティン・スコセッシは、黒澤明の『夢』でゴッホを演じた。</strong></p>' +
          '<p>スコセッシは撮影を監督する側から、黒澤の演出を受ける側へ移った。撮影後のインタビューで、黒澤からゴッホ役の依頼を手紙で受け、すぐに日本へ向かったと語っている。</p>' +
          '<p>国立映画アーカイブの記録では、本作の演出補佐は本多猪四郎、出演者にはスコセッシの名が並ぶ。北海道の麦畑で撮られた「鴉」の場面に、海を越えて来た映画監督が立つ。『夢』は、黒澤とスコセッシが同じ映画の現場で交わった記録でもある。</p>'
      }
    },

    {
      id: 'seed-george-bernard-shaw--jeanne-darc',
      createdAt: '2026-12-17T13:39:29.004Z',
      updatedAt: '2026-12-17T13:39:29.004Z',
      a: W.lShaw,
      b: W.gJeanneDarc,
      context: {
        routeName: '裁判記録の翻案',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『聖女ジョウン』',
        score: [4, 3, 4, 3],
        headline: '裁判の声を戯曲へ\nジャンヌを描くショー',
        slug: 'george-bernard-shaw--jeanne-darc',
        relation: 'ジョージ・バーナード・ショー ── 『聖女ジョウン』 ── ジャンヌ・ダルク',
        leftStation: 'バーナード・ショー',
        rightStation: 'ジャンヌ・ダルク',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>ショーはジャンヌ・ダルクの裁判記録をもとに、戯曲『聖女ジョウン』を作った。</strong></p>' +
          '<p>彼が参照したのは、1431年の裁判と1456年の名誉回復に関する記録を収めた資料の英訳だった。戯曲の裁判場面には、ジャンヌの応答がほぼそのまま取り入れられている。</p>' +
          '<p>ショーが変えたのは、記録を舞台に移す方法と、ジャンヌを囲む人々の見え方である。彼は彼女を単純な英雄として描くのでなく、裁判官たちにも職務や責任があったという視点を加えた。『聖女ジョウン』は1923年に初演され、ショーは1925年のノーベル文学賞を受けた。</p>'
      }
    },

    {
      id: 'seed-david-bowie--rock-and-roll-hall-of-fame',
      createdAt: '2026-12-17T14:29:36.561Z',
      updatedAt: '2026-12-17T14:29:36.561Z',
      a: W.bowie,
      b: W.gRockAndRollHallOfFame,
      context: {
        routeName: 'WMMSから殿堂へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'クリーブランドのWMMS',
        score: [4, 4, 4, 4],
        headline: 'WMMSが鳴らした街、\nボウイを殿堂へ送る。',
        slug: 'david-bowie--rock-and-roll-hall-of-fame',
        relation: 'デヴィッド・ボウイ ── クリーブランドのWMMS ── ロックの殿堂',
        leftStation: 'デヴィッド・ボウイ',
        rightStation: 'ロックの殿堂',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>クリーブランドのラジオ局WMMSが米国での初公演を後押ししたボウイは、同じ街に建つロックの殿堂に1996年に選ばれた。</strong></p>' +
          '<p>1972年9月、ボウイはクリーブランドのミュージック・ホールで米国初公演を行った。国立公園局の歴史登録資料によれば、WMMSは地元でのレコード売上を背景に公演を主催し、ツアー終盤にも追加公演を開いた。</p>' +
          '<p>ロックの殿堂財団が物理的な施設の候補地を選んだのは1985年で、クリーブランドが公的支援と市民の後押しを得て選ばれた。殿堂は1995年に開館し、ボウイは翌年に殿堂入りする。街のラジオが最初の米国公演を迎えた場所と、後年その名を刻む場所を結んでいる。</p>'
      }
    },

    {
      id: 'seed-norwegian-wood--haruki-murakami',
      createdAt: '2026-12-17T14:53:55.739Z',
      updatedAt: '2026-12-17T14:53:55.739Z',
      a: W.vNorwegian,
      b: W.gHarukiMurakami,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『ノルウェイの森』',
        score: [1, 3, 3, 5],
        headline: '38歳の作家が、\n世界を変えた一冊。',
        slug: 'norwegian-wood--haruki-murakami',
        relation: '村上春樹『ノルウェイの森』 ── 『ノルウェイの森』 ── 村上春樹',
        leftStation: 'ノルウェイの森',
        rightStation: '村上春樹',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>村上春樹は38歳のとき、『ノルウェイの森』を刊行した。</strong></p>' +
          '<p>新潮社の年譜では、1987年に村上が38歳で同作を刊行したと記録されている。作品は同社の著者紹介によれば、2009年時点で上下巻あわせて1000万部を売り、この本をきっかけに村上春樹ブームが起きた。</p>' +
          '<p>本と作者の関係は明快だが、出版年と年齢を並べると、ひとつの作品が作家の歩みに刻まれた時点が見えてくる。『ノルウェイの森』は、村上春樹の名を広く知らしめた一冊として紹介されている。</p>'
      }
    },

    {
      id: 'seed-terry-gilliam--johnny-depp',
      createdAt: '2026-12-17T15:18:51.683Z',
      updatedAt: '2026-12-17T15:18:51.683Z',
      a: W.gilliam,
      b: W.depp,
      context: {
        routeName: 'カンヌの出会い',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ラスベガスをやっつけろ』',
        score: [3, 3, 5, 4],
        headline: 'カンヌで出会い\nラスベガスへ',
        slug: 'terry-gilliam--johnny-depp',
        relation: 'テリー・ギリアム ── 『ラスベガスをやっつけろ』 ── ジョニー・デップ',
        leftStation: 'ギリアム',
        rightStation: 'デップ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>テリー・ギリアムとジョニー・デップは、1998年の映画『ラスベガスをやっつけろ』で監督と主演俳優として組んだ。</strong></p>' +
          '<p>ギリアムはBFIのインタビューで、同作の依頼を受ける前にカンヌでデップと会い、一緒に仕事をしたいと思ったと振り返っている。脚本を全面的に書き直す条件を出して引き受け、トニー・グリソーニと作業したという。</p>' +
          '<p>映画はハンター・S・トンプソンの小説をもとに、記者ラウル・デュークと弁護士ドクター・ゴンゾーがラスベガスへ向かう物語である。AFIの記録ではデップがラウル・デュークを演じ、ギリアムが監督と脚本を担当した。二人の間にあったのは、カンヌでの初対面から一本の映画へ進んだ協働だった。</p>'
      }
    },

    {
      id: 'seed-t-s-eliot--broadway-manhattan',
      createdAt: '2026-12-17T15:46:51.052Z',
      updatedAt: '2026-12-17T15:46:51.052Z',
      a: W.eliot,
      b: W.gBroadwayManhattan,
      context: {
        routeName: '詩から舞台へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『キャッツ』',
        score: [4, 4, 5, 3],
        headline: '詩集の猫たちが\n舞台街へ歩き出す',
        slug: 't-s-eliot--broadway-manhattan',
        relation: 'T・S・エリオット ── 『キャッツ』 ── ブロードウェイ',
        leftStation: 'T・S・エリオット',
        rightStation: 'ブロードウェイ',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>T・S・エリオットの猫の詩集は、ミュージカル『キャッツ』となり、ブロードウェイの舞台にも立った。</strong></p>' +
          '<p>エリオットは1939年、『キャッツ―ポッサムおじさんの猫とつき合う法』を刊行した。作曲家アンドルー・ロイド・ウェバーはこの詩集をもとにミュージカルを作り、1981年にロンドンで初演。ブロードウェイでは翌1982年に開幕した。</p>' +
          '<p>ブロードウェイはマンハッタンを南北に走る通りで、タイムズスクエア周辺の劇場街を指す言葉としても使われる。詩の言葉が音楽と舞台に移り、ニューヨークの劇場街に届いた。エリオットとブロードウェイを結ぶのは、猫たちの詩を舞台へ運んだ『キャッツ』である。</p>'
      }
    },

    {
      id: 'seed-tama-cemetery--yamamoto-isoroku',
      createdAt: '2026-12-17T16:12:11.618Z',
      updatedAt: '2026-12-17T16:12:11.618Z',
      a: W.gTamaCemetery,
      b: W.gYamamotoIsoroku,
      context: {
        routeName: '名誉霊域',
        label: 'CONTEXT',
        kind: '事実',
        hub: '7区特種1側2番',
        score: [2, 3, 3, 2],
        headline: '国葬の先にある墓所\n山本五十六、7区へ',
        slug: 'tama-cemetery--yamamoto-isoroku',
        relation: '多磨霊園 ── 7区特種1側2番 ── 山本五十六',
        leftStation: '多磨霊園',
        rightStation: '山本五十六',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>山本五十六の墓所は、多磨霊園の7区特種1側2番にある。</strong></p>' +
          '<p>東京都公園協会の園内案内は、山本を「海軍元帥」と記し、墓所を7区特種1側2番と示す。多磨霊園は1923年に開設され、山本が亡くなった1943年には、すでにこの墓地があった。</p>' +
          '<p>国立公文書館の葬儀関係文書には、1943年6月5日に日比谷公園で葬儀を行い、墓所を「東京市営多磨墓地」とする決定が記録されている。園内案内と公文書を合わせると、国葬の時点で埋葬地が定められ、現在もその墓所の位置が案内されていることがわかる。</p>'
      }
    },

    {
      id: 'seed-yukio-mishima--ueno-station',
      createdAt: '2026-12-17T16:37:59.470Z',
      updatedAt: '2026-12-17T16:37:59.470Z',
      a: W.gYukioMishima,
      b: W.gUenoStation,
      context: {
        routeName: '本の手渡し',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『花ざかりの森』献呈',
        score: [4, 3, 4, 4],
        headline: '入隊前の友へ\n駅で渡した初版本',
        slug: 'yukio-mishima--ueno-station',
        relation: '三島由紀夫 ── 『花ざかりの森』献呈 ── 上野駅',
        leftStation: '三島由紀夫',
        rightStation: '上野駅',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1944年10月、三島由紀夫は処女短編集『花ざかりの森』の見本を、入隊直前の友人・三谷信に上野駅で手渡した。</strong></p>' +
          '<p>当時、出版統制と紙不足のなかで刊行されたこの本は、三島が「この世の形見」として世に残そうと奔走した一冊だった。見本が届いた17日に、まず三谷へ贈られたという。</p>' +
          '<p>12月18日は、1950年に埼玉県大宮市の東北本線踏切で、東武バスが上野行列車と衝突した日でもある。上野駅は、ある時には戦地へ向かう友へ本を渡す場所となり、別の時には遠方から来る列車の行き先として記録に残った。二つの日付が、駅を人の移動と記憶の交点にする。</p>'
      }
    },

    {
      id: 'seed-martin-scorsese--michael-jackson',
      createdAt: '2026-12-17T17:02:20.977Z',
      updatedAt: '2026-12-17T17:02:20.977Z',
      a: W.gMartinScorsese,
      b: W.gMichaelJackson,
      context: {
        routeName: '音楽と短編映画',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『Bad』短編映画',
        score: [3, 4, 5, 5],
        headline: '街の物語に\nビートが鳴る',
        slug: 'martin-scorsese--michael-jackson',
        relation: 'マーティン・スコセッシ ── 『Bad』短編映画 ── マイケル・ジャクソン',
        leftStation: 'スコセッシ',
        rightStation: 'ジャクソン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>マイケル・ジャクソンの曲「Bad」をもとにした短編映画を、マーティン・スコセッシが監督した。歌と街の物語が、約18分の映像でひとつになる。</strong></p>' +
          '<p>1987年、アルバム『Bad』から生まれたこの映像は、通常のミュージックビデオより長く、前半には物語が置かれている。ポンピドゥー・センターの上映記録は、作品を16分と記し、アルバムを宣伝する映像として紹介している。</p>' +
          '<p>画面は白黒の街から始まり、ジャクソンの歌と踊りへ移る。スコセッシは振付を追う場面に、素早い切り返しよりも寄りの画や移動撮影を選んだと語っている。ポップソングの拍子が、街の空気を描く映画のリズムへ変わっていく。</p>'
      }
    },

    {
      id: 'seed-matsuda-seiko--disneyland-anaheim',
      createdAt: '2026-12-18T11:37:11.294Z',
      updatedAt: '2026-12-18T11:37:11.294Z',
      a: W.lSeiko,
      b: W.gDisneylandAnaheim,
      context: {
        routeName: '海の向こうへ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ミス・セブンティーンの優勝特典',
        score: [4, 4, 4, 3],
        headline: '応募の先にあったのは、\n西海岸のミッキー。',
        slug: 'matsuda-seiko--disneyland-anaheim',
        relation: '松田聖子 ── ミス・セブンティーンの優勝特典 ── ディズニーランド',
        leftStation: '松田聖子',
        rightStation: 'ディズニーランド',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>1978年、松田聖子はコンテストの優勝特典として、アメリカ西海岸のディズニーランドに招かれることを楽しみに応募した。</strong></p>' +
          '<p>当時16歳、本名は蒲池法子。CBS・ソニーと集英社の雑誌『セブンティーン』が主催したコンテストで九州大会に優勝したが、全国大会への出場はかなわなかった。応募の動機には、歌手への憧れだけでなく、大好きなミッキーマウスに会えるという期待もあった。</p>' +
          '<p>カリフォルニア州アナハイムのディズニーランドが開園したのは1955年。遠いアメリカの遊園地は、のちに日本のポップスを代表する歌手となる少女にとって、コンテストへ向かう小さな入口でもあった。海を越える夢は、まず一枚の応募から始まったのである。</p>'
      }
    },

    {
      id: 'seed-h-g-wells--charles-chaplin',
      createdAt: '2026-12-18T12:25:04.113Z',
      updatedAt: '2026-12-18T12:25:04.113Z',
      a: W.lWells,
      b: W.gCharlesChaplin,
      context: {
        routeName: '助言と訪問',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『来るべき世界』映画化',
        score: [4, 3, 4, 3],
        headline: '未来映画の相談相手は\n喜劇王チャップリン',
        slug: 'h-g-wells--charles-chaplin',
        relation: 'H・G・ウェルズ ── 『来るべき世界』映画化 ── チャールズ・チャップリン',
        leftStation: 'H・G・ウェルズ',
        rightStation: 'チャップリン',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>H・G・ウェルズは自作『来るべき世界』の映画化にあたり、懇意にしていたチャールズ・チャップリンに助言を求めた。</strong></p>' +
          '<p>二人の関わりは助言だけではない。チャップリンは1921年のロンドン訪問中、ウェルズの家に滞在したと記録されている。大群衆の歓迎を受け、著名人との社交もあった旅のなかに、作家の家を訪ねる時間があった。</p>' +
          '<p>『来るべき世界』はウェルズが脚本を担当し、ウィリアム・キャメロン・メンジースが監督した1936年の映画である。原作の未来史をスクリーンに移す過程で、喜劇映画の巨匠は助言者として関わった。作品の方向を決める立場はウェルズにあり、チャップリンとの交流は、その構想を映画へ運ぶ一つの手がかりとなった。</p>'
      }
    },

    {
      id: 'seed-king-lear--peter-brook',
      createdAt: '2026-12-18T12:49:47.141Z',
      updatedAt: '2026-12-18T12:49:47.141Z',
      a: W.lLear,
      b: W.gPeterBrook,
      context: {
        routeName: '舞台から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『リア王』の舞台・映画化',
        score: [3, 4, 4, 5],
        headline: '舞台で育てたリア王を\nブルックは映画にした。',
        slug: 'king-lear--peter-brook',
        relation: 'シェイクスピア『リア王』 ── 『リア王』の舞台・映画化 ── ピーター・ブルック',
        leftStation: 'リア王',
        rightStation: 'ピーター・ブルック',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>ピーター・ブルックは、ポール・スコフィールド主演の舞台版『リア王』を経て、同じ戯曲を映画として脚本・監督した。</strong></p>' +
          '<p>ブルックが演出したロイヤル・シェイクスピア・カンパニーの舞台版は1962年にロンドンで開幕し、スコフィールドがリアを演じた。二人はこの舞台をニューヨークにも持ち込んでいる。</p>' +
          '<p>映画版ではブルックが脚本と監督を担い、スコフィールドが再びリアを演じた。白黒の画面に冬のデンマークの風景を置き、音楽をつけず、風の音などを響かせる。その映画はシェイクスピア戯曲をブルックが初めて映画化した作品でもあった。</p>'
      }
    },

    {
      id: 'seed-yamamoto-isoroku--kyuurokushiki-rikujou-kougekiki',
      createdAt: '2026-12-18T13:15:19.529Z',
      updatedAt: '2026-12-18T13:15:19.529Z',
      a: W.gYamamotoIsoroku,
      b: W.gKyuurokushikiRikujouKougekiki,
      context: {
        routeName: '航空本部の試作',
        label: 'CONTEXT',
        kind: '事実',
        hub: '長距離陸上攻撃機の開発',
        score: [3, 3, 4, 4],
        headline: '陸上基地から、\n遠い艦隊をねらう。',
        slug: 'yamamoto-isoroku--kyuurokushiki-rikujou-kougekiki',
        relation: '山本五十六 ── 長距離陸上攻撃機の開発 ── 九六式陸上攻撃機',
        leftStation: '山本五十六',
        rightStation: '九六式陸攻',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>航空本部技術部長だった山本五十六は、陸上攻撃機の試作決定と、その後の開発に深く関与した。九六式陸上攻撃機は、その開発の成果として1936年に制式化された。</strong></p>' +
          '<p>海軍は、艦隊決戦に先立ち、陸上基地から敵艦隊を攻撃する長距離機を構想した。航空本部は1932年に試作を決め、山本らが計画を検討した。設計主務者は三菱の本庄季郎であり、山本ひとりが機体を作ったわけではない。</p>' +
          '<p>三菱製の九六陸攻は、魚雷または爆弾を最大800キロ搭載でき、行動半径は600海里とされた。マリアナ諸島やトラック島などの基地から敵艦隊を攻撃する構想を担った機体である。航空本部の机上で練られた長距離という条件が、島々の滑走路と海上の標的を結んでいた。</p>'
      }
    },

    {
      id: 'seed-peter-brook--a-midsummer-nights-dream',
      createdAt: '2026-12-18T13:40:35.741Z',
      updatedAt: '2026-12-18T13:40:35.741Z',
      a: W.gPeterBrook,
      b: W.gAMidsummerNightsDream,
      context: {
        routeName: '白い箱の夢',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1970年のRSC上演',
        score: [3, 4, 5, 4],
        headline: '妖精の森を白い箱へ\nブルックの舞台転換',
        slug: 'peter-brook--a-midsummer-nights-dream',
        relation: 'ピーター・ブルック ── 1970年のRSC上演 ── 『夏の夜の夢』',
        leftStation: 'ピーター・ブルック',
        rightStation: '夏の夜の夢',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>1970年、ピーター・ブルックはロイヤル・シェイクスピア・カンパニーで『夏の夜の夢』を演出し、妖精の森を白い箱と空中ブランコの舞台へ置き換えた。</strong></p>' +
          '<p>森やアテネの宮廷を描く伝統的な装置に代わり、美術家サリー・ジェイコブズが設計したのは、明るく照らされた白い箱だった。俳優たちは鮮やかな絹の衣装をまとい、皿回しや空中ブランコなど、サーカスを思わせる動きを見せた。</p>' +
          '<p>ブルックはオーベロンとシーシアス、ティターニアとヒポリタをそれぞれ同じ俳優に演じさせ、人間の宮廷と妖精の世界を重ねた。RSCによれば、初演は1970年8月27日。シェイクスピアの喜劇を、舞台の仕掛けと配役によって読み替えた上演である。</p>'
      }
    },

    {
      id: 'seed-blade-runner--blade-runner-2099',
      createdAt: '2026-12-18T14:05:43.301Z',
      updatedAt: '2026-12-18T14:05:43.301Z',
      a: W.br,
      b: W.br2099,
      context: {
        routeName: '監督から受け継ぐ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '企画への助言',
        score: [3, 3, 4, 5],
        headline: '未来の問いを、\n監督にたずねた。',
        slug: 'blade-runner--blade-runner-2099',
        relation: 'リドリー・スコット『ブレードランナー』 ── 企画への助言 ── 『ブレードランナー 2099』',
        leftStation: 'ブレードランナー',
        rightStation: 'ブレードランナー 2099',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>『ブレードランナー 2099』のショーランナー、シルカ・ルイーザは、企画を進める際、1982年作の監督リドリー・スコットに世界設定について質問した。</strong></p>' +
          '<p>2022年2月、Amazonの実写シリーズ企画が報じられた時点で、スコットはエグゼクティブ・プロデューサーとして参加すると発表されていた。ルイーザは後年のインタビューで、パイロット脚本を見せ、作品世界の来歴や設定について助言を求めたと語っている。</p>' +
          '<p>質問には、作中で語られない「オフワールド」やレプリカントの起源、タイレル社の人物像も含まれた。スコットは初作の監督として、その世界をどう組み立てたかを伝えた。シリーズの制作に、1982年の映画を作った人物の記憶が参照されたのである。</p>'
      }
    },

    {
      id: 'seed-crime-and-punishment--columbo',
      createdAt: '2026-12-18T14:32:01.848Z',
      updatedAt: '2026-12-18T14:32:01.848Z',
      a: W.crime,
      b: W.gColumbo,
      context: {
        routeName: '原型をたどる',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ポルフィーリー判事',
        score: [4, 4, 5, 4],
        headline: 'ロシア文学の判事が、\nコロンボの原型に。',
        slug: 'crime-and-punishment--columbo',
        relation: '罪と罰 ── ポルフィーリー判事 ── 刑事コロンボ',
        leftStation: '罪と罰',
        rightStation: '刑事コロンボ',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>『刑事コロンボ』の生みの親ウィリアム・リンクは、コロンボの原型を『罪と罰』の判事ポルフィーリーだと語っている。</strong></p>' +
          '<p>ポルフィーリーは、老婆殺しを追う予審判事である。容疑者ラスコーリニコフとの対話を重ね、言葉の応酬で追い詰めていく。その捜査の姿に、リンクとリチャード・レヴィンソンは着目した。</p>' +
          '<p>二人はまず1960年のテレビ劇「Enough Rope」でコロンボを登場させ、舞台劇『殺人処方箋』を経て、1968年にピーター・フォーク主演のテレビ映画を制作した。原型はロシア文学の判事、そこから米国の刑事ドラマへ。犯人を先に見せる倒叙形式の中で、対話を重ねる捜査の面白さが受け継がれている。</p>'
      }
    },

    {
      id: 'seed-hannah-arendt--mao-zedong',
      createdAt: '2026-12-18T14:57:24.420Z',
      updatedAt: '2026-12-18T14:57:24.420Z',
      a: W.arendt,
      b: W.gMaoZedong,
      context: {
        routeName: '全体主義論',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '全体主義',
        score: [4, 3, 5, 5],
        headline: '中国を見た思想家\n毛沢東をどう捉えたか',
        slug: 'hannah-arendt--mao-zedong',
        relation: 'ハンナ・アーレント ── 全体主義 ── 毛沢東',
        leftStation: 'アーレント',
        rightStation: '毛沢東',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>毛沢東体制を全体主義として捉える問いは、アーレントの全体主義論と中国を結ぶ接点になった。</strong></p>' +
          '<p>アーレントは1949年、中国で全体主義が成立する見込みを高いと見ていた一方、文化大革命前夜には毛沢東体制の全体主義性について揺れる判断を示した。政治学者ピーター・ベールは、彼女の中国分析には事実誤認もあったと指摘しつつ、その理論が毛沢東体制を考える手がかりになったと論じている。</p>' +
          '<p>接点の一つは、毛沢東の1957年演説『人民内部の矛盾を正しく処理することについて』である。アーレントは1958年の著作の注でこの演説に触れており、二人は全体主義という概念と、それをめぐる中国の政治を通じてつながっている。</p>'
      }
    },

    {
      id: 'seed-takeda-tetsuya--sakamoto-ryoma',
      createdAt: '2026-12-18T15:22:43.732Z',
      updatedAt: '2026-12-18T15:22:43.732Z',
      a: W.gTakedaTetsuya,
      b: W.gSakamotoRyoma,
      context: {
        routeName: '年齢の重なり',
        label: 'CONTEXT',
        kind: '事実',
        hub: '満33歳の年の海援隊解散',
        score: [4, 4, 4, 4],
        headline: '龍馬の33歳を、\n武田は解散に重ねた。',
        slug: 'takeda-tetsuya--sakamoto-ryoma',
        relation: '武田鉄矢 ── 満33歳の年の海援隊解散 ── 坂本龍馬',
        leftStation: '武田鉄矢',
        rightStation: '坂本龍馬',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1982年、武田鉄矢は坂本龍馬が亡くなった年齢に自分が並んだ年に、海援隊を解散した。</strong></p>' +
          '<p>武田が龍馬を敬愛していたことは、海援隊の名にも表れている。龍馬が結成した海援隊にちなみ、武田ら三人は1971年にグループを結成した。</p>' +
          '<p>龍馬は1836年生まれで、1867年に亡くなった。公的な紹介では33歳とされるが、これは数え年で、満年齢では31歳だった。武田の33歳は満年齢であり、同じ「33」でも数え方は異なる。</p>' +
          '<p>武田は1982年の解散について、龍馬が殺された年齢に自分もなり、海援隊の名を龍馬に返してよい頃だと思ったと語っている。グループは1994年に再結成された。</p>'
      }
    },

    {
      id: 'seed-bob-dylan--miura-jun',
      createdAt: '2026-12-18T16:12:15.073Z',
      updatedAt: '2026-12-18T16:12:15.073Z',
      a: W.xDylan,
      b: W.gMiuraJun,
      context: {
        routeName: '拓郎経由',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '吉田拓郎',
        score: [3, 4, 4, 3],
        headline: '拓郎を経て\nディランへ',
        slug: 'bob-dylan--miura-jun',
        relation: 'ボブ・ディラン ── 吉田拓郎 ── みうらじゅん',
        leftStation: 'ボブ・ディラン',
        rightStation: 'みうらじゅん',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>みうらじゅんがボブ・ディランを知った入口は、吉田拓郎だった。</strong></p>' +
          '<p>中学三年で吉田拓郎に夢中になり、「拓郎さんになりたい」とギターを始めたみうらは、拓郎を通してディランを知ったと振り返る。京都から届いた憧れは、やがて海の向こうの歌い手へ向かった。</p>' +
          '<p>1970年代、みうらはディランのアルバムを順に買い集め、『Bringing It All Back Home』に出会った驚きを今も覚えているという。サングラスもディランがかけていたことがきっかけだと語る。拓郎を経由した出会いは、聴く音楽だけでなく、彼の装いにも痕跡を残している。</p>'
      }
    },

    {
      id: 'seed-isaac-asimov--robin-williams',
      createdAt: '2026-12-18T16:39:13.062Z',
      updatedAt: '2026-12-18T16:39:13.062Z',
      a: W.asimov,
      b: W.gRobinWilliams,
      context: {
        routeName: '物語の受け渡し',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『バイセンテニアル・マン』',
        score: [3, 4, 5, 4],
        headline: 'アシモフのロボットが\nウィリアムズの役に',
        slug: 'isaac-asimov--robin-williams',
        relation: 'アイザック・アシモフ ── 『バイセンテニアル・マン』 ── ロビン・ウィリアムズ',
        leftStation: 'アイザック・アシモフ',
        rightStation: 'ロビン・ウィリアムズ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>アシモフの中編『バイセンテニアル・マン』は、ロビン・ウィリアムズ主演の映画へと受け継がれた。</strong></p>' +
          '<p>アシモフの中編は1976年に発表され、ロボットのアンドリューを主人公とする。1999年公開の映画は、この中編とアシモフ、ロバート・シルヴァーバーグ共著の長編『The Positronic Man』をもとにしており、ウィリアムズがアンドリューを演じた。日本では『アンドリューNDR114』の題で公開された。</p>' +
          '<p>映画化では、活字の物語が一人の俳優の演技と映像に置き換わった。ウィリアムズは制作資料で、人工知能と人間の行動を扱う点や、ロボットの好奇心に惹かれたと語っている。原作の問いを受け継ぎながら、映画はアンドリューを彼の身体表現に託した。</p>'
      }
    },

    {
      id: 'seed-a-midsummer-nights-dream--william-shakespeare',
      createdAt: '2026-12-18T17:04:12.004Z',
      updatedAt: '2026-12-18T17:04:12.004Z',
      a: W.gAMidsummerNightsDream,
      b: W.lShakespeare,
      context: {
        routeName: '作者の署名',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '1600年初版の標題紙',
        score: [1, 4, 2, 3],
        headline: '妖精の森の喜劇、\n標題紙に作者名。',
        slug: 'a-midsummer-nights-dream--william-shakespeare',
        relation: '『夏の夜の夢』 ── 1600年初版の標題紙 ── ウィリアム・シェイクスピア',
        leftStation: '夏の夜の夢',
        rightStation: 'シェイクスピア',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>『夏の夜の夢』の1600年初版は、その標題紙に「ウィリアム・シェイクスピア作」と記し、戯曲と作者を結びつけている。</strong></p>' +
          '<p>初版の題は「A midsommer nights dreame」。標題紙には、チェンバレン卿一座によって幾度も公に上演されたこと、そしてウィリアム・シェイクスピアが書いたことが記されている。上演の履歴と作者名が、一枚の紙面に並ぶ。</p>' +
          '<p>フォルジャー・シェイクスピア図書館が所蔵するこの初版は、1600年にロンドンで刊行された四つ折り本である。妖精や恋人、職人たちが交差する喜劇の作者名は、後世の伝記だけでなく、作品が生前に印刷された時点の記録にも残っている。</p>'
      }
    },

    {
      id: 'seed-colin-wilson--british-museum',
      createdAt: '2026-12-18T17:29:01.156Z',
      updatedAt: '2026-12-18T17:29:01.156Z',
      a: W.wilson,
      b: W.gBritishMuseum,
      context: {
        routeName: '野宿と読書室',
        label: 'CONTEXT',
        kind: '事実',
        hub: '旧閲覧室',
        score: [3, 4, 4, 4],
        headline: '夜はヒースで眠り、\n昼は博物館で書いた。',
        slug: 'colin-wilson--british-museum',
        relation: 'コリン・ウィルソン ── 旧閲覧室 ── 大英博物館',
        leftStation: 'コリン・ウィルソン',
        rightStation: '大英博物館',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>野宿したハムステッド・ヒースから大英博物館へ通い、ウィルソンは旧閲覧室で『アウトサイダー』を書いた。</strong></p>' +
          '<p>1950年代半ば、生活費を切り詰めるために寝袋で夜を過ごし、昼は博物館の閲覧室で執筆する。その日課は、彼の自伝を紹介する記事や本人の回想にも記されている。</p>' +
          '<p>博物館は1753年に創設され、1759年に一般公開された。巨大な収蔵品の陰に、書き手が机に向かう読書室があった。ウィルソンにとってここは、野外の寝床から毎朝向かう仕事場であり、最初の本が形になる場所でもあった。</p>'
      }
    },

    {
      id: 'seed-night-on-the-galactic-railroad--tezuka-osamu',
      createdAt: '2026-12-18T17:54:23.420Z',
      updatedAt: '2026-12-18T17:54:23.420Z',
      a: W.xGinga,
      b: W.gTezukaOsamu,
      context: {
        routeName: '空の読書',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「『銀河鉄道の夜』を読む」',
        score: [3, 4, 4, 4],
        headline: '飛行機の窓辺で\n賢治を読み返す',
        slug: 'night-on-the-galactic-railroad--tezuka-osamu',
        relation: '宮沢賢治『銀河鉄道の夜』 ── 「『銀河鉄道の夜』を読む」 ── 手塚治虫',
        leftStation: '銀河鉄道の夜',
        rightStation: '手塚治虫',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>手塚治虫は1985年、フランス滞在中に『銀河鉄道の夜』を読み返した体験をエッセイに記した。</strong></p>' +
          '<p>その文章「『銀河鉄道の夜』を読む」は、朝日新聞の1985年7月7日紙面に掲載された。手塚は日仏文化サミットへの参加でフランスに滞在し、星が流れていく飛行機の窓辺で、ジョバンニになったような気分を味わったと書いている。</p>' +
          '<p>手塚は別の箇所で、この作品の映像や音の豊かさにも触れている。物語の車窓から見える景色と、空を飛ぶ機内の夜空が重なったその読書体験は、作品を漫画家の目で読み直す一つの記録でもある。</p>'
      }
    },

    {
      id: 'seed-chainsaw-man--look-back',
      createdAt: '2026-12-18T18:19:17.746Z',
      updatedAt: '2026-12-18T18:19:17.746Z',
      a: W.csm,
      b: W.lookback,
      context: {
        routeName: '第一部のあと',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『チェンソーマン』第一部完結後',
        score: [3, 4, 4, 5],
        headline: '第一部を閉じたあと、\n次に描いた長編読切。',
        slug: 'chainsaw-man--look-back',
        relation: '藤本タツキ『チェンソーマン』 ── 『チェンソーマン』第一部完結後 ── 藤本タツキ『ルックバック』',
        leftStation: 'チェンソーマン',
        rightStation: 'ルックバック',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>藤本タツキは『チェンソーマン』第一部の完結後、次に描く優先順位を一位として『ルックバック』を発表した。</strong></p>' +
          '<p>2021年7月19日、『ルックバック』は「少年ジャンプ＋」で公開された。『チェンソーマン』の新作としてではなく、藤本が第一部完結後に描いた145ページの長編読切である。</p>' +
          '<p>藤本は2024年のインタビューで、読切を多く描きたいという考えのもと、『ルックバック』の内容が具体的に決まっていたため、第一部のあとに描く優先順位を一位にしたと語っている。二作は別々の題材を持ちながら、発表の順序では、連載の一区切りが次の長編読切へとつながっていた。</p>'
      }
    },

    {
      id: 'seed-rudyard-kipling--winnie-the-pooh-1926',
      createdAt: '2026-12-18T18:46:35.555Z',
      updatedAt: '2026-12-18T18:46:35.555Z',
      a: W.lKipling,
      b: W.gWinnieThePooh1926,
      context: {
        routeName: '物語の先祖',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『ジャングル・ブック』',
        score: [3, 3, 4, 3],
        headline: '百エーカーの森に\nジャングルの先祖',
        slug: 'rudyard-kipling--winnie-the-pooh-1926',
        relation: 'ラドヤード・キップリング ── 『ジャングル・ブック』 ── 『クマのプーさん』',
        leftStation: 'キップリング',
        rightStation: 'プーさん',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『ジャングル・ブック』は、キップリングからミルンの『クマのプーさん』へ届いた、児童文学の先行作として位置づけられている。</strong></p>' +
          '<p>キップリングが1894年に刊行した『ジャングル・ブック』は、動物たちの暮らしを物語にした作品集だ。1926年刊の『クマのプーさん』も、クマやトラなど動物の仲間たちを描く。</p>' +
          '<p>ただし、二作のつながりは、作者同士が直接交流したという記録ではない。バーミンガム大学の研究論文は、プーとティガーを『ジャングル・ブック』の文学的な先祖と比べ、類似点と違いを論じる。インドの植民地時代を背景にした動物の世界と、戦後のイングランドの森。その距離を読むと、同じ動物の物語が時代ごとに違う自然観を映すことが見えてくる。</p>'
      }
    },

    {
      id: 'seed-the-wind-rises--hugo-junkers',
      createdAt: '2026-12-18T19:13:05.716Z',
      updatedAt: '2026-12-18T19:13:05.716Z',
      a: W.xKazetachinu,
      b: W.gHugoJunkers,
      context: {
        routeName: '映画のモデル',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '映画の登場人物のモデル',
        score: [3, 3, 4, 4],
        headline: '映画に現れる\n実在の航空技術者',
        slug: 'the-wind-rises--hugo-junkers',
        relation: '宮崎駿『風立ちぬ』 ── 映画の登場人物のモデル ── フーゴー・ユンカース',
        leftStation: '風立ちぬ',
        rightStation: 'フーゴー・ユンカース',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>『風立ちぬ』に登場する航空機製作者ユンカースは、実在した技術者フーゴー・ユンカースをモデルとしている。</strong></p>' +
          '<p>映画では、ドイツを訪れた二郎と本庄がユンカース社の格納庫で本人に出会い、飛行機内部の見学を許可される。日本語版ウィキペディアの作品記事は、この登場人物が実在の創業者をモデルにしたと記している。</p>' +
          '<p>フーゴー・ユンカースは1859年生まれの技術者で、1915年に全金属飛行機J 1を開発した。ドイツ歴史博物館によれば、ナチス政権成立後、彼は特許と株式の譲渡を強いられ、自らの会社を離れた。映画の短い登場には、航空技術の先駆者であり、政権に会社を奪われた人物の実人生が重なっている。</p>'
      }
    },

    {
      id: 'seed-asaba-sakitaro--inukai-tsuyoshi',
      createdAt: '2026-12-18T19:37:22.901Z',
      updatedAt: '2026-12-18T19:37:22.901Z',
      a: W.vAsaba,
      b: W.gInukaiTsuyoshi,
      context: {
        routeName: '東遊運動の支援',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ファン・ボイ・チャウ',
        score: [3, 4, 4, 4],
        headline: '留学生を支えた\n二つの援助',
        slug: 'asaba-sakitaro--inukai-tsuyoshi',
        relation: '浅羽佐喜太郎 ── ファン・ボイ・チャウ ── 犬養毅',
        leftStation: '浅羽佐喜太郎',
        rightStation: '犬養毅',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>1905年に来日したファン・ボイ・チャウを、浅羽佐喜太郎と犬養毅はそれぞれ異なる形で支えた。</strong></p>' +
          '<p>犬養は梁啓超を介してファンと知り合い、ベトナム青年の日本留学を進める東遊運動を支援した。ファンの自著に基づく研究資料では、帰国を急ぐ留学生への対応に苦慮した際、犬養が日本郵船の旅券と現金を提供したとされる。</p>' +
          '<p>一方、医師の浅羽は、フランスの圧力で留学生への監視が強まり、ベトナムからの送金も途絶えた時期に、ファンへ多額の資金を援助した。二人は同じ運動の周辺でファンを支えたが、犬養の政治的・組織的な後押しと、浅羽の個人的な資金援助は別の役割だった。</p>'
      }
    },

    {
      id: 'seed-seiji-ozawa--yukiyoshi-ozawa',
      createdAt: '2026-12-18T20:02:23.715Z',
      updatedAt: '2026-12-18T20:02:23.715Z',
      a: W.gSeijiOzawa,
      b: W.gYukiyoshiOzawa,
      context: {
        routeName: '舞台を分け合う',
        label: 'CONTEXT',
        kind: '事実',
        hub: '水戸芸術館の「夏の夜の夢」',
        score: [3, 4, 4, 4],
        headline: '父は指揮し、\n息子は朗読。',
        slug: 'seiji-ozawa--yukiyoshi-ozawa',
        relation: '小澤征爾 ── 水戸芸術館の「夏の夜の夢」 ── 小澤征悦',
        leftStation: '小澤征爾',
        rightStation: '小澤征悦',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>水戸芸術館開館20周年の舞台で、小澤征爾がメンデルスゾーンの音楽を指揮し、息子の小澤征悦が「夏の夜の夢」を朗読した。</strong></p>' +
          '<p>2009年4月、水戸芸術館コンサートホールATMで収録された公演は、メンデルスゾーン生誕200年も記念していた。征爾の指揮のもと、水戸室内管弦楽団がピアノ協奏曲第1番と劇音楽「夏の夜の夢」を演奏し、小澅征悦はシェイクスピアの言葉を声にした。</p>' +
          '<p>父の仕事は音楽を束ね、息子の仕事はその音楽に重なる言葉を届けることだった。二人の共演は、親子という関係を越えて、オーケストラと朗読が同じ舞台で物語を立ち上げる一夜の記録として残っている。</p>'
      }
    },

    {
      id: 'seed-lost-in-translation--spike-jonze',
      createdAt: '2026-12-18T20:26:53.780Z',
      updatedAt: '2026-12-18T20:26:53.780Z',
      a: W.xLit,
      b: W.gSpikeJonze,
      context: {
        routeName: '海の向こう',
        label: 'CONTEXT',
        kind: '事実',
        hub: '東京での結婚生活',
        score: [3, 4, 4, 4],
        headline: '東京の映画に\n元夫の影が差す',
        slug: 'lost-in-translation--spike-jonze',
        relation: 'ソフィア・コッポラ『ロスト・イン・トランスレーション』 ── 東京での結婚生活 ── スパイク・ジョーンズ',
        leftStation: 'ロスト・イン・トランスレーション',
        rightStation: 'スパイク・ジョーンズ',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>2003年の東京を舞台にした『ロスト・イン・トランスレーション』には、ソフィア・コッポラが当時の夫スパイク・ジョーンズとの関係をもとにした人物造形がある。</strong></p>' +
          '<p>映画でシャーロットの夫ジョンを演じるのは、写真家として東京に来たジョヴァンニ・リビシである。コッポラは公開10周年のインタビューで、夫の人物そのものをジョーンズの写しと断定せず、「夫との関係は、その時に自分が経験していたことがもとになった」と語った。</p>' +
          '<p>二人は1992年、ソニック・ユースの「100%」のミュージックビデオ撮影で出会い、1998年に結婚、2003年に離婚した。同じ年に公開された映画は、東京で過ごした時間と結婚生活の揺らぎを、一人の若い妻と写真家の夫の距離に移し替えた。海を渡った東京の風景に、コッポラ自身の記憶が重なる。</p>'
      }
    },

    {
      id: 'seed-terry-gilliam--alan-moore',
      createdAt: '2026-12-18T20:52:39.282Z',
      updatedAt: '2026-12-18T20:52:39.282Z',
      a: W.gilliam,
      b: W.gAlanMoore,
      context: {
        routeName: '映画化企画',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ウォッチメン』映画化企画',
        score: [4, 3, 4, 4],
        headline: '映画化を問うた監督\n原作者は「勧めない」',
        slug: 'terry-gilliam--alan-moore',
        relation: 'テリー・ギリアム ── 『ウォッチメン』映画化企画 ── アラン・ムーア',
        leftStation: 'テリー・ギリアム',
        rightStation: 'アラン・ムーア',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>アラン・ムーアの漫画『ウォッチメン』を映画化しようとしたテリー・ギリアムは、本人に映画化の方法を尋ねていた。</strong></p>' +
          '<p>ムーアによれば、ギリアムはどうすれば映画にできるかを尋ねた。ムーアは、もし先に意見を聞かれていたなら映画化しないよう助言しただろう、と答えたという。二人は作品の翻案をめぐって、作り手と原作者として向き合った。</p>' +
          '<p>企画は実現しなかった。ギリアムは後年、脚本を二時間ほどに収めようとすると機能せず、登場人物を描く時間が足りないと語っている。漫画の細部を映画へ移す試みは、原作の語り方そのものをどう残すかという問いを、監督と作者のあいだに置いた。</p>'
      }
    },

    {
      id: 'seed-apocalypse-now--spike-jonze',
      createdAt: '2026-12-18T21:16:57.738Z',
      updatedAt: '2026-12-18T21:16:57.738Z',
      a: W.apocalypse,
      b: W.gSpikeJonze,
      context: {
        routeName: '脚本の受け渡し',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『マルコヴィッチの穴』',
        score: [4, 3, 5, 2],
        headline: '戦争映画の監督が、\n奇妙な脚本を渡した。',
        slug: 'apocalypse-now--spike-jonze',
        relation: 'コッポラ『地獄の黙示録』 ── フランシス・フォード・コッポラ ── スパイク・ジョーンズ',
        leftStation: '地獄の黙示録',
        rightStation: 'スパイク・ジョーンズ',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>『地獄の黙示録』の監督コッポラは、スパイク・ジョーンズに『マルコヴィッチの穴』の脚本を渡し、長編映画監督への道をつないだ。</strong></p>' +
          '<p>1994年にチャーリー・カウフマンが書いた脚本は、ハリウッドで読まれながら映画化が決まらずにいた。イェール大学フィルム・アーカイブの解説によれば、脚本がコッポラの手に渡り、当時娘ソフィアと交際していたジョーンズへ紹介された。</p>' +
          '<p>ジョン・マルコヴィッチも、コッポラからパリでジョーンズに会ってほしいと電話を受けたとロサンゼルス・タイムズに語っている。1999年公開の『マルコヴィッチの穴』はジョーンズの長編監督デビュー作となった。コッポラの紹介は、既に知られた監督の仕事から、次の世代の作り手へ脚本を渡すハブだった。</p>'
      }
    },

    {
      id: 'seed-british-museum--minakata-kumagusu',
      createdAt: '2026-12-18T21:41:54.920Z',
      updatedAt: '2026-12-18T21:41:54.920Z',
      a: W.gBritishMuseum,
      b: W.minakata,
      context: {
        routeName: 'ロンドン抜書',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ロンドン抜書',
        score: [3, 4, 4, 4],
        headline: '博物館の本が、\n熊楠の抜書になる。',
        slug: 'british-museum--minakata-kumagusu',
        relation: '大英博物館 ── ロンドン抜書 ── 南方熊楠',
        leftStation: '大英博物館',
        rightStation: '南方熊楠',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>南方熊楠は大英博物館の図書館で本を読み写し、帰国までに52冊の「ロンドン抜書」を作った。</strong></p>' +
          '<p>ロンドンに着いたのは1892年。熊楠は1893年に大英博物館への出入りを許され、東洋関係の文物の整理にも携わった。1895年から図書館で民俗学や博物学、旅行記などの筆写を始めたと、国立科学博物館の年譜にある。</p>' +
          '<p>抜書は、館の蔵書から得た知識を手元に集める作業だった。龍谷大学教授・松居竜五の解説によれば、52冊は一万ページを超え、英語や日本語など複数の言語で書かれた約700冊を写したものだ。大英博物館の閲覧席から生まれたノートが、熊楠の比較民俗学の足場になった。</p>'
      }
    },

    {
      id: 'seed-der-zauberberg--hayao-miyazaki',
      createdAt: '2026-12-18T22:07:50.568Z',
      updatedAt: '2026-12-18T22:07:50.568Z',
      a: W.lZauberberg,
      b: W.gHayaoMiyazaki,
      context: {
        routeName: '映画の中の小説',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ハンス・カストルプ',
        score: [3, 4, 4, 4],
        headline: '小説の名が、\n映画の人物になる。',
        slug: 'der-zauberberg--hayao-miyazaki',
        relation: 'トーマス・マン『魔の山』 ── ハンス・カストルプ ── 宮崎駿',
        leftStation: '『魔の山』',
        rightStation: '宮崎駿',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>宮崎駿は『風立ちぬ』に、トーマス・マン『魔の山』の主人公と同じ名を持つドイツ人、カストルプを登場させた。</strong></p>' +
          '<p>映画の舞台となる高原のホテルで、カストルプは二郎に「ここは魔の山です」と告げる。新潮社の記事は、彼の名が小説の主人公ハンス・カストルプと同じであり、ホテルをダヴォスのサナトリウムになぞらえる台詞があると紹介している。</p>' +
          '<p>スタジオジブリの作品ページによれば、『風立ちぬ』は2013年公開で、原作・脚本・監督は宮崎駿である。映画の中の人物名と台詞によって、マンの小説は物語の背景をなぞる目印として置かれた。</p>'
      }
    },

    {
      id: 'seed-a-midsummer-nights-dream--king-lear',
      createdAt: '2026-12-18T22:32:47.012Z',
      updatedAt: '2026-12-18T22:32:47.012Z',
      a: W.gAMidsummerNightsDream,
      b: W.lLear,
      context: {
        routeName: '王の系譜',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ウィリアム・シェイクスピア',
        score: [2, 3, 4, 4],
        headline: '夢の森から、\n荒野の王へ。',
        slug: 'a-midsummer-nights-dream--king-lear',
        relation: '『夏の夜の夢』 ── ウィリアム・シェイクスピア ── シェイクスピア『リア王』',
        leftStation: '夏の夜の夢',
        rightStation: 'リア王',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1595〜96年ごろの喜劇『夏の夜の夢』と、1605〜06年ごろの悲劇『リア王』は、同じ劇作家が約十年の幅のなかで書いた作品である。</strong></p>' +
          '<p>前者はアテネの宮廷と森を舞台に、恋人たちや妖精、職人たちの物語を重ねる。後者では、古代ブリテンの王の物語に、父と息子をめぐる副筋が重なる。いずれも異なる人々の筋を一つの舞台に集める構成を持つ。</p>' +
          '<p>『夏の夜の夢』は1598年以前に書かれたとされ、初版は1600年。『リア王』は1606年のクリスマスに宮廷で上演され、1607年に出版登録された。十年ほどの隔たりをたどると、同じ作者の筆が、恋と妖精の喜劇から、王権と家族を扱う悲劇へ移る時期が見えてくる。</p>'
      }
    },

    {
      id: 'seed-the-wind-rises--hayao-miyazaki',
      createdAt: '2026-12-18T22:57:43.337Z',
      updatedAt: '2026-12-18T22:57:43.337Z',
      a: W.xKazetachinu,
      b: W.gHayaoMiyazaki,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '原作・脚本・監督',
        score: [1, 5, 4, 5],
        headline: '作者が三役を務めた\n自身の長編映画',
        slug: 'the-wind-rises--hayao-miyazaki',
        relation: '宮崎駿『風立ちぬ』 ── 原作・脚本・監督 ── 宮崎駿',
        leftStation: '風立ちぬ',
        rightStation: '宮崎駿',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>『風立ちぬ』では、宮崎駿が原作・脚本・監督の三役を務めた。</strong></p>' +
          '<p>映画の作り手が自ら原作も担う。宮崎は2009年、模型雑誌で同名の漫画を連載し、それを映画の原作にした。スタジオジブリの作品紹介にも、三つの役割すべてに宮崎の名が記されている。</p>' +
          '<p>映画は2013年7月20日に公開された。宮崎駿という人物と、その作品をつなぐのは、単なる監督名のクレジットではない。企画の出発点となる原作から脚本、演出までを一人で引き受けたという、制作記録に残る関係だ。</p>'
      }
    },

    {
      id: 'seed-h-g-wells--jonathan-swift',
      createdAt: '2026-12-18T23:24:54.571Z',
      updatedAt: '2026-12-18T23:24:54.571Z',
      a: W.lWells,
      b: W.gJonathanSwift,
      context: {
        routeName: '書棚の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ガリバー旅行記』',
        score: [4, 4, 5, 4],
        headline: '少年ウェルズを変えた\nスウィフトの旅物語',
        slug: 'h-g-wells--jonathan-swift',
        relation: 'H・G・ウェルズ ── 『ガリバー旅行記』 ── ジョナサン・スウィフト',
        leftStation: 'H・G・ウェルズ',
        rightStation: 'ジョナサン・スウィフト',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>少年時代に『ガリバー旅行記』を読んだウェルズは、その影響を後年『モロー博士の島』に生かした。</strong></p>' +
          '<p>ウェルズが母の勤め先にあった館の図書室でスウィフトを読んだことは、本人の自伝に基づく研究で確認できる。14歳ごろ、当時の子ども向け版では削られがちだった第四篇を含む、無削除版を読んだという。</p>' +
          '<p>その第四篇を扱う研究は、『モロー博士の島』にスウィフトの『ガリバー旅行記』第四篇の後継を見いだし、ウェルズ自身も同作へのスウィフトの影響を認めていたと指摘する。読書の記憶は、ただの蔵書紹介ではなく、後の小説へ渡った文学的な糸になった。</p>'
      }
    },

    {
      id: 'seed-t-s-eliot--fukuda-tsuneari',
      createdAt: '2026-12-19T00:38:08.289Z',
      updatedAt: '2026-12-19T00:38:08.289Z',
      a: W.eliot,
      b: W.gFukudaTsuneari,
      context: {
        routeName: '海を越えた詩劇',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『カクテル・パーティー』論と翻訳',
        score: [4, 3, 4, 5],
        headline: 'ロンドンの詩劇が、\n東京で批評から創作へ。',
        slug: 't-s-eliot--fukuda-tsuneari',
        relation: 'T・S・エリオット ── 『カクテル・パーティー』論と翻訳 ── 福田恆存',
        leftStation: 'エリオット',
        rightStation: '福田恆存',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>1951年、東京で福田恆存はエリオットの『カクテル・パーティー』を翻訳し、その解説で作品の形式美を論じた。</strong></p>' +
          '<p>福田は、エリオットの詩劇で堅固なスタイルが思想を支えると捉えた。筑波大学の論文は、この作品形式への注目が、福田自身の詩劇『崖のうへ』や『明暗』へ通じる視点だったと指摘する。</p>' +
          '<p>海を越えたのは戯曲の筋だけではない。翻訳と批評を経て、詩と劇をどう結びつけるかという問いが福田の創作へ渡ったのである。影響の線は、受容と変形のあいだに引かれている。</p>'
      }
    },

    {
      id: 'seed-natsume-soseki--masaoka-shiki',
      createdAt: '2026-12-19T01:03:29.256Z',
      updatedAt: '2026-12-19T01:03:29.256Z',
      a: W.soseki,
      b: W.gMasaokaShiki,
      context: {
        routeName: '愚陀佛庵の日々',
        label: 'CONTEXT',
        kind: '事実',
        hub: '愚陀佛庵',
        score: [3, 4, 4, 4],
        headline: '同じ庵で暮らした\n俳句が交わる52日',
        slug: 'natsume-soseki--masaoka-shiki',
        relation: '夏目漱石 ── 愚陀佛庵 ── 正岡子規',
        leftStation: '夏目漱石',
        rightStation: '正岡子規',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>1895年、松山の愚陀佛庵で、夏目漱石と正岡子規は52日間を共に暮らし、俳句と句会を通じて交流した。</strong></p>' +
          '<p>漱石が英語教師として松山に赴任した年、子規は帰郷して漱石の下宿の一階に移った。二人は学生時代からの親友で、子規の滞在中には松山の俳句結社「松風会」の人々が集まり、句会を開いた。</p>' +
          '<p>子規は松風会の人々に俳句を教え、俳論『俳諧大要』の執筆も進めた。漱石もやがて句会に加わり、「愚陀佛」の号で俳句を作る。文学者としての二人の交流は、ひとつ屋根の下で、教える側と学ぶ側が固定されない場を作っていた。</p>'
      }
    },

    {
      id: 'seed-merry-christmas-mr-lawrence--laurens-van-der-post',
      createdAt: '2026-12-19T01:29:06.010Z',
      updatedAt: '2026-12-19T01:29:06.010Z',
      a: W.merryxmas,
      b: W.gLaurensVanDerPost,
      context: {
        routeName: '原作をたどる',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『影の獄にて』',
        score: [3, 4, 5, 4],
        headline: '映画の向こうに\n三つの物語',
        slug: 'merry-christmas-mr-lawrence--laurens-van-der-post',
        relation: '大島渚『戦場のメリークリスマス』 ── 『影の獄にて』 ── ローレンス・ヴァン・デル・ポスト',
        leftStation: '戦場のメリークリスマス',
        rightStation: 'ヴァン・デル・ポスト',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>大島渚の映画『戦場のメリークリスマス』は、ローレンス・ヴァン・デル・ポストの短編集『影の獄にて』のうち二編をもとにしている。</strong></p>' +
          '<p>映画の土台になったのは「影さす牢格子」と「種子と蒔く者」だ。前者は1954年に刊行され、後者は1963年に加わった。復刊ドットコムの刊行案内によれば、映画は第三編「剣と人形」を含む三部作のうち、この二編をもとにしている。</p>' +
          '<p>ヴァン・デル・ポストは1906年、現在の南アフリカにあたる地域に生まれた作家である。原作本の紹介では、ジャワ島の日本軍俘虜収容所での体験を描いた作品とされる。映画から原作へ進むと、同じ収容所を舞台にした物語が、映画では選ばれた二つの編を通じて再構成されたことが見えてくる。</p>'
      }
    },

    {
      id: 'seed-fujiko-f-fujio--instant-ramen',
      createdAt: '2026-12-19T01:53:49.681Z',
      updatedAt: '2026-12-19T01:53:49.681Z',
      a: W.vFujiko,
      b: W.gInstantRamen,
      context: {
        routeName: '屋上の魔法',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'お湯で戻る麺の魔法',
        score: [4, 4, 4, 4],
        headline: '屋上で食べた一杯が、\n漫画の発想を温めた。',
        slug: 'fujiko-f-fujio--instant-ramen',
        relation: '藤子・F・不二雄 ── お湯で戻る麺の魔法 ── インスタントラーメン',
        leftStation: '藤子・F・不二雄',
        rightStation: 'インスタントラーメン',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>藤子・F・不二雄は、お湯をかけるだけで食べられるインスタントラーメンを「魔法のよう」と語り、旧スタジオゼロの屋上で食べる姿も記録された。</strong></p>' +
          '<p>麺を湯に入れると、固い塊から食べ物へ変わる。その手軽さと変化に、藤子は好奇心をそそられたという。作品にたびたび登場する小池さんと同じく、好物はインスタントラーメン、とくにチキンラーメンだった。</p>' +
          '<p>チキンラーメンが発売されたのは1958年。日清食品の記録によれば、世界初のインスタントラーメンとして8月25日に販売が始まった。スタジオゼロの屋上に持ち込まれた一杯は、忙しい漫画家の食事であると同時に、湯だけで麺が変わる不思議を味わう時間でもあった。</p>'
      }
    },

    {
      id: 'seed-the-seed-and-the-sower--laurens-van-der-post',
      createdAt: '2026-12-19T02:18:53.042Z',
      updatedAt: '2026-12-19T02:18:53.042Z',
      a: W.seed,
      b: W.gLaurensVanDerPost,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『影の獄にて』の著者',
        score: [1, 3, 3, 5],
        headline: '三つの物語を束ねた本、\n書いたのは同じ人物。',
        slug: 'the-seed-and-the-sower--laurens-van-der-post',
        relation: 'ヴァン・デル・ポスト『影の獄にて』 ── 著者 ── ローレンス・ヴァン・デル・ポスト',
        leftStation: '影の獄にて',
        rightStation: 'ヴァン・デル・ポスト',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>『影の獄にて』の原著『The Seed and the Sower』は、ローレンス・ヴァン・デル・ポストが書き、1963年に刊行した本である。</strong></p>' +
          '<p>Google Booksの書誌は、著者をLaurens Van der Post、出版社をW. Morrow、刊行年を1963年と記録する。ダラム大学のアーカイブは彼の生年を1906年とし、刊行時に57歳だったことも確認できる。</p>' +
          '<p>ペンギンの紹介文によれば、本書は日本側の看守と捕虜となった英国将校らの関係を描く。ここでのつながりは、題材や後年の映画を経由するものではなく、作品とその作者の関係そのものだ。</p>'
      }
    },

    {
      id: 'seed-sakamoto-ryoma--showa-emperor',
      createdAt: '2026-12-19T03:36:18.739Z',
      updatedAt: '2026-12-19T03:36:18.739Z',
      a: W.gSakamotoRyoma,
      b: W.gShowaEmperor,
      context: {
        routeName: '即位の献上品',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'エヘンの手紙',
        score: [5, 3, 4, 2],
        headline: '姉への自慢の手紙が、\n天皇即位の御物に。',
        slug: 'sakamoto-ryoma--showa-emperor',
        relation: '坂本龍馬 ── エヘンの手紙 ── 昭和天皇',
        leftStation: '坂本龍馬',
        rightStation: '昭和天皇',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>坂本龍馬が姉・乙女に送った「エヘンの手紙」は、昭和天皇の即位を機に御物として献上された。</strong></p>' +
          '<p>文久3年（1863年）、龍馬は勝海舟の弟子として認められたことを乙女に書き、「エヘンエヘン」と誇った。高知県立坂本龍馬記念館は、この5月17日付の手紙を「エヘン顔」の手紙として紹介している。</p>' +
          '<p>龍馬の没後、この手紙は元宮内大臣・田中光顕の手に渡った。昭和3年（1928年）、昭和天皇の即位記念に、田中は維新志士の資料とともに御物として献上したとされる。姉への近況報告が、時を経て新天皇に贈る品となったのである。</p>'
      }
    },

    {
      id: 'seed-yakusho-koji--tatsuya-nakadai',
      createdAt: '2026-12-19T04:01:12.326Z',
      updatedAt: '2026-12-19T04:01:12.326Z',
      a: W.lYakusho,
      b: W.gTatsuyaNakadai,
      context: {
        routeName: 'どん底からの縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '舞台『どん底』',
        score: [3, 4, 4, 4],
        headline: '一夜の舞台が、\n俳優への道を開いた。',
        slug: 'yakusho-koji--tatsuya-nakadai',
        relation: '役所広司 ── 舞台『どん底』 ── 仲代達矢',
        leftStation: '役所広司',
        rightStation: '仲代達矢',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>仲代達矢主演の舞台『どん底』を見た役所広司は、その演技に感銘を受け、俳優を志した。</strong></p>' +
          '<p>東京都の略歴によれば、仲代は1932年12月13日生まれで、舞台『どん底』に出演した。役所は千代田区役所に勤めていた時期にこの舞台を観劇し、1978年に仲代が主宰する無名塾へ入ったとキネマ旬報は記す。</p>' +
          '<p>このつながりは、舞台を見た一人の観客が、のちにその舞台の主演俳優の養成所へ進むというものだ。役所の芸名も仲代が名付けたとされ、舞台の出会いは師弟関係へ続いていった。</p>'
      }
    },

    {
      id: 'seed-marcel-proust--lohengrin',
      createdAt: '2026-12-19T04:25:44.555Z',
      updatedAt: '2026-12-19T04:25:44.555Z',
      a: W.xProust,
      b: W.gLohengrin,
      context: {
        routeName: '社交と音楽',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『失われた時を求めて』の音楽談義',
        score: [3, 3, 4, 4],
        headline: '小説の食卓に\nワーグナーが鳴る',
        slug: 'marcel-proust--lohengrin',
        relation: 'マルセル・プルースト ── 『失われた時を求めて』の音楽談義 ── 『ローエングリン』',
        leftStation: 'マルセル・プルースト',
        rightStation: 'ローエングリン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>プルーストの小説では、食卓を囲む人々の会話に『ローエングリン』が現れ、ワーグナーをめぐる好みの違いまで描かれる。</strong></p>' +
          '<p>『失われた時を求めて』の一場面で、ゲルマント公爵はワーグナーを聴くと眠くなると言う。妻のオリアーヌは、長さには難があるとしながらも、ワーグナーには才能があり、『ローエングリン』は傑作だと返す。</p>' +
          '<p>ここでオペラは、ただ題名を飾るだけではない。古い歌を好む公爵と、新しい音楽の価値を認める公爵夫人のやりとりが、食卓の軽妙な空気と二人の違いを浮かび上がらせる。1850年にワイマールで初演されたオペラは、プルーストの小説の中で、社交の会話に響くひとつの物差しとなった。</p>'
      }
    },

    {
      id: 'seed-fukuda-tsuneari--the-old-man-and-the-sea',
      createdAt: '2026-12-19T04:50:38.439Z',
      updatedAt: '2026-12-19T04:50:38.439Z',
      a: W.gFukudaTsuneari,
      b: W.gTheOldManAndTheSea,
      context: {
        routeName: '海の向こう',
        label: 'CONTEXT',
        kind: '事実',
        hub: '福田訳『老人と海』',
        score: [3, 4, 4, 3],
        headline: '海を渡った小説\n日本語にした福田',
        slug: 'fukuda-tsuneari--the-old-man-and-the-sea',
        relation: '福田恆存 ── 福田訳『老人と海』 ── 『老人と海』',
        leftStation: '福田恆存',
        rightStation: '『老人と海』',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>1952年に米国で刊行されたヘミングウェイの小説は、三年後、福田恆存の日本語訳として日本の読者に届いた。</strong></p>' +
          '<p>東京で英米文学を読み、翻訳家としても活動した福田にとって、『老人と海』は海の向こうの現代小説を日本語へ移す仕事だった。中央公論新社によれば、福田訳は1955年の初訳以来改訂を重ね、累計500万部を超えて読み継がれている。</p>' +
          '<p>福田はこの小説を、客観的な外面描写によって理想的な人間像を描く「剛毅の文学」と捉えた。老漁夫の物語が日本語で長く読まれてきた背景には、作品の力と、それを言葉に移した翻訳者の読みがある。</p>'
      }
    },

    {
      id: 'seed-the-war-of-the-worlds--edward-gorey',
      createdAt: '2026-12-19T05:40:34.013Z',
      updatedAt: '2026-12-19T05:40:34.013Z',
      a: W.wotw,
      b: W.gEdwardGorey,
      context: {
        routeName: '挿絵の仕事',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1960年版の挿絵',
        score: [4, 3, 4, 5],
        headline: '火星人の姿を描いた\nもう一人の作り手',
        slug: 'the-war-of-the-worlds--edward-gorey',
        relation: 'H・G・ウェルズ『宇宙戦争』 ── 1960年版の挿絵 ── エドワード・ゴーリー',
        leftStation: '宇宙戦争',
        rightStation: 'エドワード・ゴーリー',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1960年刊の『宇宙戦争』では、エドワード・ゴーリーが表紙と各章の挿絵を描いた。</strong></p>' +
          '<p>ウェルズの小説は1898年に刊行され、後の版では挿絵を担う作り手も変わっていく。シカゴのロヨラ大学図書館が所蔵資料を紹介するページには、1960年ごろのLooking Glass Library版が掲載され、表紙と章ごとの挿絵をゴーリーが担当したと記録されている。</p>' +
          '<p>ゴーリーの線は、火星人の侵略を語る小説に、黒と白の細い線が生む独特の視覚を添えた。彼の作品目録も、Looking Glass Libraryから1960年に出た版を「挿絵」として記録する。ウェルズの文章を読む経験は、ゴーリーの絵が加わった版では、ページをめくるたびに別の形で立ち上がる。</p>'
      }
    },

    {
      id: 'seed-kamakura--kojiki',
      createdAt: '2026-12-19T06:05:51.519Z',
      updatedAt: '2026-12-19T06:05:51.519Z',
      a: W.gKamakura,
      b: W.gKojiki,
      context: {
        routeName: '地名の古層',
        label: 'CONTEXT',
        kind: '事実',
        hub: '鎌倉之別',
        score: [3, 4, 4, 5],
        headline: '古典の一節に、\n鎌倉の名がある。',
        slug: 'kamakura--kojiki',
        relation: '鎌倉 ── 鎌倉之別 ── 『古事記』',
        leftStation: '鎌倉',
        rightStation: '古事記',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『古事記』の景行天皇段に「鎌倉之別」が登場し、鎌倉の名を古典の中に見つけることができる。</strong></p>' +
          '<p>鎌倉市の総合計画資料は、地名の由来は諸説あって明らかでないとしたうえで、『古事記』に「鎌倉之別」があり、鎌倉という名が初めて見られると記す。地名の由来が確定したという話ではない。</p>' +
          '<p>神奈川県の資料では、「別」は地方に封ぜられた存在として説明され、鎌倉別を東部域の鎌倉郡・三浦郡にあてる考えが有力とされる。鎌倉の丘陵や海辺を歩くとき、地名の背後に古代の地域区分を想像する手がかりになる。</p>'
      }
    },

    {
      id: 'seed-victor-hugo--guinness-world-records',
      createdAt: '2026-12-19T06:31:19.931Z',
      updatedAt: '2026-12-19T06:31:19.931Z',
      a: W.gVictorHugo,
      b: W.gGuinnessWorldRecords,
      context: {
        routeName: '一文字の記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「？」と「！」の電報',
        score: [4, 3, 3, 2],
        headline: '一文字ずつの往復が\n記録集に残った',
        slug: 'victor-hugo--guinness-world-records',
        relation: 'ヴィクトル・ユーゴー ── 「？」と「！」の電報 ── ギネス世界記録',
        leftStation: 'ユーゴー',
        rightStation: 'ギネス世界記録',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>『レ・ミゼラブル』の売れ行きを尋ねたユーゴーの「？」と、出版社の「！」の電報は、『ギネス世界記録』に最短の手紙として載った。</strong></p>' +
          '<p>1862年、完成した『レ・ミゼラブル』が出版されたころ、ユーゴーは旅先から出版社へ一文字の電報を送ったという。返事も一文字で、作品の売れ行きが好調であることを伝えたとされる。</p>' +
          '<p>この逸話は、記録集が扱う「世界一」の小さな例として広く知られてきた。ただし、手紙ではなく電報とされること、また逸話自体の史実性には疑問も呈されている。英国紙『インディペンデント』もギネス記録に触れながら紹介しているが、確かな同時代の記録とは区別して読む必要がある。</p>'
      }
    },

    {
      id: 'seed-vaslav-nijinsky--colin-wilson',
      createdAt: '2026-12-19T06:56:09.987Z',
      updatedAt: '2026-12-19T06:56:09.987Z',
      a: W.lNijinsky,
      b: W.wilson,
      context: {
        routeName: 'アウトサイダー論',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『アウトサイダー』',
        score: [3, 3, 5, 4],
        headline: '踊り手の日記を、\n英国の作家が読んだ。',
        slug: 'vaslav-nijinsky--colin-wilson',
        relation: 'ヴァーツラフ・ニジンスキー ── 『アウトサイダー』 ── コリン・ウィルソン',
        leftStation: 'ニジンスキー',
        rightStation: 'コリン・ウィルソン',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>1956年刊の『アウトサイダー』で、コリン・ウィルソンはニジンスキーを論じた。</strong></p>' +
          '<p>ウィルソンが扱ったのは、踊り手の生涯だけではない。彼はニジンスキーの日記を、西洋の芸術家や思想家を通じて「アウトサイダー」という人物像を探る本の一例として取り上げた。</p>' +
          '<p>ニジンスキーとウィルソンの接点は、同じ時代を生きたことではなく、書き手が後年に日記を読み、独自の思想のなかに位置づけたことにある。『アウトサイダー』は1956年に刊行され、ウィルソンはニジンスキーらの事例を一つの類型としてまとめた。</p>'
      }
    },

    {
      id: 'seed-blade-runner-2049--las-vegas',
      createdAt: '2026-12-19T07:23:01.305Z',
      updatedAt: '2026-12-19T07:23:01.305Z',
      a: W.br2049,
      b: W.gLasVegas,
      context: {
        routeName: '廃墟のラスベガス',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ラスベガスの廃墟',
        score: [3, 3, 4, 4],
        headline: '未来のラスベガス\n光は廃墟に残る',
        slug: 'blade-runner-2049--las-vegas',
        relation: 'ヴィルヌーヴ『ブレードランナー 2049』 ── ラスベガスの廃墟 ── ラスベガス',
        leftStation: 'ブレードランナー2049',
        rightStation: 'ラスベガス',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>『ブレードランナー 2049』は、ゴーストタウンとなった未来のラスベガスを舞台に、デッカードとKを引き合わせる。</strong></p>' +
          '<p>作中でデッカードは、使われなくなった劇場のショールームに隠れているKを見つける。映画の視覚効果を担当したBUFによれば、暗い劇場でデッカードが古い照明装置を作動させると、エルヴィスらのホログラムが乱れながら現れる場面だ。</p>' +
          '<p>現実のラスベガスは、1905年に鉄道会社が土地を競売し、鉄道町として成立した。映画は、カジノやショーで知られる都市の記憶を、無人の建物に残る光として描き直す。観光都市の華やかさと、止まった時間の対照が、この場所を未来の舞台にしている。</p>'
      }
    },

    {
      id: 'seed-hosono-haruomi--suda-masaki',
      createdAt: '2026-12-19T07:48:43.416Z',
      updatedAt: '2026-12-19T07:48:43.416Z',
      a: W.lHaruomi,
      b: W.gSudaMasaki,
      context: {
        routeName: '授賞式の再会',
        label: 'CONTEXT',
        kind: '事実',
        hub: '第21回渡辺晋賞授賞式',
        score: [3, 4, 4, 3],
        headline: '賞を祝うため、\n菅田が駆けつけた。',
        slug: 'hosono-haruomi--suda-masaki',
        relation: '細野晴臣 ── 第21回渡辺晋賞授賞式 ── 菅田将暉',
        leftStation: '細野晴臣',
        rightStation: '菅田将暉',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>2026年の渡辺晋賞授賞式で、細野晴臣の受賞を祝うため菅田将暉が駆けつけ、二人は久々に再会した。</strong></p>' +
          '<p>渡辺音楽文化フォーラムによると、細野の受賞は、はっぴいえんどやYMOでの活動を含む音楽界への功績をたたえたものだった。授賞式では菅田が細野のプロデューサーとしての原点に触れ、YMO結成時の活動計画ノートについて語った。</p>' +
          '<p>細野は、ノートに書かれた構想に「手書きの愛情とプロデュース能力を感じた」という菅田の言葉を受け、当時のメンバー集めを振り返った。世代も主な表現の場も異なる二人の接点は、祝辞だけでなく、細野の仕事の始まりを菅田が読み解く対話にもあった。</p>'
      }
    },

    {
      id: 'seed-tengoku-film--katsura-morimura',
      createdAt: '2026-12-19T08:14:20.155Z',
      updatedAt: '2026-12-19T08:14:20.155Z',
      a: W.tengokufilm,
      b: W.gKatsuraMorimura,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '原作',
        score: [2, 4, 4, 4],
        headline: '旅の記録が映画へ\n島の名を残した',
        slug: 'tengoku-film--katsura-morimura',
        relation: '大林宣彦『天国にいちばん近い島』 ── 原作 ── 森村桂',
        leftStation: '大林映画',
        rightStation: '森村桂',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>1984年12月15日に公開された大林宣彦監督の映画は、森村桂が1966年に刊行した旅行記を原作としている。</strong></p>' +
          '<p>森村は1964年、幼いころ父から聞いた「天国にいちばん近い島」を求め、ニューカレドニアへ旅した。その体験を記した本は、学習研究社から1966年5月に刊行された。</p>' +
          '<p>映画の公式作品情報は、原作を森村桂、監督を大林宣彦と記録する。角川映画として公開されたこの作品を通じて、旅の記録にあった島の名は、映画の題名としても広く掲げられた。</p>'
      }
    },

    {
      id: 'seed-suda-masaki--nakano-taiga',
      createdAt: '2026-12-19T08:38:45.110Z',
      updatedAt: '2026-12-19T08:38:45.110Z',
      a: W.gSudaMasaki,
      b: W.gNakanoTaiga,
      context: {
        routeName: '写真の旋律',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'アルバム写真の撮影',
        score: [3, 4, 4, 4],
        headline: '歌う菅田を、\n太賀が写真にした。',
        slug: 'suda-masaki--nakano-taiga',
        relation: '菅田将暉 ── アルバム写真の撮影 ── 仲野太賀',
        leftStation: '菅田将暉',
        rightStation: '仲野太賀',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>菅田将暉のアルバム『PLAY』『LOVE』のジャケット写真を撮影したのは、仲野太賀である。</strong></p>' +
          '<p>俳優として知り合った二人のあいだには、カメラを介した仕事も続いてきた。仲野は菅田の宣材写真やアパレル企画のカタログも撮影し、長年撮りためた写真は六万枚以上だとラジオで語っている。</p>' +
          '<p>菅田は歌手としてアルバムを出し、その顔を仲野の写真が包む。音源を再生する前から、ジャケットは聴き手に作品の気配を渡す。友人のレンズが、俳優の顔だけでなく、歌い手・菅田の入口も写し取っている。</p>'
      }
    },

    {
      id: 'seed-tanaka-isson--henri-rousseau',
      createdAt: '2026-12-19T09:03:42.861Z',
      updatedAt: '2026-12-19T09:03:42.861Z',
      a: W.isson,
      b: W.gHenriRousseau,
      context: {
        routeName: '熱帯のまなざし',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '熱帯の密林を描く絵画',
        score: [4, 3, 4, 4],
        headline: '奄美の森から\nパリの植物園へ',
        slug: 'tanaka-isson--henri-rousseau',
        relation: '田中一村 ── 熱帯の密林を描く絵画 ── アンリ・ルソー',
        leftStation: '田中一村',
        rightStation: 'アンリ・ルソー',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>奄美大島の田中一村とフランスのアンリ・ルソーは、熱帯の植物を画面いっぱいに描く絵画で結ばれる。</strong></p>' +
          '<p>一村の《不喰芋と蘇鐵》を見ると、ルソーの《異国風景》を思い起こすという指摘がある。両者の主題だけでなく、筆致や色使いにも類似が見られると、新潟市医師会の美術紹介記事は述べている。これは直接の影響を示す記録ではなく、作品を見比べる視点としてのつながりだ。</p>' +
          '<p>距離は制作の場所にも表れる。一村は1958年に奄美大島へ移り、亜熱帯の鳥や自然を描いた。一方、ルソーはフランスを出ることなく、パリの植物園などで見た植物や動物を手がかりに熱帯のジャングルを描いたと、オルセー美術館は紹介する。海を越えた二つの森は、それぞれの土地から想像と観察を重ねた画家のまなざしを伝えている。</p>'
      }
    },

    {
      id: 'seed-tengoku-book--katsura-morimura',
      createdAt: '2026-12-19T09:54:12.890Z',
      updatedAt: '2026-12-19T09:54:12.890Z',
      a: W.tengokubook,
      b: W.gKatsuraMorimura,
      context: {
        routeName: '作者をたどる',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '旅の記録を著した',
        score: [1, 5, 3, 5],
        headline: '旅した森村桂が、\n旅を本にした。',
        slug: 'tengoku-book--katsura-morimura',
        relation: '森村桂『天国にいちばん近い島』 ── 旅の記録を著した ── 森村桂',
        leftStation: '天国にいちばん近い島',
        rightStation: '森村桂',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>森村桂は、ニューカレドニアへの旅を記した『天国にいちばん近い島』を1966年に発表した。</strong></p>' +
          '<p>この本は、幼いころ父から「天国にいちばん近い島」と聞かされたニューカレドニアへ行きたいという夢を、森村が24歳で実現させた旅の記録である。海外旅行が難しかった時代の渡航体験が、作品の出発点になった。</p>' +
          '<p>森村は作家である父の影響を受け、「青春」や「希望」をテーマにした本を多く手がけた。杉並区の紹介によれば、現地での体験を綴ったこの本は「風変わりな世界冒険」と話題を呼び、代表作となった。小説家としての森村桂を知る入口に、旅そのものが残されている。</p>'
      }
    },

    {
      id: 'seed-apocalypse-now--f-5',
      createdAt: '2026-12-19T10:20:08.344Z',
      updatedAt: '2026-12-19T10:20:08.344Z',
      a: W.apocalypse,
      b: W.gF5,
      context: {
        routeName: 'フィリピン撮影',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'フィリピン空軍の機材協力',
        score: [4, 3, 4, 4],
        headline: '映画の空を飛んだ\nフィリピンのF-5',
        slug: 'apocalypse-now--f-5',
        relation: 'コッポラ『地獄の黙示録』 ── フィリピン空軍の機材協力 ── F-5',
        leftStation: '地獄の黙示録',
        rightStation: 'F-5',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>『地獄の黙示録』の空襲場面に映るF-5は、物語のベトナムではなく、撮影地フィリピンの空軍機だった。</strong></p>' +
          '<p>米国防総省の協力を得られなかった製作陣は、マニラ郊外やルソン島などフィリピン各地で撮影し、同国の軍用機材を借りた。AFIの記録によれば、撮影中のヘリコプターと乗員は、ミンダナオ島で実際のゲリラ掃討作戦に呼び戻されることもあった。</p>' +
          '<p>F-5もフィリピン軍の協力で登場した機体で、キルゴア中佐が森林への攻撃を求める場面を飛ぶ。米国のノースロップが開発した小型の超音速戦闘機が、撮影現場では米軍機の役を担う。画面に刻まれた戦争の景色の一部は、借りた土地と機材によって組み立てられていた。</p>'
      }
    },

    {
      id: 'seed-night-on-the-galactic-railroad--encyclopedia-titanica',
      createdAt: '2026-12-19T11:09:47.430Z',
      updatedAt: '2026-12-19T11:09:47.430Z',
      a: W.xGinga,
      b: W.lEt,
      context: {
        routeName: '沈没の記憶',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'タイタニック号沈没',
        score: [4, 4, 4, 4],
        headline: '沈没の記憶が、\n銀河の列車へ。',
        slug: 'night-on-the-galactic-railroad--encyclopedia-titanica',
        relation: '宮沢賢治『銀河鉄道の夜』 ── タイタニック号沈没 ── エンサイクロペディア・タイタニカ',
        leftStation: '銀河鉄道の夜',
        rightStation: 'エンサイクロペディア・タイタニカ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>『銀河鉄道の夜』の沈没船の場面は、1912年のタイタニック号沈没をモデルの一つとする。</strong></p>' +
          '<p>宮沢賢治は1912年、岩手県花巻から修学旅行で石巻へ向かい、初めて海を見た。タイタニック号沈没のニュースが日本に届いた約一か月後のことだったと、宮沢賢治研究者の山根知子は記している。</p>' +
          '<p>作品には、氷山にぶつかった船から来た青年と子どもたちが登場する。エンサイクロペディア・タイタニカは1996年に始まったタイタニック号の歴史資料サイトであり、史実の沈没を記録する一方、賢治の物語はその記憶を銀河の旅へ移した。両者を結ぶのは、同じ遭難を記録と文学が受けとめた線である。</p>'
      }
    },

    {
      id: 'seed-kono-sekai-no-katasumi-ni--non',
      createdAt: '2026-12-19T11:35:22.273Z',
      updatedAt: '2026-12-19T11:35:22.273Z',
      a: W.konosekai,
      b: W.gNon,
      context: {
        routeName: 'すずの声',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'すず役の声',
        score: [2, 4, 5, 4],
        headline: 'すずに息を吹き込む\n声を託されたのん',
        slug: 'kono-sekai-no-katasumi-ni--non',
        relation: '『この世界の片隅に』 ── すず役の声 ── のん',
        leftStation: 'この世界の片隅に',
        rightStation: 'のん',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>のんは、アニメーション映画『この世界の片隅に』で主人公すずの声を演じ、アニメ映画初主演を飾った。</strong></p>' +
          '<p>映画の公式サイトは、のんの声がすずに「息を吹き込んだ」と紹介している。のん自身も公開時、片渕須直監督とこうの史代の原作による作品で北條すず役を演じると発表した。</p>' +
          '<p>2016年の第38回ヨコハマ映画祭では、映画が作品賞、のんが審査員特別賞を受賞した。二つの賞は作品と声の演技をそれぞれ讃えた。映画の中心にいるすずの声を、のんが担ったという結びつきが、同じ舞台で形になった。</p>'
      }
    },

    {
      id: 'seed-breaking-bad--bryan-cranston',
      createdAt: '2026-12-19T12:02:06.251Z',
      updatedAt: '2026-12-19T12:02:06.251Z',
      a: W.bb,
      b: W.gBryanCranston,
      context: {
        routeName: '主演と受賞',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ウォルター・ホワイト役',
        score: [2, 4, 4, 5],
        headline: '化学教師を演じ、\n三年連続で受賞。',
        slug: 'breaking-bad--bryan-cranston',
        relation: 'ドラマ『ブレイキング・バッド』 ── ウォルター・ホワイト役 ── ブライアン・クランストン',
        leftStation: 'ブレイキング・バッド',
        rightStation: 'ブライアン・クランストン',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>『ブレイキング・バッド』でウォルター・ホワイトを演じたブライアン・クランストンは、その役でエミー賞主演男優賞を三年連続で受賞した。</strong></p>' +
          '<p>いま作品を見返すとき、物語の中心にいる俳優がどのように評価されたかも気になる。ソニーの公式紹介は、ウォルターをニューメキシコ州の化学教師として記し、クランストンをその役の演者として明記している。</p>' +
          '<p>テレビ芸術科学アカデミーによると、受賞は2008、2010、2014年。三年連続受賞は、ケーブルテレビのシリーズで初めてであり、エミー賞主演男優賞の歴史でも二人目だった。さらにクランストンは同作の複数話で監督も務め、出演者としてだけでなく制作にも関わった。</p>'
      }
    },

    {
      id: 'seed-michael-jackson--elizabeth-taylor',
      createdAt: '2026-12-19T12:26:51.813Z',
      updatedAt: '2026-12-19T12:26:51.813Z',
      a: W.gMichaelJackson,
      b: W.gElizabethTaylor,
      context: {
        routeName: '王号のひと言',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「真のポップ、ロック、ソウルの王」',
        score: [4, 4, 4, 4],
        headline: '女優のひと言が、\nポップの王号になった。',
        slug: 'michael-jackson--elizabeth-taylor',
        relation: 'マイケル・ジャクソン ── 「真のポップ、ロック、ソウルの王」 ── エリザベス・テイラー',
        leftStation: 'マイケル・ジャクソン',
        rightStation: 'エリザベス・テイラー',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>1989年、エリザベス・テイラーは授賞式でマイケル・ジャクソンを「ポップ、ロック、ソウルの真の王」と呼んだ。後に定着する「キング・オブ・ポップ」につながる言葉である。</strong></p>' +
          '<p>この場面はソウル・トレイン・ミュージック・アワードで、テイラーはジャクソンにヘリテージ賞を贈った。ジャクソン自身も後年、テイラーが台本にない言葉で彼を「ポップ、ロック、ソウルの王」と紹介し、その後、報道機関やファンが「キング・オブ・ポップ」と呼ぶようになったと語っている。</p>' +
          '<p>二人の親交はこの場だけのものではなかった。テイラーは、コンサートを途中で退出した理由を説明する電話が三時間の会話になり、長い友情へ発展したと振り返っている。幼くしてスターになった経験を互いに理解し合ったことも、彼女が挙げた親しさの理由だった。</p>'
      }
    },

    {
      id: 'seed-rock-and-roll-hall-of-fame--nat-king-cole',
      createdAt: '2026-12-19T12:51:35.074Z',
      updatedAt: '2026-12-19T12:51:35.074Z',
      a: W.gRockAndRollHallOfFame,
      b: W.gNatKingCole,
      context: {
        routeName: '影響の記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2000年の殿堂入り',
        score: [3, 4, 4, 4],
        headline: 'ジャズの鍵盤から、\nロックの殿堂へ。',
        slug: 'rock-and-roll-hall-of-fame--nat-king-cole',
        relation: 'ロックの殿堂 ── 2000年の殿堂入り ── ナット・キング・コール',
        leftStation: 'ロックの殿堂',
        rightStation: 'ナット・キング・コール',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>ナット・キング・コールは2000年、ロックの殿堂の「Musical Influence」部門に選ばれた。ジャズのピアニスト兼歌手の音楽が、ロックンロールへの影響として殿堂に記録されたのである。</strong></p>' +
          '<p>殿堂の公式記録は、この部門を、ロックンロールと音楽文化に直接影響を与えた音楽や演奏スタイルをたたえるものと説明する。同じ年にはビリー・ホリデイも選ばれている。</p>' +
          '<p>コールはピアノ、ギター、ベースの小さな編成によるトリオを率い、のちに歌手としても人気を広げた。殿堂入りの節目には、レイ・チャールズが顕彰し、式典ではコールの「Route 66」が演奏された。静かな歌声と鍵盤の人が、ロックの歴史を語る場に迎えられたのである。</p>'
      }
    },

    {
      id: 'seed-tezuka-osamu--venice-international-film-festival',
      createdAt: '2026-12-19T13:16:32.654Z',
      updatedAt: '2026-12-19T13:16:32.654Z',
      a: W.gTezukaOsamu,
      b: W.gVeniceInternationalFilmFestival,
      context: {
        routeName: '海を越えた賞',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ジャングル大帝』劇場版',
        score: [4, 4, 4, 3],
        headline: 'レオが海を越えた\nヴェネツィアの銀獅子',
        slug: 'tezuka-osamu--venice-international-film-festival',
        relation: '手塚治虫 ── 『ジャングル大帝』劇場版 ── ヴェネツィア国際映画祭',
        leftStation: '手塚治虫',
        rightStation: 'ヴェネツィア映画祭',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>1967年、手塚治虫原作の劇場版『ジャングル大帝』が、ヴェネツィア国際映画祭でサンマルコ銀獅子賞を受けた。</strong></p>' +
          '<p>会場はイタリア、ヴェネツィア。映画祭はリド島で開かれ、1932年に始まった。賞の記録に残るのは、漫画家の名だけではない。原作を映画へ移した作品そのものが、海の向こうの映画祭に届いたのである。</p>' +
          '<p>この長編は1966年に虫プロダクションが制作し、監督は山本暎一、原作は手塚治虫と公式作品紹介に記される。手塚自身が漫画で描いた物語は、映画という別の形をまとい、翌年ヴェネツィアで賞を得た。漫画家と映画祭を結ぶのは、この受賞の記録だ。</p>'
      }
    },

    {
      id: 'seed-christopher-nolan--stanley-kubrick',
      createdAt: '2026-12-19T13:41:36.259Z',
      updatedAt: '2026-12-19T13:41:36.259Z',
      a: W.nolan,
      b: W.gStanleyKubrick,
      context: {
        routeName: '撮影の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『2001年宇宙の旅』の無重力撮影',
        score: [4, 3, 4, 4],
        headline: '宇宙の無重力を\nスタジオに受け継ぐ',
        slug: 'christopher-nolan--stanley-kubrick',
        relation: 'クリストファー・ノーラン ── 『2001年宇宙の旅』の無重力撮影 ── スタンリー・キューブリック',
        leftStation: 'クリストファー・ノーラン',
        rightStation: 'スタンリー・キューブリック',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>ノーランは『インセプション』の無重力演出に、子どもの頃に見たキューブリック『2001年宇宙の旅』の撮影上の工夫がつながっていると語った。</strong></p>' +
          '<p>ノーランが手本として挙げたのは、無重力を観客に信じさせるための仕掛けである。セットの向きを変えたり、ワイヤーを使ったりする撮影技法を見て、その「だまし」の面白さに惹かれたという。</p>' +
          '<p>『インセプション』では、夢の中の無重力状態を大掛かりな回転セットで撮影した。『2001年宇宙の旅』から受け継いだのは宇宙の物語そのものというより、現実にはない感覚を撮影現場の工夫で生み、観客に体験させる発想だった。影響を語りながら、ノーランは自作を成立させた自信は自身の大規模撮影の経験から来たとも述べている。</p>'
      }
    },

    {
      id: 'seed-merry-christmas-mr-lawrence--sakonjo-hiroshi',
      createdAt: '2026-12-19T14:06:29.459Z',
      updatedAt: '2026-12-19T14:06:29.459Z',
      a: W.merryxmas,
      b: W.gSakonjoHiroshi,
      context: {
        routeName: '若き日の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『日本の夜と霧』と吹き替え演出',
        score: [4, 3, 4, 4],
        headline: '若き日の共演が、\n吹き替えの現場へ。',
        slug: 'merry-christmas-mr-lawrence--sakonjo-hiroshi',
        relation: '大島渚『戦場のメリークリスマス』 ── 『日本の夜と霧』と吹き替え演出 ── 左近允洋',
        leftStation: '戦場のメリークリスマス',
        rightStation: '左近允洋',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>左近允洋は大島渚の『日本の夜と霧』に出演し、のちに『戦場のメリークリスマス』のテレビ吹き替え部分を演出した。</strong></p>' +
          '<p>1984年、テレビ朝日で初放送された際、トム・コンティの台詞部分は池田勝が吹き替える特別版となった。その吹き替えの製作をグロービジョンが担い、演出を左近允が担当した。</p>' +
          '<p>二人の接点はこの仕事だけではない。国立映画アーカイブの記録では、1960年の大島監督作『日本の夜と霧』の出演者に左近允の名がある。映画の撮影現場で俳優として参加した人が、後年、監督作の日本語吹き替えを演出する。画面の外に広がる二人の仕事の時間が見える。</p>'
      }
    },

    {
      id: 'seed-george-bernard-shaw--vivien-leigh',
      createdAt: '2026-12-19T14:32:07.755Z',
      updatedAt: '2026-12-19T14:32:07.755Z',
      a: W.lShaw,
      b: W.gVivienLeigh,
      context: {
        routeName: 'クレオパトラ役',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '映画『シーザーとクレオパトラ』',
        score: [3, 3, 4, 4],
        headline: '戯曲のクレオパトラを\n映画のリーが演じた',
        slug: 'george-bernard-shaw--vivien-leigh',
        relation: 'ジョージ・バーナード・ショー ── 映画『シーザーとクレオパトラ』 ── ヴィヴィアン・リー',
        leftStation: 'バーナード・ショー',
        rightStation: 'ヴィヴィアン・リー',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>1945年の映画『シーザーとクレオパトラ』で、ショーが脚本を書き、ヴィヴィアン・リーがクレオパトラを演じた。</strong></p>' +
          '<p>映画はショーの1901年の戯曲をもとに、ガブリエル・パスカルが監督した。大英映画協会の記録には、出演者としてリーとクロード・レインズ、脚本担当としてショーとW・P・リップスコムの名が並ぶ。</p>' +
          '<p>クライテリオンの紹介によれば、リーはレインズ演じるカエサルとともに、ショーの戯曲を映画化した作品の中心を担った。戯曲からスクリーンへ移ると、古代エジプトの女王は、リーの姿とカラー映像を通して観客の前に現れた。</p>'
      }
    },

    {
      id: 'seed-niji-iro-no-trotsky--yamazaki-toyoko',
      createdAt: '2026-12-19T14:56:56.570Z',
      updatedAt: '2026-12-19T14:56:56.570Z',
      a: W.trotsky,
      b: W.gYamazakiToyoko,
      context: {
        routeName: '満州を描く',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '満洲の記憶',
        score: [3, 4, 4, 4],
        headline: '漫画と小説が\n満洲を描き直す',
        slug: 'niji-iro-no-trotsky--yamazaki-toyoko',
        relation: '安彦良和『虹色のトロツキー』 ── 満洲の記憶 ── 山崎豊子',
        leftStation: '虹色のトロツキー',
        rightStation: '山崎豊子',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>安彦良和の漫画と山崎豊子の小説は、満洲を舞台に、戦争と国家の大きな歴史をそこで生きた人々の物語として描いた。</strong></p>' +
          '<p>『虹色のトロツキー』は昭和十年代の旧満州を舞台に、日本人と蒙古人の間に立つ若者を描く。『大地の子』は敗戦時に満洲に残された子どもを起点に、戦争孤児の苦難をたどる。二作は同じ時代を扱うというより、満洲をめぐる歴史が個人の生に刻んだものを、それぞれ漫画と小説で描く。</p>' +
          '<p>両作が1990年代に読まれた背景について、東洋史学者の塚瀬進は、満州国が日本人の記憶から消えていないことの表れだと論じたと紹介されている。記憶を呼び戻す入口は異なる。安彦は複数の民族と政治構想が交錯する場を、山崎は戦後に残された人の歩みを描く。満洲の記憶が、異なる形式の物語を結んでいる。</p>'
      }
    },

    {
      id: 'seed-william-shakespeare--peter-brook',
      createdAt: '2026-12-19T15:21:28.763Z',
      updatedAt: '2026-12-19T15:21:28.763Z',
      a: W.lShakespeare,
      b: W.gPeterBrook,
      context: {
        routeName: '舞台の再発明',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'シェイクスピア作品の演出',
        score: [3, 4, 5, 4],
        headline: '四百年後の戯曲を\n白い箱に放った',
        slug: 'william-shakespeare--peter-brook',
        relation: 'ウィリアム・シェイクスピア ── シェイクスピア作品の演出 ── ピーター・ブルック',
        leftStation: 'シェイクスピア',
        rightStation: 'ブルック',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>ウィリアム・シェイクスピアの戯曲を、ピーター・ブルックは20世紀の舞台で演出し直した。</strong></p>' +
          '<p>1962年、ブルックはストラトフォード＝アポン＝エイヴォンのロイヤル・シェイクスピア劇場で『リア王』を演出し、ポール・スコフィールドが主演した。1969年には同作を映画化している。</p>' +
          '<p>1970年8月27日には、同じ劇場で『夏の夜の夢』を初演した。サリー・ジェイコブズが設計した白い箱の舞台に、俳優たちは空中ブランコや曲芸を取り入れた。シェイクスピアの言葉は、四世紀後、異なる舞台言語を得て観客の前に現れた。</p>'
      }
    },

    {
      id: 'seed-johnny-depp--tim-burton',
      createdAt: '2026-12-19T16:12:52.577Z',
      updatedAt: '2026-12-19T16:12:52.577Z',
      a: W.depp,
      b: W.gTimBurton,
      context: {
        routeName: '八度の共作',
        label: 'CONTEXT',
        kind: '事実',
        hub: '8本の映画',
        score: [2, 4, 5, 5],
        headline: '八本の映画で、\n二人は何度も組んだ。',
        slug: 'johnny-depp--tim-burton',
        relation: 'ジョニー・デップ ── 8本の映画 ── ティム・バートン',
        leftStation: 'ジョニー・デップ',
        rightStation: 'ティム・バートン',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>ジョニー・デップとティム・バートンは、1990年の初共作から2012年までに、計8本の映画で仕事をした。</strong></p>' +
          '<p>最初の一本は、バートンが監督した『シザーハンズ』である。以後、『エド・ウッド』『スリーピー・ホロウ』『チャーリーとチョコレート工場』などで、デップは主演や声の出演を重ねた。</p>' +
          '<p>二人の組み合わせは、同じ役柄の反復ではない。デップは無口なエドワードから風変わりな工場主ウォンカまで異なる人物を演じ、バートンは実写やストップモーションをまたいで映画化した。八本という数字の背後には、作品ごとに役と表現を変えながら続いた監督と俳優の協働がある。</p>'
      }
    },

    {
      id: 'seed-yukio-mishima--saigo-takamori',
      createdAt: '2026-12-19T16:37:44.953Z',
      updatedAt: '2026-12-19T16:37:44.953Z',
      a: W.gYukioMishima,
      b: W.gSaigoTakamori,
      context: {
        routeName: '最後の侍像',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '「最後の真の侍」という三島の言葉',
        score: [4, 3, 4, 5],
        headline: '三島が西郷に見た、\n「最後の真の侍」',
        slug: 'yukio-mishima--saigo-takamori',
        relation: '三島由紀夫 ── 「最後の真の侍」という三島の言葉 ── 西郷隆盛',
        leftStation: '三島由紀夫',
        rightStation: '西郷隆盛',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>1858年12月20日未明、西郷隆盛は僧・月照と錦江湾に入水し、西郷だけが救出された。その姿は、のちに三島由紀夫が「最後の真の侍」と語る人物像の一部になった。</strong></p>' +
          '<p>鹿児島県の記録には、安政5年11月16日未明に西郷と月照が入水したこと、そして後始末をした家老の覚書が残る。国立国会図書館の解説によれば、西郷は安政の大獄と島津斉彬の死を契機に入水を図り、その後、明治維新の指導者として活動した。</p>' +
          '<p>三島が西郷について語った言葉を伝えるのは、友人のヘンリー・スコット・ストークスである。ストークスの回想では、三島は西郷の行動と自決の作法を称え、「西郷は最後の真の侍だ」と述べたという。出来事の日付からたどると、二人を結ぶのは同時代の接点ではなく、西郷の生涯を三島が読み取った言葉である。</p>'
      }
    },

    {
      id: 'seed-cats--phantom-of-the-opera-musical',
      createdAt: '2026-12-19T17:02:27.338Z',
      updatedAt: '2026-12-19T17:02:27.338Z',
      a: W.cats,
      b: W.gPhantomOfTheOperaMusical,
      context: {
        routeName: 'ロングランの継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ブロードウェイ最長記録',
        score: [3, 4, 4, 4],
        headline: '猫たちの記録を、\n仮面の歌声が越えた。',
        slug: 'cats--phantom-of-the-opera-musical',
        relation: 'ミュージカル『キャッツ』 ── ブロードウェイ最長記録 ── ミュージカル『オペラ座の怪人』',
        leftStation: 'キャッツ',
        rightStation: 'オペラ座の怪人',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>ブロードウェイで長く続いた『キャッツ』の記録を、同じ作曲家の『オペラ座の怪人』が2006年に塗り替えた。</strong></p>' +
          '<p>『キャッツ』は1982年にブロードウェイで開幕し、18年にわたって上演された。その間、歌と踊りに満ちた猫たちの舞台は、同地のロングラン記録を保っていた。</p>' +
          '<p>後を継いだのは、ロンドンで1986年に初演された『オペラ座の怪人』である。アンドルー・ロイド・ウェバーが作曲し、キャメロン・マッキントッシュが両作のプロデューサーを務めた。舞台の景色はごみ捨て場からオペラ座の地下へ移るが、音楽劇を長く走らせた作り手たちの仕事はつながっている。</p>'
      }
    },

    {
      id: 'seed-wim-wenders--tokyo-story-1953',
      createdAt: '2026-12-19T17:27:29.902Z',
      updatedAt: '2026-12-19T17:27:29.902Z',
      a: W.wenders,
      b: W.gTokyoStory1953,
      context: {
        routeName: '海を越えた視線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『東京画』',
        score: [4, 4, 5, 5],
        headline: '小津の東京を探しに、\nヴェンダースは渡った。',
        slug: 'wim-wenders--tokyo-story-1953',
        relation: 'ヴィム・ヴェンダース ── 『東京画』 ── 東京物語',
        leftStation: 'ヴェンダース',
        rightStation: '東京物語',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>1983年、ドイツの映画監督ヴィム・ヴェンダースは、小津安二郎『東京物語』が描いた東京を探して来日した。</strong></p>' +
          '<p>その旅から生まれたのが、1985年のドキュメンタリー『東京画』である。東京の街を歩き、同作で周吉を演じた笠智衆や、小津作品の撮影を担った厚田雄春と対話しながら、映画の中の東京と変わりゆく街を見つめた。</p>' +
          '<p>『東京物語』は1953年の日本映画で、尾道の老夫婦が東京の子どもたちを訪ねる物語である。ヴェンダースの旅は、名作への敬意を述べるだけにとどまらない。映画に刻まれた場所を訪ね、その時間の隔たりをカメラに収めることで、遠いドイツの監督が小津の東京を自分の目でたどった記録となった。</p>'
      }
    },

    {
      id: 'seed-anthony-hopkins--kazuo-ishiguro',
      createdAt: '2026-12-19T17:52:13.962Z',
      updatedAt: '2026-12-19T17:52:13.962Z',
      a: W.hopkins,
      b: W.gKazuoIshiguro,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『日の名残り』',
        score: [3, 4, 5, 4],
        headline: '執事の沈黙を、\n小説から映画へ。',
        slug: 'anthony-hopkins--kazuo-ishiguro',
        relation: 'アンソニー・ホプキンス ── 『日の名残り』 ── カズオ・イシグロ',
        leftStation: 'ホプキンス',
        rightStation: 'イシグロ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>カズオ・イシグロの小説『日の名残り』は、1993年にジェームズ・アイヴォリー監督、アンソニー・ホプキンス主演で映画化された。</strong></p>' +
          '<p>小説は1989年刊。執事スティーブンスが旅の途上で過去を振り返る構成で、記憶や忠誠、語られない感情を抑制された語り口で描く。ブッカー賞を受けたこの作品が、四年後に映画という別の語り方へ移った。</p>' +
          '<p>映画ではホプキンスがスティーブンスを演じ、ルース・プラワー・ジャブヴァーラが一人称の語りを脚本に移し替えた。映画の制作元は、小説の内面にあった皮肉を保ちながら、登場人物を取り巻く社会や政治の広がりを描いたと説明する。同じ執事の物語でも、文字の声は俳優の姿勢や間合いへと受け継がれた。</p>'
      }
    },

    {
      id: 'seed-lohengrin--robert-schumann',
      createdAt: '2026-12-19T18:17:44.685Z',
      updatedAt: '2026-12-19T18:17:44.685Z',
      a: W.gLohengrin,
      b: W.gRobertSchumann,
      context: {
        routeName: '朗読の夜',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1845年の台本朗読',
        score: [4, 3, 4, 4],
        headline: '競作の構想を\n朗読が変えた',
        slug: 'lohengrin--robert-schumann',
        relation: '『ローエングリン』 ── 1845年の台本朗読 ── ロベルト・シューマン',
        leftStation: '『ローエングリン』',
        rightStation: 'ロベルト・シューマン',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>1845年、リヒャルト・ワーグナーが『ローエングリン』の台本を朗読した場に、ロベルト・シューマンもいた。</strong></p>' +
          '<p>会場はドレスデンの芸術家たちの集まりで、シューマンは翌日、フェリックス・メンデルスゾーンへの手紙にその出来事を書いた。彼は以前からアーサー王と円卓の騎士を題材にしたオペラを考えていたが、ワーグナーの台本を読み、自分の構想を「井戸に投げ込む」と記した。</p>' +
          '<p>この場面で見えるのは、完成した舞台を聴く批評家ではなく、同じ題材を作品にしようとしていた作曲家の反応である。『ローエングリン』の成立をめぐる一夜の朗読は、シューマン自身が手放した創作案の輪郭も伝えている。</p>'
      }
    },

    {
      id: 'seed-heart-of-darkness--orson-welles',
      createdAt: '2026-12-19T19:08:38.310Z',
      updatedAt: '2026-12-19T19:08:38.310Z',
      a: W.hod,
      b: W.gOrsonWelles,
      context: {
        routeName: 'ラジオから映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1938年のラジオドラマ',
        score: [4, 4, 5, 5],
        headline: 'ラジオで語った小説が、\n幻の映画になった。',
        slug: 'heart-of-darkness--orson-welles',
        relation: 'ジョセフ・コンラッド『闇の奥』 ── 1938年のラジオドラマ ── オーソン・ウェルズ',
        leftStation: '闇の奥',
        rightStation: 'オーソン・ウェルズ',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>ウェルズは1938年、『闇の奥』をラジオドラマにし、翌年には映画化に着手した。</strong></p>' +
          '<p>インディアナ大学の記録によれば、1938年11月6日放送の「Mercury Theatre on the Air」で、ウェルズらはコンラッド作品を脚色した。後年の研究論文は、この番組をウェルズが演出・出演した二度のラジオ版の最初と記している。</p>' +
          '<p>ハリウッドで彼が映画化を望んだのも同じ小説だった。ミシガン大学の研究アーカイブによると、ウェルズは一人称の視点で撮る構想を立て、脚本や撮影準備を進めたが、セットなどにかかる費用が予算を超え、RKOは企画を見送った。ラジオで形にした物語は、映画では実現しない構想として残った。</p>'
      }
    },

    {
      id: 'seed-thomas-mann--hayao-miyazaki',
      createdAt: '2026-12-19T19:33:40.876Z',
      updatedAt: '2026-12-19T19:33:40.876Z',
      a: W.lMann,
      b: W.gHayaoMiyazaki,
      context: {
        routeName: '映画の中の読書',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『魔の山』',
        score: [4, 3, 4, 4],
        headline: 'マンの小説が、\n映画に名を残す。',
        slug: 'thomas-mann--hayao-miyazaki',
        relation: 'トーマス・マン ── 『魔の山』 ── 宮崎駿',
        leftStation: 'トーマス・マン',
        rightStation: '宮崎駿',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>宮崎駿は映画『風立ちぬ』に、トーマス・マンの小説『魔の山』を人物名と台詞で登場させた。</strong></p>' +
          '<p>2013年公開の映画には、ドイツ人のカストルプという人物が現れる。この名は『魔の山』の主人公ハンス・カストルプに由来し、映画の人物は堀越二郎と世界情勢について語る。</p>' +
          '<p>マンの小説は1924年刊行で、療養所を舞台に第一次世界大戦前のヨーロッパを描く。研究論文は、宮崎がこの人物を通じて『魔の山』と軽井沢のサナトリウムのイメージを結びつけたと論じている。作者マンと、作品を引用する映画監督。二人を結ぶ線は、映画のなかの読書にある。</p>'
      }
    },

    {
      id: 'seed-hagiwara-kenichi--ashikaga-yoshimasa',
      createdAt: '2026-12-19T19:59:06.733Z',
      updatedAt: '2026-12-19T19:59:06.733Z',
      a: W.gHagiwaraKenichi,
      b: W.gAshikagaYoshimasa,
      context: {
        routeName: 'スクリーンの将軍',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『TAJOMARU』',
        score: [4, 3, 4, 2],
        headline: '将軍が映画に帰還\n萩原健一が義政役',
        slug: 'hagiwara-kenichi--ashikaga-yoshimasa',
        relation: '萩原健一 ── 映画『TAJOMARU』 ── 足利義政',
        leftStation: '萩原健一',
        rightStation: '足利義政',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>2009年の映画『TAJOMARU』で、萩原健一は室町幕府第8代将軍・足利義政を演じた。</strong></p>' +
          '<p>史実の義政は1436年生まれ。将軍として応仁の乱の時代を生き、銀閣に代表される東山文化を築いた人物でもある。映画では、彼が畠山家の兄弟の運命を左右する将軍として登場する。</p>' +
          '<p>『TAJOMARU』は、芥川龍之介の小説「藪の中」に登場する盗賊・多襄丸を主役に据えたオリジナルストーリーだ。史料に残る将軍の名が、物語を動かす役として現代の映画に登場する。萩原にとっては5年ぶりの映画出演作だったと報じられている。</p>'
      }
    },

    {
      id: 'seed-saigo-takamori--gessho',
      createdAt: '2026-12-19T20:49:17.632Z',
      updatedAt: '2026-12-19T20:49:17.632Z',
      a: W.gSaigoTakamori,
      b: W.gGessho,
      context: {
        routeName: '錦江湾入水',
        label: 'CONTEXT',
        kind: '事実',
        hub: '錦江湾への入水',
        score: [2, 3, 4, 3],
        headline: '逃避行の果て、\n錦江湾へ二人で。',
        slug: 'saigo-takamori--gessho',
        relation: '西郷隆盛 ── 錦江湾への入水 ── 月照',
        leftStation: '西郷隆盛',
        rightStation: '月照',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>安政5年（1858年）11月16日未明、西郷隆盛と月照は錦江湾に身を投じた。月照の命日は新暦では12月20日にあたる。</strong></p>' +
          '<p>月照は京都・清水寺成就院の住職で、尊王攘夷派の活動に関わった。安政の大獄で追われると、西郷は月照を伴って京都を離れ、薩摩へ向かった。</p>' +
          '<p>薩摩藩が月照の保護を拒み、日向送りを命じたのち、二人は海へ入った。後始末を記した家老の覚書は、出来事を「月照，西郷隆盛入水一件書類」と記す。寺に残る碑には、のちに西郷が月照を悼んで捧げた弔詩が刻まれている。</p>'
      }
    },

    {
      id: 'seed-tatsuya-nakadai--toshiro-mifune',
      createdAt: '2026-12-19T21:14:17.983Z',
      updatedAt: '2026-12-19T21:14:17.983Z',
      a: W.gTatsuyaNakadai,
      b: W.gToshiroMifune,
      context: {
        routeName: '用心棒の音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '黒澤明『用心棒』',
        score: [3, 4, 4, 5],
        headline: '二人の剣が向く先\n佐藤勝の音が結ぶ',
        slug: 'tatsuya-nakadai--toshiro-mifune',
        relation: '仲代達矢 ── 黒澤明『用心棒』 ── 三船敏郎',
        leftStation: '仲代達矢',
        rightStation: '三船敏郎',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>仲代達矢と三船敏郎は、佐藤勝の音楽が鳴る黒澤明『用心棒』（1961年）で、浪人・桑畑三十郎と敵役・新田の卯之助を演じた。</strong></p>' +
          '<p>白黒の宿場町に三十郎が現れる。腰の刀で場の均衡を測る三船に対し、卯之助は拳銃を手に立ちはだかる。二人の対決を、作曲家・佐藤勝の音楽が支える。</p>' +
          '<p>この映画で三船は、泥くさく力強い浪人を演じ、仲代はその前に立つ切れ者を演じた。二人の役は敵同士だが、同じ画面の緊張を別々の方向から押し上げる。黒澤時代劇の世界観は、対照的な二人の人物と、佐藤の音で形づくられている。</p>'
      }
    },

    {
      id: 'seed-inukai-tsuyoshi--sun-yat-sen',
      createdAt: '2026-12-19T21:38:58.667Z',
      updatedAt: '2026-12-19T21:38:58.667Z',
      a: W.gInukaiTsuyoshi,
      b: W.gSunYatSen,
      context: {
        routeName: '亡命者の東京',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1897年の東京滞在許可',
        score: [4, 3, 4, 4],
        headline: '東京に渡った革命家、\n滞在を通した犬養。',
        slug: 'inukai-tsuyoshi--sun-yat-sen',
        relation: '犬養毅 ── 1897年の東京滞在許可 ── 孫文',
        leftStation: '犬養毅',
        rightStation: '孫文',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1897年、犬養毅は孫文の東京滞在を認めさせるため、大隈重信への橋渡しをした。</strong></p>' +
          '<p>宮崎滔天と平山周の手引きで日本へ亡命した孫文は、東京滞在の許可を求めた。外務次官の小村寿太郎に断られた平山らは、犬養を通じて外相の大隈に相談し、「平山の雇人」という名目で申請する案を得た。早稲田大学歴史館によれば、この方針で許可され、孫文は早稲田鶴巻町の借家で過ごした。</p>' +
          '<p>中国から海を渡ってきた政治家にとって、東京は革命運動の拠点となった。孫文記念館は、犬養が孫文の身を守り、政府各方面に働きかけたと記す。滞在許可をめぐるこの一件には、亡命者を受け入れる側の政治家と、活動の場を求める革命家との接点が刻まれている。</p>'
      }
    },

    {
      id: 'seed-the-war-of-the-worlds--steven-spielberg',
      createdAt: '2026-12-19T22:29:28.034Z',
      updatedAt: '2026-12-19T22:29:28.034Z',
      a: W.wotw,
      b: W.gStevenSpielberg,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '2005年の映画化',
        score: [3, 4, 4, 4],
        headline: '火星の侵略譚を、\n現代アメリカへ。',
        slug: 'the-war-of-the-worlds--steven-spielberg',
        relation: 'H・G・ウェルズ『宇宙戦争』 ── 2005年の映画化 ── スティーヴン・スピルバーグ',
        leftStation: 'ウェルズ『宇宙戦争』',
        rightStation: 'スピルバーグ',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>スティーヴン・スピルバーグは2005年、H・G・ウェルズの『宇宙戦争』を現代アメリカを舞台に映画化した。</strong></p>' +
          '<p>パラマウントの作品紹介によれば、映画は原作を自由に翻案し、ニュージャージーに暮らす父親が子どもたちを守ろうとする物語に置き換えている。監督の名だけでなく、脚本家や出演者の情報も公式ページに記されている。</p>' +
          '<p>原作の三本足の戦闘機械「トライポッド」は、映画にも登場する。舞台や主人公を移しながら、侵略する側とされる側が反転する恐怖の核を、別の時代の観客へ渡した仕事である。</p>'
      }
    },

    {
      id: 'seed-marcel-proust--madeleine',
      createdAt: '2026-12-19T22:54:46.942Z',
      updatedAt: '2026-12-19T22:54:46.942Z',
      a: W.xProust,
      b: W.gMadeleine,
      context: {
        routeName: '記憶のひと口',
        label: 'CONTEXT',
        kind: '事実',
        hub: '紅茶に浸した味',
        score: [2, 5, 5, 5],
        headline: 'ひと口がひらく\n失われた時間',
        slug: 'marcel-proust--madeleine',
        relation: 'マルセル・プルースト ── 紅茶に浸した味 ── マドレーヌ',
        leftStation: 'プルースト',
        rightStation: 'マドレーヌ',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>紅茶に浸したマドレーヌの味が、プルーストの小説では語り手の幼年時代の記憶を呼び戻す。</strong></p>' +
          '<p>パリの菓子店で買える焼き菓子を、ひと口紅茶に浸す。『失われた時を求めて』の語り手は、その味をきっかけに、幼いころコンブレーでレオニー叔母から与えられた記憶へ導かれる。フランス国立図書館によれば、この場面は初めからマドレーヌだったわけではなく、草稿ではトーストやラスクなどに書き換えられていた。</p>' +
          '<p>菓子の故郷として知られるコメルシーでは、19世紀に鉄道が通ると駅のホームで焼き菓子が売られ、町の名物として広まった。プルーストの小説が描くのは特定の産地ではなく、味と記憶の結びつきである。記憶の扉を開くひと口が、いまでは「プルーストのマドレーヌ」と呼ばれる現象の名にもなった。</p>'
      }
    },

    {
      id: 'seed-parasyte--takashi-yamazaki',
      createdAt: '2026-12-19T23:19:17.117Z',
      updatedAt: '2026-12-19T23:19:17.117Z',
      a: W.kiseiju,
      b: W.gTakashiYamazaki,
      context: {
        routeName: '漫画の実写化',
        label: 'CONTEXT',
        kind: '事実',
        hub: '実写映画『寄生獣』',
        score: [2, 4, 4, 5],
        headline: '漫画の右手が、\n山崎貴のVFXへ。',
        slug: 'parasyte--takashi-yamazaki',
        relation: '岩明均『寄生獣』 ── 実写映画『寄生獣』 ── 山崎貴',
        leftStation: '岩明均『寄生獣』',
        rightStation: '山崎貴',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>岩明均の漫画『寄生獣』は、2014年、山崎貴が監督・脚本・VFXを担う実写映画になった。</strong></p>' +
          '<p>映画の公開日は2014年11月29日。日本映画データベースは、原作を岩明均、監督と脚本、VFXを山崎貴と記録している。原作の物語を別の媒体へ移す仕事で、山崎は演出だけでなく映像効果の設計にも参加した。</p>' +
          '<p>映画は漫画の設定を、俳優の演技とVFXを組み合わせた映像へ置き換えた。右手に寄生生物を宿す新一を染谷将太、ミギーを阿部サダヲが演じる。翌年には山崎が続編『寄生獣 完結編』も監督し、二部作として物語を映画化した。</p>'
      }
    },

    {
      id: 'seed-francis-ford-coppola--spike-jonze',
      createdAt: '2026-12-19T23:44:11.905Z',
      updatedAt: '2026-12-19T23:44:11.905Z',
      a: W.coppola,
      b: W.gSpikeJonze,
      context: {
        routeName: '脚本の受け渡し',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『マルコヴィッチの穴』脚本',
        score: [4, 3, 5, 3],
        headline: 'コッポラの手から\nジョーンズへ脚本が',
        slug: 'francis-ford-coppola--spike-jonze',
        relation: 'フランシス・フォード・コッポラ ── 『マルコヴィッチの穴』脚本 ── スパイク・ジョーンズ',
        leftStation: 'コッポラ',
        rightStation: 'ジョーンズ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>1990年代、フランシス・フォード・コッポラはチャーリー・カウフマンの未映画化脚本を、当時ソフィアの恋人だったスパイク・ジョーンズに渡した。</strong></p>' +
          '<p>カウフマンが1994年に書いた『マルコヴィッチの穴』の脚本は、ハリウッドで評判になりながら、制作に踏み出す人がいなかった。イェール大学フィルム・アーカイブの解説によれば、コッポラが脚本を受け取り、娘ソフィアの当時の恋人ジョーンズへ手渡した。</p>' +
          '<p>ジョーンズはこの作品で長編映画監督としてデビューし、映画は1999年秋に公開された。二人を結んだのは、親族関係だけではない。コッポラが脚本を次の監督へ渡したことが、ジョーンズの長編デビュー作につながった。</p>'
      }
    },

    {
      id: 'seed-war-of-the-worlds-2005--steven-spielberg',
      createdAt: '2026-12-20T00:09:10.645Z',
      updatedAt: '2026-12-20T00:09:10.645Z',
      a: W.wotwfilm,
      b: W.gStevenSpielberg,
      context: {
        routeName: '監督と侵略',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督・再解釈',
        score: [2, 4, 4, 4],
        headline: '古典の侵略を、\n現代の家族劇へ。',
        slug: 'war-of-the-worlds-2005--steven-spielberg',
        relation: 'スピルバーグ『宇宙戦争』 ── 監督・再解釈 ── スティーヴン・スピルバーグ',
        leftStation: '宇宙戦争',
        rightStation: 'スピルバーグ',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>スティーヴン・スピルバーグは、H・G・ウェルズの古典を現代のアメリカへ移し、『宇宙戦争』を監督した。</strong></p>' +
          '<p>2005年公開の映画は、ウェルズの小説を自由に翻案した作品だ。パラマウントの紹介では、異星人の侵略から子どもを守ろうとする父親が物語の中心に置かれている。</p>' +
          '<p>制作会社アンブリンは、この映画を9・11後の世界を映す同時代の再話と位置づける。宇宙からの脅威を描く古典は、スピルバーグの手で、家族の視点から現代を見つめる映画になった。</p>'
      }
    },

    {
      id: 'seed-hannah-arendt--albert-einstein',
      createdAt: '2026-12-20T00:36:13.197Z',
      updatedAt: '2026-12-20T00:36:13.197Z',
      a: W.arendt,
      b: W.gAlbertEinstein,
      context: {
        routeName: '書簡の署名者',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1948年のニューヨーク・タイムズ書簡',
        score: [4, 4, 4, 3],
        headline: '物理学者と政治思想家\n同じ書簡に名を連ねた',
        slug: 'hannah-arendt--albert-einstein',
        relation: 'ハンナ・アーレント ── 1948年のニューヨーク・タイムズ書簡 ── アルベルト・アインシュタイン',
        leftStation: 'ハンナ・アーレント',
        rightStation: 'アルベルト・アインシュタイン',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>1948年、ハンナ・アーレントとアルベルト・アインシュタインは、メナヘム・ベギンとヘルート党を批判する書簡に連名で署名した。</strong></p>' +
          '<p>書簡はベギンの訪米中、同党をファシスト党に近いと論じ、パレスチナでの過去の行動を問題にした。デイル・ヤシンでの暴力にも触れ、米国の人々にベギンと党の記録を知らせるべきだと訴えている。</p>' +
          '<p>二人は異なる分野で知られる人物だが、このときは同じ政治的声明の署名者だった。書簡は1948年12月4日付の『ニューヨーク・タイムズ』に掲載され、署名者一覧にはアーレントとアインシュタインの名が並ぶ。</p>'
      }
    },

    {
      id: 'seed-sakamoto-ryoma--yoshida-shoin',
      createdAt: '2026-12-20T00:59:56.699Z',
      updatedAt: '2026-12-20T00:59:56.699Z',
      a: W.gSakamotoRyoma,
      b: W.gYoshidaShoin,
      context: {
        routeName: '象山塾の縁',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '佐久間象山',
        score: [3, 4, 4, 4],
        headline: '同じ師の塾から、\n幕末を動かす二人へ。',
        slug: 'sakamoto-ryoma--yoshida-shoin',
        relation: '坂本龍馬 ── 佐久間象山 ── 吉田松陰',
        leftStation: '坂本龍馬',
        rightStation: '吉田松陰',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>坂本龍馬と吉田松陰は、ともに佐久間象山の門下で学んだ。二人を結ぶのは、幕末の知識人・象山が開いた私塾である。</strong></p>' +
          '<p>龍馬は1853年12月、象山の私塾に入門し、砲術・漢学・蘭学などを学んだ。松陰は1851年に江戸で象山らに入門し、象山塾で砲術と蘭学を学んでいる。松陰の密航事件に象山が関係したとして投獄され、龍馬の師事期間は短かったとされる。</p>' +
          '<p>1857年11月5日、松陰は杉家の敷地内に塾舎を設け、松下村塾を開いた。象山塾で学んだ二人は、同じ師のもとを経て、それぞれ別の場で幕末の人材や議論に関わっていく。</p>'
      }
    },

    {
      id: 'seed-peter-gabriel--rosanna-arquette',
      createdAt: '2026-12-20T01:24:35.998Z',
      updatedAt: '2026-12-20T01:24:35.998Z',
      a: W.gabriel,
      b: W.gRosannaArquette,
      context: {
        routeName: '別れの余韻',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'アルバム『Us』',
        score: [4, 4, 5, 5],
        headline: '恋の終わりが、\n音の奥で続いていた。',
        slug: 'peter-gabriel--rosanna-arquette',
        relation: 'ピーター・ガブリエル ── アルバム『Us』 ── ロザンナ・アークエット',
        leftStation: 'ガブリエル',
        rightStation: 'アークエット',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ピーター・ガブリエルは、ロザンナ・アークエットとの関係が終わったあと、その別れを含む人間関係の揺れを1992年のアルバム『Us』に刻んだ。</strong></p>' +
          '<p>1992年の『Billboard』は、ガブリエルがこのアルバムを「主に人間関係について」と語ったことを伝えている。離婚と別の関係の破局を経て、自分の内側を探り直していた時期でもあった。</p>' +
          '<p>アークエットとの交際は、単なる同時代の話題ではない。ガブリエル自身の言葉と当時の記録が示すのは、個人的な別れが、二人のあいだだけに閉じず、愛や距離を見つめる作品の背景になったことだ。音の中では、ひとつの関係の終わりが、より広い「私たち」の問いへと響いていく。</p>'
      }
    },

    {
      id: 'seed-natsume-soseki--tower-of-london',
      createdAt: '2026-12-20T01:50:25.276Z',
      updatedAt: '2026-12-20T01:50:25.276Z',
      a: W.soseki,
      b: W.gTowerOfLondon,
      context: {
        routeName: '留学先の塔',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1900年の訪問',
        score: [3, 4, 4, 4],
        headline: '留学先の塔が、\n物語の舞台になった。',
        slug: 'natsume-soseki--tower-of-london',
        relation: '夏目漱石 ── 1900年の訪問 ── ロンドン塔',
        leftStation: '夏目漱石',
        rightStation: 'ロンドン塔',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>1900年10月、ロンドン留学中の夏目漱石はロンドン塔を訪れた。その記憶は、帰国後に書いた短編「倫敦塔」の土台となった。</strong></p>' +
          '<p>漱石が塔を見物したのは、ロンドン到着から三日後の10月31日。二年間の留学中、訪問はこの一度だったと、宇都宮共和大学の論考は日記も引いて記している。</p>' +
          '<p>短編「倫敦塔」は1905年1月に発表された。新潮社の紹介によれば、漱石は留学中に訪れた塔に魅せられ、二十世紀のロンドンから離れて、英国の過去を描く幻想へ移っていく。テムズ河畔の実在の要塞が、海を渡った日本人作家の文学の入口にもなった。</p>'
      }
    },

    {
      id: 'seed-kono-sekai-no-katasumi-ni--matsue-tetsuaki',
      createdAt: '2026-12-20T02:40:13.361Z',
      updatedAt: '2026-12-20T02:40:13.361Z',
      a: W.konosekai,
      b: W.gMatsueTetsuaki,
      context: {
        routeName: '映画評の視点',
        label: 'CONTEXT',
        kind: '事実',
        hub: '松江哲明の作品評',
        score: [3, 4, 4, 5],
        headline: '片隅の日常から、\n戦争を身近に描く。',
        slug: 'kono-sekai-no-katasumi-ni--matsue-tetsuaki',
        relation: '『この世界の片隅に』 ── 松江哲明の作品評 ── 松江哲明',
        leftStation: 'この世界の片隅に',
        rightStation: '松江哲明',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>映画監督の松江哲明は、映画『この世界の片隅に』を、戦争をいまの現実と地続きに想像できる作品として論じた。</strong></p>' +
          '<p>松江は、戦場を俯瞰するのでなく、ひとりの女性の日常を通して戦争が近づく構成に注目する。戦争を直接体験していない世代にも、誰かの目を通すことでリアリティーが生まれるという読みだ。</p>' +
          '<p>その評は、映画を単に戦争の悲惨さを伝えるものとしてではなく、暮らしの手触りから歴史を感じる作品として捉えている。公式サイトの応援コメントでも、松江は本作の緻密な調査と、現実とファンタジーを同時に描く表現に触れている。</p>'
      }
    },

    {
      id: 'seed-yoshida-shoin--ekoin',
      createdAt: '2026-12-20T03:05:30.155Z',
      updatedAt: '2026-12-20T03:05:30.155Z',
      a: W.gYoshidaShoin,
      b: W.gEkoin,
      context: {
        routeName: '最初の墓石',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '小塚原回向院',
        score: [4, 4, 3, 3],
        headline: '松陰の墓石は、\n両国の寺の別院へ。',
        slug: 'yoshida-shoin--ekoin',
        relation: '吉田松陰 ── 小塚原回向院 ── 回向院',
        leftStation: '吉田松陰',
        rightStation: '回向院',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>吉田松陰が最初に葬られたのは、両国ではなく、かつて本所回向院の別院だった小塚原回向院である。</strong></p>' +
          '<p>現在の両国回向院は墨田区にある。小塚原回向院は荒川区南千住にあり、寛文七年（一六六七）、本所回向院が刑場の地に別院を設けたことに始まる。寺名が同じなのは、歴史の上でも親寺と別院だったからだ。</p>' +
          '<p>吉田松陰は安政の大獄で刑死した後、小塚原回向院に葬られた。遺骸はのちに世田谷へ改葬されたが、松陰の墓碑は今も小塚原回向院に残る。地図で「回向院」を探すと両国へ着く。その名の先には、松陰の最初の墓所につながる南千住の別院もある。</p>'
      }
    },

    {
      id: 'seed-the-grapes-of-wrath--john-ford',
      createdAt: '2026-12-20T03:30:02.622Z',
      updatedAt: '2026-12-20T03:30:02.622Z',
      a: W.grapes,
      b: W.gJohnFord,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1940年の映画化',
        score: [2, 4, 4, 4],
        headline: '小説の翌年、\nフォードが映画にした。',
        slug: 'the-grapes-of-wrath--john-ford',
        relation: 'ジョン・スタインベック『怒りの葡萄』 ── 1940年の映画化 ── ジョン・フォード',
        leftStation: '怒りの葡萄',
        rightStation: 'ジョン・フォード',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>1939年に刊行された『怒りの葡萄』は、翌年、ジョン・フォード監督によって映画になった。</strong></p>' +
          '<p>スタンフォード大学のスタインベック研究所によれば、映画は1940年1月24日に公開され、脚本はナナリー・ジョンソン、製作はダリル・F・ザナックが担当した。小説の刊行から一年に満たない時期の映画化である。</p>' +
          '<p>英国映画協会は、フォードがこの作品で四度のアカデミー賞監督賞のうち二度目を受けたと記す。西部劇の監督として知られるフォードが、スタインベックの不況期の農民移住を描く小説を、白黒の長編映画へ移した。</p>'
      }
    },

    {
      id: 'seed-alan-moore--guy-fawkes',
      createdAt: '2026-12-20T04:20:47.231Z',
      updatedAt: '2026-12-20T04:20:47.231Z',
      a: W.gAlanMoore,
      b: W.gGuyFawkes,
      context: {
        routeName: '仮面の継承',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『Vフォー・ヴェンデッタ』',
        score: [4, 4, 5, 4],
        headline: '火薬庫の兵士が、\n抗議の仮面になった。',
        slug: 'alan-moore--guy-fawkes',
        relation: 'アラン・ムーア ── 『Vフォー・ヴェンデッタ』 ── ガイ・フォークス',
        leftStation: 'アラン・ムーア',
        rightStation: 'ガイ・フォークス',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>アラン・ムーアが原作を書いた『Vフォー・ヴェンデッタ』で、主人公Vはガイ・フォークスをかたどった仮面を着ける。その仮面は物語を出て、現実の抗議運動にも現れた。</strong></p>' +
          '<p>ムーアと作画家デヴィッド・ロイドが生んだ物語の舞台は、近未来の英国だ。全体主義的な国家に抗うアナキストVの装いに、1605年の火薬陰謀事件で火薬管理を任された兵士の顔が重ねられた。</p>' +
          '<p>この意外な借景は、2005年の映画化を経てさらに広がる。ロンドン博物館によれば、仮面は占拠運動やハクティビスト集団アノニマスの抗議で使われ、21世紀の抵抗の象徴として定着した。火薬陰謀事件の人物が、コミックの仮面を通じて現代の政治表現に戻ってきたのである。</p>'
      }
    },

    {
      id: 'seed-fyodor-dostoevsky--ayn-rand',
      createdAt: '2026-12-20T04:47:04.182Z',
      updatedAt: '2026-12-20T04:47:04.182Z',
      a: W.dost,
      b: W.gAynRand,
      context: {
        routeName: '愛読の系譜',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ランドの読書',
        score: [4, 3, 4, 4],
        headline: 'ランドが読み継いだ\nドストエフスキー',
        slug: 'fyodor-dostoevsky--ayn-rand',
        relation: 'ドストエフスキー ── ランドの読書 ── アイン・ランド',
        leftStation: 'ドストエフスキー',
        rightStation: 'アイン・ランド',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>アイン・ランドは学生時代、ドストエフスキーらの作品を読み、その後も長く愛読した。</strong></p>' +
          '<p>ロシア語を読めたランドは、大学でアリストテレスやプラトンに出会ったのち、ドストエフスキー、ヴィクトル・ユーゴー、エドモン・ロスタン、フリードリヒ・シラーらの作品も読んだ。二人を結ぶのは、名を並べるだけの評価ではなく、ランド自身が続けた読書である。</p>' +
          '<p>ランドはのちに『ロマン主義宣言』で、ドストエフスキーをロマン主義作家の例として論じた。若い読者として親しんだ作家を、後年は芸術論のなかで位置づけ直したのである。生涯を通じた読書と批評が、このつながりを具体的にしている。</p>'
      }
    },

    {
      id: 'seed-gessho--kiyomizu-dera',
      createdAt: '2026-12-20T05:11:06.830Z',
      updatedAt: '2026-12-20T05:11:06.830Z',
      a: W.gGessho,
      b: W.gKiyomizuDera,
      context: {
        routeName: '成就院の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '清水寺成就院',
        score: [2, 4, 3, 5],
        headline: '住職の名は、\n寺の歴史に残る。',
        slug: 'gessho--kiyomizu-dera',
        relation: '月照 ── 清水寺成就院 ── 清水寺',
        leftStation: '月照',
        rightStation: '清水寺',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>月照は清水寺成就院の住職を務めた僧であり、その関わりは寺の境内に今も遺跡碑として記されている。</strong></p>' +
          '<p>京都市東山区の清水寺は、境内に成就院を擁する。寺の公式解説によれば、月照は成就院の第二十四代住職で、一時は清水寺の執行職も兼ね、財政改革にも尽力した。</p>' +
          '<p>1858年12月20日（安政5年11月16日）、月照は西郷隆盛と錦江湾に入水し、月照は亡くなった。清水寺では新暦の11月16日に、月照と弟の信海を追善する「落葉忌」を営む。幕末の出来事の日付は、京都の寺で毎年の法要として刻まれている。</p>'
      }
    },

    {
      id: 'seed-michael-jackson--katherine-jackson',
      createdAt: '2026-12-20T05:35:38.986Z',
      updatedAt: '2026-12-20T05:35:38.986Z',
      a: W.gMichaelJackson,
      b: W.gKatherineJackson,
      context: {
        routeName: '家の中の音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '子どもたちに教えた歌',
        score: [3, 4, 3, 5],
        headline: '世界を揺らす声の、\nはじまりは家の歌。',
        slug: 'michael-jackson--katherine-jackson',
        relation: 'マイケル・ジャクソン ── 子どもたちに教えた歌 ── キャサリン・ジャクソン',
        leftStation: 'マイケル',
        rightStation: 'キャサリン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>マイケル・ジャクソンの声が世界へ届く前、母キャサリンは家で子どもたちにフォークソングを教えていた。</strong></p>' +
          '<p>ロサンゼルス・タイムズの追悼記事によれば、キャサリンは百貨店で働きながら子どもたちに歌を教え、父ジョセフはギターを弾き、息子たちを指導した。家には歌と楽器の音があり、幼いマイケルは兄弟とともに音楽に触れて育った。</p>' +
          '<p>やがてマイケルはジャクソン5の前に立ち、「I Want You Back」などのヒットを歌う。舞台のきらめきからさかのぼると、母が教えた歌がある。二人を結ぶのは、スターの誕生譚というより、声を覚えるための家庭の時間だ。</p>'
      }
    },

    {
      id: 'seed-zhou-enlai--eisaku-sato',
      createdAt: '2026-12-20T06:01:09.467Z',
      updatedAt: '2026-12-20T06:01:09.467Z',
      a: W.zhou,
      b: W.gEisakuSato,
      context: {
        routeName: '海を越えた親書',
        label: 'CONTEXT',
        kind: '事実',
        hub: '周恩来への親書',
        score: [4, 3, 4, 3],
        headline: '香港を経た親書が、\n北京への道を探った。',
        slug: 'zhou-enlai--eisaku-sato',
        relation: '周恩来 ── 周恩来への親書 ── 佐藤栄作',
        leftStation: '周恩来',
        rightStation: '佐藤栄作',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>1971年、佐藤栄作は密使を香港に送り、周恩来への親書と北京訪問の希望を託した。</strong></p>' +
          '<p>佐藤政権下の日本は、中華人民共和国との国交正常化を探りながら、台湾との関係も抱えていた。佐藤の親書は、外交関係のない北京へ向けた水面下の接触だった。</p>' +
          '<p>だが周恩来は、国連の中国代表権をめぐる決議に反対した佐藤政権への不信を示していた。親書を介した接触は、直ちに首脳会談や国交正常化へ結びつかなかった。翌年、田中角栄首相が北京を訪れ、周恩来と交渉して共同声明に至る。その前史には、香港経由で届こうとした佐藤の働きかけがある。</p>'
      }
    },

    {
      id: 'seed-interstellar--andrei-tarkovsky',
      createdAt: '2026-12-20T06:25:50.952Z',
      updatedAt: '2026-12-20T06:25:50.952Z',
      a: W.interstellar,
      b: W.gAndreiTarkovsky,
      context: {
        routeName: '自然の手ざわり',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『鏡』',
        score: [4, 3, 4, 4],
        headline: '宇宙映画に\n土の記憶',
        slug: 'interstellar--andrei-tarkovsky',
        relation: 'クリストファー・ノーラン『インターステラー』 ── 『鏡』 ── アンドレイ・タルコフスキー',
        leftStation: 'インターステラー',
        rightStation: 'タルコフスキー',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>『インターステラー』の地上に吹く風や埃の手ざわりには、タルコフスキーの『鏡』から受け継いだ視線がある。ノーランは同作を大きな影響の一つに挙げた。</strong></p>' +
          '<p>ノーランによれば、『鏡』を見せたのは撮影監督ホイテ・ヴァン・ホイテマであり、自然の要素を扱うその映画から、風や埃、水に関わる部分が『インターステラー』に影響した。ノーランは農場の場面で、埃や風を美化せず、それでも自然のまま美しく見せることを出発点にしたと語っている。</p>' +
          '<p>タルコフスキーの『鏡』は1975年の作品で、記憶をたどるような映像の流れを持つ。宇宙へ向かう物語に受け継がれたのは、その筋立てではなく、地上の自然を触れられるものとして見つめる感覚だった。壮大な旅の前に、風が運ぶ埃が世界の危うさを知らせる。</p>'
      }
    },

    {
      id: 'seed-the-wind-rises--john-lasseter',
      createdAt: '2026-12-20T06:50:31.734Z',
      updatedAt: '2026-12-20T06:50:31.734Z',
      a: W.xKazetachinu,
      b: W.gJohnLasseter,
      context: {
        routeName: '作品を渡す人',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『千と千尋の神隠し』英語版',
        score: [4, 4, 4, 3],
        headline: '『風立ちぬ』の友人は\nジブリを海の向こうへ',
        slug: 'the-wind-rises--john-lasseter',
        relation: '宮崎駿『風立ちぬ』 ── 『千と千尋の神隠し』英語版 ── ジョン・ラセター',
        leftStation: '風立ちぬ',
        rightStation: 'ジョン・ラセター',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>『風立ちぬ』の宮崎駿とジョン・ラセターを結ぶのは、ラセターが製作総指揮を務めた『千と千尋の神隠し』の英語版である。</strong></p>' +
          '<p>ラセターは『風立ちぬ』の賞レースで競った『アナと雪の女王』の製作総指揮者として知られるが、宮崎との仕事はそれ以前にさかのぼる。2002年の米国公開時、彼は英語版の製作総指揮を担い、脚本の英訳や声優の配役に関わった。</p>' +
          '<p>宮崎は当時のインタビューで、ラセターが米国公開への道を切り開いてくれたと語り、彼を古くからの友人と呼んだ。二人の接点は競合作の肩書だけではない。作品の意図を守りながら、宮崎の映画を英語圏の観客へ届ける役をラセターが引き受けていた。</p>'
      }
    },

    {
      id: 'seed-vincent-van-gogh--absinthe',
      createdAt: '2026-12-20T07:16:23.514Z',
      updatedAt: '2026-12-20T07:16:23.514Z',
      a: W.lVangogh,
      b: W.gAbsinthe,
      context: {
        routeName: 'パリの一杯',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'カフェ・テーブル・ウィズ・アブサン',
        score: [3, 4, 4, 5],
        headline: 'カフェの卓上に、\n緑の酒が描かれた。',
        slug: 'vincent-van-gogh--absinthe',
        relation: 'フィンセント・ファン・ゴッホ ── カフェ・テーブル・ウィズ・アブサン ── アブサン',
        leftStation: 'ゴッホ',
        rightStation: 'アブサン',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>パリのカフェで見かけたアブサンは、ゴッホにとって酒であり、絵の題材でもあった。</strong></p>' +
          '<p>1887年、パリにいたゴッホは、グラスと水差しを置いたカフェの卓上を描いた。作品は現在、アムステルダムのゴッホ美術館が所蔵する「Café Table with Absinthe（カフェ・テーブル・ウィズ・アブサン）」である。街の一杯が、絵のなかでは静物としてテーブルに残った。</p>' +
          '<p>アブサンはニガヨモギなどの植物を使う蒸留酒で、19世紀には芸術家のあいだにも広まった。ゴッホの飲酒と病状を結びつける説もあるが、JAMA掲載の論文は、アブサン依存が病状を悪化させた可能性を論じるもので、単純な原因と結果を確定したものではない。</p>'
      }
    },

    {
      id: 'seed-non--sakana-kun',
      createdAt: '2026-12-20T08:30:58.816Z',
      updatedAt: '2026-12-20T08:30:58.816Z',
      a: W.gNon,
      b: W.gSakanaKun,
      context: {
        routeName: '自叙伝の映画化',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『さかなのこ』',
        score: [3, 4, 5, 4],
        headline: '魚の人生を、\nのんが演じた。',
        slug: 'non--sakana-kun',
        relation: 'のん ── 映画『さかなのこ』 ── さかなクン',
        leftStation: 'のん',
        rightStation: 'さかなクン',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>さかなクンの自叙伝を映画化した『さかなのこ』で、のんは主人公ミー坊を演じた。</strong></p>' +
          '<p>2022年公開の映画『さかなのこ』は、さかなクン初の自叙伝『さかなクンの一魚一会』を原作に、沖田修一が監督・脚本を務めた作品だ。のんが演じるのは、魚好きの小学生として登場するミー坊。モデルとなったさかなクン本人も出演している。</p>' +
          '<p>自伝の映画化は、本人の人生をそのまま再現することとは少し違う。公式の作品紹介は、脚本にフィクションも織り交ぜたと説明している。魚を追いかけた実在の歩みが、のんの演じるミー坊を通して、映画の物語へ組み替えられた。</p>'
      }
    },

    {
      id: 'seed-victor-hugo--louis-philippe',
      createdAt: '2026-12-20T08:58:07.103Z',
      updatedAt: '2026-12-20T08:58:07.103Z',
      a: W.gVictorHugo,
      b: W.gLouisPhilippe,
      context: {
        routeName: '王家との縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1837年の王太子の婚礼',
        score: [4, 3, 3, 3],
        headline: '招かれた詩人を、\n王太子妃のユーゴー愛。',
        slug: 'victor-hugo--louis-philippe',
        relation: 'ヴィクトル・ユーゴー ── 1837年の王太子の婚礼 ── ルイ・フィリップ',
        leftStation: 'ユーゴー',
        rightStation: 'ルイ・フィリップ',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>1837年、ルイ・フィリップは長男の婚礼にヴィクトル・ユーゴーを招き、王家との交流が深まるきっかけをつくった。</strong></p>' +
          '<p>きっかけは、長男フェルディナン・フィリップの妻となるオルレアン公妃エレーヌがユーゴーの熱心な読者だったことだと、日本語版ウィキペディアは記す。ユーゴーは婚礼に招かれ、国王や王家の人々と接する機会を得た。</p>' +
          '<p>パリのヴィクトル・ユーゴー記念館も、1837年の婚礼に際してユーゴーがレジオンドヌール勲章の将校に昇進し、王子夫妻から絵画を贈られたと紹介する。文学を愛読する王太子妃を通じ、詩人と国王の家族が結びついた出来事である。</p>'
      }
    },

    {
      id: 'seed-louis-philippe--victoria',
      createdAt: '2026-12-20T09:21:38.585Z',
      updatedAt: '2026-12-20T09:21:38.585Z',
      a: W.gLouisPhilippe,
      b: W.gVictoria,
      context: {
        routeName: '海峡を越えた訪問',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1843年のウー城訪問',
        score: [4, 3, 4, 4],
        headline: '1843年、女王は\n仏王の城へ渡る。',
        slug: 'louis-philippe--victoria',
        relation: 'ルイ・フィリップ ── 1843年のウー城訪問 ── ヴィクトリア',
        leftStation: 'ルイ・フィリップ',
        rightStation: 'ヴィクトリア',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>1843年9月、ヴィクトリアはルイ・フィリップの招きでウー城を訪れ、英仏の王室外交の場をひらいた。</strong></p>' +
          '<p>9月2日から7日まで、ヴィクトリアと夫アルバートはノルマンディーの城に滞在した。イギリスの君主がフランスを訪れるのは、1520年のヘンリー8世以来だったと王室コレクションは記す。</p>' +
          '<p>ルイ・フィリップは翌年、ウィンザーを訪問し、ウー城での出来事を描いた水彩画集をヴィクトリアに贈った。2007年12月20日には、エリザベス2世がヴィクトリアの81歳7か月29日の記録を超え、イギリス君主として史上最高齢となった。訪問の記録と年齢の記録が、二人を別の時代から同じ日付へ結び直す。</p>'
      }
    },

    {
      id: 'seed-phantom-of-the-opera-musical--gaston-leroux',
      createdAt: '2026-12-20T09:46:25.442Z',
      updatedAt: '2026-12-20T09:46:25.442Z',
      a: W.gPhantomOfTheOperaMusical,
      b: W.gGastonLeroux,
      context: {
        routeName: '小説から舞台へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『オペラ座の怪人』',
        score: [2, 4, 4, 5],
        headline: '小説の闇に、\n舞台の音が灯る。',
        slug: 'phantom-of-the-opera-musical--gaston-leroux',
        relation: 'ミュージカル『オペラ座の怪人』 ── 『オペラ座の怪人』 ── ガストン・ルルー',
        leftStation: '舞台版',
        rightStation: 'ルルー',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>ガストン・ルルーが書いた小説『オペラ座の怪人』は、アンドルー・ロイド・ウェバーのミュージカルへ姿を変え、舞台に音を与えた。</strong></p>' +
          '<p>小説は1909年から1910年にかけて新聞連載され、パリ・オペラ座の地下に潜む怪人の物語を広く知らしめた。舞台版の公式年譜によれば、ロイド・ウェバーは1985年初めに英訳本を手にし、キャメロン・マッキントッシュと自分たちの舞台化を決めた。</p>' +
          '<p>ルルーの小説が置いたのは、オペラ座の暗がりと、音楽に取りつかれた人物の気配である。そこへロイド・ウェバーの旋律が重なり、隠れた物語は歌とオーケストラの響きを得た。作者とミュージカルを結ぶのは、原作という確かな一本の道だ。</p>'
      }
    },

    {
      id: 'seed-sun-yat-sen--miyazaki-toten',
      createdAt: '2026-12-20T10:11:57.810Z',
      updatedAt: '2026-12-20T10:11:57.810Z',
      a: W.gSunYatSen,
      b: W.gMiyazakiToten,
      context: {
        routeName: '海を渡る革命',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『三十三年の夢』',
        score: [4, 4, 5, 4],
        headline: '日本の自伝が、\n孫文を中国へ伝えた。',
        slug: 'sun-yat-sen--miyazaki-toten',
        relation: '孫文 ── 『三十三年の夢』 ── 宮崎滔天',
        leftStation: '孫文',
        rightStation: '宮崎滔天',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1897年、東京で出会った宮崎滔天は、孫文の革命運動を支え、その半生を記した自伝を中国へ渡る言葉にした。</strong></p>' +
          '<p>滔天は1902年、東京で『三十三年の夢』を刊行した。中国革命に身を投じた自らの歩みをつづるこの本は、翌1903年、章士釗によって中国語の『孫逸仙』として抄訳された。題名は孫文の名を掲げ、本文には滔天が見た革命家の姿が運ばれた。</p>' +
          '<p>台湾の国立国父紀念館が掲載する研究概要は、この訳録が中国革命家のあいだに孫文の革命家像を形づくるうえで影響したとする。日本での出会いから始まった支援は、滔天の自伝を経て、中国で孫文を紹介する本へつながった。</p>'
      }
    },

    {
      id: 'seed-takashi-yamazaki--eiji-tsuburaya',
      createdAt: '2026-12-20T10:36:44.978Z',
      updatedAt: '2026-12-20T10:36:44.978Z',
      a: W.gTakashiYamazaki,
      b: W.gEijiTsuburaya,
      context: {
        routeName: '特撮の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '本物に見せる特撮',
        score: [3, 4, 4, 5],
        headline: '模型の街から、\n本物の手触りへ。',
        slug: 'takashi-yamazaki--eiji-tsuburaya',
        relation: '山崎貴 ── 本物に見せる特撮 ── 円谷英二',
        leftStation: '山崎貴',
        rightStation: '円谷英二',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>山崎貴は、円谷英二が特撮で追求した「本物に見えること」を、現在のVFX制作でも参考にしている。</strong></p>' +
          '<p>山崎は円谷の仕事について、光の当て方やアングルなどを通して、特撮で作ったものを実物らしく見せる努力に学んでいると語った。技術そのものをなぞるのではなく、映像の中に現実感を立ち上げる姿勢を受け取っている。</p>' +
          '<p>円谷はミニチュアや合成を使い、空想の出来事を体感できるような臨場感で描いた。山崎の仕事ではCGを含むVFXがその手段となるが、観客に本物と思わせるという目標は重なる。撮影台の模型からデジタルの画面へ、道具が変わっても問いは続いている。</p>'
      }
    },

    {
      id: 'seed-apocalypse-now--isao-tomita',
      createdAt: '2026-12-20T11:02:12.296Z',
      updatedAt: '2026-12-20T11:02:12.296Z',
      a: W.apocalypse,
      b: W.gIsaoTomita,
      context: {
        routeName: '幻の映画音楽',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『地獄の黙示録』の音楽依頼',
        score: [4, 3, 4, 5],
        headline: '冨田が鳴らすはずの\n『地獄の黙示録』',
        slug: 'apocalypse-now--isao-tomita',
        relation: 'コッポラ『地獄の黙示録』 ── 音楽依頼 ── 冨田勲',
        leftStation: '地獄の黙示録',
        rightStation: '冨田勲',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>コッポラは『地獄の黙示録』の音楽を冨田勲に依頼したが、冨田のレコード会社との契約が壁となり、実現しなかった。</strong></p>' +
          '<p>冨田のアルバム《惑星》を聴いたコッポラは、その音のようなサウンドトラックを望んだと冨田本人が回想している。冨田はフィリピンの撮影現場にも足を運び、参加に近づきながら、最後は契約上の理由で断念した。</p>' +
          '<p>完成作では、映画の音楽はコッポラの父カーマインらが担った。一方、冨田の《惑星》は、立体的な電子音響で知られる作品としてコッポラの構想を刺激した。映画に採用された音ではなく、採用されなかった作り手の音が、企画の初期に深く入り込んでいたのである。</p>'
      }
    },

    {
      id: 'seed-guy-fawkes--thames-river',
      createdAt: '2026-12-20T11:27:36.089Z',
      updatedAt: '2026-12-20T11:27:36.089Z',
      a: W.gGuyFawkes,
      b: W.gThamesRiver,
      context: {
        routeName: '火薬の渡し',
        label: 'CONTEXT',
        kind: '事実',
        hub: '火薬の川運び',
        score: [4, 3, 4, 4],
        headline: '川を渡ったのは、\n火薬と逃げ道。',
        slug: 'guy-fawkes--thames-river',
        relation: 'ガイ・フォークス ── 火薬の川運び ── テムズ川',
        leftStation: 'ガイ・フォークス',
        rightStation: 'テムズ川',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1605年の火薬陰謀では、テムズ川は火薬を議事堂へ運ぶ水路であり、フォークスの逃走路としても計画に組み込まれていた。</strong></p>' +
          '<p>議会の地下室を借りた一味は、スコットランドとの合同を検討する委員たちが同じ建物に滞在していたため、川向こうのランベスにロバート・ケイツビーの宿舎を確保した。保管した火薬や物資を、夜ごと船で運ぶためである。</p>' +
          '<p>フォークスには、導火線に火をつけたあとテムズ川を渡って逃げる役目も予定されていた。川は陰謀の荷運びと、実行後の退路を結ぶ実務的な線だった。火薬の運搬はアシュモレアン博物館も記し、フォークスの逃走計画は伝記資料などに伝わる。</p>'
      }
    },

    {
      id: 'seed-niji-iro-no-trotsky--tsuji-masanobu',
      createdAt: '2026-12-20T11:52:12.722Z',
      updatedAt: '2026-12-20T11:52:12.722Z',
      a: W.trotsky,
      b: W.gTsujiMasanobu,
      context: {
        routeName: '建国大学の参謀',
        label: 'CONTEXT',
        kind: '事実',
        hub: '建国大学',
        score: [3, 3, 4, 5],
        headline: '漫画の参謀は、\n実在の辻政信。',
        slug: 'niji-iro-no-trotsky--tsuji-masanobu',
        relation: '安彦良和『虹色のトロツキー』 ── 辻政信 ── 辻政信',
        leftStation: '虹色のトロツキー',
        rightStation: '辻政信',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>『虹色のトロツキー』は、実在の関東軍参謀・辻政信を、物語の謀略と建国大学創設に関わる人物として登場させる。</strong></p>' +
          '<p>作品紹介によれば、漫画の辻は石原莞爾の「五族共和」に共鳴し、建国大学の創設を進め、主人公ウムボルトを特別研修生として入学させる。作品のなかで彼は、歴史上の人物としての肩書だけでなく、若者を構想の中へ引き込む参謀として描かれている。</p>' +
          '<p>石川県立図書館は、辻政信を陸軍軍人・政治家と記し、生年を1902年としている。漫画が扱う昭和初期の満州で、実在の参謀の名と役割が、建国大学やノモンハンをめぐる物語の線に重なる。</p>'
      }
    },

    {
      id: 'seed-h-g-wells--steven-spielberg',
      createdAt: '2026-12-20T12:17:05.866Z',
      updatedAt: '2026-12-20T12:17:05.866Z',
      a: W.lWells,
      b: W.gStevenSpielberg,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『宇宙戦争』',
        score: [2, 3, 5, 4],
        headline: '1898年の火星人が、\n2005年にNJへ。',
        slug: 'h-g-wells--steven-spielberg',
        relation: 'H・G・ウェルズ ── 『宇宙戦争』 ── スティーヴン・スピルバーグ',
        leftStation: 'H・G・ウェルズ',
        rightStation: 'スピルバーグ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>H・G・ウェルズが1898年に発表した小説『宇宙戦争』を、スティーヴン・スピルバーグは2005年、現代のニュージャージーを舞台に映画化した。</strong></p>' +
          '<p>映画の製作会社アンブリンは、スピルバーグ監督作をウェルズの小説に基づく現代版として紹介している。物語は火星人の侵攻を、米国の一つの家族が生き延びようとする視点から描く。</p>' +
          '<p>英国映画協会（BFI）によれば、ウェルズの1898年の物語は1953年にも映画化され、スピルバーグ版は同じ侵略小説を2005年のニュージャージーに置いた。原作の作者と映画の監督をつなぐのは、百年以上を隔てて映像化された一冊である。</p>'
      }
    },

    {
      id: 'seed-anatole-france--akutagawa-ryunosuke',
      createdAt: '2026-12-20T13:08:28.698Z',
      updatedAt: '2026-12-20T13:08:28.698Z',
      a: W.xFrance,
      b: W.gAkutagawaRyunosuke,
      context: {
        routeName: '翻訳の入口',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『バルタザアル』',
        score: [3, 4, 4, 3],
        headline: '芥川の筆名が\n運んだフランス',
        slug: 'anatole-france--akutagawa-ryunosuke',
        relation: 'アナトール・フランス ── 『バルタザアル』 ── 芥川龍之介',
        leftStation: 'アナトール・フランス',
        rightStation: '芥川龍之介',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>芥川龍之介は学生時代、アナトール・フランスの短編『バルタザアル』を訳し、作家活動の初期にその名を筆名の陰に置いた。</strong></p>' +
          '<p>1914年、芥川は同人誌『新思潮』に「柳川隆之助」の筆名で『バルタザアル』の和訳を寄稿した。青空文庫の作品ページにも、原作者をフランス、訳者を芥川と記し、初出を同年二月の『新思潮』としている。</p>' +
          '<p>訳文は、アナトール・フランスの物語を日本語で読む入口であると同時に、芥川の初期の仕事を示す記録でもある。原作名と訳者名が同じ作品の上に並ぶことで、作家として知られる芥川が、まず他者の文章を読み解き移し替える仕事から誌面に現れたことが見えてくる。</p>'
      }
    },

    {
      id: 'seed-anthony-hopkins--oliver-stone',
      createdAt: '2026-12-20T13:33:12.187Z',
      updatedAt: '2026-12-20T13:33:12.187Z',
      a: W.hopkins,
      b: W.gOliverStone,
      context: {
        routeName: '大統領を演じる',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『ニクソン』',
        score: [2, 3, 4, 4],
        headline: '誕生日から二十日後、\n大統領を演じた。',
        slug: 'anthony-hopkins--oliver-stone',
        relation: 'アンソニー・ホプキンス ── 映画『ニクソン』 ── オリバー・ストーン',
        leftStation: 'ホプキンス',
        rightStation: 'ストーン',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>1937年12月31日生まれのアンソニー・ホプキンスは、1995年の映画『ニクソン』でリチャード・ニクソンを演じた。監督はオリバー・ストーンである。</strong></p>' +
          '<p>『ニクソン』は、ストーンが監督・製作・脚本に関わり、ホプキンスが主演した作品だ。Kino Lorberの作品紹介は、ホプキンスをニクソン役として記し、アカデミー賞で主演男優賞を含む四部門にノミネートされたことも伝えている。</p>' +
          '<p>この映画の限定公開は1995年12月20日。ホプキンスの誕生日からちょうど58年後、20日目にあたる。日付の近さが、俳優と監督を結ぶ作品の公開日にも重なる。</p>'
      }
    },

    {
      id: 'seed-vaslav-nijinsky--rite-of-spring',
      createdAt: '2026-12-20T13:57:53.821Z',
      updatedAt: '2026-12-20T13:57:53.821Z',
      a: W.lNijinsky,
      b: W.gRiteOfSpring,
      context: {
        routeName: '足どりの革新',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1913年の初演',
        score: [3, 3, 5, 5],
        headline: '音の拍子に\n身体が逆らう',
        slug: 'vaslav-nijinsky--rite-of-spring',
        relation: 'ヴァーツラフ・ニジンスキー ── 1913年の初演 ── 『春の祭典』',
        leftStation: 'ニジンスキー',
        rightStation: '春の祭典',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ニジンスキーは『春の祭典』の初演で、ストラヴィンスキーの音楽に、内股で踏み鳴らす身体をぶつけた。</strong></p>' +
          '<p>1913年5月、パリのバレエ・リュス公演で初演されたこの作品は、音楽をストラヴィンスキー、振付をニジンスキー、舞台と衣装をニコライ・リョーリフが担った。作曲家と振付師は、複雑なリズムと動きを合わせるのに苦労したという。</p>' +
          '<p>古典バレエの優雅な線とは異なり、ニジンスキーは脚を内側に向け、頭を曲げ、群れのように足を踏み鳴らす動きを作った。振付の多くは後に失われたが、ミリセント・ホドソンとケネス・アーチャーが資料をつなぎ合わせ、1987年にジョフリー・バレエが再構成版を上演した。音だけでなく、音に押し返す身体までが作品として受け継がれている。</p>'
      }
    },

    {
      id: 'seed-king-lear--akira-kurosawa',
      createdAt: '2026-12-20T14:23:10.476Z',
      updatedAt: '2026-12-20T14:23:10.476Z',
      a: W.lLear,
      b: W.gAkiraKurosawa,
      context: {
        routeName: '海を渡る悲劇',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『乱』',
        score: [4, 4, 5, 4],
        headline: 'リア王、海を渡り\n戦国の日本へ',
        slug: 'king-lear--akira-kurosawa',
        relation: 'シェイクスピア『リア王』 ── 『乱』 ── 黒澤明',
        leftStation: 'リア王',
        rightStation: '黒澤明',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>1985年、黒澤明はシェイクスピアの『リア王』を、戦国時代の日本を舞台にした映画『乱』へ移し替えた。</strong></p>' +
          '<p>英国の老王をめぐる悲劇は、海を越え、毛利元就の三本の矢の教えとも結びつく。黒澤は三人の娘を三人の息子に置き換え、分国をめぐる父と子の物語を、台詞より映像で描いた。</p>' +
          '<p>構想はすぐ映画になったわけではない。『乱』の脚本初稿は1976年に完成していたが、資金調達が難航し、実現まで時間を要した。英語の戯曲が日本の戦国絵巻へ姿を変えるまで、企画は長く机上に留まっていたのである。</p>'
      }
    },

    {
      id: 'seed-john-lasseter--lightyear-2022',
      createdAt: '2026-12-20T14:48:30.393Z',
      updatedAt: '2026-12-20T14:48:30.393Z',
      a: W.gJohnLasseter,
      b: W.gLightyear2022,
      context: {
        routeName: '玩具から宇宙へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'バズ・ライトイヤー',
        score: [3, 4, 4, 4],
        headline: '玩具の顔から、\n宇宙飛行士へ。',
        slug: 'john-lasseter--lightyear-2022',
        relation: 'ジョン・ラセター ── バズ・ライトイヤー ── 『バズ・ライトイヤー』',
        leftStation: 'ジョン・ラセター',
        rightStation: 'バズ・ライトイヤー',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ジョン・ラセターが生み出した玩具の宇宙飛行士は、2022年の映画で、その玩具のもとになった人物として描かれた。</strong></p>' +
          '<p>ラセターは『トイ・ストーリー』の新しい玩具として、少年が夢中になる宇宙のヒーローを発想した。ピクサーによれば、映画『バズ・ライトイヤー』は玩具の起源となる宇宙飛行士の物語であり、アンガス・マクレーンが監督を務める。</p>' +
          '<p>『トイ・ストーリー』のバズは、子ども部屋にいる玩具としてウッディと並ぶ。一方、2022年作では宇宙飛行士としてのバズが主役となり、声もクリス・エヴァンスが担った。ラセターの顔をモデルにしたという説は日本語版ウィキペディアに記載があるが、今回確認した公式資料では裏づけられなかったため、ここでは映画の設定として確認できる継承に絞った。</p>'
      }
    },

    {
      id: 'seed-yamamoto-isoroku--mitsubishi-g4m',
      createdAt: '2026-12-20T15:38:47.010Z',
      updatedAt: '2026-12-20T15:38:47.010Z',
      a: W.gYamamotoIsoroku,
      b: W.gMitsubishiG4m,
      context: {
        routeName: '前線視察の乗機',
        label: 'CONTEXT',
        kind: '事実',
        hub: '海軍甲事件',
        score: [3, 3, 4, 4],
        headline: '前線へ向かう長官を\n運んだ陸攻',
        slug: 'yamamoto-isoroku--mitsubishi-g4m',
        relation: '山本五十六 ── 海軍甲事件 ── 一式陸上攻撃機',
        leftStation: '山本五十六',
        rightStation: '一式陸攻',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>1943年4月18日、山本五十六は前線部隊の視察に向かうため、一式陸上攻撃機に乗ってラバウルを発った。</strong></p>' +
          '<p>防衛省防衛研究所の展示は、山本が一式陸攻で移動を始め、ブーゲンビル島上空で米軍機に撃墜されて戦死した経緯を、国葬関係の史料とともに紹介している。機体の名は、海軍甲事件として記録された長官機撃墜の出来事に結びつく。</p>' +
          '<p>一式陸攻は三菱が開発した海軍の陸上攻撃機で、海上から離れた基地を出て長距離を飛ぶ機体だった。防衛研究所の別の展示では、山本が「い」号作戦後の前線視察に向かう途中だったことも確認できる。機種の説明を読むと、戦況を見に行く旅の足が、そのまま史料に残る事件の中心にあったことが見えてくる。</p>'
      }
    },

    {
      id: 'seed-tezuka-osamu--goethe-faust',
      createdAt: '2026-12-20T16:04:02.082Z',
      updatedAt: '2026-12-20T16:04:02.082Z',
      a: W.gTezukaOsamu,
      b: W.gGoetheFaust,
      context: {
        routeName: '名作を漫画に',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『ファウスト』の漫画化',
        score: [3, 4, 4, 5],
        headline: '戯曲は漫画へ\n手塚が描いた悪魔',
        slug: 'tezuka-osamu--goethe-faust',
        relation: '手塚治虫 ── 『ファウスト』の漫画化 ── 『ファウスト』',
        leftStation: '手塚治虫',
        rightStation: 'ゲーテ『ファウスト』',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>手塚治虫は、ゲーテの戯曲『ファウスト』を漫画化し、1950年1月15日に不二書房から単行本として発表した。</strong></p>' +
          '<p>手塚プロダクションの作品解説によれば、手塚は中学生時代に原作を何度も読み、その印象を後年の『百物語』『ネオ・ファウスト』にも持ち込んだという。1950年の漫画版は、文学作品を漫画にすることに意欲的だった時期の仕事である。</p>' +
          '<p>接点は題名だけではない。ゲーテの二部構成の戯曲を、手塚は当時の幻想的なアニメーション風のタッチで漫画に置き換えた。ひとつの物語が、読む韻文から絵とコマの連なりへ移る、その最初の手塚版がここにある。</p>'
      }
    },

    {
      id: 'seed-katsura-morimura--harada-tomoyo',
      createdAt: '2026-12-20T16:29:26.512Z',
      updatedAt: '2026-12-20T16:29:26.512Z',
      a: W.gKatsuraMorimura,
      b: W.harada,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『天国にいちばん近い島』の映画化',
        score: [3, 4, 5, 5],
        headline: '旅の記録が、\n少女の映画になった。',
        slug: 'katsura-morimura--harada-tomoyo',
        relation: '森村桂 ── 『天国にいちばん近い島』の映画化 ── 原田知世',
        leftStation: '森村桂',
        rightStation: '原田知世',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>森村桂のニューカレドニア旅行記は、1984年、原田知世主演の角川映画『天国にいちばん近い島』へと形を変えた。</strong></p>' +
          '<p>映画は1984年12月15日に公開され、原田は主人公の万里を演じた。KADOKAWAの作品情報には、原作が森村桂、監督が大林宣彦と記されている。</p>' +
          '<p>原作は森村自身がニューカレドニアで過ごした半年の記録であり、映画はその題と島の設定を受け継いだ。草加市立歴史民俗資料館が所蔵する映画ポスターの解説によれば、ポスター裏面には原作者・森村のコメントも載っていた。旅を書いた人と、旅を演じた人。二人を結んだのは、現地の記録から生まれた一作である。</p>'
      }
    },

    {
      id: 'seed-hayao-miyazaki--jiro-horikoshi',
      createdAt: '2026-12-20T17:21:49.902Z',
      updatedAt: '2026-12-20T17:21:49.902Z',
      a: W.gHayaoMiyazaki,
      b: W.gJiroHorikoshi,
      context: {
        routeName: '映画の主人公',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『風立ちぬ』',
        score: [3, 4, 5, 4],
        headline: '設計者が、\n映画の主人公に。',
        slug: 'hayao-miyazaki--jiro-horikoshi',
        relation: '宮崎駿 ── 映画『風立ちぬ』 ── 堀越二郎',
        leftStation: '宮崎駿',
        rightStation: '堀越二郎',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>宮崎駿は、零戦の設計者・堀越二郎の半生をもとに、映画『風立ちぬ』の主人公を生み出した。</strong></p>' +
          '<p>堀越は1903年生まれの航空技術者で、零式艦上戦闘機の設計者として知られる。宮崎が描いたのは伝記映画ではなく、堀越と作家・堀辰雄、二人の半生を融合させた新たな人物だった。</p>' +
          '<p>そのため、映画の二郎には実在の設計者の仕事と、堀辰雄の小説から取り入れた物語の要素が重なる。空を夢見る技術者を描く作品の出発点には、航空史に名を残した一人の設計者がいる。</p>'
      }
    },

    {
      id: 'seed-tim-burton--vincent-price',
      createdAt: '2026-12-20T17:47:33.673Z',
      updatedAt: '2026-12-20T17:47:33.673Z',
      a: W.gTimBurton,
      b: W.gVincentPrice,
      context: {
        routeName: '誕生日の声',
        label: 'CONTEXT',
        kind: '事実',
        hub: '短編『Vincent』',
        score: [4, 4, 4, 5],
        headline: '5月27日に生まれた声\n少年の夢に応えた人',
        slug: 'tim-burton--vincent-price',
        relation: 'ティム・バートン ── 短編『Vincent』 ── ヴィンセント・プライス',
        leftStation: 'バートン',
        rightStation: 'プライス',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>5月27日生まれのヴィンセント・プライスは、ティム・バートンが1982年に監督した短編『Vincent』で語りを担った。</strong></p>' +
          '<p>1911年5月27日、プライスはミズーリ州セントルイスに生まれた。舞台や映画で活躍した彼の声は、のちにバートンがディズニー在籍中に作った6分間の白黒ストップモーション作品に招かれる。バートンの公式プロフィールは、短編が自身の詩をもとにし、敬愛するプライスがナレーションを務めたと記す。</p>' +
          '<p>短編の主人公は、プライスのようになりたいと夢見る少年ヴィンセント・マロイである。バートンにとって憧れの俳優は、画面の外から声を貸す協力者になった。後年の『シザーハンズ』ではプライスが発明家を演じ、二人の関係は声の出演から同じ長編映画の現場へと続いた。</p>'
      }
    },

    {
      id: 'seed-rock-and-roll-hall-of-fame--jimi-hendrix',
      createdAt: '2026-12-20T18:11:04.931Z',
      updatedAt: '2026-12-20T18:11:04.931Z',
      a: W.gRockAndRollHallOfFame,
      b: W.gJimiHendrix,
      context: {
        routeName: '紙に残る音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「Purple Haze」の手書き歌詞',
        score: [3, 4, 4, 5],
        headline: '轟くギターの裏に、\n丸めた紙のことば。',
        slug: 'rock-and-roll-hall-of-fame--jimi-hendrix',
        relation: 'ロックの殿堂 ── 「Purple Haze」の手書き歌詞 ── ジミ・ヘンドリックス',
        leftStation: 'ロックの殿堂',
        rightStation: 'ジミ・ヘンドリックス',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>ロックの殿堂の収蔵庫には、ジミ・ヘンドリックスが「Purple Haze」のために書いた、黄色いメモ紙の手書き歌詞が残る。</strong></p>' +
          '<p>殿堂のアーカイブ目録によれば、歌詞はしわの寄った紙に記され、資料の日付はおよそ1966年。殿堂は1991年にこれを購入した。ステージを揺らした音の前に、紙の上で言葉を選び、書き直した痕跡がある。</p>' +
          '<p>殿堂の公式紹介は、この曲の初期稿がごみ箱から救われたと記し、ヘンドリックスが夢を着想源として語ったことにも触れている。ギターの轟きだけでなく、曲が形になる途中の静かな手仕事まで、殿堂はひとつの紙片として保管している。</p>'
      }
    },

    {
      id: 'seed-takeda-tetsuya--jackie-chan',
      createdAt: '2026-12-20T18:36:20.741Z',
      updatedAt: '2026-12-20T18:36:20.741Z',
      a: W.gTakedaTetsuya,
      b: W.gJackieChan,
      context: {
        routeName: '海を越えた手本',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『酔拳』',
        score: [3, 4, 4, 4],
        headline: '香港の拳法が、\n五島の刑事に宿る。',
        slug: 'takeda-tetsuya--jackie-chan',
        relation: '武田鉄矢 ── 『酔拳』 ── ジャッキー・チェン',
        leftStation: '武田鉄矢',
        rightStation: 'ジャッキー・チェン',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>1979年、日本で公開された『ドランクモンキー 酔拳』が、武田鉄矢にとってジャッキー・チェンとの出会いとなった。</strong></p>' +
          '<p>武田は2024年のインタビューで、この映画を見てジャッキーに「飛びついた」と振り返っている。『刑事物語』でハンガーをヌンチャクのように振るうアクションを取り入れたのも、ジャッキーの影響だという。</p>' +
          '<p>シリーズ第3作『刑事物語3 潮騒の詩』は1984年公開。東宝の作品紹介によれば、舞台は長崎県福江市で、武田は主演に加えて脚本にも名を連ねる。香港の映画で見た身のこなしが、海を隔てた日本の刑事映画へ移り、五島の町を駆ける片山刑事の身体に刻まれた。</p>'
      }
    },

    {
      id: 'seed-night-on-the-galactic-railroad--bread',
      createdAt: '2026-12-20T19:02:13.928Z',
      updatedAt: '2026-12-20T19:02:13.928Z',
      a: W.xGinga,
      b: W.gBread,
      context: {
        routeName: '物語の食卓',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ジョバンニの買い物',
        score: [2, 4, 3, 3],
        headline: '銀河の旅の前に\nパンをひとつ。',
        slug: 'night-on-the-galactic-railroad--bread',
        relation: '宮沢賢治『銀河鉄道の夜』 ── ジョバンニの買い物 ── パン',
        leftStation: '銀河鉄道の夜',
        rightStation: 'パン',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>『銀河鉄道の夜』でジョバンニは、働いて得た銀貨でパンを買い、家へ急ぐ。</strong></p>' +
          '<p>青空文庫に掲載された本文では、活版所の仕事を終えたジョバンニがパン屋に寄り、パンの塊を一つと角砂糖を買う。銀河鉄道の夜が始まる前に置かれた、家計を助ける少年の日常の買い物である。</p>' +
          '<p>パンは小麦粉などを使った生地を発酵させ、焼いて作る食品だ。作中では種類や味を細かく語られないが、銀貨を使う具体的な暮らしの品として登場する。幻想の旅が、こうした手に取れる食べ物のある生活から立ち上がるところに、この作品の足場が見える。</p>'
      }
    },

    {
      id: 'seed-tower-of-london--richard-iii',
      createdAt: '2026-12-20T19:51:41.754Z',
      updatedAt: '2026-12-20T19:51:41.754Z',
      a: W.gTowerOfLondon,
      b: W.gRichardIii,
      context: {
        routeName: '塔の王位継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '塔に入った二人の王子',
        score: [3, 4, 5, 5],
        headline: '塔に入った王子、\n叔父は王となった。',
        slug: 'tower-of-london--richard-iii',
        relation: 'ロンドン塔 ── 塔に入った二人の王子 ── リチャード3世',
        leftStation: 'ロンドン塔',
        rightStation: 'リチャード3世',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>1483年、後のリチャード3世は甥のエドワード5世と弟リチャードをロンドン塔に入れ、その年の7月に王として戴冠した。</strong></p>' +
          '<p>兄エドワード4世の死後、グロスター公リチャードは幼いエドワードの後見人となった。エドワードは戴冠の準備のため塔に置かれ、弟も後から合流する。塔は新王が戴冠式まで滞在する場所でもあった。</p>' +
          '<p>ところが議会が二人を庶子と宣言し、叔父が王位につく。二人の王子は塔で最後に目撃された後、消息を絶った。1674年、塔で子ども二人の骨が見つかり、王子たちのものと考えられたが、誰が何をしたのかは確定していない。王の居所であり、王位をめぐる争いの舞台でもあった塔に、リチャード3世の治世の謎が残る。</p>'
      }
    },

    {
      id: 'seed-gaston-leroux--frankenstein-mary-shelley',
      createdAt: '2026-12-20T20:17:01.087Z',
      updatedAt: '2026-12-20T20:17:01.087Z',
      a: W.gGastonLeroux,
      b: W.gFrankensteinMaryShelley,
      context: {
        routeName: '怪奇小説の系譜',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '人造人間',
        score: [3, 3, 4, 4],
        headline: '怪奇の人形に、\nシェリーの影',
        slug: 'gaston-leroux--frankenstein-mary-shelley',
        relation: 'ガストン・ルルー ── 人造人間 ── 『フランケンシュタイン』',
        leftStation: 'ガストン・ルルー',
        rightStation: 'フランケンシュタイン',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>ルルーの『血まみれの人形』は、メアリー・シェリーの『フランケンシュタイン』を思わせる人造人間を怪奇小説の中心に置いた。</strong></p>' +
          '<p>ルルー公式サイトによれば、『血まみれの人形』は1923年に発表された幻想小説で、翌年に単行本化された。国立図書館の解説も、この作品を『フランケンシュタイン』とドラキュラの交差点に位置づける。二作を結ぶのは、作家同士の面識ではなく、人間が作り出した存在をめぐる怪奇の想像力である。</p>' +
          '<p>シェリーの小説は1818年刊。ルルーの作品は、生命を作るという問いを、機械仕掛けの身体や犯罪小説の仕掛けと結びつけた後世の変奏として読める。似ているという接点をたどると、怪物の物語が時代ごとの科学観や恐怖を受け止め直してきたことが見えてくる。</p>'
      }
    },

    {
      id: 'seed-night-on-the-galactic-railroad--the-sinking-of-the-titanic',
      createdAt: '2026-12-20T20:42:02.793Z',
      updatedAt: '2026-12-20T20:42:02.793Z',
      a: W.xGinga,
      b: W.lSinking,
      context: {
        routeName: '沈没船の記憶',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'タイタニック号沈没',
        score: [4, 3, 5, 4],
        headline: '銀河鉄道に乗る\n沈没船の音が残る',
        slug: 'night-on-the-galactic-railroad--the-sinking-of-the-titanic',
        relation: '宮沢賢治『銀河鉄道の夜』 ── タイタニック号沈没 ── ギャビン・ブライヤーズ『タイタニック号の沈没』',
        leftStation: '銀河鉄道の夜',
        rightStation: 'タイタニック号の沈没',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>『銀河鉄道の夜』の沈没船の場面と、ブライヤーズの音楽は、ともにタイタニック号の沈没を手がかりに生まれた。</strong></p>' +
          '<p>賢治の小説では、氷山にぶつかって沈んだ船の青年と姉妹が、銀河鉄道に乗り込む。研究者の山根知子は、この場面を史実のタイタニック号沈没事件をモデルにしたものと論じている。賢治が事件の報道を知っていたことも、作品との関係を考える背景にある。</p>' +
          '<p>英国の作曲家ギャビン・ブライヤーズは1969年、この沈没を主題にした作品に着手した。船が沈む間も楽団が演奏を続けたという証言が出発点で、演奏曲には異説があるため、作品もその不確かさを含む。小説は死者を星の旅へ送り、音楽は沈没の現場で消えたはずの音を長く響かせる。どちらも、出来事のあとに残るものを描く。</p>'
      }
    },

    {
      id: 'seed-akira-kurosawas-dreams--ishiro-honda',
      createdAt: '2026-12-20T21:07:33.175Z',
      updatedAt: '2026-12-20T21:07:33.175Z',
      a: W.xYume,
      b: W.gIshiroHonda,
      context: {
        routeName: '演出補佐の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『夢』の演出補佐',
        score: [3, 4, 4, 4],
        headline: '『夢』を支えた\nゴジラの監督',
        slug: 'akira-kurosawas-dreams--ishiro-honda',
        relation: '黒澤明『夢』 ── 『夢』の演出補佐 ── 本多猪四郎',
        leftStation: '黒澤明『夢』',
        rightStation: '本多猪四郎',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>『夢』で演出補佐を務めたのは、『ゴジラ』シリーズの監督として知られる本多猪四郎である。</strong></p>' +
          '<p>本多は黒澤明と助監督時代からの友人だった。国立映画アーカイブの所蔵資料にも、『夢』のスタッフとして「演出補佐　本多猪四郎」と記録されている。肩書きは監督でも、作品の制作現場を支える役割を担った。</p>' +
          '<p>本多の公式サイトは、『乱』『夢』『八月の狂詩曲』『まあだだよ』でも演出補佐として黒澤を助けたと紹介する。怪獣映画の巨匠と、夢の映像を組み立てる黒澤。その交点は、長年の友情が晩年の現場で続いたことにある。</p>'
      }
    },

    {
      id: 'seed-kamakura--ii-naosuke',
      createdAt: '2026-12-20T21:34:51.737Z',
      updatedAt: '2026-12-20T21:34:51.737Z',
      a: W.gKamakura,
      b: W.gIiNaosuke,
      context: {
        routeName: '墓所を結ぶ糸',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '上行寺の広木松之介の墓',
        score: [3, 3, 3, 2],
        headline: '鎌倉の寺に眠る\n直弼襲撃の一人',
        slug: 'kamakura--ii-naosuke',
        relation: '鎌倉 ── 上行寺の広木松之介の墓 ── 井伊直弼',
        leftStation: '鎌倉',
        rightStation: '井伊直弼',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>鎌倉の上行寺には、井伊直弼を襲った水戸浪士の一人、広木松之介の墓がある。墓所が、鎌倉と桜田門外の変をつないでいる。</strong></p>' +
          '<p>広木は、1860年の桜田門外の変で大老・井伊直弼を襲撃した水戸藩士の一人として記録される。鎌倉の記事は、上行寺にその墓があると記している。</p>' +
          '<p>寺の紹介では、広木は鎌倉へ逃れて上行寺にかくまわれたと伝わる。事件の舞台から離れた鎌倉に墓が残ることで、直弼の暗殺は江戸の路上だけで完結せず、襲撃者のその後を伝える土地にも結びつく。</p>'
      }
    },

    {
      id: 'seed-quentin-tarantino--samuel-l-jackson',
      createdAt: '2026-12-20T21:58:46.252Z',
      updatedAt: '2026-12-20T21:58:46.252Z',
      a: W.gQuentinTarantino,
      b: W.gSamuelLJackson,
      context: {
        routeName: 'ベルリンの銀熊',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ジャッキー・ブラウン』',
        score: [3, 4, 4, 4],
        headline: '誕生日にたどる\n銀熊の共演',
        slug: 'quentin-tarantino--samuel-l-jackson',
        relation: 'クエンティン・タランティーノ ── 『ジャッキー・ブラウン』 ── サミュエル・L・ジャクソン',
        leftStation: 'タランティーノ',
        rightStation: 'ジャクソン',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>1948年12月21日生まれのサミュエル・L・ジャクソンは、クエンティン・タランティーノ監督作『ジャッキー・ブラウン』で主演し、1998年のベルリン国際映画祭で男優賞の銀熊賞を受けた。</strong></p>' +
          '<p>映画はエルモア・レナードの小説『ラム・パンチ』をもとに、タランティーノが脚本と監督を担い、1997年に公開された。ベルリン国際映画祭の公式記録は、1998年のコンペティション作品として監督と出演者を記し、ジャクソンに最優秀男優賞を授与したと記録する。</p>' +
          '<p>ジャクソンは武器商人オーデル・ロビーを演じた。ゴールデングローブ賞の記録でも、作品とタランティーノの監督・脚本、ジャクソンの出演が確認でき、ジャクソンは1998年のミュージカル／コメディ部門主演男優賞にノミネートされている。誕生日から作品へ、作品から賞へとたどると、二人の協働が国際映画祭の記録に刻まれている。</p>'
      }
    },

    {
      id: 'seed-bob-dylan--john-keats',
      createdAt: '2026-12-20T22:23:36.053Z',
      updatedAt: '2026-12-20T22:23:36.053Z',
      a: W.xDylan,
      b: W.gJohnKeats,
      context: {
        routeName: '詩から歌へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'キーツの詩を読んだ経験',
        score: [4, 4, 4, 5],
        headline: '若き日の歌に\nキーツの名が響く',
        slug: 'bob-dylan--john-keats',
        relation: 'ボブ・ディラン ── キーツの詩を読んだ経験 ── ジョン・キーツ',
        leftStation: 'ボブ・ディラン',
        rightStation: 'ジョン・キーツ',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>ボブ・ディランは、初期の曲を書いたころにはキーツらの詩を多く読んでいたと語っている。</strong></p>' +
          '<p>つながりは、誰かが二人の名を並べたことだけではない。ディランは2004年のインタビューで、初期の曲を書いたころには多くの詩を読んでいて、バイロンやキーツ、ジョン・ダンらを挙げた。詩が歌の材料として、耳に届く言葉へ移っていく、その手前の読書の記憶である。</p>' +
          '<p>キーツの「ギリシアの壺のオード」には、時を止めた器の人物や、永遠に続く歌への憧れとためらいがある。詩の解説は、彼が芸術と生の有限さをめぐる矛盾をこの作品に込めたと読む。ディランの言葉から特定の曲への影響までは断定できないが、詩を読み、歌を書くという往復が二人を結んでいる。</p>'
      }
    },

    {
      id: 'seed-kazuo-ishiguro--junichiro-tanizaki',
      createdAt: '2026-12-20T22:48:41.894Z',
      updatedAt: '2026-12-20T22:48:41.894Z',
      a: W.gKazuoIshiguro,
      b: W.gJunichiroTanizaki,
      context: {
        routeName: '日本からの影響',
        label: 'CONTEXT',
        kind: '事実',
        hub: '日本文学の影響',
        score: [3, 3, 3, 4],
        headline: 'ロンドンの書斎で\n谷崎の名が挙がる',
        slug: 'kazuo-ishiguro--junichiro-tanizaki',
        relation: 'カズオ・イシグロ ── 日本文学の影響 ── 谷崎潤一郎',
        leftStation: 'イシグロ',
        rightStation: '谷崎',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1986年、ロンドンでのインタビューで、カズオ・イシグロは谷崎潤一郎を日本側から受けた影響の一人に挙げた。</strong></p>' +
          '<p>取材は南ロンドンのイシグロの自宅で行われた。日本文学の影響を尋ねられた彼は、谷崎、川端康成、井伏鱒二、そして少し夏目漱石の名を挙げている。</p>' +
          '<p>ただし、イシグロがより強く影響を受けたのは日本映画だとも続けた。戦後の日本を舞台にした小津安二郎や成瀬巳喜男の映画には、彼自身が覚えている日本の映像があったという。1886年に東京で生まれた谷崎の名は、海を越えて育った作家が語る「日本」の一端に、控えめに置かれている。</p>'
      }
    },

    {
      id: 'seed-lohengrin--swan-lake',
      createdAt: '2026-12-20T23:13:33.357Z',
      updatedAt: '2026-12-20T23:13:33.357Z',
      a: W.gLohengrin,
      b: W.gSwanLake,
      context: {
        routeName: '白鳥の影響',
        label: 'CONTEXT',
        kind: '事実',
        hub: '白鳥の主題と旋律',
        score: [4, 3, 4, 4],
        headline: '白鳥を運ぶ旋律\nバレエに響く',
        slug: 'lohengrin--swan-lake',
        relation: '『ローエングリン』 ── 白鳥の主題と旋律 ── 『白鳥の湖』',
        leftStation: 'ローエングリン',
        rightStation: '白鳥の湖',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>『白鳥の湖』には、ワーグナーの『ローエングリン』から白鳥の象徴と旋律の類似が受け継がれた可能性が指摘されている。</strong></p>' +
          '<p>チャイコフスキーは1875年にバレエ音楽の作曲を依頼され、1877年にボリショイ劇場で初演された。物語の直接の起源は一つに定まらず、民話など複数の源が挙げられているため、ここで確かめられるのは筋書きの借用ではなく、音楽と白鳥のイメージをめぐる指摘である。</p>' +
          '<p>オーストラリア・バレエ団の解説は、批評家がチャイコフスキーの白鳥の主題と『ローエングリン』の旋律に類似を認めたと記す。『ローエングリン』では白鳥が騎士を運び、『白鳥の湖』では白鳥が作品の中心的な象徴となる。共通の白鳥は残り、オペラの騎士の物語は、バレエの音楽と舞台の物語へと姿を変えた。</p>'
      }
    },

    {
      id: 'seed-inukai-tsuyoshi--nikko-toshogu',
      createdAt: '2026-12-21T00:03:32.907Z',
      updatedAt: '2026-12-21T00:03:32.907Z',
      a: W.gInukaiTsuyoshi,
      b: W.gNikkoToshogu,
      context: {
        routeName: '板垣像の序幕',
        label: 'CONTEXT',
        kind: '事実',
        hub: '板垣退助像の序幕式',
        score: [4, 3, 3, 3],
        headline: '日光の銅像に、\n犬養毅が祝辞を寄せた。',
        slug: 'inukai-tsuyoshi--nikko-toshogu',
        relation: '犬養毅 ── 板垣退助像の序幕式 ── 日光東照宮',
        leftStation: '犬養毅',
        rightStation: '日光東照宮',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>1929年12月8日、日光東照宮の板垣退助像の序幕式で、犬養毅は頭山満とともに祝辞を述べた。</strong></p>' +
          '<p>日光市の旧歴史年表にも、同日、板垣退助の銅像が建立されたと記録されている。東照宮へ向かう町の入口に立つ像は、境内の社殿を戦火から守ったとされる板垣の働きを記憶するために建てられた。</p>' +
          '<p>栃木県の解説によれば、板垣は戊辰戦争の際、日光の社寺を戦火にさらさないよう幕府軍を説得した。その功績をたたえた最初の像は昭和4年に建立され、現在の像は戦時中の金属供出を経て昭和42年に再建されたものだ。犬養が祝辞を述べたのは、日光の町が板垣の記憶を銅像に刻んだ、その最初の日である。</p>'
      }
    },

    {
      id: 'seed-l-etranger--luchino-visconti',
      createdAt: '2026-12-21T00:28:59.814Z',
      updatedAt: '2026-12-21T00:28:59.814Z',
      a: W.lStranger,
      b: W.gLuchinoVisconti,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '映画『Lo straniero』（1967）',
        score: [3, 4, 4, 4],
        headline: '小説が映画になる\n異邦人を映像化',
        slug: 'l-etranger--luchino-visconti',
        relation: 'カミュ『異邦人』 ── 映画『Lo straniero』（1967） ── ルキノ・ヴィスコンティ',
        leftStation: 'カミュ『異邦人』',
        rightStation: 'ルキノ・ヴィスコンティ',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>1967年、ルキノ・ヴィスコンティはカミュの小説『異邦人』を原作とする映画『Lo straniero』を監督した。</strong></p>' +
          '<p>ヴェネツィア・ビエンナーレの映画アーカイブは、同作の原題と製作年を記し、監督にヴィスコンティ、原案にアルベール・カミュを挙げる。出演者にはマルチェロ・マストロヤンニとアンナ・カリーナの名も並ぶ。小説から映画へ移る際、ヴィスコンティは脚本にも参加している。</p>' +
          '<p>小説は1942年刊で、映画化までには四半世紀がある。カミュ本人とヴィスコンティが同じ時代を生きたというだけでなく、一冊の小説が監督の仕事へ具体的に渡った。その接点を、作品の題をそのまま掲げる映画記録が裏づけている。</p>'
      }
    },

    {
      id: 'seed-the-sinking-of-the-titanic--encyclopedia-titanica',
      createdAt: '2026-12-21T00:53:36.167Z',
      updatedAt: '2026-12-21T00:53:36.167Z',
      a: W.lSinking,
      b: W.lEt,
      context: {
        routeName: '沈没を記す',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'タイタニック号の沈没',
        score: [3, 3, 4, 4],
        headline: '沈没を記すサイト、\n沈没を聴かせる曲。',
        slug: 'the-sinking-of-the-titanic--encyclopedia-titanica',
        relation: 'ギャビン・ブライヤーズ『タイタニック号の沈没』 ── タイタニック号の沈没 ── エンサイクロペディア・タイタニカ',
        leftStation: 'ブライヤーズの曲',
        rightStation: 'タイタニカ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1912年4月のタイタニック号沈没を、ギャビン・ブライヤーズは音楽にし、エンサイクロペディア・タイタニカは記録として掘り下げている。</strong></p>' +
          '<p>ブライヤーズは公式の作品解説で、船が沈むあいだ楽団が賛美歌を演奏し続けたという報告を、曲の出発点に挙げる。1969年の構想をもとに、1972年にはロンドンのクイーン・エリザベス・ホールで演奏可能な形になった。</p>' +
          '<p>一方、エンサイクロペディア・タイタニカは沈没船と乗客・乗員に関する資料を集めるウェブ上の事典である。両者は同じ沈没事故を、音の残響と記録の蓄積という異なる方法でたどる。曲に登場する生存者エヴァ・ハートの回想も、個人の証言が歴史を伝える回路となる。</p>'
      }
    },

    {
      id: 'seed-hosono-masabumi--toya-maru-disaster',
      createdAt: '2026-12-21T01:19:45.051Z',
      updatedAt: '2026-12-21T01:19:45.051Z',
      a: W.lMasabumi,
      b: W.gToyaMaruDisaster,
      context: {
        routeName: '批判の再浮上',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1954年の木村毅寄稿',
        score: [5, 3, 4, 2],
        headline: '沈没事故が呼び戻す\n四十年前の生還者',
        slug: 'hosono-masabumi--toya-maru-disaster',
        relation: '細野正文 ── 1954年の木村毅寄稿 ── 洞爺丸事故',
        leftStation: '細野正文',
        rightStation: '洞爺丸事故',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>洞爺丸事故をめぐる1954年の新聞寄稿が、40年以上前にタイタニック号から生還した細野正文を批判の対象として再び取り上げた。</strong></p>' +
          '<p>1954年10月4日付『新潟日報』夕刊に、早稲田大学教授・木村毅が洞爺丸事故に関連する文章を寄せた。ジャーナリスト安藤健二の調査を紹介する報道によれば、これが細野への明確な批判を確認できる最初の例だという。</p>' +
          '<p>記事によると、木村は女性や子どもが優先される状況で細野が救命ボートに乗ったと批判した。細野の次男・日出男は、父の遭難日誌を引用して「事実に相違する」と同紙に反論した。洞爺丸の事故そのものは9月26日に起き、国立公文書館の記録では1155人が亡くなっている。</p>'
      }
    },

    {
      id: 'seed-miyazaki-toten--touchuken-kumoemon',
      createdAt: '2026-12-21T01:46:00.388Z',
      updatedAt: '2026-12-21T01:46:00.388Z',
      a: W.gMiyazakiToten,
      b: W.gTouchukenKumoemon,
      context: {
        routeName: '浪曲師の師弟',
        label: 'CONTEXT',
        kind: '事実',
        hub: '桃中軒牛右衛門',
        score: [4, 3, 4, 4],
        headline: '革命家が弟子入り、\n浪曲師の名を得た。',
        slug: 'miyazaki-toten--touchuken-kumoemon',
        relation: '宮崎滔天 ── 桃中軒牛右衛門 ── 桃中軒雲右衛門',
        leftStation: '宮崎滔天',
        rightStation: '雲右衛門',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>宮崎滔天は1902年、浪曲師・桃中軒雲右衛門に弟子入りし、桃中軒牛右衛門の名を得た。</strong></p>' +
          '<p>福岡大学の研究論文によれば、滔天は同年3月に雲右衛門を訪ね、浪曲師になりたいと申し出た。入門後の10月には『三十三年之夢』の出版記念を兼ねた公演を行っている。</p>' +
          '<p>革命運動の人脈をつないだ滔天が、師匠の名を冠する芸名で高座に立つ。九州に戻った後は師匠と別れ、革命思想を広める浪曲を目指したという。二人の接点は、弟子入りだけでなく、政治の志を声に乗せる表現へと広がった。</p>'
      }
    },

    {
      id: 'seed-charles-chaplin--kitaoji-rosanjin',
      createdAt: '2026-12-21T02:09:50.969Z',
      updatedAt: '2026-12-21T02:09:50.969Z',
      a: W.gCharlesChaplin,
      b: W.gKitaojiRosanjin,
      context: {
        routeName: '茶寮の席画',
        label: 'CONTEXT',
        kind: '事実',
        hub: '星岡茶寮の席画',
        score: [4, 3, 5, 4],
        headline: '茶寮に残った\n二枚の席画',
        slug: 'charles-chaplin--kitaoji-rosanjin',
        relation: 'チャールズ・チャップリン ── 星岡茶寮の席画 ── 北大路魯山人',
        leftStation: 'チャップリン',
        rightStation: '魯山人',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>1932年6月1日、チャールズ・チャップリンは東京・星岡茶寮を訪れ、富士山と大きな靴を描いた二枚の席画を残した。魯山人はその筆を高く評価した。</strong></p>' +
          '<p>星岡茶寮は、魯山人が料理と器を手がけた料亭である。チャップリンが訪れたのは初来日の最中で、東京市長・永田秀次郎の案内を受け、日本料理でもてなされたと記録されている。</p>' +
          '<p>魯山人は映画に通じていなかったが、席画を見てチャップリンの筆の線に美を認めた。その感想は、魯山人自身が編集・発行した雑誌『星岡』第十九号の「チャップリンの絵」に載る。魯山人の命日は1959年12月21日。日付をたどると、二人を結んだ一日の場面に戻る。</p>'
      }
    },

    {
      id: 'seed-der-zauberberg--richard-wagner',
      createdAt: '2026-12-21T02:35:07.066Z',
      updatedAt: '2026-12-21T02:35:07.066Z',
      a: W.lZauberberg,
      b: W.gRichardWagner,
      context: {
        routeName: '誘惑の山',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'ヴェーヌスベルク',
        score: [4, 3, 4, 5],
        headline: '療養所の山に、\n誘惑が響く。',
        slug: 'der-zauberberg--richard-wagner',
        relation: 'トーマス・マン『魔の山』 ── ヴェーヌスベルク ── リヒャルト・ワーグナー',
        leftStation: '魔の山',
        rightStation: 'ワーグナー',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>『魔の山』の療養所は、ワーグナーの『タンホイザー』に描かれるヴェーヌスベルクを思わせる場所として読まれてきた。</strong></p>' +
          '<p>『タンホイザー』では、主人公が山中のヴィーナスの領域にとどまり、現世での役目から遠ざかる。『魔の山』でも、ハンス・カストルプは療養のための短い滞在を、山上で長く引き延ばしていく。</p>' +
          '<p>似ているのは、山が景色ではなく、時間の感覚をゆるめ、誘惑に身を置かせる舞台になるところだ。ワーグナーの序曲では巡礼者の行進の響きが官能的なヴェーヌスベルクの音楽へ移り、二つの世界がせめぎ合う。その揺れが、小説の山にも遠く反響している。</p>'
      }
    },

    {
      id: 'seed-nishiwaki-junzaburo--gustave-flaubert',
      createdAt: '2026-12-21T02:59:32.067Z',
      updatedAt: '2026-12-21T02:59:32.067Z',
      a: W.gNishiwakiJunzaburo,
      b: W.gGustaveFlaubert,
      context: {
        routeName: '物語の渡航',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『聖ジユリアン』',
        score: [4, 4, 5, 4],
        headline: 'フランスの物語が、\n小千谷の詩人を渡る。',
        slug: 'nishiwaki-junzaburo--gustave-flaubert',
        relation: '西脇順三郎 ── 『聖ジユリアン』 ── ギュスターヴ・フローベール',
        leftStation: '西脇順三郎',
        rightStation: 'フローベール',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>1922年、東京の『三田文学』に、西脇順三郎はフローベール『三つの物語』の一篇をもとにした英詩を発表した。</strong></p>' +
          '<p>誌面の目録には、同年7月号の詩として「聖ジユリアン」が記録されている。西脇の詩は、フランスの小説を英語の長詩へ移し替え、日本の文芸誌に載せたものだった。</p>' +
          '<p>フローベールの原作は「聖ジュリアン伝」。光文社古典新訳文庫の紹介によれば、『三つの物語』に収められた一篇である。海を越えたのは作者本人ではなく、物語のかたちだった。</p>'
      }
    },

    {
      id: 'seed-colin-wilson--abraham-maslow',
      createdAt: '2026-12-21T03:25:05.106Z',
      updatedAt: '2026-12-21T03:25:05.106Z',
      a: W.wilson,
      b: W.gAbrahamMaslow,
      context: {
        routeName: '心理学の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '健康と可能性',
        score: [4, 3, 4, 4],
        headline: '小説家が見た、\n健康な人の心理。',
        slug: 'colin-wilson--abraham-maslow',
        relation: 'コリン・ウィルソン ── 健康と可能性 ── アブラハム・マズロー',
        leftStation: 'ウィルソン',
        rightStation: 'マズロー',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ウィルソンはマズローの心理学に影響を受け、病理だけでなく健康な人間の可能性を論じる心理学を自著で掘り下げた。</strong></p>' +
          '<p>マズローは心理学者として、健康な人々や自己実現を研究し、人間の成長に目を向けた。ウィルソンはその考えに関心を寄せ、両者は手紙を交わし、互いの著作で相手の考えに触れた。</p>' +
          '<p>ウィルソンは1972年、『New Pathways in Psychology: Maslow and the Post-Freudian Revolution』を刊行した。マズローの仕事を紹介し、フロイト以後の心理学に位置づけた本である。ここでは受け継がれたものが一方向に留まらない。マズローの健康への視線をウィルソンが論じる一方、マズローもウィルソンの意識論に注目していた。</p>'
      }
    },

    {
      id: 'seed-lohengrin--richard-wagner',
      createdAt: '2026-12-21T03:49:33.802Z',
      updatedAt: '2026-12-21T03:49:33.802Z',
      a: W.gLohengrin,
      b: W.gRichardWagner,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '作曲・台本',
        score: [1, 3, 3, 5],
        headline: '作曲も台本も\nワーグナー自身',
        slug: 'lohengrin--richard-wagner',
        relation: '『ローエングリン』 ── 作曲・台本 ── リヒャルト・ワーグナー',
        leftStation: 'ローエングリン',
        rightStation: 'ワーグナー',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>『ローエングリン』は、リヒャルト・ワーグナーが作曲だけでなく台本も手がけたオペラである。</strong></p>' +
          '<p>滋賀県立芸術劇場びわ湖ホールの作品紹介は、作曲と台本の双方をワーグナーの仕事として記録する。音楽は1848年に完成し、初演は1850年8月、ワイマール宮廷歌劇場で行われた。</p>' +
          '<p>初演を指揮したのはフランツ・リストだった。ワーグナーは革命運動への参加後にスイスへ逃れており、初演に立ち会えなかったと同ホールは説明する。作曲者と作品という関係のなかに、完成から舞台初登場までの二年と、作曲者不在の初演が刻まれている。</p>'
      }
    },

    {
      id: 'seed-mao-zedong--kremlin',
      createdAt: '2026-12-21T04:15:44.225Z',
      updatedAt: '2026-12-21T04:15:44.225Z',
      a: W.gMaoZedong,
      b: W.gKremlin,
      context: {
        routeName: 'モスクワの応接',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1949年のスターリン会見',
        score: [3, 3, 4, 4],
        headline: '毛沢東、初訪ソ\n迎えた場所はクレムリン',
        slug: 'mao-zedong--kremlin',
        relation: '毛沢東 ── 1949年のスターリン会見 ── クレムリン',
        leftStation: '毛沢東',
        rightStation: 'クレムリン',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>1949年12月、初訪ソの毛沢東はモスクワ到着の当日、クレムリンでスターリンと会見した。</strong></p>' +
          '<p>駅に降り立った毛沢東を待っていたのは、モスクワの冬だけではない。米国務省の当時の記録にも、到着したその日にクレムリンでスターリンらに会ったとある。</p>' +
          '<p>この会見は、建国直後の中国がソ連と結ぶ関係を探る長い滞在の入口だった。クレムリンは城壁に囲まれた場所であると同時に、ソ連の権力中枢を指す言葉でもあった。そこへ着いたばかりの毛が招かれたことに、二つの国の新しい距離が表れている。</p>'
      }
    },

    {
      id: 'seed-ishiro-honda--king-kong-manga-1967',
      createdAt: '2026-12-21T04:40:07.815Z',
      updatedAt: '2026-12-21T04:40:07.815Z',
      a: W.gIshiroHonda,
      b: W.gKingKongManga1967,
      context: {
        routeName: '怪獣の演じ方',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'キングコング対ゴジラ',
        score: [4, 3, 4, 5],
        headline: '着ぐるみの怪獣に、\n監督は人間を見た。',
        slug: 'ishiro-honda--king-kong-manga-1967',
        relation: '本多猪四郎 ── キングコング対ゴジラ ── 『キングコング』',
        leftStation: '本多猪四郎',
        rightStation: 'キングコング',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>本多猪四郎は『キングコング対ゴジラ』を監督し、着ぐるみの中に人がいると見えてしまう怪獣の演技に抵抗を示した。</strong></p>' +
          '<p>1962年公開の同作で、本多はアメリカ生まれのキングコングをゴジラと対決させた。監督の公式サイトは、キングコングを円谷英二が特撮の手本とした存在と紹介し、本多が俳優の反応を細かく織り込んで特撮場面をつないだと記している。</p>' +
          '<p>その後、日本で放送されたテレビアニメ版に合わせ、伊東章夫は『ぼくら』でコミカライズを連載した。映画では着ぐるみの動きに人間が透けることを気にした本多のキングコングが、漫画では線とコマの中で描かれる。怪獣をどう見せるかという問いは、映像から漫画へも渡っていった。</p>'
      }
    },

    {
      id: 'seed-isaac-asimov--robert-a-heinlein',
      createdAt: '2026-12-21T05:57:58.693Z',
      updatedAt: '2026-12-21T05:57:58.693Z',
      a: W.asimov,
      b: W.gRobertAHeinlein,
      context: {
        routeName: '海軍工廠の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'フィラデルフィア海軍造船所',
        score: [3, 3, 4, 4],
        headline: '戦時の工廠で、\nSFの巨星が同僚に。',
        slug: 'isaac-asimov--robert-a-heinlein',
        relation: 'アイザック・アシモフ ── フィラデルフィア海軍造船所 ── ロバート・A・ハインライン',
        leftStation: 'アシモフ',
        rightStation: 'ハインライン',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>第二次世界大戦中、アイザック・アシモフとロバート・A・ハインラインは、フィラデルフィア海軍造船所で同じ戦時の仕事に就いた。</strong></p>' +
          '<p>アシモフは化学者として、ハインラインは技術士官として勤務した。ハインラインの推薦を受けてアシモフが職を得た経緯も記されており、後に「三大SF作家」と並び称される二人の接点は、まず作家仲間というより職場にあった。</p>' +
          '<p>1944年の造船所で撮られた写真には、二人とL・スプレイグ・ディ・キャンプが並ぶ。戦時の工廠は彼らのSF作品そのものを生んだ場所ではないが、執筆の場を離れた三人が同じ現場にいたことを示している。</p>'
      }
    },

    {
      id: 'seed-tatsuya-nakadai--senda-koreya',
      createdAt: '2026-12-21T06:21:44.497Z',
      updatedAt: '2026-12-21T06:21:44.497Z',
      a: W.gTatsuyaNakadai,
      b: W.gSendaKoreya,
      context: {
        routeName: '舞台の師弟',
        label: 'CONTEXT',
        kind: '事実',
        hub: '俳優座養成所',
        score: [3, 4, 4, 5],
        headline: '舞台に心を動かされ、\nその師のもとへ。',
        slug: 'tatsuya-nakadai--senda-koreya',
        relation: '仲代達矢 ── 俳優座養成所 ── 千田是也',
        leftStation: '仲代達矢',
        rightStation: '千田是也',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>仲代達矢は高校時代に千田是也の舞台を観て新劇を志し、1952年に俳優座養成所へ入所、のちに千田に師事した。</strong></p>' +
          '<p>出会いは、教室ではなく客席だった。仲代が俳優座公演で観た千田の演技に感銘を受けたことが、俳優を目指すきっかけになったと記録されている。</p>' +
          '<p>千田は俳優座の創立に加わり、1949年には養成所を開いた。仲代はその養成所の第4期生として学び、俳優座の舞台で経験を重ねた。1994年12月21日に千田が亡くなった後も、仲代は師のせりふ術や舞台上の動きを鮮明に覚えていると語っている。</p>'
      }
    },

    {
      id: 'seed-rudyard-kipling--edward-elgar',
      createdAt: '2026-12-21T06:45:37.693Z',
      updatedAt: '2026-12-21T06:45:37.693Z',
      a: W.lKipling,
      b: W.gEdwardElgar,
      context: {
        routeName: '艦隊の詩と音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『The Fringes of the Fleet』',
        score: [3, 3, 4, 5],
        headline: '詩の波間に\n四つの声が立つ',
        slug: 'rudyard-kipling--edward-elgar',
        relation: 'ラドヤード・キップリング ── 『The Fringes of the Fleet』 ── エドワード・エルガー',
        leftStation: 'キップリング',
        rightStation: 'エルガー',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>キップリングが海の戦いを詠んだ四つの詩に、エルガーは四人のバリトンと管弦楽のための歌曲集『The Fringes of the Fleet』を書いた。</strong></p>' +
          '<p>詩の題材は、武装した漁船や掃海艇、潜水艦など、海軍の周縁で働く船と人々である。エルガーの歌曲集は1917年6月にロンドンのコロシアム劇場で初演され、作曲者自身が指揮した。</p>' +
          '<p>キップリングの言葉は、海の現場を文章と詩で描き、エルガーの音楽はその詩を複数の低い声とオーケストラに乗せた。戦時の海をめぐる作品群は、紙の上の観察を舞台の響きへ移し、港や海軍の仕事を聴衆の前に立ち上げたのである。</p>'
      }
    },

    {
      id: 'seed-showa-emperor--george-v',
      createdAt: '2026-12-21T07:10:35.268Z',
      updatedAt: '2026-12-21T07:10:35.268Z',
      a: W.gShowaEmperor,
      b: W.gGeorgeV,
      context: {
        routeName: '英国訪問',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1921年の英国訪問',
        score: [4, 4, 4, 3],
        headline: '横浜を出た皇太子に\n英国王が手渡したもの',
        slug: 'showa-emperor--george-v',
        relation: '昭和天皇 ── 1921年の英国訪問 ── ジョージ5世',
        leftStation: '昭和天皇',
        rightStation: 'ジョージ5世',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>1921年5月、英国を訪れた皇太子裕仁を、ロンドンのヴィクトリア駅でジョージ5世が迎えた。</strong></p>' +
          '<p>裕仁は3月に横浜を出航し、約半年にわたる欧州訪問の最初の長い滞在先として英国へ向かった。日英同盟の時代、英国は未来の天皇が立憲君主制を学ぶ場としても見られていた。</p>' +
          '<p>ジョージ5世と過ごした時間について、昭和天皇は後年、英国王から立憲君主制について聞いたことが生涯の考えの根になったと振り返ったと伝わる。訪問は歓迎の儀礼にとどまらず、海を越えた王室の交わりが、君主の役割を考える手がかりにもなった。</p>'
      }
    },

    {
      id: 'seed-phantom-of-the-opera-musical--frederick-forsyth',
      createdAt: '2026-12-21T07:35:29.616Z',
      updatedAt: '2026-12-21T07:35:29.616Z',
      a: W.gPhantomOfTheOperaMusical,
      b: W.gFrederickForsyth,
      context: {
        routeName: '怪人の続編譚',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『マンハッタンの怪人』',
        score: [4, 3, 4, 5],
        headline: '怪人は海を越え、\n舞台へ戻った。',
        slug: 'phantom-of-the-opera-musical--frederick-forsyth',
        relation: 'ミュージカル『オペラ座の怪人』 ── 『マンハッタンの怪人』 ── フレデリック・フォーサイス',
        leftStation: 'オペラ座の怪人',
        rightStation: 'フォーサイス',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>フォーサイスの小説『マンハッタンの怪人』は、ミュージカル『オペラ座の怪人』の続編ミュージカル『ラヴ・ネヴァー・ダイズ』へ物語を渡した。</strong></p>' +
          '<p>1999年刊の小説は、ガストン・ルルーの原作から始まった怪人の物語をニューヨークへ運ぶ。出版社マクミランも、ルルーの小説で始まった物語の続きとして紹介している。</p>' +
          '<p>その後の舞台版では、フォーサイスは単なる原案者ではなく脚本（book）の共同執筆者に加わった。アンドリュー・ロイド＝ウェバーの公式サイトによれば、『ラヴ・ネヴァー・ダイズ』は2010年にロンドンで開幕し、音楽と歌詞、脚本を複数の作家が分担した。小説がニューヨークへ移した舞台設定と続編の構想を受け継ぎながら、物語は歌と舞台装置を持つミュージカルへ姿を変えたのである。</p>'
      }
    },

    {
      id: 'seed-rock-and-roll-hall-of-fame--elvis-presley',
      createdAt: '2026-12-21T08:25:53.143Z',
      updatedAt: '2026-12-21T08:25:53.143Z',
      a: W.gRockAndRollHallOfFame,
      b: W.gElvisPresley,
      context: {
        routeName: '殿堂から展示へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1986年の選出と1998年の個展',
        score: [3, 4, 4, 5],
        headline: '殿堂の最初の一人\n翌年、展示の主役に',
        slug: 'rock-and-roll-hall-of-fame--elvis-presley',
        relation: 'ロックの殿堂 ── 1986年の選出と1998年の個展 ── エルヴィス・プレスリー',
        leftStation: 'ロックの殿堂',
        rightStation: 'エルヴィス',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>エルヴィス・プレスリーは1986年、ロックの殿堂の最初の選出者の一人となり、12年後には同館初の単独アーティスト特別展の主役になった。</strong></p>' +
          '<p>クリーブランドの館内で、殿堂はまず名前を刻む場所として始まった。公式の展示史によれば、1998年8月から翌年9月まで開かれた「Elvis Is in the Building」は、グレイスランドの文書庫などから集めた100点を超える品々を見せる、メンフィス以外で最大規模のエルヴィス展だった。</p>' +
          '<p>展示ケースの前では、選出という短い記録が、衣装や資料の集まる一年間の風景へ変わる。ロック史の入口に置かれた歌手を、殿堂はその生涯と音楽、文化的な影響をたどる個展であらためて紹介したのである。</p>'
      }
    },

    {
      id: 'seed-jimi-hendrix--james-bond',
      createdAt: '2026-12-21T08:51:12.310Z',
      updatedAt: '2026-12-21T08:51:12.310Z',
      a: W.gJimiHendrix,
      b: W.gJamesBond,
      context: {
        routeName: 'ロンドンの目撃談',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'エッチンガムの証言',
        score: [4, 3, 3, 2],
        headline: 'ボンドに見えたのは\n救けに入った二人',
        slug: 'jimi-hendrix--james-bond',
        relation: 'ジミ・ヘンドリックス ── エッチンガムの証言 ── ジェームズ・ボンド',
        leftStation: 'ジミ・ヘンドリックス',
        rightStation: 'ジェームズ・ボンド',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>ヘンドリックスを止めたジョン・レノンとポール・マッカートニーを、恋人のキャシー・エッチンガムは「ジェームズ・ボンドみたい」と振り返った。</strong></p>' +
          '<p>日本語版ウィキペディアによれば、クラブのロビーで電話中のエッチンガムをめぐり、ヘンドリックスが誤解から彼女に乱暴したという。そこへ偶然通りかかったレノンとマッカートニーが二人を引き離し、ヘンドリックスを落ち着かせたとされる。</p>' +
          '<p>彼女の比喩が指したのは、華やかな登場ではなく、危うい場面に割って入る二人の姿だった。ジェームズ・ボンドは1953年刊の『カジノ・ロワイヤル』で世に出た英国の秘密情報部員であり、後年の象徴的な姿がこの一場面の言葉に重ねられている。</p>'
      }
    },

    {
      id: 'seed-tama-cemetery--togo-heihachiro',
      createdAt: '2026-12-21T09:42:56.940Z',
      updatedAt: '2026-12-21T09:42:56.940Z',
      a: W.gTamaCemetery,
      b: W.gTogoHeihachiro,
      context: {
        routeName: '名誉霊域',
        label: 'CONTEXT',
        kind: '事実',
        hub: '名誉霊域への埋葬',
        score: [4, 3, 4, 3],
        headline: '墓地の名を広めた人\n東郷が眠る名誉霊域',
        slug: 'tama-cemetery--togo-heihachiro',
        relation: '多磨霊園 ── 名誉霊域への埋葬 ── 東郷平八郎',
        leftStation: '多磨霊園',
        rightStation: '東郷平八郎',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1934年、東郷平八郎は多磨墓地の名誉霊域に埋葬された。その墓は、まだ新しかった公園墓地の名を広めるきっかけになった。</strong></p>' +
          '<p>多磨霊園は1923年に開設された。当時の名は「多磨墓地」。東京都公園協会の案内によると、東郷の墓所は7区の特種1側1番にある。園内でも特別な区画に、元帥海軍大将の墓が置かれた。</p>' +
          '<p>東郷の死後、東京都は名誉霊域を墓所として提供する意向を伝え、東郷家が受け入れたと研究論文は記す。埋葬式は1934年6月5日、国葬の後に行われた。論文は、この墓の設置を、多磨墓地の評価が変わり一般利用が進む契機と位置づけている。翌1935年には名称も「多磨霊園」に改められた。</p>'
      }
    },

    {
      id: 'seed-the-wind-rises--werner-herzog',
      createdAt: '2026-12-21T10:32:57.797Z',
      updatedAt: '2026-12-21T10:32:57.797Z',
      a: W.xKazetachinu,
      b: W.gWernerHerzog,
      context: {
        routeName: '英語版の声',
        label: 'CONTEXT',
        kind: '事実',
        hub: '英語版カストルプ役',
        score: [4, 4, 4, 3],
        headline: '軽井沢のドイツ人に、\n監督本人の声が宿る。',
        slug: 'the-wind-rises--werner-herzog',
        relation: '宮崎駿『風立ちぬ』 ── 英語版カストルプ役 ── ヴェルナー・ヘルツォーク',
        leftStation: '風立ちぬ',
        rightStation: 'ヘルツォーク',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>12月21日、ヴェルナー・ヘルツォークは83年前の1942年に生まれた。宮崎駿『風立ちぬ』では、英語版でドイツ人カストルプの声を担当している。</strong></p>' +
          '<p>日本語版のカストルプを演じたのは、スタジオジブリの海外事業部にいたスティーブン・アルパートだ。ヘルツォークが声をあてたのは、作品の英語版である。</p>' +
          '<p>映画の公式紹介は、カストルプを演じた日本語版キャストとしてアルパートを記し、英語版の配役は別の取材記事がヘルツォークと確認している。監督として知られる人物が、劇中のドイツ人の声を英語で担った。その縁は、声の配役から映画の国境を越えた広がりをたどらせる。</p>'
      }
    },

    {
      id: 'seed-jackie-chan--teresa-teng',
      createdAt: '2026-12-21T10:57:26.174Z',
      updatedAt: '2026-12-21T10:57:26.174Z',
      a: W.gJackieChan,
      b: W.gTeresaTeng,
      context: {
        routeName: '歌声の連帯',
        label: 'CONTEXT',
        kind: '事実',
        hub: '民主歌声献中華',
        score: [4, 4, 4, 5],
        headline: '拳のスターと歌姫、\n学生支援の舞台へ。',
        slug: 'jackie-chan--teresa-teng',
        relation: 'ジャッキー・チェン ── 民主歌声献中華 ── テレサ・テン',
        leftStation: 'ジャッキー・チェン',
        rightStation: 'テレサ・テン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>1989年5月27日、香港の慈善コンサート「民主歌声献中華」に、ジャッキー・チェンとテレサ・テンが参加し、北京の学生を支援した。</strong></p>' +
          '<p>香港競馬場に集まった香港・台湾の芸能人は百人を超え、会場では北京の学生運動を支えるための歌声が響いた。二人は映画と歌謡、それぞれの舞台で知られたスターだったが、この日は同じ催しの出演者として名を連ねた。</p>' +
          '<p>人権博物館の記録によれば、催しは約1300万香港ドルを集め、その全額が学生運動の支援に充てられた。大勢の出演者の中で、二人の名が並ぶのは単なる顔合わせではない。娯楽の舞台が、海を隔てた学生への支援を届ける場になった一夜である。</p>'
      }
    },

    {
      id: 'seed-haruki-murakami--kurt-vonnegut',
      createdAt: '2026-12-21T11:23:22.775Z',
      updatedAt: '2026-12-21T11:23:22.775Z',
      a: W.gHarukiMurakami,
      b: W.gKurtVonnegut,
      context: {
        routeName: '海を越えた文体',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『風の歌を聴け』',
        score: [4, 3, 4, 4],
        headline: '神戸から始まる\nヴォネガットの余韻',
        slug: 'haruki-murakami--kurt-vonnegut',
        relation: '村上春樹 ── 『風の歌を聴け』 ── カート・ヴォネガット',
        leftStation: '村上春樹',
        rightStation: 'ヴォネガット',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>1978年、村上春樹は神戸で書きはじめた最初の小説の文体を、後年、カート・ヴォネガットやリチャード・ブローティガンに似ていると振り返った。</strong></p>' +
          '<p>村上は英語で書いた冒頭を日本語に訳し、短い文をつなぐ方法に手応えを得たという。その小説が1979年刊の『風の歌を聴け』である。</p>' +
          '<p>ヴォネガットは村上が若いころ読んだアメリカ作家の一人だった。二人を結ぶのは、単に同じ棚に並ぶ名前ではない。神戸で英語の本を読み、英語で書いて日本語に戻した村上の出発点に、海の向こうの作家の文体が参照点として現れている。</p>'
      }
    },

    {
      id: 'seed-tsuji-masanobu--goichigo-jiken',
      createdAt: '2026-12-21T11:47:49.040Z',
      updatedAt: '2026-12-21T11:47:49.040Z',
      a: W.gTsujiMasanobu,
      b: W.gGoichigoJiken,
      context: {
        routeName: '士官学校の余波',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '陸軍士官学校',
        score: [4, 2, 4, 3],
        headline: '事件の余波は\n士官学校へ',
        slug: 'tsuji-masanobu--goichigo-jiken',
        relation: '辻政信 ── 陸軍士官学校 ── 五・一五事件',
        leftStation: '辻政信',
        rightStation: '五・一五事件',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>五・一五事件の余波が広がる陸軍士官学校で、辻政信は後年、生徒隊中隊長としてクーデター計画の内偵と通報に関わった。</strong></p>' +
          '<p>辻は1934年、陸軍士官学校本科の生徒隊中隊長に任命された。国立国会図書館の展示によれば、五・一五事件の実行者には陸軍士官学校の本科生も含まれていた。事件と辻を結ぶのは、同じ軍学校が一方では事件の実行者を出し、他方ではその後の辻の勤務先となった点である。</p>' +
          '<p>辻の記事は、事件の影響で士官学校に国家革新を目指す思想が広まり、辻が生徒の報告を受けて内偵を命じ、情報を軍上層部へ伝えたと記す。つまり事件は、辻が赴任した学校の空気を形づくる背景として語られている。ただし、辻が五・一五事件そのものに関与したという意味ではない。</p>'
      }
    },

    {
      id: 'seed-tokyo-story-1953--noda-kogo',
      createdAt: '2026-12-21T12:13:07.647Z',
      updatedAt: '2026-12-21T12:13:07.647Z',
      a: W.gTokyoStory1953,
      b: W.gNodaKogo,
      context: {
        routeName: '共同執筆',
        label: 'CONTEXT',
        kind: '事実',
        hub: '茅ヶ崎館での共同執筆',
        score: [3, 4, 4, 5],
        headline: '海辺の宿で練った\n東京の家族の物語',
        slug: 'tokyo-story-1953--noda-kogo',
        relation: '小津安二郎『東京物語』 ── 茅ヶ崎館での共同執筆 ── 野田高梧',
        leftStation: '東京物語',
        rightStation: '野田高梧',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>『東京物語』の脚本は、小津安二郎と野田高梧が茅ヶ崎館で共同執筆した。</strong></p>' +
          '<p>茅ヶ崎市美術館によれば、小津の定宿だった茅ヶ崎館で、二人は『晩春』『麦秋』に続いて本作の脚本を書いた。松竹の作品紹介でも、脚本欄には野田と小津の名が並ぶ。</p>' +
          '<p>執筆は1953年2月に構想から始まり、4月8日に脚本を書きはじめ、5月28日に脱稿したと記録されている。完成作の静かな家族の物語の背後には、宿に滞在して構想を重ねた二人の脚本家の仕事がある。</p>'
      }
    },

    {
      id: 'seed-disneyland-anaheim--nikita-khrushchev',
      createdAt: '2026-12-21T12:38:41.397Z',
      updatedAt: '2026-12-21T12:38:41.397Z',
      a: W.gDisneylandAnaheim,
      b: W.gNikitaKhrushchev,
      context: {
        routeName: '行けなかった園',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1959年の訪米',
        score: [4, 3, 4, 3],
        headline: '冷戦の首脳、\n行き先は夢の国',
        slug: 'disneyland-anaheim--nikita-khrushchev',
        relation: 'ディズニーランド ── 1959年の訪米 ── ニキータ・フルシチョフ',
        leftStation: 'ディズニーランド',
        rightStation: 'フルシチョフ',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>1959年、訪米中のフルシチョフはディズニーランド行きを望んだが、安全を保証できないとして訪問は取り消された。</strong></p>' +
          '<p>訪問予定が消えたのは、ロサンゼルス滞在中のことだ。PBSの年表によれば、昼食会の最中に中止を知ったフルシチョフは、案内役のヘンリー・キャボット・ロッジへ「大いに不満」と伝えた。</p>' +
          '<p>その日の夕方、20世紀フォックスでの歓迎会で、彼は予定にあったディズニーランドへ行けないと公の場で訴えた。本人の演説記録にも、米側が安全を保証できないと告げたこと、アメリカ人の余暇を見たかったことが残る。夢の国をめぐる一件は、冷戦下の首脳訪問が、観光の希望ひとつにも警備の現実を持ち込んだ場面だった。</p>'
      }
    },

    {
      id: 'seed-chainsaw-man--mamoru-oshii',
      createdAt: '2026-12-21T13:03:29.734Z',
      updatedAt: '2026-12-21T13:03:29.734Z',
      a: W.csm,
      b: W.gMamoruOshii,
      context: {
        routeName: '人狼の混ぜ方',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『人狼 JIN-ROH』',
        score: [4, 4, 4, 4],
        headline: 'レゼ編に混ぜた\n押井守の人狼',
        slug: 'chainsaw-man--mamoru-oshii',
        relation: '藤本タツキ『チェンソーマン』 ── 『人狼 JIN-ROH』 ── 押井守',
        leftStation: 'チェンソーマン',
        rightStation: '押井守',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>藤本タツキは『チェンソーマン』のレゼ編に、押井守が原作・脚本を担ったアニメ映画『人狼 JIN-ROH』を混ぜたと語っている。</strong></p>' +
          '<p>連載時、デンジがマキマ以外の女性と出会い、惹かれる話を描こうとした藤本は、その筋が読者に見透かされないよう「異物」を入れたという。その異物が『人狼』だった。</p>' +
          '<p>藤本は、両作には似たところがあり、爆発をきっかけに少女と主人公の物語が動き出す点や、レゼのポーズにも重なりがあると説明した。押井は『人狼』の原作・脚本を担い、監督は沖浦啓之。ここでの接点は、監督名の連想ではなく、作者自身が明かした作品の混ぜ方にある。</p>'
      }
    },

    {
      id: 'seed-marcel-proust--franz-kafka',
      createdAt: '2026-12-21T13:54:29.911Z',
      updatedAt: '2026-12-21T13:54:29.911Z',
      a: W.xProust,
      b: W.gFranzKafka,
      context: {
        routeName: '比較文学の交差',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'プルーストとカフカの比較研究',
        score: [3, 3, 4, 4],
        headline: '記憶の小説と\n不条理の小説が交差',
        slug: 'marcel-proust--franz-kafka',
        relation: 'マルセル・プルースト ── プルーストとカフカの比較研究 ── フランツ・カフカ',
        leftStation: 'プルースト',
        rightStation: 'カフカ',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>記憶をたどるプルーストと、不条理を描くカフカは、いまも同じ比較文学のテーブルに並ぶ。</strong></p>' +
          '<p>二人をつなぐのは、片方がもう片方に与えた影響ではない。プルーストとカフカの作品を並べ、近代小説のあり方を読み直す研究が続いている。</p>' +
          '<p>パリ東クレテイユ大学の研究グループが紹介する論集は、2015年の国際研究会を起点とし、二人を含む作家たちの作品を比較する。目次には「プルースト、ジョイス、カフカにおける経験と認識」という章もある。似ていると決めつけるのでなく、違いを確かめること自体が、二つの文学世界を渡る道になる。</p>'
      }
    },

    {
      id: 'seed-samuel-l-jackson--shinichi-chiba',
      createdAt: '2026-12-21T14:20:16.966Z',
      updatedAt: '2026-12-21T14:20:16.966Z',
      a: W.gSamuelLJackson,
      b: W.gShinichiChiba,
      context: {
        routeName: '武士道企画',
        label: 'CONTEXT',
        kind: '事実',
        hub: '新渡戸稲造『武士道』映画化企画',
        score: [4, 4, 4, 3],
        headline: '憧れの俳優と\n映画を作る話へ',
        slug: 'samuel-l-jackson--shinichi-chiba',
        relation: 'サミュエル・L・ジャクソン ── 新渡戸稲造『武士道』映画化企画 ── 千葉真一',
        leftStation: 'ジャクソン',
        rightStation: '千葉真一',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>千葉真一は2015年、サミュエル・L・ジャクソンと新渡戸稲造『武士道』の映画化を企画していると明かした。</strong></p>' +
          '<p>二人の接点は、憧れから始まった。千葉によれば、ジャクソンは初対面で「大ファンだ」とサインを求めたという。二人はその後も食事をしながら映画の話をする間柄になった。</p>' +
          '<p>企画では千葉が脚本を用意し、ジャクソンも参加する構想だった。千葉は日本映画とアメリカ映画を組み合わせるための課題に触れつつ、実現に向けて進行中と語った。報道で確認できるのは企画を語った段階までであり、完成作の記録ではない。</p>'
      }
    },

    {
      id: 'seed-nikita-khrushchev--charles-de-gaulle',
      createdAt: '2026-12-21T14:44:11.597Z',
      updatedAt: '2026-12-21T14:44:11.597Z',
      a: W.gNikitaKhrushchev,
      b: W.gCharlesDeGaulle,
      context: {
        routeName: 'パリ首脳会談',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1960年パリ首脳会談',
        score: [4, 3, 5, 4],
        headline: '会談の席に並んだ\n冷戦の二人の指導者',
        slug: 'nikita-khrushchev--charles-de-gaulle',
        relation: 'ニキータ・フルシチョフ ── 1960年パリ首脳会談 ── シャルル・ド・ゴール',
        leftStation: 'フルシチョフ',
        rightStation: 'ド・ゴール',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1958年12月21日に第五共和政初代大統領に選ばれたド・ゴールは、1960年のパリ首脳会談でフルシチョフと同じ会議の席についた。</strong></p>' +
          '<p>会談に先立つ1959年12月、米英仏の首脳はフルシチョフを招き、翌年の会談を開くことで合意した。米国務省の外交文書には、ド・ゴールがアイゼンハワーとの会話でフルシチョフ訪米について話し、招待が一方的に決められたことを残念がった記録がある。</p>' +
          '<p>1960年5月の会談は、米ソだけでなく英仏も加わる場だった。両者の接点は、対立する陣営の最高指導者が、パリで冷戦の緊張を話し合う席を共有したことにある。</p>'
      }
    },

    {
      id: 'seed-fyodor-dostoevsky--edogawa-rampo',
      createdAt: '2026-12-21T15:34:02.046Z',
      updatedAt: '2026-12-21T15:34:02.046Z',
      a: W.dost,
      b: W.gEdogawaRampo,
      context: {
        routeName: '読み返す系譜',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『罪と罰』から「心理試験」へ',
        score: [4, 4, 5, 4],
        headline: 'ロシアの犯罪心理が、\n日本の探偵小説へ。',
        slug: 'fyodor-dostoevsky--edogawa-rampo',
        relation: 'ドストエフスキー ── 『罪と罰』から「心理試験」へ ── 江戸川乱歩',
        leftStation: 'ドストエフスキー',
        rightStation: '江戸川乱歩',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>ロシアの『罪と罰』を読み返した江戸川乱歩は、その着想を1925年の短編「心理試験」に借りたと自ら記している。</strong></p>' +
          '<p>東京で探偵小説を書いた乱歩が手がかりにしたのは、ラスコーリニコフが老婆殺しの後、予審判事との会話で動揺する場面だった。乱歩は随筆「楽屋噺」で、その場面の工夫を「そっくり拝借した」と明かしている。</p>' +
          '<p>「心理試験」では、犯罪を犯した青年が心理試験を受ける。1925年の日本で生まれたこの短編には、ドストエフスキーの小説を読む行為が、犯罪者の内面を測ろうとする探偵小説の仕掛けへ移された経路が残っている。</p>'
      }
    },

    {
      id: 'seed-koreeda-hirokazu--ozu-yasujiro',
      createdAt: '2026-12-21T15:58:55.406Z',
      updatedAt: '2026-12-21T15:58:55.406Z',
      a: W.koreeda,
      b: W.gOzuYasujiro,
      context: {
        routeName: '脚本の宿',
        label: 'CONTEXT',
        kind: '事実',
        hub: '茅ヶ崎館',
        score: [4, 4, 4, 4],
        headline: '小津の定宿で、\n是枝も脚本を書いた。',
        slug: 'koreeda-hirokazu--ozu-yasujiro',
        relation: '是枝裕和 ── 茅ヶ崎館 ── 小津安二郎',
        leftStation: '是枝裕和',
        rightStation: '小津安二郎',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>小津安二郎が脚本執筆に通った茅ヶ崎館で、是枝裕和も映画の脚本を書いた。二人を結ぶのは、同じ宿の同じ部屋である。</strong></p>' +
          '<p>映画研究者・伊藤弘了によれば、茅ヶ崎館は小津が脚本執筆の際に定宿とした旅館で、是枝は映画『海街diary』の脚本を書くとき、小津が使ったのと同じ部屋に泊まった。是枝はこの作品に「小津っぽい」ところがあるとも語っている。</p>' +
          '<p>ただし、是枝は小津の影響を一方向に受け継いだ監督としてだけ語られるわけではない。是枝自身は小津を意識して仕事をすることはあまりないと話し、批評家からの比較には距離を置く。小津の宿に身を置いた経験と、映画の作り方への本人の距離。その両方が、この継承の輪郭をつくる。</p>'
      }
    },

    {
      id: 'seed-kiyomizu-dera--sakanoue-tamuramaro',
      createdAt: '2026-12-21T16:49:28.271Z',
      updatedAt: '2026-12-21T16:49:28.271Z',
      a: W.gKiyomizuDera,
      b: W.gSakanoueTamuramaro,
      context: {
        routeName: '音羽山の縁起',
        label: 'CONTEXT',
        kind: '事実',
        hub: '清水寺の創建伝承',
        score: [3, 4, 4, 5],
        headline: '鹿狩りの山で、\n寺の願いに出会う。',
        slug: 'kiyomizu-dera--sakanoue-tamuramaro',
        relation: '清水寺 ── 清水寺の創建伝承 ── 坂上田村麻呂',
        leftStation: '清水寺',
        rightStation: '坂上田村麻呂',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>清水寺の創建を語る縁起では、鹿狩りに音羽山を訪れた坂上田村麻呂が、瀧のほとりで僧・賢心と出会い、寺院建立に協力したとされる。</strong></p>' +
          '<p>清水寺の公式史によれば、賢心は奈良で修行した僧で、夢のお告げに従って音羽山へ来た人物である。田村麻呂は賢心を聖賢と仰ぎ、妻の三善高子とともに十一面千手観世音菩薩を本尊とする寺を建立し、音羽の瀧にちなみ清水寺と名付けたという。</p>' +
          '<p>ただし、これは寺の始まりを記した『清水寺縁起』に基づく由緒である。国立国会図書館の解説も、縁起類に田村麻呂の建立が見える一方、正確な創建年は不明としている。街の高みに張り出す舞台を見上げるとき、その足元には武人と僧が出会ったという、寺自身が伝えてきた物語がある。</p>'
      }
    },

    {
      id: 'seed-h-g-wells--library-of-babel',
      createdAt: '2026-12-21T17:14:18.298Z',
      updatedAt: '2026-12-21T17:14:18.298Z',
      a: W.lWells,
      b: W.gLibraryOfBabel,
      context: {
        routeName: 'ボルヘスの選書',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ボルヘス編纂の〈バベルの図書館〉',
        score: [3, 3, 4, 4],
        headline: '宇宙の図書館が\nウェルズを選ぶ',
        slug: 'h-g-wells--library-of-babel',
        relation: 'H・G・ウェルズ ── ボルヘス編纂の〈バベルの図書館〉 ── 『バベルの図書館』',
        leftStation: 'ウェルズ',
        rightStation: 'バベルの図書館',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>ウェルズの短編集がボルヘス編纂の〈バベルの図書館〉に収められたことで、ウェルズという作家と、図書館を宇宙に見立てたボルヘスの短編は、同じ名を持つ文学叢書で結ばれる。</strong></p>' +
          '<p>国書刊行会の1988年刊『白壁の緑の扉』は、シリーズ「バベルの図書館」第8巻である。ウェルズの短編五篇を収め、ボルヘスが編纂し、各巻に序文を付した叢書の一冊として刊行された。</p>' +
          '<p>一方、ボルヘスの「バベルの図書館」は1941年に短編集『八岐の園』で初出し、1944年の『フィクションズ』に収録された。物語の題がのちに幻想文学の叢書名にもなり、その選書にウェルズが加わる。作品と作家を直接結ぶのは、ボルヘスの編集という具体的な仕事である。</p>'
      }
    },

    {
      id: 'seed-oliver-stone--edward-snowden',
      createdAt: '2026-12-21T17:39:50.422Z',
      updatedAt: '2026-12-21T17:39:50.422Z',
      a: W.gOliverStone,
      b: W.gEdwardSnowden,
      context: {
        routeName: '映画と告発者',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '映画『スノーデン』',
        score: [3, 4, 4, 4],
        headline: '告発者の声を、\nストーンが映画にした。',
        slug: 'oliver-stone--edward-snowden',
        relation: 'オリバー・ストーン ── 映画『スノーデン』 ── エドワード・スノーデン',
        leftStation: 'オリバー・ストーン',
        rightStation: 'エドワード・スノーデン',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>2016年、オリバー・ストーンは、NSAの監視活動を告発したエドワード・スノーデンの物語を映画『スノーデン』にした。</strong></p>' +
          '<p>ストーンは脚本執筆中、2014年から約1年半にわたりスノーデンと9回会ったと、2016年のインタビューで語っている。映画は告発者本人の証言だけを記録したものではなく、ストーンがその人生をドラマとして描いた作品である。</p>' +
          '<p>その映画には、スノーデンが日本への公式出張中に米側によるマルウェア挿入に気づく場面がある。これは作品内の描写だ。ストーンは別のインタビューで、映画が日本のコンピューターシステムへのマルウェア挿入を扱うと説明している。現実の告発と映画の表現を分けて読むことで、二人の接点は単なる題材以上に、告発者とその物語を語る監督の協働として見えてくる。</p>'
      }
    },

    {
      id: 'seed-goichigo-jiken--naikaku-sori-daijin-kantei',
      createdAt: '2026-12-21T18:05:13.821Z',
      updatedAt: '2026-12-21T18:05:13.821Z',
      a: W.gGoichigoJiken,
      b: W.gNaikakuSoriDaijinKantei,
      context: {
        routeName: '官邸の記憶',
        label: 'CONTEXT',
        kind: '事実',
        hub: '首相官邸襲撃',
        score: [3, 3, 4, 4],
        headline: '官邸は、\n事件の現場だった。',
        slug: 'goichigo-jiken--naikaku-sori-daijin-kantei',
        relation: '五・一五事件 ── 首相官邸襲撃 ── 内閣総理大臣官邸',
        leftStation: '五・一五事件',
        rightStation: '首相官邸',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>1932年5月15日、五・一五事件で海軍青年将校らが首相官邸を襲撃し、犬養毅首相を殺害した。</strong></p>' +
          '<p>その現場となったのは、いまの建物ではなく、当時の首相官邸である。官邸は首相の執務や閣議などを担う場所として続いてきたが、現在の建物は2002年に開館した。</p>' +
          '<p>同じ「官邸」という名でも、事件の舞台と現在の建物は時代が異なる。永田町の政治拠点に刻まれた襲撃の記録をたどると、官邸が単なる建物ではなく、政治の中枢であることが見えてくる。</p>'
      }
    },

    {
      id: 'seed-lost-in-translation--shibuya-scramble-crossing',
      createdAt: '2026-12-21T18:31:30.704Z',
      updatedAt: '2026-12-21T18:31:30.704Z',
      a: W.xLit,
      b: W.gShibuyaScrambleCrossing,
      context: {
        routeName: '雨の交差点',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ゲリラ撮影',
        score: [3, 4, 4, 4],
        headline: '雨が降り、\n交差点が映画に。',
        slug: 'lost-in-translation--shibuya-scramble-crossing',
        relation: 'ソフィア・コッポラ『ロスト・イン・トランスレーション』 ── ゲリラ撮影 ── 渋谷スクランブル交差点',
        leftStation: 'ロスト・イン・トランスレーション',
        rightStation: '渋谷スクランブル交差点',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>『ロスト・イン・トランスレーション』でシャーロットが傘を差して渡る渋谷の交差点は、別の場面の準備中に降り出した雨をきっかけに撮られた。</strong></p>' +
          '<p>2003年公開の映画は、東京の街を登場人物の孤独や出会いの背景に置いた。渋谷駅前の交差点もその一つで、撮影は少人数で短時間に行うゲリラ方式だったと映画解説サイトCINEMOREは記している。</p>' +
          '<p>2026年、ソフィア・コッポラ監督はガーディアンのインタビューで、交差点を見下ろす映像は近くのスターバックスから撮ったと振り返った。交差点を映画の「舞台」として映しただけでなく、その眺めを得るための撮影の工夫まで、場所と作品を結ぶ具体的な記録として残っている。</p>'
      }
    },

    {
      id: 'seed-saigo-takamori--kabayama-sukenori',
      createdAt: '2026-12-21T18:55:35.632Z',
      updatedAt: '2026-12-21T18:55:35.632Z',
      a: W.gSaigoTakamori,
      b: W.gKabayamaSukenori,
      context: {
        routeName: '温泉の聞き書き',
        label: 'CONTEXT',
        kind: '事実',
        hub: '樺山資紀文書',
        score: [4, 4, 4, 4],
        headline: '温泉の記憶を、\n樺山が書き留めた。',
        slug: 'saigo-takamori--kabayama-sukenori',
        relation: '西郷隆盛 ── 樺山資紀文書 ── 樺山資紀',
        leftStation: '西郷隆盛',
        rightStation: '樺山資紀',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1874年、鰻温泉に約一か月滞在した西郷隆盛の記憶は、1907年に樺山資紀の聞き書きとして残された。</strong></p>' +
          '<p>西郷は鰻温泉の福村市左衛門宅に滞在し、温泉に入り、昼は猟に出たという。指宿市の文化財マップによれば、樺山は1907年に指宿温泉を訪れた際、福村の妻と長男の依頼を受け、西郷の滞在の経緯を聞き書きした。</p>' +
          '<p>その記録は「樺山資紀文書」と呼ばれ、西郷の滞在中の暮らしや、江藤新平が訪ねた際の状況を伝える。1891年12月22日、樺山は海軍大臣として帝国議会で、のちに「蛮勇演説」と呼ばれる発言をした。議会の速記録に残る公の演説と、鰻温泉で人づてに集めた西郷の記録。樺山の名は、異なる二つの記録の場に刻まれている。</p>'
      }
    },

    {
      id: 'seed-goethe-faust--hector-berlioz',
      createdAt: '2026-12-21T19:20:00.737Z',
      updatedAt: '2026-12-21T19:20:00.737Z',
      a: W.gGoetheFaust,
      b: W.gHectorBerlioz,
      context: {
        routeName: 'ファウストの響き',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ファウスト』の音楽化',
        score: [3, 4, 4, 5],
        headline: '戯曲から生まれた\n八つの音の情景',
        slug: 'goethe-faust--hector-berlioz',
        relation: '『ファウスト』 ── 『ファウスト』の音楽化 ── エクトル・ベルリオーズ',
        leftStation: '『ファウスト』',
        rightStation: 'ベルリオーズ',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>ゲーテの『ファウスト』を読んだベルリオーズは、1829年に八つの場面を歌と音楽に移し、のちにその素材を『ファウストの劫罰』へ育てた。</strong></p>' +
          '<p>ベルリオーズが出会ったのは、ジェラール・ド・ネルヴァルによるフランス語訳だった。若い作曲家はそこから『ファウストからの八つの情景』を作り、復活祭の歌やメフィストフェレスの歌など、物語の断片を声と管弦楽に託した。</p>' +
          '<p>この初期作は一度退けられたが、音楽の種は消えなかった。1846年、ベルリオーズは八つの情景を広げ、独唱、合唱、管弦楽による『ファウストの劫罰』として発表する。書物の場面が、合唱のうねりや歌の輪郭をまとい、別の大きさの物語として響き直したのである。</p>'
      }
    },

    {
      id: 'seed-akira-kurosawa--wes-anderson',
      createdAt: '2026-12-21T19:46:14.755Z',
      updatedAt: '2026-12-21T19:46:14.755Z',
      a: W.gAkiraKurosawa,
      b: W.gWesAnderson,
      context: {
        routeName: '海を越えた師',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『犬ヶ島』への影響',
        score: [4, 3, 4, 4],
        headline: '東京の巨匠が、\n海の向こうの犬島へ。',
        slug: 'akira-kurosawa--wes-anderson',
        relation: '黒澤明 ── 『犬ヶ島』への影響 ── ウェス・アンダーソン',
        leftStation: '黒澤明',
        rightStation: 'ウェス・アンダーソン',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>2018年の『犬ヶ島』で、ウェス・アンダーソンは黒澤明を「この作品の師」と呼び、映画づくりの大きな手本にした。</strong></p>' +
          '<p>ベルリン国際映画祭でのインタビューで、アンダーソンは黒澤の映画を1940年代から80年代まで見てきたと語った。黒澤が俳優たちと繰り返し仕事をし、静けさのある作品から英雄的な作品まで幅広く撮ったことに惹かれたという。</p>' +
          '<p>影響は尊敬の表明にとどまらない。アンダーソンは、共同で物語を作る黒澤の仕事ぶりに学び、自分も同じように協働していると思うと話した。『犬ヶ島』では、黒澤が実写で撮る場面を想像したとも述べている。東京の映画人が築いた制作の姿勢は、海を越え、ストップモーションの日本を描く米国映画監督の現場に届いた。</p>'
      }
    },

    {
      id: 'seed-laurens-van-der-post--alfred-hitchcock',
      createdAt: '2026-12-21T20:11:37.577Z',
      updatedAt: '2026-12-21T20:11:37.577Z',
      a: W.gLaurensVanDerPost,
      b: W.gAlfredHitchcock,
      context: {
        routeName: '幻の映画化',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『フラミンゴの羽根』',
        score: [4, 3, 4, 3],
        headline: '南アフリカへ向かった\nヒッチコックの企画',
        slug: 'laurens-van-der-post--alfred-hitchcock',
        relation: 'ローレンス・ヴァン・デル・ポスト ── 『フラミンゴの羽根』 ── アルフレッド・ヒッチコック',
        leftStation: 'ヴァン・デル・ポスト',
        rightStation: 'ヒッチコック',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>ヒッチコックは1950年代半ば、ヴァン・デル・ポストの小説『フラミンゴの羽根』を映画化しようとし、南アフリカまで撮影地を調べに行った。</strong></p>' +
          '<p>パラマウントは1955年、同作の映画化権を取得したと業界紙『Boxoffice』が報じている。アフリカを舞台にした小説は、冒険譚としてヒッチコックの関心を引いたが、現地視察の後、撮影の実現性や企画への関心をめぐる問題から計画は進まなかった。</p>' +
          '<p>ダラム大学図書館のヴァン・デル・ポスト文書目録には、この小説に基づく映画制作関係の契約書や書簡などが記録され、作品は製作されなかったとある。残ったのは完成した映画ではなく、原作と映画監督が一時交差した記録、そして映画にならなかった企画の痕跡である。</p>'
      }
    },

    {
      id: 'seed-tokyo-story-1953--ozu-yasujiro',
      createdAt: '2026-12-21T20:36:58.949Z',
      updatedAt: '2026-12-21T20:36:58.949Z',
      a: W.gTokyoStory1953,
      b: W.gOzuYasujiro,
      context: {
        routeName: '監督と代表作',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '脚本・監督',
        score: [1, 5, 3, 5],
        headline: '監督席だけではない\n脚本も手がける小津',
        slug: 'tokyo-story-1953--ozu-yasujiro',
        relation: '小津安二郎『東京物語』 ── 脚本・監督 ── 小津安二郎',
        leftStation: '東京物語',
        rightStation: '小津安二郎',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>小津安二郎は『東京物語』の監督であり、野田高梧とともに脚本も手がけた。</strong></p>' +
          '<p>1953年公開のこの映画では、小津の名前が監督欄と脚本欄の両方に記されている。国立映画アーカイブの所蔵記録にも、監督として、また脚本家として小津の名が残る。</p>' +
          '<p>監督と脚本を兼ねたことは、画面を組み立てる仕事と物語を書く仕事が、一人の作り手の中で交わったことを示す。ただし脚本は野田高梧との共同名義であり、『東京物語』の作者を小津一人に還元することはできない。</p>'
      }
    },

    {
      id: 'seed-instant-ramen--asama-sanso-incident',
      createdAt: '2026-12-21T21:02:20.655Z',
      updatedAt: '2026-12-21T21:02:20.655Z',
      a: W.gInstantRamen,
      b: W.gAsamaSansoIncident,
      context: {
        routeName: '山荘の湯気',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'カップヌードルのテレビ中継',
        score: [4, 3, 5, 2],
        headline: '山荘を包む寒さに\nカップの湯気が映った',
        slug: 'instant-ramen--asama-sanso-incident',
        relation: 'インスタントラーメン ── カップヌードルのテレビ中継 ── あさま山荘事件',
        leftStation: 'インスタントラーメン',
        rightStation: 'あさま山荘事件',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>1972年のあさま山荘事件で、包囲する警察官に配られたカップヌードルを食べる姿がテレビに映り、商品はその後よく売れるようになった。</strong></p>' +
          '<p>長野県軽井沢町の山荘を包囲する機動隊員たち。日清食品の社史は、非常用食料としてカップヌードルが配られ、食べる様子が中継で繰り返し映ったと記す。カップの湯気は、事件のニュース映像に入り込んだ。</p>' +
          '<p>事件当時、カップヌードルは発売から半年ほど。事件を機に売れ行きが伸びたという記録は、即席麺が食卓の外、現場の食事として見られた瞬間でもある。軽井沢の山荘から茶の間へ、商品名が届いた道筋がここにある。</p>'
      }
    },

    {
      id: 'seed-library-of-babel--umberto-eco',
      createdAt: '2026-12-21T21:27:51.446Z',
      updatedAt: '2026-12-21T21:27:51.446Z',
      a: W.gLibraryOfBabel,
      b: W.gUmbertoEco,
      context: {
        routeName: '図書館の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『薔薇の名前』の図書館',
        score: [4, 3, 5, 5],
        headline: '架空の図書館が、\n修道院の迷宮へ。',
        slug: 'library-of-babel--umberto-eco',
        relation: '『バベルの図書館』 ── 『薔薇の名前』の図書館 ── ウンベルト・エーコ',
        leftStation: 'バベルの図書館',
        rightStation: 'ウンベルト・エーコ',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>エーコは『薔薇の名前』の図書館を構想する際、ボルヘスの「バベルの図書館」を念頭に置いていたと自ら記している。</strong></p>' +
          '<p>エーコによれば、1976年に百科事典の「コード」項目でバベルの図書館を論じ、二年後に『薔薇の名前』を書き始めた。修道院の図書館の着想は自然に浮かび、盲目の司書ホルヘ・ダ・ブルゴスという人物もそこから生まれたという。</p>' +
          '<p>ボルヘスの物語では、無数の書物を収める図書館が宇宙そのものとして語られる。エーコはその像を中世の修道院に移し、迷宮の図書館として小説の中心に据えた。架空の蔵書空間が、別の作家の物語では読者が歩き回る建築へと姿を変えたのである。</p>'
      }
    },

    {
      id: 'seed-noda-kogo--ozu-yasujiro',
      createdAt: '2026-12-21T21:52:25.465Z',
      updatedAt: '2026-12-21T21:52:25.465Z',
      a: W.gNodaKogo,
      b: W.gOzuYasujiro,
      context: {
        routeName: '脚本の相棒',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『懺悔の刃』',
        score: [4, 3, 4, 5],
        headline: '最初の一本から、\n二人の脚本が始まる。',
        slug: 'noda-kogo--ozu-yasujiro',
        relation: '野田高梧 ── 『懺悔の刃』 ── 小津安二郎',
        leftStation: '野田高梧',
        rightStation: '小津安二郎',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>1927年、野田高梧は小津安二郎の監督第一作『懺悔の刃』の脚本を担当した。二人の協働は、後年の『東京物語』より二十六年早く始まっている。</strong></p>' +
          '<p>同年10月14日に公開されたこの無声映画は、野田の脚本作品一覧にも小津の監督第一作として記録されている。函館市文化・スポーツ振興財団の人物紹介は、二人がその後も組み、サイレント期に12本、戦後の『晩春』から『秋刀魚の味』まで13本を手がけたとする。</p>' +
          '<p>協働は一本の代表作に限られない。蓼科高原映画祭の作品紹介でも、1960年の『秋日和』、1961年の『小早川家の秋』、1962年の『秋刀魚の味』で、野田と小津がともに脚本に名を連ねる。最初の接点から晩年の作品まで、二人は脚本を共同で積み重ねた。</p>'
      }
    },

    {
      id: 'seed-yakusho-koji--cannes-film-festival',
      createdAt: '2026-12-21T22:18:11.136Z',
      updatedAt: '2026-12-21T22:18:11.136Z',
      a: W.lYakusho,
      b: W.gCannesFilmFestival,
      context: {
        routeName: 'カンヌ受賞歴',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『PERFECT DAYS』男優賞',
        score: [3, 4, 5, 4],
        headline: '清掃員の役で、\nカンヌの主演男優賞。',
        slug: 'yakusho-koji--cannes-film-festival',
        relation: '役所広司 ── 『PERFECT DAYS』男優賞 ── カンヌ国際映画祭',
        leftStation: '役所広司',
        rightStation: 'カンヌ',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>2023年、役所広司はヴィム・ヴェンダース監督作『PERFECT DAYS』で、カンヌ国際映画祭の男優賞を受賞した。</strong></p>' +
          '<p>映画祭公式サイトの受賞記録には、作品名と役所の名が並ぶ。役所が演じたのは、東京で公衆トイレを清掃する平山だ。映画祭が称えたのは、スターの肩書きではなく、この日々を生きる人物の演技だった。</p>' +
          '<p>役所とカンヌの縁は、この一作だけではない。青山真治監督の『EUREKA』にも出演し、同作は2000年のカンヌで国際批評家連盟賞とエキュメニカル審査員賞を受けた。四半世紀近くを隔てた二作が、役所の演技をカンヌの異なる賞の記録に刻んでいる。</p>'
      }
    },

    {
      id: 'seed-ekoin--ni-niroku-jiken',
      createdAt: '2026-12-21T22:43:57.451Z',
      updatedAt: '2026-12-21T22:43:57.451Z',
      a: W.gEkoin,
      b: W.gNiNirokuJiken,
      context: {
        routeName: '墓所の選択',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '磯部浅一',
        score: [4, 3, 4, 2],
        headline: '事件の首謀者は\n回向院に眠る',
        slug: 'ekoin--ni-niroku-jiken',
        relation: '回向院 ── 磯部浅一 ── 二・二六事件',
        leftStation: '回向院',
        rightStation: '二・二六事件',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>二・二六事件の首謀者の一人、磯部浅一は、処刑後に回向院へ葬られた。事件と寺を結ぶのは、磯部の墓である。</strong></p>' +
          '<p>1936年2月、陸軍の青年将校らが東京で反乱を起こした。事件後に処刑された磯部は、1937年8月19日に刑を執行され、回向院内に墓所があると記録されている。</p>' +
          '<p>他の処刑者の遺体は郷里に引き取られた一方、磯部は本人の遺志で回向院に葬られたとされる。事件をたどると、政治・軍事の記録だけでなく、その後どこに葬られたかという選択にも行き着く。</p>'
      }
    },

    {
      id: 'seed-vincent-van-gogh--george-eliot',
      createdAt: '2026-12-21T23:08:13.296Z',
      updatedAt: '2026-12-21T23:08:13.296Z',
      a: W.lVangogh,
      b: W.gGeorgeEliot,
      context: {
        routeName: '本から伝道へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『牧師館物語』『アダム・ビード』',
        score: [4, 4, 4, 3],
        headline: '小説が灯した、\n伝道師への志。',
        slug: 'vincent-van-gogh--george-eliot',
        relation: 'フィンセント・ファン・ゴッホ ── 『牧師館物語』『アダム・ビード』 ── ジョージ・エリオット',
        leftStation: 'ゴッホ',
        rightStation: 'エリオット',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>1876年、ジョージ・エリオットの小説を読んだことが、ゴッホの伝道師になりたいという希望に火を付けた。</strong></p>' +
          '<p>ゴッホはイギリスで教師として働いたのち、労働者や貧しい人々の間で働く伝道師を志し、少年たちに聖書を教えたり牧師を手伝ったりした。その時期に読んだのが、エリオットの『牧師館物語』と『アダム・ビード』だったとされる。</p>' +
          '<p>1877年1月21日付の弟テオ宛ての手紙には、父への贈り物として『牧師館物語』の翻訳版と『アダム・ビード』を贈ろうとする記述がある。エリオットは1880年12月22日に没した。作品を読んだ記録とその後の贈り物の話から、二人を結ぶのは、ゴッホの志が揺れていた時期に手元にあった小説である。</p>'
      }
    },

    {
      id: 'seed-las-vegas--elton-john',
      createdAt: '2026-12-21T23:32:42.489Z',
      updatedAt: '2026-12-21T23:32:42.489Z',
      a: W.gLasVegas,
      b: W.gEltonJohn,
      context: {
        routeName: '赤いピアノ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「レッド・ピアノ」公演',
        score: [3, 4, 4, 5],
        headline: '砂漠の街に、\n赤いピアノが鳴る。',
        slug: 'las-vegas--elton-john',
        relation: 'ラスベガス ── 「レッド・ピアノ」公演 ── エルトン・ジョン',
        leftStation: 'ラスベガス',
        rightStation: 'エルトン・ジョン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>エルトン・ジョンはラスベガスのシーザーズ・パレスで、2004年から「レッド・ピアノ」の定期公演を開いた。</strong></p>' +
          '<p>会場はホテル内のコロシアム。もとは3年間75公演の予定だったが、契約は延長され、2009年4月までに約240回を重ねた。ピアノの音を軸に、ステージの映像や照明も組み合わせたショーだった。</p>' +
          '<p>ラスベガスでは、街のホテルが大きな舞台となり、歌手が同じ場所で公演を続ける。エルトンの赤いピアノも、その街の夜に何度も戻ってくる音になった。公式サイトによれば、約100万人がこの公演を見届けたという。</p>'
      }
    },

    {
      id: 'seed-peter-falk--masakazu-tamura',
      createdAt: '2026-12-21T23:59:39.335Z',
      updatedAt: '2026-12-21T23:59:39.335Z',
      a: W.falk,
      b: W.gMasakazuTamura,
      context: {
        routeName: 'ニューヨークの偶然',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ホテルのクラブ',
        score: [5, 5, 4, 5],
        headline: 'マンハッタンの一室で\nコロンボと古畑が並んだ',
        slug: 'peter-falk--masakazu-tamura',
        relation: 'ピーター・フォーク ── ホテルのクラブ ── 田村正和',
        leftStation: 'ピーター・フォーク',
        rightStation: '田村正和',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>2000年代のニューヨーク、ホテルの宿泊客専用クラブで、ピーター・フォークと田村正和は偶然、同じ空間に居合わせた。</strong></p>' +
          '<p>田村がフジテレビのインタビューで語ったところでは、『新ニューヨーク恋物語』の撮影で滞在中、妻とホテルのクラブに座っていた。妻の目配せで振り返ると、斜め後ろにフォークがいたという。</p>' +
          '<p>田村は「古畑」と「刑事コロンボ」が並んだ光景に笑い、部屋に戻ってからも可笑しさと感激を覚えたと話した。倒叙ミステリーの先輩を演じた俳優と、その日本版を思わせる刑事を演じた俳優が、広いニューヨークのホテルで隣り合わせになる。作品の系譜が、ふと現実の一室に重なった出来事である。</p>'
      }
    },

    {
      id: 'seed-lohengrin--franz-liszt',
      createdAt: '2026-12-22T00:50:05.351Z',
      updatedAt: '2026-12-22T00:50:05.351Z',
      a: W.gLohengrin,
      b: W.gFranzLiszt,
      context: {
        routeName: '初演を導く手',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ヴァイマル初演',
        score: [4, 3, 4, 4],
        headline: '亡命中の作曲家を\n舞台へ導いたリスト',
        slug: 'lohengrin--franz-liszt',
        relation: '『ローエングリン』 ── ヴァイマル初演 ── フランツ・リスト',
        leftStation: 'ローエングリン',
        rightStation: 'フランツ・リスト',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>上演の機会を失っていた『ローエングリン』を、ヴァイマルで初演へ導いたのは、当時宮廷楽長だったフランツ・リストである。</strong></p>' +
          '<p>ワーグナーは1848年の革命とドレスデンの騒乱を経て、1849年に同地を離れた。予定されていたドレスデンでの上演は立ち消えとなり、翌1850年8月28日、リストの働きかけによってヴァイマルで世界初演が実現した。</p>' +
          '<p>ここでリストは、ワーグナー作品を自分の鍵盤に移す編曲者にとどまらない。舞台にかける場を整え、作品が聴衆と出会う道を開いたのである。後年、リスト自身も『タンホイザーとローエングリンからの2つの小品』に『ローエングリン』のピアノ編曲を収めた。</p>'
      }
    },

    {
      id: 'seed-thames-river--naruhito',
      createdAt: '2026-12-22T01:15:25.378Z',
      updatedAt: '2026-12-22T01:15:25.378Z',
      a: W.gThamesRiver,
      b: W.gNaruhito,
      context: {
        routeName: '川と水運史',
        label: 'CONTEXT',
        kind: '事実',
        hub: '18世紀のテムズ川水運研究',
        score: [3, 4, 4, 5],
        headline: '川を調べた皇太子、\n水運史を語る天皇。',
        slug: 'thames-river--naruhito',
        relation: 'テムズ川 ── 18世紀の水運史研究 ── 徳仁',
        leftStation: 'テムズ川',
        rightStation: '徳仁',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>徳仁はオックスフォード留学中、18世紀のテムズ川で船がどう行き交い、何を運んだかを研究した。</strong></p>' +
          '<p>川沿いの町を歩くと、橋や水門が流れを人の暮らしへつなぎ直してきたことに気づく。徳仁が調べたのは、まさにその水路の使われ方だった。1983年からオックスフォード大学で学び、上流テムズの航行と交通をテーマにした論文をまとめたと、学んだマートン・カレッジが記している。</p>' +
          '<p>2006年の世界水フォーラム講演では、18世紀のテムズ水路と運河が産業革命やロンドンの拡大に寄与したこと、水門や運ばれた品物、船の往来を調べたと本人が振り返った。話は日本へ戻り、江戸の水運へ続く。川の研究は、土地の成り立ちと物流の記録を読む仕事でもあった。</p>'
      }
    },

    {
      id: 'seed-kremlin--catherine-ii',
      createdAt: '2026-12-22T02:05:51.436Z',
      updatedAt: '2026-12-22T02:05:51.436Z',
      a: W.gKremlin,
      b: W.gCatherineIi,
      context: {
        routeName: '戴冠の舞台',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ウスペンスキー大聖堂での戴冠',
        score: [3, 4, 4, 5],
        headline: 'モスクワの聖堂で\n女帝の冠を戴く',
        slug: 'kremlin--catherine-ii',
        relation: 'クレムリン ── ウスペンスキー大聖堂での戴冠 ── エカチェリーナ2世',
        leftStation: 'クレムリン',
        rightStation: 'エカチェリーナ2世',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>1762年、エカチェリーナ2世はモスクワのクレムリン内にあるウスペンスキー大聖堂で戴冠した。</strong></p>' +
          '<p>彼女が皇帝の地位を得たのは、夫ピョートル3世の退位後である。戴冠式は1762年9月、当時のロシア暦で22日に行われた。即位の宣言だけでなく、古くから君主の戴冠が営まれてきた大聖堂で儀礼を行うことが、新たな統治者の地位を公に示した。</p>' +
          '<p>モスクワ・クレムリン博物館によれば、ウスペンスキー大聖堂はロシアの大公やツァーリ、皇帝の戴冠の場だった。博物館所蔵資料の論考には、エカチェリーナ2世の戴冠時の聖油塗布を描いた版画も紹介されている。城壁と宮殿だけでなく、その内側の聖堂が王権を承認する儀礼の舞台となったのである。</p>'
      }
    },

    {
      id: 'seed-richard-wagner--friedrich-nietzsche',
      createdAt: '2026-12-22T02:57:48.486Z',
      updatedAt: '2026-12-22T02:57:48.486Z',
      a: W.gRichardWagner,
      b: W.gFriedrichNietzsche,
      context: {
        routeName: '師弟のゆくえ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1868年の対面と親交',
        score: [3, 5, 4, 5],
        headline: '熱烈な支持者は、\nやがて批判者へ。',
        slug: 'richard-wagner--friedrich-nietzsche',
        relation: 'リヒャルト・ワーグナー ── 1868年の対面と親交 ── フリードリヒ・ニーチェ',
        leftStation: 'ワーグナー',
        rightStation: 'ニーチェ',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>ニーチェは1868年、ライプツィヒでワーグナーと初めて対面し、熱心な支持者から後年の批判者へと移っていった。</strong></p>' +
          '<p>音楽に強い関心を持っていたニーチェは、ワーグナーの芸術を支持し、バーゼルへ移った後もスイスのトリプシェンにあるワーグナーの邸宅をたびたび訪ねた。1872年の著作『悲劇の誕生』では、ワーグナーを好意的に論じている。</p>' +
          '<p>転機の一つは1876年のバイロイト音楽祭だった。ニーチェはワーグナーとの隔たりを感じ、その後、1878年の『人間的な、あまりにも人間的な』を機に公然と批判を始めた。最初の対面から決別まで、二人の関係は約十年で大きく姿を変えた。</p>'
      }
    },

    {
      id: 'seed-showa-emperor--go-mizunoo-emperor',
      createdAt: '2026-12-22T03:21:39.919Z',
      updatedAt: '2026-12-22T03:21:39.919Z',
      a: W.gShowaEmperor,
      b: W.gGoMizunooEmperor,
      context: {
        routeName: '長寿の記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: '歴代天皇の長寿記録',
        score: [4, 3, 4, 4],
        headline: '最長寿の記録で\n並んだ二人の天皇',
        slug: 'showa-emperor--go-mizunoo-emperor',
        relation: '昭和天皇 ── 歴代天皇の長寿記録 ── 後水尾天皇',
        leftStation: '昭和天皇',
        rightStation: '後水尾天皇',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1985年7月12日、昭和天皇は、記録の確かな歴代天皇の長寿で後水尾天皇に並んだ。</strong></p>' +
          '<p>昭和天皇は翌13日に最長寿となる日数を迎えたが、本人の意向で長寿を祝う行事は行われなかった。『昭和天皇実録』の記述によれば、その日の昼食には侍従らから鰻重が献上され、天皇と皇后が一同と食事をともにした。</p>' +
          '<p>長寿記録の相手となった後水尾天皇は1596年生まれの第108代天皇である。1629年12月22日、紫衣事件などをめぐる幕府との緊張のなか、明正天皇に譲位した。年を隔てた二人を結ぶのは、記録に残る日数と、その記録が動いた日付である。</p>'
      }
    },

    {
      id: 'seed-christopher-nolan--hans-zimmer',
      createdAt: '2026-12-22T03:47:14.299Z',
      updatedAt: '2026-12-22T03:47:14.299Z',
      a: W.nolan,
      b: W.gHansZimmer,
      context: {
        routeName: '音と映像の境界',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ダンケルク』の音楽',
        score: [3, 4, 5, 5],
        headline: '時計の刻みを、\n波と足音に溶かす。',
        slug: 'christopher-nolan--hans-zimmer',
        relation: 'クリストファー・ノーラン ── 『ダンケルク』の音楽 ── ハンス・ジマー',
        leftStation: 'ノーラン',
        rightStation: 'ジマー',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>『ダンケルク』でノーランは、音楽と現実の音を結び、ジマーのチームは「終わりなく上がり続ける」音の仕組みで全編のスコアを作った。</strong></p>' +
          '<p>ノーランは脚本の段階から、音響効果と音楽を結びつけたいと考えていたという。カンヌ国際映画祭のインタビューでは、船のエンジンや走る兵士の音に、途切れず進む時計のような響きが重なり、緊張を生んだと説明している。</p>' +
          '<p>この音楽の作り方は、二人の仕事の距離も映している。ジマーは、譜面が映像に寄り添うだけでなく、音と画がひとつの体験になることをノーランと目指してきたと語った。画面の外で鳴る刻みが、波音や足音に混ざり、映画の時間そのものを押し進める。</p>'
      }
    },

    {
      id: 'seed-eiji-tsuburaya--godzilla-raids-again',
      createdAt: '2026-12-22T04:37:28.078Z',
      updatedAt: '2026-12-22T04:37:28.078Z',
      a: W.gEijiTsuburaya,
      b: W.gGodzillaRaidsAgain,
      context: {
        routeName: '肩書の誕生',
        label: 'CONTEXT',
        kind: '事実',
        hub: '特技監督の初クレジット',
        score: [4, 3, 4, 4],
        headline: '続編で変わった\n円谷の肩書',
        slug: 'eiji-tsuburaya--godzilla-raids-again',
        relation: '円谷英二 ── 特技監督の初クレジット ── 『ゴジラの逆襲』',
        leftStation: '円谷英二',
        rightStation: 'ゴジラの逆襲',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>『ゴジラの逆襲』は、円谷英二に「特技監督」の肩書が初めて冠された作品である。</strong></p>' +
          '<p>前作『ゴジラ』では、円谷の担当は「特殊技術」と記されていた。続編で肩書が変わったことは、怪獣映画の制作を支えた特撮の仕事が、作品の監督職として名指された節目でもある。</p>' +
          '<p>須賀川市は、この作品で円谷が日本映画界初の「特技監督」という名称を冠したと紹介している。映画そのものは小田基義が監督し、東宝の公式作品情報も円谷を特技監督として記載する。特撮の技術を担ってきた人に、続編で職名がついたのである。</p>'
      }
    },

    {
      id: 'seed-interstellar--hans-zimmer',
      createdAt: '2026-12-22T05:02:31.248Z',
      updatedAt: '2026-12-22T05:02:31.248Z',
      a: W.interstellar,
      b: W.gHansZimmer,
      context: {
        routeName: '手紙から生まれた音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '脚本前の一日と手紙',
        score: [3, 4, 4, 5],
        headline: '宇宙の前に届いた\n物語の心と音',
        slug: 'interstellar--hans-zimmer',
        relation: 'クリストファー・ノーラン『インターステラー』 ── 脚本前の一日と手紙 ── ハンス・ジマー',
        leftStation: 'インターステラー',
        rightStation: 'ハンス・ジマー',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>ノーランは脚本を書く前、物語の感情的な核を記した手紙をジマーに渡し、その日のうちに返ってきた音楽を『インターステラー』のスコアの土台にした。</strong></p>' +
          '<p>BAFTAのインタビューでノーランは、ジマーにジャンルや宇宙のイメージを伝えず、「物語の背後にある寓話」と感情の話だけを手紙にしたと語る。ジマーには一日だけ与え、そこで書いたものを聴かせてもらう約束だった。</p>' +
          '<p>その一日の成果をノーランは、映画のほぼ全体に通じるスコアのようだったと振り返る。彼はその音楽を脚本執筆中に繰り返し聴き、後からSF映画だと明かした。映画の公式クレジットはジマーを音楽担当とし、サウンドトラックのクレジットにはノーランもプロデューサーとして並ぶ。</p>'
      }
    },

    {
      id: 'seed-kamakura--ota-dokan',
      createdAt: '2026-12-22T05:27:52.184Z',
      updatedAt: '2026-12-22T05:27:52.184Z',
      a: W.gKamakura,
      b: W.gOtaDokan,
      context: {
        routeName: '英勝寺の屋敷跡',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '英勝寺',
        score: [3, 4, 3, 4],
        headline: '鎌倉の尼寺に、\n道灌の屋敷跡。',
        slug: 'kamakura--ota-dokan',
        relation: '鎌倉 ── 英勝寺 ── 太田道灌',
        leftStation: '鎌倉',
        rightStation: '太田道灌',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>鎌倉の英勝寺は、太田道灌が住んだ屋敷跡に建てられたと伝わる尼寺である。</strong></p>' +
          '<p>英勝寺の境内に入る前、扇ガ谷の道を歩けば、寺の土地が道灌の名と結びついてきたことが見えてくる。日本遺産ポータルは、鎌倉市観光課の文責で、徳川家康の側室お勝の方が道灌の屋敷跡に寺を建立させたと紹介している。</p>' +
          '<p>道灌は扇谷上杉氏に仕え、江戸城を築いた武将として知られる。鎌倉の史跡碑にも、扇谷上杉家の屋敷と道灌の名が刻まれている。江戸の築城者を、鎌倉では寺の敷地と屋敷跡の伝承からたどれる。</p>'
      }
    },

    {
      id: 'seed-der-zauberberg--sigmund-freud',
      createdAt: '2026-12-22T11:57:10.703Z',
      updatedAt: '2026-12-22T11:57:10.703Z',
      a: W.lZauberberg,
      b: W.gSigmundFreud,
      context: {
        routeName: '診察室の山道',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'エドヒン・クロコフスキー',
        score: [4, 4, 4, 5],
        headline: '山の医師に宿る\nフロイトの思考',
        slug: 'der-zauberberg--sigmund-freud',
        relation: 'トーマス・マン『魔の山』 ── エドヒン・クロコフスキー ── ジークムント・フロイト',
        leftStation: '『魔の山』',
        rightStation: 'フロイト',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>『魔の山』の精神科医クロコフスキーには、ジークムント・フロイトの考えが刻まれている。1924年の小説は、精神分析が広がる時代の心の不合理な力を、療養所の診察室へ持ち込んだ。</strong></p>' +
          '<p>2022年、英国精神医学雑誌に載った論考は、クロコフスキーをフロイトらの思想を体現する人物と読む。彼は症状を愛の力の隠れた現れとみなし、無意識に光を当てようとする。マンは当時の先端的な精神医学を小説に取り込みながら、その医師を神秘主義へ傾く姿として描き、距離も置いた。</p>' +
          '<p>このつながりは、作中人物を通じて現実の思想家が小説へ入る「一つ先」の関係である。フロイト本人とマンの交流は後年に始まるが、クロコフスキーの診療には、無意識を探る精神分析の時代が先に映っていた。</p>'
      }
    },

    {
      id: 'seed-non--risa-wataya',
      createdAt: '2026-12-22T12:50:18.865Z',
      updatedAt: '2026-12-22T12:50:18.865Z',
      a: W.gNon,
      b: W.gRisaWataya,
      context: {
        routeName: '原作と主演',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『私をくいとめて』',
        score: [3, 4, 4, 3],
        headline: '小説から映画へ\n原作と主演が交わる',
        slug: 'non--risa-wataya',
        relation: 'のん ── 映画『私をくいとめて』 ── 綿矢りさ',
        leftStation: 'のん',
        rightStation: '綿矢りさ',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>綿矢りさの小説『私をくいとめて』は、のんが主演する同名映画になった。</strong></p>' +
          '<p>映画公式サイトは、綿矢りさを原作、のんを出演者として記し、監督・脚本を大九明子が務めたと紹介している。映画は2020年12月18日公開で、原作の作者と主演俳優が一本の作品を通じてつながる。</p>' +
          '<p>作品の中心にいるのは、脳内の相談役「A」と暮らす31歳の黒田みつ子だ。のんは、ひとりの生活を楽しみながら年下の営業マンに恋をするみつ子を演じた。小説の内面の声を、映画では俳優の身体と声が担う形になった。</p>'
      }
    },

    {
      id: 'seed-jonathan-demme--roger-corman',
      createdAt: '2026-12-22T13:14:06.891Z',
      updatedAt: '2026-12-22T13:14:06.891Z',
      a: W.demme,
      b: W.gRogerCorman,
      context: {
        routeName: '監督への扉',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『Caged Heat』',
        score: [3, 4, 5, 4],
        headline: '2月22日の誕生日から\nコーマンの現場へ',
        slug: 'jonathan-demme--roger-corman',
        relation: 'ジョナサン・デミ ── 『Caged Heat』 ── ロジャー・コーマン',
        leftStation: 'ジョナサン・デミ',
        rightStation: 'ロジャー・コーマン',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>2月22日生まれのジョナサン・デミは、ロジャー・コーマンの会社で宣伝を担当したのち、1974年に監督デビュー作『Caged Heat』を撮った。</strong></p>' +
          '<p>デミがコーマンと出会ったきっかけは、コーマン監督作『Von Richthofen and Brown』（1971）の宣伝だった。コーマンはデミに脚本執筆の機会を与え、バイカー映画『Angels Hard as They Come』（1971）で共同執筆へと進ませた。</p>' +
          '<p>次にデミが望んだのは監督の機会だった。コーマンは女性刑務所映画を書くよう求め、その企画が『Caged Heat』になった。コーマンの会社ニュー・ワールド・ピクチャーズが製作したこの一本は、雇用主と新人監督の関係を、デミ自身の初監督作という形に刻んでいる。</p>'
      }
    },

    {
      id: 'seed-rite-of-spring--coco-chanel',
      createdAt: '2026-12-22T13:39:09.063Z',
      updatedAt: '2026-12-22T13:39:09.063Z',
      a: W.gRiteOfSpring,
      b: W.gCocoChanel,
      context: {
        routeName: '再演を支えた音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1920年の再演資金',
        score: [4, 3, 4, 3],
        headline: '音を鳴らすため、\nシャネルが支えた。',
        slug: 'rite-of-spring--coco-chanel',
        relation: '『春の祭典』 ── 1920年の再演資金 ── ココ・シャネル',
        leftStation: '春の祭典',
        rightStation: 'ココ・シャネル',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1920年、ココ・シャネルはディアギレフに資金を提供し、『春の祭典』の再演を支えた。</strong></p>' +
          '<p>初演は1913年。ストラヴィンスキーの大編成の音楽とニジンスキーの振付で幕を開けたバレエは、七年後に再び舞台へ向かう。その再演を可能にしたのが、服飾デザイナーのシャネルによる資金援助だった。</p>' +
          '<p>シャネルは匿名を条件にしたと、自身の回想を引く研究論文は記す。金額は資料によって異なり、同論文は30万フランとする一方、別の研究書を紹介する資料には20万フランという記録もある。確かなのは、彼女の支援が作品の再演に結びついたことだ。舞台裏の資金が、打楽器のうねりをもう一度客席へ届けたのである。</p>'
      }
    },

    {
      id: 'seed-niji-iro-no-trotsky--lev-trotsky',
      createdAt: '2026-12-22T14:04:46.669Z',
      updatedAt: '2026-12-22T14:04:46.669Z',
      a: W.trotsky,
      b: W.gLevTrotsky,
      context: {
        routeName: '満州招聘計画',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'トロツキー計画',
        score: [4, 3, 4, 4],
        headline: '満州へ招く計画は、\n亡命者の現実を借りた。',
        slug: 'niji-iro-no-trotsky--lev-trotsky',
        relation: '安彦良和『虹色のトロツキー』 ── トロツキー計画 ── レフ・トロツキー',
        leftStation: '虹色のトロツキー',
        rightStation: 'レフ・トロツキー',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1930年代後半、メキシコに亡命していたレフ・トロツキーを満州へ招く構想が、安彦良和『虹色のトロツキー』の筋を動かす。</strong></p>' +
          '<p>満州国とメキシコは、地図の上では遠い。だが漫画の中では、建国大学の客員教授としてトロツキーを迎える計画が、石原莞爾の対ソ連策として掲げられ、辻少佐が実現に向けた特命を受ける。中央公論新社の紹介文も、その招請構想を物語の軸として記す。</p>' +
          '<p>史実のトロツキーは、トルコ、フランス、ノルウェーを経て1937年にメキシコへ移り、亡命生活を送った。漫画はその海の向こうの現実を満州の政治劇へ引き寄せる。実際に招請があったという記録ではなく、遠隔地の革命家をめぐる構想を物語に組み込んだ接続である。</p>'
      }
    },

    {
      id: 'seed-goethe-faust--charles-gounod',
      createdAt: '2026-12-22T14:28:48.272Z',
      updatedAt: '2026-12-22T14:28:48.272Z',
      a: W.gGoetheFaust,
      b: W.gCharlesGounod,
      context: {
        routeName: '戯曲からオペラ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '第1部をオペラ化',
        score: [3, 3, 5, 4],
        headline: '知の問いは舞台を降り、\n恋の物語が前へ出る。',
        slug: 'goethe-faust--charles-gounod',
        relation: '『ファウスト』 ── 第1部をオペラ化 ── シャルル・グノー',
        leftStation: 'ゲーテ『ファウスト』',
        rightStation: 'シャルル・グノー',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>グノーのオペラ『ファウスト』は、ゲーテの戯曲第1部をもとに、恋の物語を軸に組み立て直した作品である。</strong></p>' +
          '<p>台本を書いたジュール・バルビエとミシェル・カレは、カレの戯曲『ファウストとマルグリット』と、ジェラール・ド・ネルヴァルによるゲーテ作品の仏訳を介して素材を舞台へ移した。オペラは1859年3月、パリのテアトル・リリックで初演された。</p>' +
          '<p>ゲーテの原作が知や人間の欲望を広く問うのに対し、シュトゥットガルト州立歌劇場の解説は、グノー版ではファウストが恋を求める孤独な男として描かれ、ファウストとグレートヒェンの恋に焦点が当たると説明する。原作の人物と悪魔との取り引きは残りながら、舞台ではマルグリットをめぐる感情が前景に置かれた。</p>'
      }
    },

    {
      id: 'seed-the-wind-rises--inoue-shinichiro',
      createdAt: '2026-12-22T14:53:47.711Z',
      updatedAt: '2026-12-22T14:53:47.711Z',
      a: W.xKazetachinu,
      b: W.gInoueShinichiro,
      context: {
        routeName: '編集者の批評',
        label: 'CONTEXT',
        kind: '事実',
        hub: '井上伸一郎の映画評',
        score: [3, 3, 3, 4],
        headline: '青春と純愛の先に\n反戦を読んだ編集者',
        slug: 'the-wind-rises--inoue-shinichiro',
        relation: '宮崎駿『風立ちぬ』 ── 井上伸一郎の映画評 ── 井上伸一郎',
        leftStation: '風立ちぬ',
        rightStation: '井上伸一郎',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>編集者・井上伸一郎は、宮崎駿の『風立ちぬ』を青春映画、純愛映画、そして反戦映画として評した。</strong></p>' +
          '<p>この評は、映画紹介記事に転載された試写後の感想として残っている。井上は、劇中に反戦を明言する台詞がほとんどないことを添えながら、作品に反戦の読みを見いだした。</p>' +
          '<p>さらに、主人公を演じた庵野秀明とヒロイン役の瀧本美織の、抑制の効いた演技も作品に合っていたと記す。飛行機を設計する仕事への情熱と、恋人との時間をめぐる物語を、井上は青春と純愛、反戦という三つの面から捉えたのである。</p>'
      }
    },

    {
      id: 'seed-fujiko-f-fujio--keio-university-hospital',
      createdAt: '2026-12-22T15:18:38.686Z',
      updatedAt: '2026-12-22T15:18:38.686Z',
      a: W.vFujiko,
      b: W.gKeioUniversityHospital,
      context: {
        routeName: '信濃町の搬送先',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1996年の搬送と死去',
        score: [3, 3, 2, 2],
        headline: '机を離れた漫画家\n信濃町の病院へ',
        slug: 'fujiko-f-fujio--keio-university-hospital',
        relation: '藤子・F・不二雄 ── 1996年の搬送と死去 ── 慶應義塾大学病院',
        leftStation: '藤子・F・不二雄',
        rightStation: '慶應義塾大学病院',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>1996年9月、執筆中に倒れた藤子・F・不二雄は、慶應義塾大学病院へ運ばれ、同院で亡くなった。</strong></p>' +
          '<p>藤子・F・不二雄ミュージアムの年譜には、9月23日に62年の生涯を閉じたとある。1996年当日の報道を転載した記録では、20日午後8時ごろ自宅で執筆中に倒れ、病院に運ばれたと記されている。</p>' +
          '<p>行き先は新宿区信濃町の慶應義塾大学病院だった。病院の沿革を開くと、その開院は1920年。漫画家の仕事机から救急搬送先へ、個人の年譜に記された最終日が、信濃町の病院の歴史と交差する。</p>'
      }
    },

    {
      id: 'seed-guinness-world-records--yoshida-saori',
      createdAt: '2026-12-22T15:44:02.918Z',
      updatedAt: '2026-12-22T15:44:02.918Z',
      a: W.gGuinnessWorldRecords,
      b: W.gYoshidaSaori,
      context: {
        routeName: '記録の認定',
        label: 'CONTEXT',
        kind: '事実',
        hub: '13大会連続世界一の認定',
        score: [4, 4, 4, 3],
        headline: '申請を待たずに\n記録を認定',
        slug: 'guinness-world-records--yoshida-saori',
        relation: '『ギネス世界記録』 ── 13大会連続世界一の認定 ── 吉田沙保里',
        leftStation: 'ギネス世界記録',
        rightStation: '吉田沙保里',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>吉田沙保里の五輪・世界選手権を通じた13大会連続世界一は、本人の申請を待たず、ギネス側の働き掛けで認定された。</strong></p>' +
          '<p>2002年の世界選手権初優勝から、アテネ、北京、ロンドンの五輪3連覇を挟み、2012年9月の世界選手権で10連覇。計13大会連続の世界一となり、男子のアレクサンドル・カレリンが持っていた12大会連続の記録を更新した。</p>' +
          '<p>同年10月、名古屋のイベントで吉田は認定証を受け取った。記録は達成者からの申請が原則とされるなか、今回はギネス側から働き掛けたと報じられている。世界記録を並べる書籍の名は、このとき記録を探し出し、認定する組織の名としても彼女の競技史に刻まれた。</p>'
      }
    },

    {
      id: 'seed-sigmund-freud--carl-gustav-jung',
      createdAt: '2026-12-22T16:09:26.340Z',
      updatedAt: '2026-12-22T16:09:26.340Z',
      a: W.gSigmundFreud,
      b: W.gCarlGustavJung,
      context: {
        routeName: '夢判断と対話',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1907年ウィーンでの初対面',
        score: [4, 5, 4, 5],
        headline: '夢の本をめぐり\n始まった長い対話',
        slug: 'sigmund-freud--carl-gustav-jung',
        relation: 'ジークムント・フロイト ── 1907年ウィーンでの初対面 ── カール・グスタフ・ユング',
        leftStation: 'フロイト',
        rightStation: 'ユング',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>1907年3月3日、ウィーンで初めて会ったフロイトとユングは、フロイトの書斎で十三時間にわたり心理学を語り合った。</strong></p>' +
          '<p>二人の接点は、その場かぎりではなかった。米国議会図書館の展示資料によれば、ユングはフロイトの著作や書簡を交わした後に訪問し、1907年から1912年まで親しい協力者として精神分析運動に加わった。</p>' +
          '<p>1909年には、米マサチューセッツ州ウースターのクラーク大学創立記念会議に二人そろって招かれた。フロイトが精神分析について五回講演し、ユングは児童心理学について三回講演した記録は、二人の協力が国際的な舞台へ広がったことを示す。</p>'
      }
    },

    {
      id: 'seed-marcel-proust--jean-cocteau',
      createdAt: '2026-12-22T16:35:07.660Z',
      updatedAt: '2026-12-22T16:35:07.660Z',
      a: W.xProust,
      b: W.gJeanCocteau,
      context: {
        routeName: '手紙の往復',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1913年の書簡',
        score: [4, 4, 4, 5],
        headline: '小説家と詩人、\n手紙で交差する。',
        slug: 'marcel-proust--jean-cocteau',
        relation: 'マルセル・プルースト ── 1913年の書簡 ── ジャン・コクトー',
        leftStation: 'プルースト',
        rightStation: 'コクトー',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>プルーストとコクトーは、1913年11月に手紙を交わしている。二人の交流は、名前が同じ社交界の一文に並ぶだけではない。</strong></p>' +
          '<p>米イリノイ大学アーバナ・シャンペーン校の図書館には、1913年11月21日付のプルーストからコクトー宛ての手紙が所蔵されている。書簡は二人の関係を具体的に示す記録だ。</p>' +
          '<p>フランス学士院の略歴によれば、コクトーは1909年に初の詩を発表し、プルーストも出入りしたパリのサロンで知られる存在になった。華やかな詩人と、手紙で応じる小説家。二人の接点は、社交の場から書簡へと続いていた。</p>'
      }
    },

    {
      id: 'seed-h-g-wells--jorge-luis-borges',
      createdAt: '2026-12-22T17:01:21.413Z',
      updatedAt: '2026-12-22T17:01:21.413Z',
      a: W.lWells,
      b: W.gJorgeLuisBorges,
      context: {
        routeName: '結晶の影響',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『水晶の卵』',
        score: [4, 4, 5, 4],
        headline: '水晶の卵から、\n無限の一点へ。',
        slug: 'h-g-wells--jorge-luis-borges',
        relation: 'H・G・ウェルズ ── 『水晶の卵』 ── ホルヘ・ルイス・ボルヘス',
        leftStation: 'H・G・ウェルズ',
        rightStation: 'ホルヘ・ルイス・ボルヘス',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>ボルヘスは『エル・アレフ』の後記で、ウェルズの短編『水晶の卵』から影響を受けたと記している。</strong></p>' +
          '<p>『水晶の卵』では、結晶の中に遠い別世界が見える。ボルヘスは自作『エル・アレフ』に加え、『ザーヒル』にも同作の影響を感じる、と後記で述べた。</p>' +
          '<p>卵の中に異世界を映すウェルズの着想は、ボルヘスの物語では一点に宇宙全体が現れるイメージへつながる。本人の控えめな「影響を感じる」という言葉が、二人の作品を結ぶ確かな手がかりだ。</p>'
      }
    },

    {
      id: 'seed-victoria--alexander-i-of-russia',
      createdAt: '2026-12-22T17:26:17.021Z',
      updatedAt: '2026-12-22T17:26:17.021Z',
      a: W.gVictoria,
      b: W.gAlexanderIOfRussia,
      context: {
        routeName: '洗礼と誕生日',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1819年の洗礼式',
        score: [4, 4, 4, 3],
        headline: '名づけ親はロシア皇帝\n誕生日は12月23日',
        slug: 'victoria--alexander-i-of-russia',
        relation: 'ヴィクトリア ── 1819年の洗礼式 ── アレクサンドル1世',
        leftStation: 'ヴィクトリア',
        rightStation: 'アレクサンドル1世',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>1819年6月24日、ロシア皇帝アレクサンドル1世は、のちの英国女王ヴィクトリアの洗礼で代父となった。</strong></p>' +
          '<p>アレクサンドル1世本人は式に出席せず、ヨーク公が代理を務めた。洗礼名「アレクサンドリナ」は皇帝の名にちなみ、ヴィクトリアの名と並んで彼女の正式名に残った。</p>' +
          '<p>1777年12月23日生まれの皇帝と、1819年生まれの王女。二人の接点は、年齢を超えた宮廷外交の儀礼にある。彼の誕生日を記す日に、ヴィクトリアの名の由来をたどると、幼い王女の洗礼にはロシア皇帝の名も刻まれていたことが見えてくる。</p>'
      }
    },

    {
      id: 'seed-guy-fawkes--louis-cole',
      createdAt: '2026-12-22T17:51:11.410Z',
      updatedAt: '2026-12-22T17:51:11.410Z',
      a: W.gGuyFawkes,
      b: W.gLouisCole,
      context: {
        routeName: '反逆の音像',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '反体制の表現',
        score: [4, 3, 4, 5],
        headline: '火薬の反逆者、\n音で境界を越える。',
        slug: 'guy-fawkes--louis-cole',
        relation: 'ガイ・フォークス ── 反体制の表現 ── ルイス・コール',
        leftStation: 'ガイ・フォークス',
        rightStation: 'ルイス・コール',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>フォークスは後世、反逆の象徴として何度も姿を変えた。ルイス・コールは、ジャンルの境界を越える音で、ひとつの場に収まらない。</strong></p>' +
          '<p>1605年、ガイ・フォークスは国会議事堂を爆破する火薬陰謀事件に加わり、火薬の点火役を担った。計画は阻止されたが、その名と姿は、のちに小説や『Vフォー・ヴェンデッタ』を経て、抗議のマスクへと変わっていく。</p>' +
          '<p>一方、コールの音にはファンク、ジャズ、電子音楽が入り交じる。レーベルの紹介によれば、彼はひとつの音や場面に自分を縛らず、複雑さと感情の近さを並べてきた。火薬が権力の秩序を揺さぶろうとしたフォークスと、音の境界を揺さぶるコール。反逆の手段は違えど、既存の枠を越えようとする世界観が響き合う。</p>'
      }
    },

    {
      id: 'seed-parasyte--immanuel-kant',
      createdAt: '2026-12-22T18:17:05.092Z',
      updatedAt: '2026-12-22T18:17:05.092Z',
      a: W.kiseiju,
      b: W.gImmanuelKant,
      context: {
        routeName: '格率の海越え',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'アニメ『寄生獣 セイの格率』',
        score: [4, 3, 4, 4],
        headline: '異形の共生を描く漫画、\nカントの語を副題に。',
        slug: 'parasyte--immanuel-kant',
        relation: '岩明均『寄生獣』 ── アニメ『寄生獣 セイの格率』 ── イマヌエル・カント',
        leftStation: '寄生獣',
        rightStation: 'カント',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>2014年、日本で放送が始まったアニメ『寄生獣 セイの格率』は、岩明均の漫画をカント哲学の語を含む副題で海の向こうの思想へ接続した。</strong></p>' +
          '<p>『寄生獣』は1989年に連載が始まり、人間と寄生生物の生存がぶつかる物語を描いた。アニメ公式の作品紹介も、作中でパラサイトと人間それぞれの価値観が揺らぐことを前面に置く。</p>' +
          '<p>副題の「格率」は、カントの倫理学で行為の原則を指す語である。カントは1724年、プロイセンのケーニヒスベルクに生まれ、理性と道徳の結びつきを論じた。副題は「セイ」に複数の意味を重ねた造語だとされ、漫画の問いを単純にカントの教説へ還元するものではない。それでも、何を行動の原則とするかという問いが、作品の対立に薄く響いている。</p>'
      }
    },

    {
      id: 'seed-yasuhiko-yoshikazu--frank-frazetta',
      createdAt: '2026-12-22T18:41:34.057Z',
      updatedAt: '2026-12-22T18:41:34.057Z',
      a: W.yasuhiko,
      b: W.gFrankFrazetta,
      context: {
        routeName: '絵の受け継ぎ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '画風の模索',
        score: [4, 3, 4, 4],
        headline: '一枚絵の物語が、\nアニメーターの線へ。',
        slug: 'yasuhiko-yoshikazu--frank-frazetta',
        relation: '安彦良和 ── 画風の模索 ── フランク・フラゼッタ',
        leftStation: '安彦良和',
        rightStation: 'フランク・フラゼッタ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>安彦良和は画風を探るなかで、フランク・フラゼッタの一枚絵が物語を伝える表現に注目した。</strong></p>' +
          '<p>安彦は『勇者ライディーン』の時代から、劇画調とも手塚治虫の画風とも異なる描き方を模索していた。その過程でフラゼッタから影響を受けたと語っている。</p>' +
          '<p>漫画へ活動を広げた時期には、フラゼッタの油彩独特のタッチも研究したという。フラゼッタの絵は、物語の一場面を一枚に凝縮する挿絵として広く知られる。安彦が受け取ったのは題材そのものではなく、一枚の画面で物語を立ち上げる方法だった。</p>'
      }
    },

    {
      id: 'seed-library-of-babel--jorge-luis-borges',
      createdAt: '2026-12-22T19:06:32.014Z',
      updatedAt: '2026-12-22T19:06:32.014Z',
      a: W.gLibraryOfBabel,
      b: W.gJorgeLuisBorges,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'ボルヘスの短編',
        score: [2, 4, 4, 5],
        headline: '図書館の作者は、\n図書館を愛した人。',
        slug: 'library-of-babel--jorge-luis-borges',
        relation: '『バベルの図書館』 ── ボルヘスの短編 ── ホルヘ・ルイス・ボルヘス',
        leftStation: 'バベルの図書館',
        rightStation: 'ボルヘス',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>『バベルの図書館』は、ホルヘ・ルイス・ボルヘスが書いた短編である。1941年の短編集に初めて収められ、のちに『フィクションズ』へ再録された。</strong></p>' +
          '<p>この短編が最初に刊行されたのは、ブエノスアイレスの出版社SURから出た『分岐する庭の小道』である。1944年には同書が『フィクションズ』に収録され、作品は短編集をまたいで読まれることになった。</p>' +
          '<p>図書館を宇宙のかたちにした物語は、作者自身の書誌にも図書館のような広がりを持つ。1941年の初出と1944年の再録をたどると、一篇がボルヘスの短編集の中で位置を変えながら読者に届いたことが見える。</p>'
      }
    },

    {
      id: 'seed-ministry-of-education-culture-sports-science-and-technology--maekawa-kihei',
      createdAt: '2026-12-22T19:31:47.903Z',
      updatedAt: '2026-12-22T19:31:47.903Z',
      a: W.gMinistryOfEducationCultureSportsScienceAndTechnology,
      b: W.gMaekawaKihei,
      context: {
        routeName: '省内の歩み',
        label: 'CONTEXT',
        kind: '事実',
        hub: '文部科学事務次官',
        score: [2, 3, 3, 4],
        headline: '省の頂点に立った\n教育官僚の足跡',
        slug: 'ministry-of-education-culture-sports-science-and-technology--maekawa-kihei',
        relation: '文部科学省 ── 文部科学事務次官 ── 前川喜平',
        leftStation: '文科省',
        rightStation: '前川喜平',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>前川喜平は文部科学省で役職を重ね、2016年6月から2017年1月まで事務次官を務めた。</strong></p>' +
          '<p>文部省に入省した前川は、初等中等教育局教職員課長、大臣官房総括審議官、官房長、初等中等教育局長、文部科学審議官を経て、同省の事務方トップに就いた。役職の並びは、教育行政の現場から省全体の調整へと移った歩みでもある。</p>' +
          '<p>2017年1月、文科省の再就職あっせん問題をめぐる調査が公表され、前川は同月20日付で依願退職した。省の歴代次官一覧では、その在任期間の終わりが後任の就任日と重なる。肩書の記録をたどると、個人の経歴と省の組織史が同じ日付の上に並ぶ。</p>'
      }
    },

    {
      id: 'seed-natsume-soseki--hojoki',
      createdAt: '2026-12-22T20:22:12.609Z',
      updatedAt: '2026-12-22T20:22:12.609Z',
      a: W.soseki,
      b: W.gHojoki,
      context: {
        routeName: '英訳の出発点',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1891年の部分英訳',
        score: [4, 4, 5, 3],
        headline: '古典を英語へ運ぶ\n学生時代の漱石',
        slug: 'natsume-soseki--hojoki',
        relation: '夏目漱石 ── 1891年の部分英訳 ── 方丈記',
        leftStation: '夏目漱石',
        rightStation: '方丈記',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>1891年、東京帝国大学英文科の学生だった夏目漱石は、師ジェームズ・メイン・ディクソンの依頼で『方丈記』を部分的に英訳した。</strong></p>' +
          '<p>『方丈記』は鴨長明が鎌倉時代に記した随筆で、末尾の記述から1212年に書かれたとされる。漱石が訳したのは、作家として名を得る前、大学二年の時期にあたる。</p>' +
          '<p>この翻訳は、教室の課題だけにとどまらなかった。ディクソンは漱石の訳をもとに手を加え、1893年に英語論文「A Description of My Hut」として発表し、冒頭で夏目金之助の原稿と助力への謝意を記した。古典の小さな草庵の記録は、師弟の仕事を通じて英語圏へ渡りはじめた。</p>'
      }
    },

    {
      id: 'seed-isao-tomita--keith-emerson',
      createdAt: '2026-12-22T20:47:50.233Z',
      updatedAt: '2026-12-22T20:47:50.233Z',
      a: W.gIsaoTomita,
      b: W.gKeithEmerson,
      context: {
        routeName: '税関の一枚',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'キースの演奏写真',
        score: [5, 4, 4, 4],
        headline: '音楽を証明したのは、\n鍵盤奏者の一枚。',
        slug: 'isao-tomita--keith-emerson',
        relation: '冨田勲 ── キースの演奏写真 ── キース・エマーソン',
        leftStation: '冨田勲',
        rightStation: 'キース',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>冨田勲のシンセサイザーを税関から出したのは、キース・エマーソンが演奏する写真だった。</strong></p>' +
          '<p>1972年、冨田はモーグ・シンセサイザーを購入した。鍵盤のない機材を税関で楽器と認めてもらえず、演奏写真を取り寄せることになった。慶應義塾の対談で冨田は、エマーソンの写真を見せて通関したと振り返っている。</p>' +
          '<p>この一枚は、ロックの舞台でシンセを弾くキースの姿を、日本の税関にとっての「楽器の証拠」に変えた。音楽家同士の共演ではない。それでも、異なる場所で新しい電子音を切り開いた二人の活動が、輸入機材をめぐる実務の場で交差した記録である。</p>'
      }
    },

    {
      id: 'seed-hayao-miyazaki--gedo-senki-2006',
      createdAt: '2026-12-22T21:14:02.792Z',
      updatedAt: '2026-12-22T21:14:02.792Z',
      a: W.gHayaoMiyazaki,
      b: W.gGedoSenki2006,
      context: {
        routeName: '原案と継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '宮崎駿の原案と絵',
        score: [3, 4, 4, 5],
        headline: '父の原案と絵が\n息子の初監督作へ',
        slug: 'hayao-miyazaki--gedo-senki-2006',
        relation: '宮崎駿 ── 原案と絵 ── 『ゲド戦記』',
        leftStation: '宮崎駿',
        rightStation: 'ゲド戦記',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>宮崎駿は『ゲド戦記』の映画化を望み、実現した映画では原案を担い、監督の吾朗に絵の発想も渡した。</strong></p>' +
          '<p>スタジオジブリの作品情報では、2006年公開の映画『ゲド戦記』は宮崎吾朗が監督し、宮崎駿が原案に名を連ねる。鈴木敏夫プロデューサーの回想によれば、駿と鈴木は以前から映画化を考えていたが、ル＝グウィン側の許諾が得られず、いったん断念していた。</p>' +
          '<p>原作者側から映画化の提案が届いた時、駿は『ハウルの動く城』を制作中だった。鈴木のインタビューでは、吾朗を監督に据える判断に駿は反対した一方、竜と少年の絵の構図には助言したと語られている。吾朗自身も監督日誌で、イメージボードを描くと自然に父の絵柄に似たと記した。</p>'
      }
    },

    {
      id: 'seed-kong-skull-island-2017--game-boy',
      createdAt: '2026-12-22T21:38:04.231Z',
      updatedAt: '2026-12-22T21:38:04.231Z',
      a: W.gKongSkullIsland2017,
      b: W.gGameBoy,
      context: {
        routeName: '名前の引用',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'グンペイ・イカリ',
        score: [4, 3, 4, 3],
        headline: '髑髏島に残る名は、\n携帯機の開発者から。',
        slug: 'kong-skull-island-2017--game-boy',
        relation: '『キングコング:髑髏島の巨神』 ── グンペイ・イカリ ── ゲームボーイ',
        leftStation: '髑髏島の巨神',
        rightStation: 'ゲームボーイ',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>ゲームボーイ開発者の横井軍平の名は、映画『キングコング:髑髏島の巨神』に登場する日本兵「グンペイ・イカリ」に刻まれている。</strong></p>' +
          '<p>映画ナタリーの来日イベント記事で、監督のジョーダン・ヴォート＝ロバーツは、役名の「グンペイ」は横井軍平から取ったと語った。さらに「イカリ・グンペイ」という名はゲームボーイのクリエイターと『新世紀エヴァンゲリオン』に着想を得たという。</p>' +
          '<p>ゲームボーイは1989年に発売された任天堂の携帯型ゲーム機である。2017年公開の映画が、戦時中の兵士にその開発者の名を託したことで、携帯機の歴史が髑髏島の人物名に結びついた。</p>'
      }
    },

    {
      id: 'seed-mao-zedong--john-lennon',
      createdAt: '2026-12-22T22:02:49.506Z',
      updatedAt: '2026-12-22T22:02:49.506Z',
      a: W.gMaoZedong,
      b: W.gJohnLennon,
      context: {
        routeName: '革命の歌声',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「レボリューション」',
        score: [4, 3, 4, 4],
        headline: '革命を歌う声に、\n毛主席の肖像が映る。',
        slug: 'mao-zedong--john-lennon',
        relation: '毛沢東 ── 「レボリューション」 ── ジョン・レノン',
        leftStation: '毛沢東',
        rightStation: 'ジョン・レノン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>ビートルズの「レボリューション」で、ジョン・レノンは毛主席の写真を掲げる人に触れ、革命の方法を問いかけた。</strong></p>' +
          '<p>1968年に発表されたこの曲は、世界を変えたいという願いを受け止めながら、暴力を伴う革命への距離も歌う。毛沢東はここで、革命をめぐる議論の中に置かれた肖像として現れる。</p>' +
          '<p>その後、レノンは政治的な歌をさらに前へ押し出した。1972年の『サムタイム・イン・ニューヨーク・シティ』は、北アイルランドや刑務所での暴動など時事を扱い、新聞のような装丁を持つ作品となった。音楽が政治を説明しきるのではなく、ざらついたギターと短い言葉で、同じ問いを街へ運んだのである。</p>'
      }
    },

    {
      id: 'seed-jean-cocteau--daigaku-horiguchi',
      createdAt: '2026-12-22T22:28:46.162Z',
      updatedAt: '2026-12-22T22:28:46.162Z',
      a: W.gJeanCocteau,
      b: W.gDaigakuHoriguchi,
      context: {
        routeName: '翻訳者の来日案内',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1936年の東京滞在',
        score: [4, 4, 5, 4],
        headline: '訳者が東京を案内\n詩人が日本を歩く',
        slug: 'jean-cocteau--daigaku-horiguchi',
        relation: 'ジャン・コクトー ── 1936年の東京滞在 ── 堀口大學',
        leftStation: 'コクトー',
        rightStation: '堀口大學',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>1936年5月、世界一周旅行で東京に来たジャン・コクトーを、訳者の堀口大學が5日間案内した。</strong></p>' +
          '<p>二人の接点は来日の夜だけではない。堀口は大正期にコクトーの詩を日本へ紹介し、1936年の東京では藤田嗣治とともに通訳を務めた。歌舞伎や相撲の見物に同行し、コクトーが訪れた展覧会の様子も文章に残している。</p>' +
          '<p>海の向こうの詩人を日本語に移した翻訳者が、来日した本人を東京の文化へ導く。翻訳によって先に生まれていた関係が、1936年の東京で対面の案内へと続いた。新潮社の『コクトー詩集』にも、コクトー著・堀口訳と記され、両者の仕事のつながりが現在の書誌に残る。</p>'
      }
    },

    {
      id: 'seed-alfred-hitchcock--edgar-allan-poe',
      createdAt: '2026-12-22T22:53:53.414Z',
      updatedAt: '2026-12-22T22:53:53.414Z',
      a: W.gAlfredHitchcock,
      b: W.gEdgarAllanPoe,
      context: {
        routeName: 'サスペンスの源流',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ポーの小説',
        score: [4, 3, 4, 5],
        headline: '小説の緊張を、\n映画へ受け継ぐ',
        slug: 'alfred-hitchcock--edgar-allan-poe',
        relation: 'アルフレッド・ヒッチコック ── ポーの小説 ── エドガー・アラン・ポー',
        leftStation: 'ヒッチコック',
        rightStation: 'エドガー・アラン・ポー',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>ヒッチコックは、愛読したポーの小説がサスペンス映画を撮りはじめるうえで大きな影響を与えたと語っている。</strong></p>' +
          '<p>日本語版ウィキペディアに引かれた発言では、映画で自分が試みたことと、ポーが小説で行ったことを比べたくなるという。ポーの物語をそのまま映画化したという話ではなく、先行する小説の作り方を意識した関係である。</p>' +
          '<p>ポーは1809年生まれのアメリカの小説家、詩人、評論家であり、ヒッチコックは映画監督として観客の緊張を映像で組み立てた。媒体は変わっても、物語を通じて不安を持続させることへの関心が、読書から映画へ渡っている。</p>'
      }
    },

    {
      id: 'seed-blade-runner-2049--hampton-fancher',
      createdAt: '2026-12-22T23:18:48.708Z',
      updatedAt: '2026-12-22T23:18:48.708Z',
      a: W.br2049,
      b: W.gHamptonFancher,
      context: {
        routeName: '原案から撮影稿',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『ブレードランナー 2049』の原案・脚本',
        score: [3, 4, 4, 5],
        headline: '続編の出発点は、\nファンチャーの処理稿。',
        slug: 'blade-runner-2049--hampton-fancher',
        relation: 'ヴィルヌーヴ『ブレードランナー 2049』 ── 『ブレードランナー 2049』の原案・脚本 ── ハンプトン・ファンチャー',
        leftStation: 'ヴィルヌーヴ版',
        rightStation: 'ファンチャー',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>『ブレードランナー 2049』の物語の出発点には、ハンプトン・ファンチャーが書いた約80ページの処理稿があった。ドゥニ・ヴィルヌーヴ監督の映画は、その稿を起点にマイケル・グリーンが撮影稿を仕上げている。</strong></p>' +
          '<p>ファンチャーは1982年の『ブレードランナー』を共同執筆した脚本家である。続編では、完成した脚本を単独で書いたというより、物語の骨組みを先に組み立て、グリーンへ引き継いだ役割が確認できる。</p>' +
          '<p>本人は、未来の街では「何でも起こりうる」という単純な考えから書き始めたと語る。また、ヴィルヌーヴは技術描写を地に足のついたものにし、ミニチュアを使わない方針だったという。別々の持ち場にいた二人の仕事は、脚本の出発点と映画の映像設計として一本の作品に重なる。</p>'
      }
    },

    {
      id: 'seed-kamakura--hojoki',
      createdAt: '2026-12-22T23:43:19.083Z',
      updatedAt: '2026-12-22T23:43:19.083Z',
      a: W.gKamakura,
      b: W.gHojoki,
      context: {
        routeName: '災害を記す古都',
        label: 'CONTEXT',
        kind: '事実',
        hub: '元暦の大地震',
        score: [3, 4, 4, 4],
        headline: '鎌倉の時代に\n都を揺らした地震',
        slug: 'kamakura--hojoki',
        relation: '鎌倉 ── 元暦の大地震 ── 『方丈記』',
        leftStation: '鎌倉',
        rightStation: '方丈記',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>鎌倉時代の随筆『方丈記』は、1185年の元暦の大地震を記し、地震が都や人々に及ぼした被害を伝える。</strong></p>' +
          '<p>鎌倉を歩くと、寺社や古い町並みの背後に、都が京都から移り、武家政権が形づくられていった時代が見えてくる。『方丈記』もその時代に書かれた作品だが、舞台は鎌倉ではなく京都周辺である。</p>' +
          '<p>作品が描く災厄のひとつが、元暦二年（一一八五）の地震だ。波打ち際の船や道を行く馬まで揺れに惑い、都の寺や塔も被害を受けたと記す。鎌倉と『方丈記』を結ぶのは、同じ時代を生きた土地と、災害の記憶を書き留めた一冊である。</p>'
      }
    },

    {
      id: 'seed-vivien-leigh--gone-with-the-wind-novel',
      createdAt: '2026-12-23T00:09:31.773Z',
      updatedAt: '2026-12-23T00:09:31.773Z',
      a: W.gVivienLeigh,
      b: W.gGoneWithTheWindNovel,
      context: {
        routeName: '本から役へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'スカーレット・オハラ役',
        score: [4, 4, 5, 4],
        headline: '読んだ小説が、\n彼女の役になった。',
        slug: 'vivien-leigh--gone-with-the-wind-novel',
        relation: 'ヴィヴィアン・リー ── スカーレット・オハラ役 ── 『風と共に去りぬ』',
        leftStation: 'ヴィヴィアン・リー',
        rightStation: '風と共に去りぬ',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>ヴィヴィアン・リーはマーガレット・ミッチェルの小説を読み、映画化を進めていたデヴィッド・O・セルズニックに面会を求めた。やがて彼女は、映画版でスカーレット・オハラを演じることになる。</strong></p>' +
          '<p>小説は1936年に刊行された。出版社の紹介によれば、南北戦争と再建期のジョージアを舞台に、スカーレットの物語を描き、1937年にピューリッツァー賞を受けた作品である。リーが読んだ本は、映画の企画を動かす一冊であると同時に、彼女が演じる人物との最初の接点でもあった。</p>' +
          '<p>リーは1939年の映画でスカーレット役を演じ、その演技でアカデミー主演女優賞を受賞した。読者として映画化を意識したリーが、作品の顔となる役にたどり着いた経緯には、本から舞台へ、さらに映画へと物語が渡る時代の流れが刻まれている。</p>'
      }
    },

    {
      id: 'seed-franz-liszt--felix-mendelssohn',
      createdAt: '2026-12-23T01:00:16.284Z',
      updatedAt: '2026-12-23T01:00:16.284Z',
      a: W.gFranzLiszt,
      b: W.gFelixMendelssohn,
      context: {
        routeName: '歌曲の鍵盤化',
        label: 'CONTEXT',
        kind: '事実',
        hub: '《メンデルスゾーンの歌曲》S.547',
        score: [3, 3, 4, 4],
        headline: '歌声を鍵盤へ\nリストの編曲術',
        slug: 'franz-liszt--felix-mendelssohn',
        relation: 'フランツ・リスト ── 《メンデルスゾーンの歌曲》S.547 ── フェリックス・メンデルスゾーン',
        leftStation: 'フランツ・リスト',
        rightStation: 'メンデルスゾーン',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>メンデルスゾーンの歌曲は、リストの手で、歌声のないピアノ独奏曲へ姿を変えた。</strong></p>' +
          '<p>1840年に刊行された《メンデルスゾーンの歌曲》S.547は、メンデルスゾーンの歌曲七曲をリストがピアノ独奏用に編曲した曲集である。「歌の翼に」や「新しい恋」も含まれる。</p>' +
          '<p>原曲では詩の言葉と声が旋律を支える。リストはその旋律を鍵盤に移し、伴奏にも手を加えた。二人は友人としても知られるが、ここで残ったのは、相手の歌曲を別の楽器と演奏様式へ渡す仕事だった。</p>'
      }
    },

    {
      id: 'seed-blade-runner-2099--hunter-schafer',
      createdAt: '2026-12-23T01:26:30.152Z',
      updatedAt: '2026-12-23T01:26:30.152Z',
      a: W.br2099,
      b: W.gHunterSchafer,
      context: {
        routeName: '逃亡者の正体',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'コーラ役',
        score: [3, 4, 4, 4],
        headline: '逃げる人が、\n追う側になる。',
        slug: 'blade-runner-2099--hunter-schafer',
        relation: '『ブレードランナー 2099』 ── コーラ役 ── ハンター・シェイファー',
        leftStation: 'ブレードランナー2099',
        rightStation: 'ハンター・シェイファー',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>『ブレードランナー 2099』でハンター・シェイファーが演じるコーラは、逃亡者からブレードランナーへと身分を変える人物である。</strong></p>' +
          '<p>Prime Videoの公式紹介では、コーラは逃亡者からブレードランナーとなり、オルウェンと組んで逃亡者を追う。シェイファーはそのコーラ役を担い、作品の中心に「逃げる者が追う側へ移る」という変化を置いた。</p>' +
          '<p>二人の接点は、単に出演者として名前が並ぶことではない。シェイファーの役柄そのものが、シリーズ名にもなった職業を引き受ける筋立てを動かす。2024年6月の出演報道では役名は伏せられていたが、現在の公式作品紹介でコーラ役と物語上の位置づけを確かめられる。</p>'
      }
    },

    {
      id: 'seed-luchino-visconti--marcello-mastroianni',
      createdAt: '2026-12-23T01:50:25.509Z',
      updatedAt: '2026-12-23T01:50:25.509Z',
      a: W.gLuchinoVisconti,
      b: W.gMarcelloMastroianni,
      context: {
        routeName: '映画の誕生日',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『異邦人』（1967）',
        score: [3, 4, 5, 4],
        headline: '1924年に生まれ、\n1967年に交わる。',
        slug: 'luchino-visconti--marcello-mastroianni',
        relation: 'ルキノ・ヴィスコンティ ── 『異邦人』（1967） ── マルチェロ・マストロヤンニ',
        leftStation: 'ヴィスコンティ',
        rightStation: 'マストロヤンニ',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1924年9月26日に生まれたマルチェロ・マストロヤンニは、1967年、ルキノ・ヴィスコンティ監督の映画『異邦人』に出演した。</strong></p>' +
          '<p>ヴェネツィア・ビエンナーレの映画記録には、『異邦人』が1967年のコンペティション作品として記載され、ヴィスコンティが監督・脚本、マストロヤンニが出演者として並ぶ。二人の名を結ぶのは、映画のクレジットという具体的な記録である。</p>' +
          '<p>映画はアルベール・カミュの小説をもとにした作品で、マストロヤンニは主演の一人として名を連ねた。彼の生誕から43年後、ヴィスコンティが小説を映画へ移す仕事のなかで、二人の歩みがスクリーン上で交差した。</p>'
      }
    },

    {
      id: 'seed-teresa-teng--shibuya-public-hall',
      createdAt: '2026-12-23T02:15:00.423Z',
      updatedAt: '2026-12-23T02:15:00.423Z',
      a: W.gTeresaTeng,
      b: W.gShibuyaPublicHall,
      context: {
        routeName: '歌声の再会',
        label: 'CONTEXT',
        kind: '事実',
        hub: '没20年追悼チャリティ音楽会',
        score: [3, 5, 4, 4],
        headline: '歌声は、\n渋谷で再会した。',
        slug: 'teresa-teng--shibuya-public-hall',
        relation: 'テレサ・テン ── 没20年追悼チャリティ音楽会 ── 渋谷公会堂',
        leftStation: 'テレサ・テン',
        rightStation: '渋谷公会堂',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>2015年5月23日、渋谷公会堂の舞台に、テレサ・テンの歌声が立体映像とともに戻った。</strong></p>' +
          '<p>没後20年の追悼チャリティ音楽会には、五木ひろしや夏川りみらが出演し、「つぐない」「愛人」「時の流れに身をまかせ」などを歌い継いだ。テレサ本人の3D映像も登場し、中国語の「時の流れに身をまかせ」を披露した。</p>' +
          '<p>1964年に東京オリンピックの重量挙げ会場として竣工した渋谷公会堂は、翌年から音楽や式典の舞台となった。閉館を控えた2015年、そのホールに集まった観客は、歌手たちの声と映像のテレサを同じステージに迎えた。録音の向こうにいた歌声が、その晩だけ舞台の光の中に立ち上がったのである。</p>'
      }
    },

    {
      id: 'seed-martin-scorsese--shohei-imamura',
      createdAt: '2026-12-23T02:40:08.012Z',
      updatedAt: '2026-12-23T02:40:08.012Z',
      a: W.gMartinScorsese,
      b: W.gShoheiImamura,
      context: {
        routeName: '映画の海を渡る',
        label: 'CONTEXT',
        kind: '事実',
        hub: '今村映画との出会い',
        score: [4, 5, 4, 4],
        headline: 'NYUで出会った映画が\nスコセッシの血肉に',
        slug: 'martin-scorsese--shohei-imamura',
        relation: 'マーティン・スコセッシ ── 今村映画との出会い ── 今村昌平',
        leftStation: 'スコセッシ',
        rightStation: '今村昌平',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>ニューヨーク大学で今村昌平の映画を見たマーティン・スコセッシは、その作品が自分の血となり肉となったと語っている。</strong></p>' +
          '<p>今村の映画は、東京からニューヨークへ渡り、若い映画学生の目に届いた。『豚と軍艦』を含む複数の監督作を見て共感したという逸話は、二人のつながりを単なる賛辞ではなく、作品を介した出会いとして残す。</p>' +
          '<p>スコセッシは後年、日本映画を通じて日本文化に出会ったと振り返り、その監督たちの一人として今村を挙げた。海を越えた作品の受容は、映画の見方そのものを変える入口にもなったのである。</p>'
      }
    },

    {
      id: 'seed-high-and-low--yojimbo',
      createdAt: '2026-12-23T03:05:06.262Z',
      updatedAt: '2026-12-23T03:05:06.262Z',
      a: HIGHLOW,
      b: W.gYojimbo,
      context: {
        routeName: '時代劇から現代劇へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '黒澤明の次回作構想',
        score: [3, 3, 4, 4],
        headline: '時代劇を二作送り、\n次は現代劇へ。',
        slug: 'high-and-low--yojimbo',
        relation: '黒澤明『天国と地獄』 ── 黒澤明の次回作構想 ── 黒澤明『用心棒』',
        leftStation: '天国と地獄',
        rightStation: '用心棒',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>黒澤明は『用心棒』などの時代劇を送り出した後、次回作に現代劇を構想し、エド・マクベインの小説に触発されて『天国と地獄』を映画化した。</strong></p>' +
          '<p>二作の間にあるのは、同じ監督の作品というだけではない。『用心棒』は1961年公開の時代劇であり、その後に黒澤が手がけた『天国と地獄』は、誘拐事件をめぐる現代劇である。</p>' +
          '<p>原作となったのは、エド・マクベインの『キングの身代金』。『用心棒』の荒れた宿場町から、横浜の会社経営者をめぐる事件へ。時代もジャンルも移るが、黒澤は娯楽作の次に、現代社会を舞台とする推理劇へ進んだ。</p>'
      }
    },

    {
      id: 'seed-yojimbo--akira-kurosawa',
      createdAt: '2026-12-23T03:29:37.572Z',
      updatedAt: '2026-12-23T03:29:37.572Z',
      a: W.gYojimbo,
      b: W.gAkiraKurosawa,
      context: {
        routeName: '監督と脚本',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督・脚本',
        score: [1, 5, 3, 5],
        headline: '監督席に立ち、\n脚本にも名を連ねた。',
        slug: 'yojimbo--akira-kurosawa',
        relation: '黒澤明『用心棒』 ── 監督・脚本 ── 黒澤明',
        leftStation: '『用心棒』',
        rightStation: '黒澤明',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>黒澤明は『用心棒』を監督し、脚本も手がけた。1961年公開のこの映画では、黒澤は一人の作り手として二つの役割を担っている。</strong></p>' +
          '<p>武蔵野美術大学の映像作品データベースは、黒澤を『用心棒』の監督と脚本の両方に記載する。日本映画データベース（JFDB）も、黒澤の監督作と脚本作の双方に『用心棒』（1961）を挙げている。</p>' +
          '<p>監督として画面全体を組み立てる一方、脚本家として物語の設計にも参加したことが、記録上の接点である。一本の映画を、演出と執筆の両面から黒澤の仕事としてたどることができる。</p>'
      }
    },

    {
      id: 'seed-elvis-presley--elvis-sandwich',
      createdAt: '2026-12-23T03:55:40.758Z',
      updatedAt: '2026-12-23T03:55:40.758Z',
      a: W.gElvisPresley,
      b: W.gElvisSandwich,
      context: {
        routeName: '母の味から定番へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'グラディス・プレスリーのサンドイッチ',
        score: [3, 4, 4, 4],
        headline: '母のフライパンから\nロックの名物へ',
        slug: 'elvis-presley--elvis-sandwich',
        relation: 'エルヴィス・プレスリー ── グラディス・プレスリーのサンドイッチ ── エルヴィスサンド',
        leftStation: 'エルヴィス',
        rightStation: 'エルヴィスサンド',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>エルヴィスサンドは、エルヴィス・プレスリーの母グラディスが作った料理に由来するとされ、本人の好物として名が残った。</strong></p>' +
          '<p>ピーナッツバターにバナナとベーコンを重ね、パンで挟んで焼く。甘さと塩気、やわらかな具と焼き目のついたパンが一度に来る、気取らないホットサンドだ。</p>' +
          '<p>米国の食卓の記録をたどると、母が作ったこのサンドイッチは「おふくろの味」として語られ、エルヴィスの好物として定着したとされる。1976年、グレイスランドでデンバーの店の巨大サンド「フールズ・ゴールド」の話が出ると、彼は友人たちと自家用機で買いに向かった。その逸話もまた、ピーナッツバター、バナナ、ベーコンの組み合わせと彼の名を強く結びつけた。</p>'
      }
    },

    {
      id: 'seed-gedo-senki-2006--the-wind-rises',
      createdAt: '2026-12-23T04:45:09.288Z',
      updatedAt: '2026-12-23T04:45:09.288Z',
      a: W.gGedoSenki2006,
      b: W.xKazetachinu,
      context: {
        routeName: '父の判断',
        label: 'CONTEXT',
        kind: '事実',
        hub: '宮崎駿の反対',
        score: [3, 4, 4, 3],
        headline: '父は監督に反対、\n八年後、自ら監督へ。',
        slug: 'gedo-senki-2006--the-wind-rises',
        relation: '『ゲド戦記』 ── 宮崎駿の反対 ── 宮崎駿『風立ちぬ』',
        leftStation: 'ゲド戦記',
        rightStation: '風立ちぬ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>2005年、宮崎駿は息子・吾朗が『ゲド戦記』を監督することに反対した。八年後、駿は自ら『風立ちぬ』の原作・脚本・監督を担った。</strong></p>' +
          '<p>宮崎吾朗は2005年12月の監督日誌で、父の反対を記した。『ゲド戦記』は翌2006年7月29日に公開され、作品情報には宮崎駿が「原案」としても記載されている。</p>' +
          '<p>スタジオジブリの作品記録によれば、『風立ちぬ』は2013年7月20日公開で、宮崎駿が原作・脚本・監督を務めた。父が息子の初監督作に反対したという記録と、後年の自身の監督作。その間にあるのは、同じジブリで作品に関わった父子それぞれの立場の違いである。</p>'
      }
    },

    {
      id: 'seed-senda-koreya--kobayashi-takiji',
      createdAt: '2026-12-23T05:39:12.093Z',
      updatedAt: '2026-12-23T05:39:12.093Z',
      a: W.gSendaKoreya,
      b: W.gKobayashiTakiji,
      context: {
        routeName: 'デスマスクの縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '小林多喜二のデスマスク',
        score: [4, 4, 4, 5],
        headline: '作家の死を、\n演劇人が型にした。',
        slug: 'senda-koreya--kobayashi-takiji',
        relation: '千田是也 ── 小林多喜二のデスマスク ── 小林多喜二',
        leftStation: '千田是也',
        rightStation: '小林多喜二',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>千田是也は、小林多喜二の遺骸を引き取り、デスマスクを製作したと記録されている。</strong></p>' +
          '<p>二人を結ぶのは、作品の翻訳だけではない。千田はベルリン反帝グループの一員として、多喜二の『一九二八年三月十五日』などをドイツ語に訳した。帰国後、多喜二が築地警察署で拷問死した1933年には、その遺骸をめぐる記録にも名を残す。</p>' +
          '<p>遺体を写した写真や岡本唐貴、岩松淳の絵が残されるなか、千田が作ったのは顔の型だった。小樽商科大学の研究論文が紹介する原泉の証言では、千田らは石膏を用意して小林家へ向かい、型を取ったものの、固まる前に剥がしたため数片に割れたという。文学を別の言語へ渡した演劇人は、死者の顔を記録する側にもいた。</p>'
      }
    },

    {
      id: 'seed-washida-kiyokazu--kawai-hayao',
      createdAt: '2026-12-23T06:01:55.820Z',
      updatedAt: '2026-12-23T06:01:55.820Z',
      a: W.washida,
      b: W.gKawaiHayao,
      context: {
        routeName: '臨床の対話',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『臨床とことば』',
        score: [2, 4, 4, 5],
        headline: '誕生日に読む、\n二人の臨床対話',
        slug: 'washida-kiyokazu--kawai-hayao',
        relation: '鷲田清一 ── 『臨床とことば』 ── 河合隼雄',
        leftStation: '鷲田清一',
        rightStation: '河合隼雄',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>12月23日は河合隼雄の誕生日である。鷲田清一との接点は、二人が2003年2月に共著『臨床とことば』を刊行したことだ。</strong></p>' +
          '<p>出版社の紹介によれば、本書は二人が「臨床」を手がかりに語り合った対話である。目次には「聴くことの重さ」「臨床における『距離』」などが並び、河合は「臨床心理学と臨床哲学」のまえがきを、鷲田は「『語り』と『声』について」のあとがきを担った。</p>' +
          '<p>同じ本のなかで、心理療法家と哲学者は、言葉や他者との距離、聴くことをそれぞれの臨床から考えた。河合の誕生日に確かめられるのは、誕生日の記録だけでなく、異なる専門をもつ二人が一冊の対話を形にした事実でもある。</p>'
      }
    },

    {
      id: 'seed-miura-jun--charles-bronson',
      createdAt: '2026-12-23T06:51:39.063Z',
      updatedAt: '2026-12-23T06:51:39.063Z',
      a: W.gMiuraJun,
      b: W.gCharlesBronson,
      context: {
        routeName: '男気の海路',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ブロンソンズ',
        score: [4, 4, 4, 3],
        headline: '米俳優の男気が、\n日本の相談室になる。',
        slug: 'miura-jun--charles-bronson',
        relation: 'みうらじゅん ── ブロンソンズ ── チャールズ・ブロンソン',
        leftStation: 'みうらじゅん',
        rightStation: 'チャールズ・ブロンソン',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>1994年、みうらじゅんはチャールズ・ブロンソンの男気に憧れ、田口トモロヲと「ブロンソンズ」を結成した。</strong></p>' +
          '<p>舞台は日本。ブロンソン本人が来日して二人と会ったのではなく、彼の映画やマンダムのCMを通して届いた像が、二人の活動の核となった。『STUDIO VOICE』では人生相談「ブロンソンに聞け」を連載し、のちにその連載をまとめた本も刊行した。</p>' +
          '<p>相談に答えるのはブロンソン本人ではない。「もしブロンソンならこう言うね」と想像し、二人が悩みに返事をする仕組みである。海の向こうの俳優は、日本でまねされるだけでなく、人生相談の声を借りるための名前になった。</p>'
      }
    },

    {
      id: 'seed-philip-k-dick--minority-report-2002',
      createdAt: '2026-12-23T07:17:06.903Z',
      updatedAt: '2026-12-23T07:17:06.903Z',
      a: W.gPhilipKDick,
      b: W.gMinorityReport2002,
      context: {
        routeName: '短編から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '短編『マイノリティ・リポート』',
        score: [3, 4, 5, 4],
        headline: '予知する警察の原点は、\n1956年の短編小説。',
        slug: 'philip-k-dick--minority-report-2002',
        relation: 'フィリップ・K・ディック ── 短編『マイノリティ・リポート』 ── スティーヴン・スピルバーグ『マイノリティ・リポート』',
        leftStation: 'フィリップ・K・ディック',
        rightStation: 'マイノリティ・リポート',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>2002年の映画『マイノリティ・リポート』は、ディックが1956年に発表した同名の短編小説を原作とする。</strong></p>' +
          '<p>映画の舞台は2054年。予知能力者の見た未来を手がかりに、犯罪が起きる前に容疑者を逮捕する「プリコグ」の制度が物語を動かす。ディックの短編にも、未来の犯罪を予測する警察組織と、その予測をめぐる疑念が置かれている。</p>' +
          '<p>ただし、映画は短編をそのまま映像に移したものではない。ディックの紹介ページは、映画版のプロットが原作とかなり異なり、アクション場面も加わったと記す。短編の問いを受け継ぎながら、スピルバーグと脚本家たちは長編映画の時間と動きに合わせて組み替えたのである。</p>'
      }
    },

    {
      id: 'seed-minority-report-2002--steven-spielberg',
      createdAt: '2026-12-23T07:42:10.140Z',
      updatedAt: '2026-12-23T07:42:10.140Z',
      a: W.gMinorityReport2002,
      b: W.gStevenSpielberg,
      context: {
        routeName: '監督の足跡',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督',
        score: [1, 3, 2, 2],
        headline: '未来を見た監督\n次の未来も撮る',
        slug: 'minority-report-2002--steven-spielberg',
        relation: 'スティーヴン・スピルバーグ『マイノリティ・リポート』 ── 監督 ── スティーヴン・スピルバーグ',
        leftStation: 'マイノリティ・リポート',
        rightStation: 'スピルバーグ',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>2002年の『マイノリティ・リポート』は、スティーヴン・スピルバーグが監督した映画であり、彼の作品一覧にもその年の仕事として記録されている。</strong></p>' +
          '<p>映画の公式紹介を載せるアンブリンのクレジット欄には、監督としてスピルバーグの名が記される。脚本はスコット・フランクとジョン・コーエン、原案はフィリップ・K・ディックの短編小説で、作品の未来像は複数の作り手の仕事から形づくられた。</p>' +
          '<p>アンブリンのスピルバーグ略歴は、未来を舞台にした『A.I.』の翌年に、彼が本作を撮ったと位置づける。さらにその後も『キャッチ・ミー・イフ・ユー・キャン』を同じ2002年に公開した。予知犯罪を描く映画は、監督のフィルモグラフィーにおいて、未来SFの連なりと多様な題材への転換点の双方に置かれている。</p>'
      }
    },

    {
      id: 'seed-elvis-sandwich--bread',
      createdAt: '2026-12-23T08:07:08.663Z',
      updatedAt: '2026-12-23T08:07:08.663Z',
      a: W.gElvisSandwich,
      b: W.gBread,
      context: {
        routeName: '食パンの一枚',
        label: 'CONTEXT',
        kind: '事実',
        hub: '食パン',
        score: [1, 5, 3, 4],
        headline: '南部の味を支える\n日本のふっくら食パン',
        slug: 'elvis-sandwich--bread',
        relation: 'エルヴィスサンド ── 食パン ── パン',
        leftStation: 'エルヴィスサンド',
        rightStation: 'パン',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>エルヴィスサンドとパンは、具を挟む関係にあるだけではない。日本の店では、ふっくらした食パンが南部生まれの料理を支えている。</strong></p>' +
          '<p>ドールのインタビューで、ロカビリー歌手のビリー諸川は、エルヴィスサンドをピーナッツバター、ソテーしたバナナ、ベーコンをパンに挟むアメリカ南部の料理と説明する。エルヴィスの好物として広まり、その名で呼ばれるようになったという。</p>' +
          '<p>諸川が営む東京の店では、メアリー・ジェンキンスのレシピブックをもとにしながら、パンには日本人が好むふっくらした食パンを使う。ドール掲載の作り方でも、食パンを軽くトーストし、具を挟んでからバターで表面を焼く。パンは具の土台であり、焼き目を受け止める外側でもある。</p>'
      }
    },

    {
      id: 'seed-kojiki--temmu-tenno',
      createdAt: '2026-12-23T08:32:57.060Z',
      updatedAt: '2026-12-23T08:32:57.060Z',
      a: W.gKojiki,
      b: W.gTemmuTenno,
      context: {
        routeName: '記憶から史書へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '帝紀と旧辞の誦習',
        score: [3, 4, 4, 5],
        headline: '天皇の命は、\n記憶を史書にした。',
        slug: 'kojiki--temmu-tenno',
        relation: '『古事記』 ── 帝紀と旧辞の誦習 ── 天武天皇',
        leftStation: '古事記',
        rightStation: '天武天皇',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>『古事記』の序によれば、天武天皇は稗田阿礼に帝紀と旧辞を誦習させ、その計画は崩御後、太安万侶の筆録を経て712年に結実した。</strong></p>' +
          '<p>天武が問題にしたのは、諸氏族に伝わる記録の誤りや食い違いだった。稗田阿礼が伝承を記憶し、後に太安万侶が書き留めるという、声と文字をつなぐ工程が『古事記』の成立譚に刻まれている。</p>' +
          '<p>ただし、天武の時代に完成した本ではない。国立公文書館の解説によれば、天武の死で事業はいったん中断し、元明天皇の命で再開され、和銅5年（712）に進呈された。始まりを命じた天皇と、完成した書物のあいだには、世代をまたぐ時間がある。</p>'
      }
    },

    {
      id: 'seed-do-androids-dream--minority-report-2002',
      createdAt: '2026-12-23T08:57:09.006Z',
      updatedAt: '2026-12-23T08:57:09.006Z',
      a: W.androids,
      b: W.gMinorityReport2002,
      context: {
        routeName: 'ディックの原作線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'フィリップ・K・ディック',
        score: [2, 3, 4, 5],
        headline: '一方は長編、\n一方は短編から。',
        slug: 'do-androids-dream--minority-report-2002',
        relation: 'アンドロイドは電気羊の夢を見るか？ ── フィリップ・K・ディック ── マイノリティ・リポート',
        leftStation: 'アンドロイド',
        rightStation: 'マイノリティ・リポート',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>1968年の長編小説と、2002年の映画は、フィリップ・K・ディックの別々の作品から生まれた。</strong></p>' +
          '<p>『アンドロイドは電気羊の夢を見るか？』は、ディックが1968年に発表した小説である。コーネル大学図書館の展示は、初版をニューヨーク州ガーデンシティのダブルデイ刊と記録している。</p>' +
          '<p>スピルバーグ監督の『マイノリティ・リポート』は、ディックの短編をもとにした映画だと、制作会社アンブリンの作品紹介が記す。つまり二作は、ひとりの作家の長編と短編を、それぞれ別の時代に別の形で映像文化へ運んだ作品である。</p>'
      }
    },

    {
      id: 'seed-temmu-tenno--daigokuden',
      createdAt: '2026-12-23T09:23:24.187Z',
      updatedAt: '2026-12-23T09:23:24.187Z',
      a: W.gTemmuTenno,
      b: W.gDaigokuden,
      context: {
        routeName: '律令国家の宮',
        label: 'CONTEXT',
        kind: '事実',
        hub: '飛鳥浄御原宮の大極殿',
        score: [4, 3, 4, 4],
        headline: '新しい国づくりは\n宮の新しい殿から',
        slug: 'temmu-tenno--daigokuden',
        relation: '天武天皇 ── 飛鳥浄御原宮の大極殿 ── 大極殿',
        leftStation: '天武天皇',
        rightStation: '大極殿',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>天武天皇は681年、飛鳥浄御原宮の大極殿に諸臣を集め、律令制定に着手した。発掘されたエビノコ郭の正殿は、その記録に登場する殿舎とみられている。</strong></p>' +
          '<p>エビノコ郭は飛鳥宮の内郭の東南に加えられた区画で、中央には飛鳥宮跡で最大級の正殿があった。国立歴史民俗博物館の研究論文は、この建物を『日本書紀』の天武10年（681）条に記された「大極殿」とみたい、と慎重に述べている。</p>' +
          '<p>奈良県の解説によれば、天武天皇は同年に飛鳥浄御原令の制定に着手した。後世の宮城では朝堂院の正殿として儀式や政務の舞台となる大極殿。その呼び名の早い例が、天武の国づくりと結びつく飛鳥宮に見える。建物の比定には説があるが、政治の場を整える動きは、宮の空間にも刻まれていた。</p>'
      }
    },

    {
      id: 'seed-werner-herzog--reinhold-messner',
      createdAt: '2026-12-23T09:49:21.442Z',
      updatedAt: '2026-12-23T09:49:21.442Z',
      a: W.gWernerHerzog,
      b: W.gReinholdMessner,
      context: {
        routeName: '山から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『彼方へ』',
        score: [3, 4, 4, 4],
        headline: '登山家の着想が\n山岳映画になった',
        slug: 'werner-herzog--reinhold-messner',
        relation: 'ヴェルナー・ヘルツォーク ── 『彼方へ』 ── ラインホルト・メスナー',
        leftStation: 'ヘルツォーク',
        rightStation: 'メスナー',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1991年、ヴェルナー・ヘルツォークはラインホルト・メスナーの着想をもとに、パタゴニアのセロ・トーレを舞台にした映画『彼方へ』を発表した。</strong></p>' +
          '<p>映画は、セロ・トーレ登頂をめぐるプロ登山家とフリークライマーの競争を描く。メスナーの着想は、山を登る本人の経験から、山をめぐる人間の対立を描く物語へ移された。</p>' +
          '<p>作品の原題は『Cerro Torre: Schrei aus Stein』。映画配給元の紹介によれば、物語は1959年のセロ・トーレ初登頂をめぐる歴史的要素も取り込んでいる。登山家の名が企画の出発点にあり、監督ヘルツォークの映画として結実した一本である。</p>'
      }
    },

    {
      id: 'seed-winnie-the-pooh-1926--momoko-ishii',
      createdAt: '2026-12-23T10:13:59.343Z',
      updatedAt: '2026-12-23T10:13:59.343Z',
      a: W.gWinnieThePooh1926,
      b: W.gMomokoIshii,
      context: {
        routeName: '十二月の翻訳',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '1940年12月の刊行',
        score: [3, 5, 4, 5],
        headline: '十二月、プーは\n日本語を得た。',
        slug: 'winnie-the-pooh-1926--momoko-ishii',
        relation: '『クマのプーさん』 ── 1940年12月の刊行 ── 石井桃子',
        leftStation: 'クマのプーさん',
        rightStation: '石井桃子',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>1940年12月、石井桃子訳の『熊のプーさん』が岩波書店から刊行された。今日の『クマのプーさん』につながる、日本語での最初の一冊である。</strong></p>' +
          '<p>石井は1933年のクリスマス・イブ、犬養家で続編『プー横丁にたった家』の原書に出会い、子どもたちに読み聞かせた。心を動かされて少しずつ訳し始めたことが、プーとの縁の起点となった。</p>' +
          '<p>刊行時の題は「熊のプーさん」。岩波書店は石井を訳者として紹介し、ミルンの物語を日本の読者へ手渡した。今日の題名と表記は異なるが、訳者としての石井が二つを結んでいる。</p>'
      }
    },

    {
      id: 'seed-immanuel-kant--jean-jacques-rousseau',
      createdAt: '2026-12-23T10:38:50.577Z',
      updatedAt: '2026-12-23T10:38:50.577Z',
      a: W.gImmanuelKant,
      b: W.gJeanJacquesRousseau,
      context: {
        routeName: '思想の余韻',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ルソーの思想的影響',
        score: [3, 4, 4, 5],
        headline: '散歩を忘れた哲学者\n読んでいたのはルソー',
        slug: 'immanuel-kant--jean-jacques-rousseau',
        relation: 'イマヌエル・カント ── ルソーの思想的影響 ── ジャン＝ジャック・ルソー',
        leftStation: 'カント',
        rightStation: 'ルソー',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>ルソーの思想は、カントの道徳哲学に深く影響したとされる。カントが『エミール』を読みふけり、日課の散歩を忘れたという逸話も伝わる。</strong></p>' +
          '<p>二人を結ぶのは、思想の近さだけではない。『社会契約論』でルソーが論じた、共同体全体の意志と法のあり方は、カントの道徳哲学における普遍的な法則の考えにも響いたと、スタンフォード哲学百科事典は解説する。</p>' +
          '<p>カントの家に飾られていた唯一の肖像画がルソーだったという話も、同百科事典に記されている。歩みを刻む散歩の時間を止めた読書の逸話とともに、ルソーの思想がカントの思索の深いところまで届いていたことを伝える。</p>'
      }
    },

    {
      id: 'seed-wim-wenders--ryu-chishu',
      createdAt: '2026-12-23T11:04:15.954Z',
      updatedAt: '2026-12-23T11:04:15.954Z',
      a: W.wenders,
      b: W.gRyuChishu,
      context: {
        routeName: '東京での対話',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『東京画』',
        score: [3, 4, 4, 5],
        headline: '遠い東京を探した監督\n小津の俳優に会う',
        slug: 'wim-wenders--ryu-chishu',
        relation: 'ヴィム・ヴェンダース ── 『東京画』 ── 笠智衆',
        leftStation: 'ヴェンダース',
        rightStation: '笠智衆',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1985年の東京で、ヴィム・ヴェンダースは小津安二郎の映画をたどり、笠智衆に話を聞いた。</strong></p>' +
          '<p>ヴェンダースが日本を訪れたのは、小津が描いた東京の痕跡を探すためだった。ドキュメンタリー『東京画』で、彼は小津作品の主演俳優だった笠と、撮影監督の厚田雄春に会い、長年の共同作業について語りを記録する。</p>' +
          '<p>鎌倉の墓を訪ねる旅は、映画の中に残る東京を探す旅でもある。スクリーンで小津の家族を演じた笠の声が、海の向こうから来た監督に、作品の背後にいた人々の記憶を渡した。『東京画』は、その出会いを映像として留めている。</p>'
      }
    },

    {
      id: 'seed-louis-philippe--isabel-ii-spain',
      createdAt: '2026-12-23T11:30:39.204Z',
      updatedAt: '2026-12-23T11:30:39.204Z',
      a: W.gLouisPhilippe,
      b: W.gIsabelIiSpain,
      context: {
        routeName: '王家の婚姻',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1846年の二重婚',
        score: [4, 3, 4, 4],
        headline: '王女の婚姻が\n欧州を動かす',
        slug: 'louis-philippe--isabel-ii-spain',
        relation: 'ルイ・フィリップ ── 1846年の二重婚 ── イサベル2世',
        leftStation: 'ルイ・フィリップ',
        rightStation: 'イサベル2世',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>1846年、ルイ・フィリップの外交が関わる二つの婚姻が同日に結ばれた。スペイン女王イサベル2世は従兄のフランシスコ・デ・アシスと、妹ルイサ・フェルナンダはルイ・フィリップの息子モンパンシエ公と結婚した。</strong></p>' +
          '<p>当時、フランスとイギリスは、スペイン王室の婚姻がどちらの勢力を強めるかを警戒していた。スペイン王室コレクションの解説によれば、両国はイサベルの相手をフェリペ5世の子孫に限ることで合意し、候補の絞り込みを経てフランシスコ・デ・アシスが選ばれた。</p>' +
          '<p>同じ1846年10月10日、妹の結婚相手にはフランス王の末子アントワーヌが選ばれた。ルイ・フィリップにとっては息子の縁組でスペインとの結びつきを強める機会となり、イサベルにとっては、周辺国の思惑が交差するなかで決まった王室の婚姻だった。</p>'
      }
    },

    {
      id: 'seed-tokyo-story-1953--ryu-chishu',
      createdAt: '2026-12-23T11:54:38.727Z',
      updatedAt: '2026-12-23T11:54:38.727Z',
      a: W.gTokyoStory1953,
      b: W.gRyuChishu,
      context: {
        routeName: '老父を演じる',
        label: 'CONTEXT',
        kind: '事実',
        hub: '周吉役',
        score: [2, 5, 4, 5],
        headline: '小津の老父を、\n笠智衆が生きた。',
        slug: 'tokyo-story-1953--ryu-chishu',
        relation: '小津安二郎『東京物語』 ── 周吉役 ── 笠智衆',
        leftStation: '東京物語',
        rightStation: '笠智衆',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>『東京物語』で笠智衆は、尾道から東京へ向かう老父・周吉を演じた。</strong></p>' +
          '<p>松竹の作品紹介は、1953年公開、上映時間135分の映画として記録し、監督を小津安二郎、出演者の一人を笠智衆と記す。小津安二郎の作品一覧もキャストに笠の名を挙げており、二人の接点は作品のクレジットに明確に残る。</p>' +
          '<p>英語圏のCriterion Collectionは笠の役名を「Shukichi」と記載する。老夫婦の旅を描く物語のなかで、笠は家族を訪ねる父親の役を担った。監督と俳優という肩書きだけでなく、この一作の役名が二人を結ぶ具体的な線である。</p>'
      }
    },

    {
      id: 'seed-akutagawa-ryunosuke--jissen-joshi-daigaku',
      createdAt: '2026-12-23T12:21:02.082Z',
      updatedAt: '2026-12-23T12:21:02.082Z',
      a: W.gAkutagawaRyunosuke,
      b: W.gJissenJoshiDaigaku,
      context: {
        routeName: '佐藤春夫の手紙',
        label: 'CONTEXT',
        kind: '事実',
        hub: '佐藤春夫宛の書簡',
        score: [3, 4, 4, 5],
        headline: 'ライバルへ送った手紙\n大学が読み継ぐ',
        slug: 'akutagawa-ryunosuke--jissen-joshi-daigaku',
        relation: '芥川龍之介 ── 佐藤春夫宛の書簡 ── 実践女子大学',
        leftStation: '芥川龍之介',
        rightStation: '実践女子大学',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>芥川龍之介が佐藤春夫に送った書簡は、実践女子大学が収集・保存し、翻刻や展示を通じて読み継いでいる。</strong></p>' +
          '<p>二人は文学上のライバルであり、互いを深く尊敬する親友でもあった。東京大学の河野龍也准教授による紹介では、芥川の書簡から芸術談義がうかがえ、1926年の書簡も実践女子大学に関わる資料として取り上げられている。</p>' +
          '<p>実践女子大学文学部国文学科は芥川や佐藤ら近代作家の直筆資料を収集・保存し、研究や授業、公開講座に活用する。手紙の筆跡と文面を紹介するウェブ展示もあり、二人の文壇での交友は、いま大学の資料のなかで読める。</p>'
      }
    },

    {
      id: 'seed-joseph-conrad--the-great-gatsby',
      createdAt: '2026-12-23T12:46:34.454Z',
      updatedAt: '2026-12-23T12:46:34.454Z',
      a: W.conrad,
      b: W.gTheGreatGatsby,
      context: {
        routeName: '語りの継承',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『闇の奥』',
        score: [4, 3, 4, 4],
        headline: 'コンラッドの語りが\nギャツビーへ渡る',
        slug: 'joseph-conrad--the-great-gatsby',
        relation: 'ジョセフ・コンラッド ── 『闇の奥』 ── 『グレート・ギャツビー』',
        leftStation: 'コンラッド',
        rightStation: 'グレート・ギャツビー',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>フィッツジェラルドは『グレート・ギャツビー』で、コンラッドの小説から得た語りの手法を自作へ取り入れたと論じられている。</strong></p>' +
          '<p>『闇の奥』では、船乗りマーロウが自ら見聞きした出来事を後から語る。『グレート・ギャツビー』でも、物語の中心人物ではないニックが、ギャツビーについて知ったことを語り手として組み立てる。</p>' +
          '<p>PBSのインタビューで文学研究者リチャード・レハンは、コンラッドの作品がフィッツジェラルドに与えた影響を指摘し、両作に貪欲さとその帰結をめぐる主題の響き合いも見ている。遠い土地の暗部を語るマーロウと、富の輝きの陰を見つめるニック。語り手を一歩引かせることで、二作は主人公の夢をそのまま信じずに読む距離をつくる。</p>'
      }
    },

    {
      id: 'seed-blade-runner--minority-report-2002',
      createdAt: '2026-12-23T13:11:04.740Z',
      updatedAt: '2026-12-23T13:11:04.740Z',
      a: W.br,
      b: W.gMinorityReport2002,
      context: {
        routeName: '未来都市の系譜',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '未来都市の設計',
        score: [3, 3, 4, 5],
        headline: '暗い未来都市から\n現実味ある未来へ',
        slug: 'blade-runner--minority-report-2002',
        relation: 'リドリー・スコット『ブレードランナー』 ── 未来都市の設計 ── スティーヴン・スピルバーグ『マイノリティ・リポート』',
        leftStation: 'ブレードランナー',
        rightStation: 'マイノリティ・リポート',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>1982年の『ブレードランナー』が描いた荒廃した未来都市の系譜に、2002年の『マイノリティ・リポート』は、現実の技術や都市計画を手がかりにした未来を重ねた。</strong></p>' +
          '<p>『ブレードランナー』のロサンゼルスは、工業的で陰影の濃い都市として設計された。英国映画協会は、その都市景観が後続の映画に影響し、フィリップ・K・ディック原作の映画化作品として『マイノリティ・リポート』もその流れに位置づけられると記している。</p>' +
          '<p>一方、後者のプロダクションデザイナー、アレックス・マクダウェルは、スピルバーグや未来学者との会議を経て、MITメディアラボやDARPAなどを訪ね、建築、交通、都市計画の兆しを調べた。暗い未来都市を映画の想像力で築いた作品から、現実にある研究や設計を取り込み未来を組み立てる作品へ。同じディック作品の映画化でも、未来を描く手つきが変わった。</p>'
      }
    },

    {
      id: 'seed-daigokuden--ministry-of-education-culture-sports-science-and-technology',
      createdAt: '2026-12-23T13:36:09.472Z',
      updatedAt: '2026-12-23T13:36:09.472Z',
      a: W.gDaigokuden,
      b: W.gMinistryOfEducationCultureSportsScienceAndTechnology,
      context: {
        routeName: '復原の担当',
        label: 'CONTEXT',
        kind: '事実',
        hub: '第一次大極殿の復原整備',
        score: [3, 3, 4, 2],
        headline: '千年の建築を\n現代の省が設計',
        slug: 'daigokuden--ministry-of-education-culture-sports-science-and-technology',
        relation: '大極殿 ── 第一次大極殿の復原整備 ── 文部科学省',
        leftStation: '大極殿',
        rightStation: '文部科学省',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>2010年に復原された平城宮跡の第一次大極殿は、文部科学省が設計・監理を担った建物である。</strong></p>' +
          '<p>大極殿正殿は、天皇の即位式など国家的な儀式に使われた平城宮の中核施設だった。遺構がほとんど残らないなか、奈良文化財研究所が発掘調査や同時代建築の研究を重ね、復原案をまとめた。</p>' +
          '<p>その案を形にする事業で、設計・監理欄に記されるのが文部科学省と文化財建造物保存技術協会だ。木造の伝統的な姿を再現しつつ、基壇に免震装置を組み込み、現代の建築基準法に適合させた。古代の儀礼空間は、調査と行政、建築技術が交わって現在の建物になった。</p>'
      }
    },

    {
      id: 'seed-edward-elgar--diana',
      createdAt: '2026-12-23T14:03:11.240Z',
      updatedAt: '2026-12-23T14:03:11.240Z',
      a: W.gEdwardElgar,
      b: W.gDiana,
      context: {
        routeName: '追悼の音楽',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2007年の追悼礼拝',
        score: [3, 4, 4, 3],
        headline: '追悼礼拝に響いた\nエルガーの曲',
        slug: 'edward-elgar--diana',
        relation: 'エドワード・エルガー ── 2007年の追悼礼拝 ── ダイアナ',
        leftStation: 'エルガー',
        rightStation: 'ダイアナ',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>2007年、ダイアナの没後10年を記念する礼拝で、エルガーの「ニムロッド」が演奏された。</strong></p>' +
          '<p>礼拝の式次第には、エルガーの『エニグマ変奏曲』から「ニムロッド」を、アンドルー・ガント編曲でイントロイトとして演奏すると記されている。礼拝前の音楽にも、エルガーの弦楽セレナードが含まれていた。</p>' +
          '<p>二人を結んだのは、同時代の交流ではなく、ダイアナを追悼する公の場で選ばれた音楽だった。エルガーの作品は、英国の作曲家の曲が並ぶ式次第の中で、礼拝の導入を担った。</p>'
      }
    },

    {
      id: 'seed-fukuda-tsuneari--agawa-hiroyuki',
      createdAt: '2026-12-23T15:02:54.203Z',
      updatedAt: '2026-12-23T15:02:54.203Z',
      a: W.gFukudaTsuneari,
      b: W.gAgawaHiroyuki,
      context: {
        routeName: '葬送の言葉',
        label: 'CONTEXT',
        kind: '事実',
        hub: '福田恆存の葬儀',
        score: [3, 4, 3, 4],
        headline: '十二月の葬送に、\n阿川が弔辞を述べた。',
        slug: 'fukuda-tsuneari--agawa-hiroyuki',
        relation: '福田恆存 ── 福田恆存の葬儀 ── 阿川弘之',
        leftStation: '福田恆存',
        rightStation: '阿川弘之',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1994年12月9日、福田恆存の葬儀で、阿川弘之は弔辞を述べた。</strong></p>' +
          '<p>福田の葬儀を訪れた一人の記録によれば、会場は青山斎場で、阿川のほか、元東京大学総長の林健太郎も弔辞や挨拶に立った。肩書きだけが並ぶ関係ではなく、阿川は福田を送る場で言葉を託されたのである。</p>' +
          '<p>12月24日は、阿川弘之が1920年に生まれた日でもある。誕生日を示す日付から福田の葬儀へ目を移すと、二人の接点は、阿川が福田の最期を見送る役を担ったという、記録に残る一場面に結ばれる。</p>'
      }
    },

    {
      id: 'seed-jean-cocteau--edith-piaf',
      createdAt: '2026-12-23T15:26:30.313Z',
      updatedAt: '2026-12-23T15:26:30.313Z',
      a: W.gJeanCocteau,
      b: W.gEdithPiaf,
      context: {
        routeName: '歌と独白',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『Le Bel Indifférent』',
        score: [3, 4, 5, 5],
        headline: '歌姫の声に\n沈黙の相手',
        slug: 'jean-cocteau--edith-piaf',
        relation: 'ジャン・コクトー ── 『Le Bel Indifférent』 ── エディット・ピアフ',
        leftStation: 'コクトー',
        rightStation: 'ピアフ',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1940年、ジャン・コクトーはエディット・ピアフのために一幕劇『Le Bel Indifférent』を書いた。歌う女の切実な声を、相手役の沈黙が受け止める舞台である。</strong></p>' +
          '<p>ピアフは歌手として知られる一方、この作品では舞台の女を演じた。ホテルの一室で、彼女は帰りの遅い恋人を問い詰め、愛情や不安を言葉にする。男は新聞を読み、ひと言も返さない。</p>' +
          '<p>コクトーが用意したのは、歌声の華やかさとは別の、聞き手のいない独白だった。国立図書館の録音資料には、コクトーが作者、ピアフが声の出演者として記録されている。二人の接点は、書き手と歌手が一つの舞台で、声と沈黙を並べたところにある。</p>'
      }
    },

    {
      id: 'seed-katsura-morimura--sayuri-yoshinaga',
      createdAt: '2026-12-23T16:16:46.258Z',
      updatedAt: '2026-12-23T16:16:46.258Z',
      a: W.gKatsuraMorimura,
      b: W.gSayuriYoshinaga,
      context: {
        routeName: '原作から銀幕へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『私、違っているかしら』',
        score: [3, 4, 4, 3],
        headline: '森村桂の青春小説が\n吉永小百合主演映画へ',
        slug: 'katsura-morimura--sayuri-yoshinaga',
        relation: '森村桂 ── 『私、違っているかしら』 ── 吉永小百合',
        leftStation: '森村桂',
        rightStation: '吉永小百合',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>森村桂の『違っているかしら』は、翌1966年、吉永小百合主演の映画『私、違っているかしら』になった。</strong></p>' +
          '<p>原作は1965年に刊行されたエッセイで、森村のデビュー作でもある。映画では吉永が、出版社への就職を目指して壁にぶつかる大学生・白石桂を演じた。</p>' +
          '<p>日活の作品紹介は、社会や現実の壁にぶつかりながら成長する娘の姿を軸に据える。原作の題から一字加わった映画題には、主人公の名も重なる。森村の就職体験を土台にした文章が、吉永の演じる青春像として銀幕に移された。</p>'
      }
    },

    {
      id: 'seed-crime-and-punishment--uchida-roan',
      createdAt: '2026-12-23T16:42:10.726Z',
      updatedAt: '2026-12-23T16:42:10.726Z',
      a: W.crime,
      b: W.gUchidaRoan,
      context: {
        routeName: '明治の初訳',
        label: 'CONTEXT',
        kind: '事実',
        hub: '英訳からの重訳',
        score: [4, 4, 4, 3],
        headline: 'ロシアの小説が\n英語を渡って明治へ',
        slug: 'crime-and-punishment--uchida-roan',
        relation: '罪と罰 ── 英訳からの重訳 ── 内田魯庵',
        leftStation: '罪と罰',
        rightStation: '内田魯庵',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>明治25年、内田魯庵は英訳をもとに『罪と罰』の前半を訳し、日本で初めてドストエフスキー作品を紹介した。</strong></p>' +
          '<p>魯庵の訳は全編ではなく、原作の半分までで刊行が止まった。国文学研究資料館の復刻書誌は、明治25年刊の巻之一と明治26年刊の巻之二を挙げ、英訳本を用いた部分訳と説明している。</p>' +
          '<p>この翻訳には二葉亭四迷も協力し、国立国会図書館の展示解説は、二人の協同訳とも言われると記す。魯庵がロシア語の語感を再現しようとした仕事は、異国の小説を明治の日本語へ渡す試みでもあった。</p>'
      }
    },

    {
      id: 'seed-yoshida-shoin--shokasonjuku',
      createdAt: '2026-12-23T17:07:25.723Z',
      updatedAt: '2026-12-23T17:07:25.723Z',
      a: W.gYoshidaShoin,
      b: W.gShokasonjuku,
      context: {
        routeName: '萩の学び舎',
        label: 'CONTEXT',
        kind: '事実',
        hub: '松下村塾での学び',
        score: [2, 4, 4, 5],
        headline: '幼い松陰も通った\n名を継いだ学び舎',
        slug: 'yoshida-shoin--shokasonjuku',
        relation: '吉田松陰 ── 松下村塾での学び ── 松下村塾',
        leftStation: '吉田松陰',
        rightStation: '松下村塾',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>松下村塾は、松陰が教えた場所であると同時に、幼い松陰自身が通った学び舎でもあった。</strong></p>' +
          '<p>萩市の略年譜によれば、叔父の玉木文之進が自宅に塾を創始したのは1842年。松陰は兄の梅太郎らとそこに学んだ。塾は松陰が開いたものと思われがちだが、萩の松陰神社は、文之進が始めた私塾に名を付けたのが起こりだと説明する。</p>' +
          '<p>その後、松陰の外叔・久保五郎左衛門が開いた塾へ名称が引き継がれ、松陰が主宰したのは1857年に杉家隣の小屋を塾舎にしてからである。現在、萩の松陰神社境内に残る塾舎は、この時期のものだ。城下の家で始まった小さな学びの場は、教える人と建物を変えながら、同じ名をつないでいった。</p>'
      }
    },

    {
      id: 'seed-gustave-flaubert--the-sorrows-of-young-werther',
      createdAt: '2026-12-23T17:33:11.653Z',
      updatedAt: '2026-12-23T17:33:11.653Z',
      a: W.gGustaveFlaubert,
      b: W.gTheSorrowsOfYoungWerther,
      context: {
        routeName: '青春小説',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『十一月』への着想',
        score: [4, 4, 4, 5],
        headline: 'ウェルテルの影が\nフローベールの初期作に',
        slug: 'gustave-flaubert--the-sorrows-of-young-werther',
        relation: 'ギュスターヴ・フローベール ── 『十一月』への着想 ── 『若きウェルテルの悩み』',
        leftStation: 'フローベール',
        rightStation: '若きウェルテル',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>フローベールは1842年に書いた小説『十一月』で、ゲーテの『若きウェルテルの悩み』から着想を得ていた。</strong></p>' +
          '<p>フローベールはパリで法律を学んでいた時期に『十一月』を執筆し、1842年10月に完成させたとされる。フランス国立高等図書館学校の研究論文は、この作品にウェルテルの影響が感じられると記している。</p>' +
          '<p>『若きウェルテルの悩み』は1774年刊。ゲーテが若き日に経験した出来事をもとにした小説で、ヨーロッパ各地で読まれた。後のフローベールは、若い語り手の感情を描く自作に、先行する小説の影を重ねた。影響は単なる同時代の読書ではなく、作品を形づくる文学的な継承として確かめられる。</p>'
      }
    },

    {
      id: 'seed-yojimbo--highest-2-lowest',
      createdAt: '2026-12-23T17:57:31.294Z',
      updatedAt: '2026-12-23T17:57:31.294Z',
      a: W.gYojimbo,
      b: H2L,
      context: {
        routeName: '二つの抗争劇',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '二つの陣営を操る outsider',
        score: [4, 3, 4, 2],
        headline: '町の抗争から\nニューヨークの誘拐へ',
        slug: 'yojimbo--highest-2-lowest',
        relation: '黒澤明『用心棒』 ── 二つの陣営を操る outsider ── 『HIGHEST 2 LOWEST』',
        leftStation: '用心棒',
        rightStation: 'HIGHEST 2 LOWEST',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>『用心棒』と『HIGHEST 2 LOWEST』は、対立する二つの勢力の狭間に外から来た男を置く構図を共有する。</strong></p>' +
          '<p>1961年の『用心棒』では、浪人・桑畑三十郎が二つのやくざ勢力に割れた町へ流れ着き、両者を互いに争わせる。英国映画協会（BFI）は、この筋立てを作品紹介で説明している。</p>' +
          '<p>2025年の『HIGHEST 2 LOWEST』は、ニューヨークの音楽業界人が誘拐事件に巻き込まれる物語で、黒澤明『天国と地獄』の再解釈として発表された。共通するのは、共同体の内部にいる者ではなく、外から抗争のただ中に置かれた人物を軸に緊張を組み立てる点である。前者は二つのギャング、後者は身代金事件をめぐる人々と警察を中心に据える。両作に直接の制作上の関係があるとは確認できず、ここでは構図の重なりを結び目とする。</p>'
      }
    },

    {
      id: 'seed-a-midsummer-nights-dream--tsubouchi-shoyo',
      createdAt: '2026-12-23T18:51:59.787Z',
      updatedAt: '2026-12-23T18:51:59.787Z',
      a: W.gAMidsummerNightsDream,
      b: W.gTsubouchiShoyo,
      context: {
        routeName: '訳題のうつり変わり',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '「真夏の夜の夢」訳',
        score: [3, 4, 4, 3],
        headline: '夏至の夜が、\n日本で真夏になった。',
        slug: 'a-midsummer-nights-dream--tsubouchi-shoyo',
        relation: '『夏の夜の夢』 ── 「真夏の夜の夢」訳 ── 坪内逍遥',
        leftStation: '夏の夜の夢',
        rightStation: '坪内逍遥',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>坪内逍遥は『夏の夜の夢』を「真夏の夜の夢」と訳し、この題が日本で広く使われるきっかけをつくった。原題の midsummer night が指す季節を、日本語でどう表すかが訳題の違いにつながっている。</strong></p>' +
          '<p>坪内訳の『眞夏の夜乃夢』は早稲田大学出版部から刊行された。逍遥はシェイクスピアの翻訳を「わが国劇の向上に資するため」と位置づけ、英文学の紹介にとどめず、舞台で演じられる脚本を目指した。訳語の選択にも、作品を日本の劇場へ届けようとする姿勢が表れている。</p>' +
          '<p>一方、1940年に土居光知は「夏の夜の夢」と訳した。日本語版の解説によれば、英国の夏至の夜は日本で「真夏」と聞いて想像される季節感とは異なるため、土居は「夏の夜」を選んだという。同じ midsummer night を「真夏」とするか「夏」とするかで、題名が描く夜の印象も変わる。二つの訳題は、翻訳者が季節の言葉をどう受け止めたかを伝えている。</p>'
      }
    },

    {
      id: 'seed-gessho--shimazu-nariakira',
      createdAt: '2026-12-23T19:16:21.787Z',
      updatedAt: '2026-12-23T19:16:21.787Z',
      a: W.gGessho,
      b: W.gShimazuNariakira,
      context: {
        routeName: '斉彬と月照',
        label: 'CONTEXT',
        kind: '事実',
        hub: '斉彬の死と月照保護',
        score: [3, 4, 4, 5],
        headline: '斉彬の死が、\n月照を薩摩へ導く。',
        slug: 'gessho--shimazu-nariakira',
        relation: '月照 ── 斉彬の死と月照保護 ── 島津斉彬',
        leftStation: '月照',
        rightStation: '島津斉彬',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>安政5年（1858年）に島津斉彬が急死すると、月照は安政の大獄の弾圧を逃れ、斉彬の命で京都にいた西郷隆盛を頼って薩摩へ向かった。</strong></p>' +
          '<p>月照は清水寺成就院の僧で、将軍継嗣問題では一橋派に加わった。斉彬も一橋慶喜を次期将軍に推しており、月照は斉彬の幕政改革にも協力していたとされる。</p>' +
          '<p>斉彬の死後、藩の方針は変わり、薩摩藩庁は月照の保護を拒んで日向送りを命じた。斉彬の死は、月照を薩摩へ向かわせた契機であると同時に、彼の身を守るはずだった土地を危険な場所へ変えた。</p>'
      }
    },

    {
      id: 'seed-tim-burton--danny-elfman',
      createdAt: '2026-12-23T19:40:57.360Z',
      updatedAt: '2026-12-23T19:40:57.360Z',
      a: W.gTimBurton,
      b: W.gDannyElfman,
      context: {
        routeName: '歪んだ映画音楽',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ピーウィーの大冒険』',
        score: [3, 4, 5, 5],
        headline: '奇妙な映像に、\n音の居場所を作る。',
        slug: 'tim-burton--danny-elfman',
        relation: 'ティム・バートン ── 『ピーウィーの大冒険』 ── ダニー・エルフマン',
        leftStation: 'ティム・バートン',
        rightStation: 'ダニー・エルフマン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>ティム・バートンとダニー・エルフマンは、1985年の『ピーウィーの大冒険』から、映画の奇妙な世界を音で組み立てる共同作業を始めた。</strong></p>' +
          '<p>エルフマンは当時、オインゴ・ボインゴのリーダーだった。映画音楽の基礎やオーケストレーションに不安があったが、バンド仲間で編曲家のスティーブ・バーテックに助けられ、バートン監督作の音楽を担当することになった。</p>' +
          '<p>エルフマンは後年、この作品で初めて映像に合わせて自由に音楽を作り、他人の目を気にせず楽しめたと振り返っている。やがて二人の仕事は『ビートルジュース』や『バットマン』へ続き、作品ごとに、歪んだおとぎ話のような映像と、弾むリズムや大きくうねる管弦楽が出会うことになる。</p>'
      }
    },

    {
      id: 'seed-king-lear--tsubouchi-shoyo',
      createdAt: '2026-12-23T20:56:02.732Z',
      updatedAt: '2026-12-23T20:56:02.732Z',
      a: W.lLear,
      b: W.gTsubouchiShoyo,
      context: {
        routeName: '全訳の記念',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『シェークスピヤ全集』全40巻',
        score: [3, 3, 4, 4],
        headline: 'リア王を訳した人が\n全集で博物館を残す',
        slug: 'king-lear--tsubouchi-shoyo',
        relation: 'シェイクスピア『リア王』 ── 『シェークスピヤ全集』全40巻 ── 坪内逍遥',
        leftStation: 'リア王',
        rightStation: '坪内逍遥',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>坪内逍遥は『リア王』を「リヤ王」として訳し、その全訳を含む『シェークスピヤ全集』全40巻を完成させた。</strong></p>' +
          '<p>国立国会図書館の書誌には、明治45年（1912）刊の『リヤ王』が「坪内逍遥訳」と記録されている。シェイクスピアの名を日本語に移す仕事は、一作の翻訳にとどまらず、全作品を訳す長い営みへ広がった。</p>' +
          '<p>早稲田大学演劇博物館によれば、逍遥の古稀と、半生を傾けた全集の翻訳完成を記念して、同館は1928年に設立された。『リア王』から全集へ、そして演劇資料を集める場所へ。逍遥の翻訳は、作品を日本語で読めるようにしただけでなく、演劇を記録し研究する拠点の誕生にも結びついている。</p>'
      }
    },

    {
      id: 'seed-momoko-ishii--vermouth',
      createdAt: '2026-12-23T21:21:52.583Z',
      updatedAt: '2026-12-23T21:21:52.583Z',
      a: W.gMomokoIshii,
      b: W.gVermouth,
      context: {
        routeName: 'ベランダの酒',
        label: 'CONTEXT',
        kind: '事実',
        hub: '石井桃子のベランダ',
        score: [4, 4, 3, 3],
        headline: '客人がねだったのは、\nベランダのベルモット。',
        slug: 'momoko-ishii--vermouth',
        relation: '石井桃子 ── 石井桃子のベランダ ── ベルモット',
        leftStation: '石井桃子',
        rightStation: 'ベルモット',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>石井桃子の回想によれば、井伏鱒二と太宰治が突然自宅を訪ね、井伏はベランダでベルモットを所望した。</strong></p>' +
          '<p>石井のエッセイ「太宰さん」には、晩春か初夏、緑の葉が見えるベランダで井伏たちがベルモットを飲んだ光景が記されている。酒を飲まない家にベルモットがあったという話も伝わるが、本人の回想で確かめられるのは、訪問と一杯を求める井伏の声だ。</p>' +
          '<p>ベルモットはワインをベースに、ニガヨモギなどのハーブやスパイスで香味をつける酒である。石井の記憶に残ったのは酒の銘柄や味の評ではなく、緑を背にして客人が飲む、その短い景色だった。</p>'
      }
    },

    {
      id: 'seed-orson-welles--macbeth-shakespeare',
      createdAt: '2026-12-23T21:46:26.645Z',
      updatedAt: '2026-12-23T21:46:26.645Z',
      a: W.gOrsonWelles,
      b: W.gMacbethShakespeare,
      context: {
        routeName: '舞台を移す',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ヴードゥー・マクベス',
        score: [4, 3, 5, 4],
        headline: 'スコットランドから\nハイチの王宮へ',
        slug: 'orson-welles--macbeth-shakespeare',
        relation: 'オーソン・ウェルズ ── ヴードゥー・マクベス ── 『マクベス』',
        leftStation: 'オーソン・ウェルズ',
        rightStation: 'マクベス',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>1936年、オーソン・ウェルズはシェイクスピアの『マクベス』を、19世紀のハイチに舞台を移して演出した。</strong></p>' +
          '<p>ニューヨークの連邦劇場計画で生まれたこの上演は、「ヴードゥー・マクベス」と呼ばれた。舞台はスコットランドからハイチへ移され、魔女たちは呪術医に置き換えられた。</p>' +
          '<p>これは作品名が並ぶだけの関係ではない。ウェルズは戯曲の骨格を保ちながら、舞台の歴史と土地を変え、当時のアフリカ系アメリカ人俳優たちが古典劇の役を演じる場を作った。後年の1948年には、ウェルズ自身が映画版『マクベス』も監督している。</p>'
      }
    },

    {
      id: 'seed-ozu-yasujiro--ryu-chishu',
      createdAt: '2026-12-23T22:11:25.267Z',
      updatedAt: '2026-12-23T22:11:25.267Z',
      a: W.gOzuYasujiro,
      b: W.gRyuChishu,
      context: {
        routeName: '父を演じる',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『晩春』',
        score: [3, 4, 4, 5],
        headline: '小津が笠に託した\n父という役',
        slug: 'ozu-yasujiro--ryu-chishu',
        relation: '小津安二郎 ── 『晩春』 ── 笠智衆',
        leftStation: '小津安二郎',
        rightStation: '笠智衆',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>1949年、小津安二郎は『晩春』で笠智衆を父親役に起用した。小津と笠の仕事の結びつきは、『東京物語』より前にすでに形を結んでいた。</strong></p>' +
          '<p>『晩春』は広津和郎の小説「父と娘」を原作とし、結婚をめぐる父と娘の関係を描く。松竹の作品史によれば、小津がこの題材を日常の中で淡々と描いたのは本作が初めてとされ、笠は父親役を担った。</p>' +
          '<p>笠は当時まだ30代だった。翌年以降も二人は『麦秋』『お茶漬の味』『東京物語』などで仕事を重ねる。父親役での起用は、後年の小津映画で笠が担う家族の中の人物像へ続く、二人の共同作業の節目であった。</p>'
      }
    },

    {
      id: 'seed-frank-frazetta--tetsuo-hara',
      createdAt: '2026-12-23T22:36:56.153Z',
      updatedAt: '2026-12-23T22:36:56.153Z',
      a: W.gFrankFrazetta,
      b: W.gTetsuoHara,
      context: {
        routeName: '画風の原点',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'フラゼッタの挿絵',
        score: [4, 4, 5, 4],
        headline: '北斗の拳の絵に\n宿る米国の巨匠',
        slug: 'frank-frazetta--tetsuo-hara',
        relation: 'フランク・フラゼッタ ── フラゼッタの挿絵 ── 原哲夫',
        leftStation: 'フラゼッタ',
        rightStation: '原哲夫',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>原哲夫は『北斗の拳』の絵を描く際、フランク・フラゼッタの挿絵を参考にしたと語っている。</strong></p>' +
          '<p>2000年の対談で原は、作品の参考にした画家としてフラゼッタとニール・アダムスを挙げた。さらに、黒王号の仕事は「全部フラゼッタのおかげ」と話している。</p>' +
          '<p>原がフラゼッタに出会ったのは、高校時代に洋書店で探しものをしていたときだったという。探していたニール・アダムスの本は見つからず、棚で偶然見つけたフラゼッタの絵を研究しはじめた。その影響は、ただの憧れで終わらず、『北斗の拳』の人物や馬の描写へつながった。</p>'
      }
    },

    {
      id: 'seed-david-bowie--ryuichi-sakamoto',
      createdAt: '2026-12-23T23:03:17.562Z',
      updatedAt: '2026-12-23T23:03:17.562Z',
      a: W.bowie,
      b: W.gRyuichiSakamoto,
      context: {
        routeName: '誌面の対話',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1979年の雑誌対談',
        score: [4, 4, 4, 4],
        headline: 'スターと教授、\n誌面で向き合う',
        slug: 'david-bowie--ryuichi-sakamoto',
        relation: 'デヴィッド・ボウイ ── 1979年の雑誌対談 ── 坂本龍一',
        leftStation: 'デヴィッド・ボウイ',
        rightStation: '坂本龍一',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>1979年、坂本龍一は雑誌『ニューミュージック・マガジン』でデヴィッド・ボウイにインタビューした。</strong></p>' +
          '<p>当時、坂本は前年にソロアルバム『千のナイフ』を発表したばかりだった。対談では音楽や文学、ボウイのアルバム『ロウ』などが話題になり、坂本がブライアン・イーノへの関心を口にすると、ボウイはイーノの発想力やシンセサイザーについて語った。</p>' +
          '<p>二人の接点は、1983年公開の映画『戦場のメリークリスマス』で共演するより前に、誌面の聞き手と話し手として生まれていた。のちに同じ映画の現場で過ごす二人を知ってから読むと、この対談はその交流の早い記録として見えてくる。</p>'
      }
    },

    {
      id: 'seed-teresa-teng--mother-teresa',
      createdAt: '2026-12-24T00:16:52.039Z',
      updatedAt: '2026-12-24T00:16:52.039Z',
      a: W.gTeresaTeng,
      b: W.gMotherTeresa,
      context: {
        routeName: '海を越えた名',
        label: 'CONTEXT',
        kind: '似ている',
        hub: 'テレサという名',
        score: [4, 3, 3, 4],
        headline: '歌手と修道女\n重なる洗礼名',
        slug: 'teresa-teng--mother-teresa',
        relation: 'テレサ・テン ── テレサという名 ── マザー・テレサ',
        leftStation: 'テレサ・テン',
        rightStation: 'マザー・テレサ',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>テレサ・テンとマザー・テレサは、ともにカトリックに結びつく「テレサ」の名を持つが、その名の由来は同じではない。</strong></p>' +
          '<p>テレサ・テンの英語名「Teresa」は、マザー・テレサにちなんだとも、教会に通っていた頃のクリスチャンネームを用いたとも伝えられてきた。取材を続けてきたノンフィクション作家の平野久美子は、祖母の墓に刻まれた聖名などを手がかりに、後者の可能性を記している。</p>' +
          '<p>マザー・テレサは1910年、スコピエにアグネス・ゴンジャとして生まれた。カトリック中央協議会の略歴によれば、1929年にダージリンで修練を始めた際、修道名をテレサとした。二人を結ぶのは確認できる面識や影響関係ではなく、異なる道筋で名乗られた同じ名である。</p>'
      }
    },

    {
      id: 'seed-kobayashi-takiji--sabu',
      createdAt: '2026-12-24T00:42:13.625Z',
      updatedAt: '2026-12-24T00:42:13.625Z',
      a: W.gKobayashiTakiji,
      b: W.gSabu,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '映画『蟹工船』',
        score: [3, 3, 4, 4],
        headline: '多喜二の船は、\nSABUの映画へ。',
        slug: 'kobayashi-takiji--sabu',
        relation: '小林多喜二 ── 映画『蟹工船』 ── SABU',
        leftStation: '小林多喜二',
        rightStation: 'SABU',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>小林多喜二の小説『蟹工船』を、SABUは脚本も兼ねて2009年に映画化した。</strong></p>' +
          '<p>原作は、蟹を捕り船内で缶詰に加工する漁船を舞台に、過酷な環境で働く労働者を描いたプロレタリア文学である。映画版は2009年7月4日に公開され、SABUが監督と脚本を担当した。</p>' +
          '<p>日本映画データベースは、映画が原作の労働者たちの悲哀を現代的な視点を加えて描いたと紹介する。物語の舞台となる船と労働の構図を受け継ぎながら、映画はブラックユーモアを含むパンクな調子を加えた。多喜二の小説が映画でどんな手触りに変わるかを追える接点である。</p>'
      }
    },

    {
      id: 'seed-masaoka-shiki--yamada-futaro',
      createdAt: '2026-12-24T01:07:50.998Z',
      updatedAt: '2026-12-24T01:07:50.998Z',
      a: W.gMasaokaShiki,
      b: W.gYamadaFutaro,
      context: {
        routeName: '病床と食卓',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『正岡子規の献立』',
        score: [4, 4, 3, 3],
        headline: '病床の食卓を、\n作家が読み解いた。',
        slug: 'masaoka-shiki--yamada-futaro',
        relation: '正岡子規 ── 『正岡子規の献立』 ── 山田風太郎',
        leftStation: '正岡子規',
        rightStation: '山田風太郎',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>山田風太郎は随筆「正岡子規の献立」で、病床にあった子規の食事記録を取り上げ、その大食を「迫りくる死に抵抗するもの」と読んだ。</strong></p>' +
          '<p>子規は『仰臥漫録』に、病床での日々の食事を書き残した。台東区の文化案内によれば、小さな菓子パンを十数個食べた日もあり、甘いものや果物を好んだという。食事の記録は、身動きの難しい日々に何を口にしたかを伝える具体的な資料である。</p>' +
          '<p>風太郎はその献立を、栄養の一覧としてではなく、死を前にした人の食べる力として読んだ。二人を結ぶのは、病床の記録と、それを後年の作家が読み直した一篇の随筆である。</p>'
      }
    },

    {
      id: 'seed-macbeth-shakespeare--william-shakespeare',
      createdAt: '2026-12-24T01:32:25.172Z',
      updatedAt: '2026-12-24T01:32:25.172Z',
      a: W.gMacbethShakespeare,
      b: W.lShakespeare,
      context: {
        routeName: '作者から初演へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『マクベス』',
        score: [1, 4, 3, 5],
        headline: '王の時代を映した\nシェイクスピア悲劇',
        slug: 'macbeth-shakespeare--william-shakespeare',
        relation: '『マクベス』 ── 作者 ── ウィリアム・シェイクスピア',
        leftStation: '『マクベス』',
        rightStation: 'シェイクスピア',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>『マクベス』はシェイクスピアの戯曲で、1606年ごろ宮廷で上演された可能性が高い作品である。</strong></p>' +
          '<p>正確な執筆年は定まらないが、スコットランド王ジェームズ六世がイングランド王ジェームズ一世となった後の時代に書かれたとみられる。王への称揚や、火薬陰謀事件裁判への言及が年代を考える手がかりになる。</p>' +
          '<p>シェイクスピアはラファエル・ホリンシェッドの年代記にあるスコットランド史を素材にした。史書ではバンクォーもダンカン王を倒す計画に加わるが、戯曲では王の祖先とされたバンクォーを敵対者として描き直している。伝承を舞台に移す際、当時の王権への目配りも働いていた。</p>'
      }
    },

    {
      id: 'seed-danny-elfman--bridget-fonda',
      createdAt: '2026-12-24T01:57:53.647Z',
      updatedAt: '2026-12-24T01:57:53.647Z',
      a: W.gDannyElfman,
      b: W.gBridgetFonda,
      context: {
        routeName: '結婚の知らせ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2003年の結婚',
        score: [2, 3, 2, 2],
        headline: '作曲家と女優、\n結婚の知らせ。',
        slug: 'danny-elfman--bridget-fonda',
        relation: 'ダニー・エルフマン ── 2003年の結婚 ── ブリジット・フォンダ',
        leftStation: 'ダニー・エルフマン',
        rightStation: 'ブリジット・フォンダ',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>作曲家ダニー・エルフマンと女優ブリジット・フォンダは、2003年に結婚した。</strong></p>' +
          '<p>結婚の発表を伝えた2003年12月の記事によれば、式はロサンゼルス近郊で行われ、披露宴は市内のレストランだった。発表したのはフォンダの広報担当者である。</p>' +
          '<p>記事はフォンダを『シングル・ホワイト・フィメール』や『ジャッキー・ブラウン』の出演者として紹介し、エルフマンをオインゴ・ボインゴの元フロントマンで、『スパイダーマン』などの映画音楽を手がけた作曲家として伝える。映画の音をつくる人と、画面に立つ人。その二人の接点は、作品のクレジットではなく結婚の知らせに記録された。</p>'
      }
    },

    {
      id: 'seed-kojiki--genmei-tenno',
      createdAt: '2026-12-24T02:22:48.324Z',
      updatedAt: '2026-12-24T02:22:48.324Z',
      a: W.gKojiki,
      b: W.gGenmeiTenno,
      context: {
        routeName: '編纂の勅命',
        label: 'CONTEXT',
        kind: '事実',
        hub: '711年の編纂命令',
        score: [3, 3, 4, 5],
        headline: '語り継がれた記録を、\n天皇の命で一冊に。',
        slug: 'kojiki--genmei-tenno',
        relation: '『古事記』 ── 711年の編纂命令 ── 元明天皇',
        leftStation: '『古事記』',
        rightStation: '元明天皇',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>元明天皇は711年、太安万侶に稗田阿礼が伝えた内容の筆録を命じ、翌年に『古事記』の献上を受けた。</strong></p>' +
          '<p>この書の編纂は、元明天皇の時代に突然始まったわけではない。国立公文書館の解説によれば、天武天皇が稗田阿礼に記録を誦習させたところから始まり、天武の死で中断した事業を、元明天皇の命を受けた太安万侶が引き継いだ。</p>' +
          '<p>奈良県の解説は、元明天皇が和銅4年（711）に選録を命じ、翌年に献上されたとする。『古事記』の序文にも、和銅5年正月二十八日の日付と、三巻を献上する旨が記される。古い伝承を文字にまとめる仕事を、元明天皇は命じ、完成した書を受け取ったのである。</p>'
      }
    },

    {
      id: 'seed-minority-report-2002--war-of-the-worlds-2005',
      createdAt: '2026-12-24T02:47:49.376Z',
      updatedAt: '2026-12-24T02:47:49.376Z',
      a: W.gMinorityReport2002,
      b: W.wotwfilm,
      context: {
        routeName: '未来を映すSF',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'スティーヴン・スピルバーグ',
        score: [2, 3, 4, 5],
        headline: '予知する未来、\n侵略される未来',
        slug: 'minority-report-2002--war-of-the-worlds-2005',
        relation: 'スティーヴン・スピルバーグ『マイノリティ・リポート』 ── スティーヴン・スピルバーグ ── スピルバーグ『宇宙戦争』',
        leftStation: 'マイノリティ・リポート',
        rightStation: '宇宙戦争',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>2002年の『マイノリティ・リポート』と2005年の『宇宙戦争』は、スピルバーグが9・11後の世界をSF映画の形で見つめた二作である。</strong></p>' +
          '<p>『マイノリティ・リポート』では、未来の犯罪を予知する制度を通して、監視や自由の問題が描かれる。制作デザイナーのアレックス・マクダウェルは、脚本より先に未来世界を設計し、スピルバーグや未来学者、MITメディアラボなどと議論を重ねたと記している。</p>' +
          '<p>一方『宇宙戦争』は、H・G・ウェルズの小説を現代に置き換え、異星からの攻撃に遭う一家を通して危機を描く。制作会社アンブリンは、この二作を「9・11後の世界」をジャンル映画で考えるスピルバーグの作品として並べている。予測で危機を防ごうとする未来と、突如として危機に襲われる現在。その違いを挟んで、二作は同じ時代への問いを共有する。</p>'
      }
    },

    {
      id: 'seed-albert-einstein--taisho-emperor',
      createdAt: '2026-12-24T03:40:59.709Z',
      updatedAt: '2026-12-24T03:40:59.709Z',
      a: W.gAlbertEinstein,
      b: W.gTaishoEmperor,
      context: {
        routeName: '皇室謁見',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1922年の訪日謁見',
        score: [4, 3, 3, 2],
        headline: '相対性理論の人、\n天皇に謁見する。',
        slug: 'albert-einstein--taisho-emperor',
        relation: 'アルベルト・アインシュタイン ── 1922年の訪日謁見 ── 大正天皇',
        leftStation: 'アインシュタイン',
        rightStation: '大正天皇',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>1922年の日本滞在中、アインシュタインは大正天皇に謁見した。世界的な物理学者と第123代天皇は、訪日中の一度の面会でつながる。</strong></p>' +
          '<p>アインシュタイン夫妻は改造社社長・山本実彦に招かれ、1922年11月に来日した。講演旅行を組んだ山本は、天皇・皇后との面会も手配していたと、フロリダ大学図書館の展示資料は説明している。</p>' +
          '<p>訪日は43日間に及び、東京をはじめ各地で講演が行われた。訪問の話題が科学者の講壇にとどまらず宮廷にも届いたことは、当時のアインシュタインの国際的な名声と、歓迎の広がりを示す接点である。</p>'
      }
    },

    {
      id: 'seed-risa-wataya--blossom-2026',
      createdAt: '2026-12-24T04:04:52.090Z',
      updatedAt: '2026-12-24T04:04:52.090Z',
      a: W.gRisaWataya,
      b: W.gBlossom2026,
      context: {
        routeName: '主題歌の原作',
        label: 'CONTEXT',
        kind: '事実',
        hub: '主題歌の原作小説',
        score: [4, 4, 5, 4],
        headline: '朝ドラの歌に、\n小説家が原作を。',
        slug: 'risa-wataya--blossom-2026',
        relation: '綿矢りさ ── 主題歌の原作小説 ── ブラッサム',
        leftStation: '綿矢りさ',
        rightStation: 'ブラッサム',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>2026年7月23日、綿矢りさが『ブラッサム』の主題歌の原作小説を書き下ろしたと発表された。</strong></p>' +
          '<p>『ブラッサム』は、宇野千代をモデルにした2026年度後期の連続テレビ小説である。ドラマ自体に原作はないが、主題歌を制作するYOASOBIのため、綿矢が別に小説を書いた。</p>' +
          '<p>綿矢は、宇野の尽きない生命力を桜の木になぞらえて書いたとコメントしている。ドラマの物語をそのまま小説化したのではなく、主題歌が生まれる手前に一篇の小説を置く。朝の連続テレビ小説と、物語から音楽を作るユニットの接点を、綿矢の書き下ろしが担った。</p>'
      }
    },

    {
      id: 'seed-tatsuya-nakadai--tetsuro-tanba',
      createdAt: '2026-12-24T04:29:17.753Z',
      updatedAt: '2026-12-24T04:29:17.753Z',
      a: W.gTatsuyaNakadai,
      b: W.gTetsuroTanba,
      context: {
        routeName: '時代劇の火花',
        label: 'CONTEXT',
        kind: '事実',
        hub: '五社英雄『御用金』',
        score: [3, 4, 4, 5],
        headline: '真剣の緊張から\n神隠しの謎へ',
        slug: 'tatsuya-nakadai--tetsuro-tanba',
        relation: '仲代達矢 ── 五社英雄『御用金』 ── 丹波哲郎',
        leftStation: '仲代達矢',
        rightStation: '丹波哲郎',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>仲代達矢と丹波哲郎は、五社英雄監督の時代劇『御用金』で、神隠しの謎をはさみ対峙した。</strong></p>' +
          '<p>仲代が演じる浪人・孫兵衞は、漁村から漁民が一夜にして消えた出来事の秘密を知る。丹波が演じる家老・六郷帯刀らは、その前に立ちはだかる。静かな海辺の失踪が、藩の権力をめぐる対決へと姿を変える。</p>' +
          '<p>二人の共演はこれが初めてではない。仲代が主演した小林正樹『切腹』では、丹波との決闘場面に真剣が使われたと紹介されている。刃の間合いをめぐる緊張を経て、『御用金』では二人の世界が、藩と漁村を覆う謎のなかで再びぶつかる。</p>'
      }
    },

    {
      id: 'seed-tsuji-masanobu--zhang-zuolin',
      createdAt: '2026-12-24T04:54:57.889Z',
      updatedAt: '2026-12-24T04:54:57.889Z',
      a: W.gTsujiMasanobu,
      b: W.gZhangZuolin,
      context: {
        routeName: '奉天の葬儀',
        label: 'CONTEXT',
        kind: '事実',
        hub: '張作霖の葬儀',
        score: [4, 2, 4, 4],
        headline: '死後九年、奉天で\n辻政信が葬儀を営む',
        slug: 'tsuji-masanobu--zhang-zuolin',
        relation: '辻政信 ── 張作霖の葬儀 ── 張作霖',
        leftStation: '辻政信',
        rightStation: '張作霖',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>1937年5月、奉天郊外の寺に安置されていた張作霖の葬儀を、辻政信は満洲国協和会の名で執り行った。</strong></p>' +
          '<p>張作霖は1928年に死去し、遺体は長く葬られずに置かれていた。満洲を拠点に権勢を築いた人物の死後の時間に、関東軍参謀として奉天にいた辻が関わる。二人の接点は、生前の政治や軍事ではなく、遅れてきた葬儀だった。</p>' +
          '<p>辻はこの時期、満洲国協和会の理念づくりにも関与していた。葬儀を協和会の名で営むという形式は、張作霖の遺体を弔う場が、当時の満洲の政治的な枠組みの中にも置かれたことを示す。奉天という場所には、張のかつての勢力と、彼の死後に形づくられた秩序が重なっていた。</p>'
      }
    },

    {
      id: 'seed-yukio-mishima--manyoshu',
      createdAt: '2026-12-24T05:20:21.963Z',
      updatedAt: '2026-12-24T05:20:21.963Z',
      a: W.gYukioMishima,
      b: W.gManyoshu,
      context: {
        routeName: '防人歌の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '防人歌4373番',
        score: [4, 3, 4, 4],
        headline: '古代の防人歌が、\n隊の名になった。',
        slug: 'yukio-mishima--manyoshu',
        relation: '三島由紀夫 ── 防人歌4373番 ── 『万葉集』',
        leftStation: '三島由紀夫',
        rightStation: '万葉集',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>三島由紀夫は1968年、隊の名称を『万葉集』巻二十の防人歌にちなみ「楯の会」と改めた。</strong></p>' +
          '<p>歌番号4373の歌は、下野国から筑紫へ向かう防人が「大君の醜の御楯」として出立する心を詠んだものだ。『万葉集』には防人やその家族の歌が収められ、家族との別れや故郷への思いを伝える歌も多い。</p>' +
          '<p>三島が古歌から取り出した「楯」は、古代の一首を近代の組織名へ移す選択だった。歌の言葉は残りながら、家族と故郷を離れる防人の歌が、三島の隊の掲げる名として新たな文脈を得た。</p>'
      }
    },

    {
      id: 'seed-merry-christmas-mr-lawrence--ryuichi-sakamoto',
      createdAt: '2026-12-24T06:10:21.920Z',
      updatedAt: '2026-12-24T06:10:21.920Z',
      a: W.merryxmas,
      b: W.gRyuichiSakamoto,
      context: {
        routeName: '映画音楽の初陣',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '初の映画音楽',
        score: [3, 5, 4, 5],
        headline: '初めての映画音楽が、\n大島渚の戦場に鳴る。',
        slug: 'merry-christmas-mr-lawrence--ryuichi-sakamoto',
        relation: '大島渚『戦場のメリークリスマス』 ── 初の映画音楽 ── 坂本龍一',
        leftStation: '戦場のメリークリスマス',
        rightStation: '坂本龍一',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>坂本龍一は、大島渚『戦場のメリークリスマス』で初めて映画音楽を手がけた。映画では作曲に加え、ヨノイ大尉も演じている。</strong></p>' +
          '<p>国立映画アーカイブは、本作を坂本が初めて映画音楽に取り組んだ作品と紹介し、それが転機になったと本人が語ったことも記している。1983年の作品情報では、坂本の担当として音楽とヨノイ大尉の名が並ぶ。</p>' +
          '<p>全音楽譜出版社の刊行情報によれば、公開年の1983年8月には、坂本自身が映画音楽を全面的にピアノ用にした楽譜集が発売された。映画のために書かれた音楽が、公開と同じ年にピアノ独奏の形でも届けられたのである。</p>'
      }
    },

    {
      id: 'seed-rock-and-roll-hall-of-fame--eric-clapton',
      createdAt: '2026-12-24T06:36:15.496Z',
      updatedAt: '2026-12-24T06:36:15.496Z',
      a: W.gRockAndRollHallOfFame,
      b: W.gEricClapton,
      context: {
        routeName: '三度の殿堂入り',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ヤードバーズ、クリーム、ソロ',
        score: [3, 4, 4, 5],
        headline: '三度くぐった殿堂の扉\n三つの名義で',
        slug: 'rock-and-roll-hall-of-fame--eric-clapton',
        relation: 'ロックの殿堂 ── ヤードバーズ、クリーム、ソロ ── エリック・クラプトン',
        leftStation: 'ロックの殿堂',
        rightStation: 'エリック・クラプトン',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>エリック・クラプトンは、ヤードバーズ、クリーム、ソロの三つの名義でロックの殿堂入りした唯一のアーティストである。</strong></p>' +
          '<p>クリーブランドの湖畔に建つ殿堂は、ロックの歴史を記録する博物館でもある。クラプトンの名は、一人のギタリストの歩みとしてだけでなく、異なる編成で残した仕事ごとに殿堂の記録へ刻まれている。</p>' +
          '<p>最初はヤードバーズの一員として1992年、翌年はクリーム、そして2000年にはソロ活動で選ばれた。バンドの一員からソロへと、同じ人物のキャリアを三つの入口からたどれるところに、この殿堂とのつながりの面白さがある。</p>'
      }
    },

    {
      id: 'seed-tetsuo-hara--sakigake-otokojuku',
      createdAt: '2026-12-24T07:02:10.037Z',
      updatedAt: '2026-12-24T07:02:10.037Z',
      a: W.gTetsuoHara,
      b: W.gSakigakeOtokojuku,
      context: {
        routeName: 'ジャンプの格闘路線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『北斗の拳』の人気',
        score: [3, 4, 4, 4],
        headline: '拳の人気が、\n塾の物語を動かす。',
        slug: 'tetsuo-hara--sakigake-otokojuku',
        relation: '原哲夫 ── 『北斗の拳』の人気 ── 『魁!!男塾』',
        leftStation: '原哲夫',
        rightStation: '魁!!男塾',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『魁!!男塾』の格闘漫画への転換には、原哲夫が作画を担った『北斗の拳』の人気が関わっていた。</strong></p>' +
          '<p>宮下あきらは連載35周年のインタビューで、当時の『週刊少年ジャンプ』では『北斗の拳』や『ドラゴンボール』が人気であり、自身もバトルを描けば読者投票が集まるため、格闘描写を増やしていったと語っている。『男塾』は学園ギャグ漫画として始まり、読者の反応を受けてバトル漫画へ移っていった。</p>' +
          '<p>『北斗の拳』は1983年に連載を開始し、1985年に始まった『男塾』と同じ誌面を支えた。二作のつながりは、作者同士の直接交流ではなく、先行作の人気が後続作の誌面上の方向を押したという、週刊連載の現場にある。</p>'
      }
    },

    {
      id: 'seed-kings-ransom--yojimbo',
      createdAt: '2026-12-24T07:26:57.466Z',
      updatedAt: '2026-12-24T07:26:57.466Z',
      a: KINGS,
      b: W.gYojimbo,
      context: {
        routeName: '黒澤の二つの道',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '黒澤明',
        score: [4, 3, 4, 2],
        headline: '誘拐劇の原作と、\n宿場町の用心棒。',
        slug: 'kings-ransom--yojimbo',
        relation: 'エド・マクベイン『キングの身代金』 ── 黒澤明 ── 黒澤明『用心棒』',
        leftStation: 'キングの身代金',
        rightStation: '用心棒',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>黒澤明は『キングの身代金』を『天国と地獄』に映画化し、その二年前には『用心棒』を監督していた。</strong></p>' +
          '<p>『用心棒』は1961年4月に公開された。黒澤は、二つの暴力団が支配する町に現れる浪人を描き、西部劇を含むジャンルの約束事を取り入れた。</p>' +
          '<p>続いて黒澤は東宝に『キングの身代金』の映画化権を買わせ、1962年後半に撮影、1963年3月に『天国と地獄』として公開した。誘拐をめぐる小説と、宿場町の浪人を描く映画は、同じ監督の仕事を介してつながる。黒澤が小説を映画化した記録はあるが、『用心棒』が小説から影響を受けたという根拠は確認できない。</p>'
      }
    },

    {
      id: 'seed-gedo-senki-2006--hagiwara-sakutaro',
      createdAt: '2026-12-24T07:51:59.502Z',
      updatedAt: '2026-12-24T07:51:59.502Z',
      a: W.gGedoSenki2006,
      b: W.gHagiwaraSakutaro,
      context: {
        routeName: '詩から歌へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '「テルーの唄」',
        score: [4, 4, 5, 4],
        headline: '百年前の詩が、\n映画の歌になる。',
        slug: 'gedo-senki-2006--hagiwara-sakutaro',
        relation: '『ゲド戦記』 ── 「テルーの唄」 ── 萩原朔太郎',
        leftStation: 'ゲド戦記',
        rightStation: '萩原朔太郎',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>映画『ゲド戦記』の挿入歌「テルーの唄」は、萩原朔太郎の詩「こころ」に着想を得て生まれた。</strong></p>' +
          '<p>制作準備中、プロデューサーの鈴木敏夫は手嶌葵のデモテープを聴き、朔太郎の「こころ」を思い出したという。鈴木から詩を聞いた宮崎吾朗監督は、翌日に詞を書き上げ、谷山浩子が曲をつけた。</p>' +
          '<p>二つをつなぐのは、作品の背景にある孤独の感触だ。ジブリの説明によれば、この歌はテルーの人物像だけでなく、物語全体にも影響した。朔太郎の詩は映画の中で歌に姿を変え、物語を支える一片になった。</p>'
      }
    },

    {
      id: 'seed-eisaku-sato--sohachi-yamaoka',
      createdAt: '2026-12-24T08:19:02.755Z',
      updatedAt: '2026-12-24T08:19:02.755Z',
      a: W.gEisakuSato,
      b: W.gSohachiYamaoka,
      context: {
        routeName: '家康を読む政治',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『徳川家康』への言及',
        score: [3, 3, 4, 3],
        headline: '首相が推した家康を\n作家が弔った',
        slug: 'eisaku-sato--sohachi-yamaoka',
        relation: '佐藤栄作 ── 『徳川家康』への言及 ── 山岡荘八',
        leftStation: '佐藤栄作',
        rightStation: '山岡荘八',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>佐藤栄作は山岡荘八の小説『徳川家康』を称賛し、のちに山岡は佐藤の国民葬で友人代表として追悼の辞を述べた。</strong></p>' +
          '<p>いま二人の名が結び直される入口は、弔辞だけではない。山岡が1950年から連載した『徳川家康』は、経営者たちにも読まれた作品で、出版関係者らの座談会記録によれば、佐藤は1963年の『新刊展望』で「政治、軍略、経済から宗教まで」問題を網羅すると評した。</p>' +
          '<p>1975年6月16日、日本武道館で佐藤の国民葬が営まれ、山岡は友人代表として追悼の辞を述べた。小説への評価と葬儀での言葉は別々の記録に残るが、政治家と作家の間にあった接点を、作品と人物の両側からたどることができる。</p>'
      }
    },

    {
      id: 'seed-ishiro-honda--akira-ifukube',
      createdAt: '2026-12-24T09:06:48.590Z',
      updatedAt: '2026-12-24T09:06:48.590Z',
      a: W.gIshiroHonda,
      b: W.gAkiraIfukube,
      context: {
        routeName: '怪獣の音景',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ゴジラ映画の音',
        score: [3, 4, 5, 5],
        headline: '轟音の底で、\n音楽が語る。',
        slug: 'ishiro-honda--akira-ifukube',
        relation: '本多猪四郎 ── ゴジラ映画の音 ── 伊福部昭',
        leftStation: '本多猪四郎',
        rightStation: '伊福部昭',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>本多猪四郎と伊福部昭は、1954年の『ゴジラ』で出会い、以後も複数のゴジラ映画をともに作った。</strong></p>' +
          '<p>本多は1975年の文章で、初回の打ち合わせでは怪獣の姿も音もまだつかみにくかったと振り返る。伊福部は撮影された画を見て作曲すると答え、やがて映画のテーマ音楽が生まれた。</p>' +
          '<p>本多が耳を澄ませたのは、轟音の外側ではなく、その底だった。ビルの倒壊やジェット機の音が鳴る場面でも、伊福部の音楽は要所で効果音と響き合い、厚い音の層から観客へ届く。怪獣の巨大さを画面だけでなく、音の重なりで立ち上げる二人の仕事である。</p>'
      }
    },

    {
      id: 'seed-senda-koreya--bertolt-brecht',
      createdAt: '2026-12-24T09:32:49.089Z',
      updatedAt: '2026-12-24T09:32:49.089Z',
      a: W.gSendaKoreya,
      b: W.gBertoltBrecht,
      context: {
        routeName: '翻訳から舞台へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ブレヒト作品の翻訳・上演',
        score: [4, 4, 5, 4],
        headline: 'ベルリン発の戯曲が\n東京の舞台に立った。',
        slug: 'senda-koreya--bertolt-brecht',
        relation: '千田是也 ── ブレヒト作品の翻訳・上演 ── ベルトルト・ブレヒト',
        leftStation: '千田是也',
        rightStation: 'ベルトルト・ブレヒト',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>ベルリンに学んだ千田是也は、帰国後、ブレヒトの戯曲を日本語に移し、俳優座の舞台にかけた。</strong></p>' +
          '<p>千田は1927年にドイツへ渡り、ベルリンのラインハルト演劇学校で演劇を学んだ。帰国後の1932年には、ブレヒトの『三文オペラ』を翻案した『乞食芝居』を上演している。ドイツでの学びが、ブレヒト作品との接点を運んだ。</p>' +
          '<p>戦後、千田は俳優座でブレヒト劇を繰り返し演出した。劇団の公演記録には、1967年の『肝っ玉おっ母とその子供たち』、1968年の『コーカサスの白墨の輪』などが並ぶ。翻訳紹介から舞台上演へ、千田はドイツの劇作家の作品を日本の演劇現場につないだ。</p>'
      }
    },

    {
      id: 'seed-brazil--battleship-potemkin',
      createdAt: '2026-12-24T09:57:20.163Z',
      updatedAt: '2026-12-24T09:57:20.163Z',
      a: W.brazil,
      b: W.gBattleshipPotemkin,
      context: {
        routeName: '階段の引用',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'オデッサの階段',
        score: [4, 3, 4, 4],
        headline: '乳母車は床磨き機へ\n階段の場面を受け継ぐ',
        slug: 'brazil--battleship-potemkin',
        relation: 'テリー・ギリアム『未来世紀ブラジル』 ── オデッサの階段 ── セルゲイ・エイゼンシュテイン『戦艦ポチョムキン』',
        leftStation: '未来世紀ブラジル',
        rightStation: '戦艦ポチョムキン',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>『未来世紀ブラジル』の床磨き機が階段を下る場面は、『戦艦ポチョムキン』の「オデッサの階段」を意識して作られた。</strong></p>' +
          '<p>『戦艦ポチョムキン』は1925年公開のサイレント映画で、撃たれた母親の手を離れた乳母車が階段を落ちていく場面で知られる。階段を進む兵士たちと、制御を失って落ちる乳母車。その動きの組み合わせは、後の映画にも引用されてきた。</p>' +
          '<p>ギリアムは撮影時の工夫を振り返り、清掃員が撃たれた後に清掃機が階段を転がり落ちる場面を「ポチョムキンのように」と説明している。乳母車が業務用の機械に置き換わっても、階段を下るものの不安定な運動と、周囲の暴力を並べる構図が残る。映画史の記憶を、ギリアムは日々の仕事道具で引き継いだ。</p>'
      }
    },

    {
      id: 'seed-jean-jacques-rousseau--david-hume',
      createdAt: '2026-12-24T10:22:56.414Z',
      updatedAt: '2026-12-24T10:22:56.414Z',
      a: W.gJeanJacquesRousseau,
      b: W.gDavidHume,
      context: {
        routeName: '友情と決裂',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1766年の英国滞在と決裂',
        score: [4, 4, 5, 4],
        headline: '亡命を助けた哲学者\n友情は一年で決裂',
        slug: 'jean-jacques-rousseau--david-hume',
        relation: 'ジャン＝ジャック・ルソー ── 1766年の英国滞在と決裂 ── デイヴィッド・ヒューム',
        leftStation: 'ルソー',
        rightStation: 'ヒューム',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>ルソーの英国亡命を助けたヒュームは、住まい探しや年金の手配まで担ったが、二人は1766年に決裂した。</strong></p>' +
          '<p>ルソーは迫害を逃れてイギリスへ渡ることになり、ヒュームはその受け入れを整えた。二人は1765年12月、パリで出会い、翌年1月にはヒュームに伴われてロンドンへ向かった。</p>' +
          '<p>ヒュームはルソーの住居を手配し、国王に年金を求めるなど支援を続けた。一方、ウォルポールのルソーをからかう偽書簡をめぐる対応などから、ルソーはヒュームへの不信を強め、6月23日に絶交を宣言した。親切を積み重ねても、相手にどう受け取られるかは別の問題だったのである。</p>'
      }
    },

    {
      id: 'seed-minamata--ryuichi-sakamoto',
      createdAt: '2026-12-24T10:47:52.016Z',
      updatedAt: '2026-12-24T10:47:52.016Z',
      a: W.minamata,
      b: W.gRyuichiSakamoto,
      context: {
        routeName: 'ラフカットの音',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ラフカットへの音楽参加',
        score: [3, 4, 4, 4],
        headline: 'ラフカットを見て、\n水俣の音を引き受けた。',
        slug: 'minamata--ryuichi-sakamoto',
        relation: '『MINAMATA』 ── ラフカットへの音楽参加 ── 坂本龍一',
        leftStation: '『MINAMATA』',
        rightStation: '坂本龍一',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>坂本龍一は『MINAMATA』のラフカットを見て、作品の音楽を引き受けた。</strong></p>' +
          '<p>映画の公式サイトは、坂本を「音楽」としてクレジットし、2021年9月23日の日本公開を案内している。東京都写真美術館の作品紹介によれば、坂本は産業公害に関心を持ち、ラフカットを見て同じ志を持つ者として参加を決めた。</p>' +
          '<p>米国のレーベル、ミラン・レコードが掲載するサウンドトラック情報でも、音楽は坂本龍一作曲とされる。監督アンドリュー・レヴィタスは、映画音楽が人間の最善と最悪の双方を表す必要があったと語っている。坂本の仕事は、映画の完成後に添えられた音ではなく、未完成の映像を見た段階から始まっていた。</p>'
      }
    },

    {
      id: 'seed-akutagawa-ryunosuke--kaizosha',
      createdAt: '2026-12-24T11:13:20.340Z',
      updatedAt: '2026-12-24T11:13:20.340Z',
      a: W.gAkutagawaRyunosuke,
      b: W.gKaizosha,
      context: {
        routeName: '雑誌の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『女性改造』',
        score: [3, 4, 4, 4],
        headline: '犬の童話が載った\n改造社の雑誌',
        slug: 'akutagawa-ryunosuke--kaizosha',
        relation: '芥川龍之介 ── 『女性改造』 ── 改造社',
        leftStation: '芥川龍之介',
        rightStation: '改造社',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>芥川龍之介の児童文学『白』は、改造社が出版した雑誌『女性改造』に載った。初出は1923年8月号である。</strong></p>' +
          '<p>『白』は、犬を主人公にした作品だ。群馬県立土屋文明記念文学館の資料は、掲載号を『女性改造』第2巻第8号、1923年8月1日と記す。青空文庫の作品カードも初出を同年同誌としている。</p>' +
          '<p>国立国会図書館の書誌では、『女性改造』の著者と出版者はいずれも改造社で、刊行期間は1922年から1924年。会社の歩みをたどると、改造社は1919年に山本実彦が創業し、同年に総合雑誌『改造』を創刊した。芥川の犬の物語は、その出版社が手がけた女性誌の誌面に現れたのである。</p>'
      }
    },

    {
      id: 'seed-yamada-futaro--jin-ping-mei',
      createdAt: '2026-12-24T11:39:14.675Z',
      updatedAt: '2026-12-24T11:39:14.675Z',
      a: W.gYamadaFutaro,
      b: W.gJinPingMei,
      context: {
        routeName: '稿料から奇書へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『妖異金瓶梅』',
        score: [5, 4, 5, 4],
        headline: '稿料代わりの本が、\n忍法帖の踏み石に。',
        slug: 'yamada-futaro--jin-ping-mei',
        relation: '山田風太郎 ── 『妖異金瓶梅』 ── 『金瓶梅』',
        leftStation: '山田風太郎',
        rightStation: '金瓶梅',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>原稿料の代わりに手にした『金瓶梅』は、山田風太郎にとって、ミステリと忍法帖をつなぐ踏み石となった。</strong></p>' +
          '<p>山田は、雑誌に載せた小説の稿料がなかなか支払われず、催促に通った末に『金瓶梅』の訳本を受け取ったと書き残している。その本を「手品のたね」として推理小説から忍法帖へ移る重要な踏み石にした、と後年の随筆で振り返った。</p>' +
          '<p>その間に生まれたのが、原典の登場人物を事件の関係者に配した連作ミステリ『妖異金瓶梅』である。明代の長編小説で四大奇書の一つとされる原典は、山田の手で探偵小説の舞台となり、さらに『水滸伝』を経由して忍法帖の発想へと連なった。</p>'
      }
    },

    {
      id: 'seed-ryuichi-sakamoto--yellow-magic-orchestra',
      createdAt: '2026-12-24T12:03:47.392Z',
      updatedAt: '2026-12-24T12:03:47.392Z',
      a: W.gRyuichiSakamoto,
      b: W.lYmo,
      context: {
        routeName: '結成の三人',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1978年のYMO結成',
        score: [2, 3, 4, 5],
        headline: 'ソロデビューの年、\n三人のバンドへ。',
        slug: 'ryuichi-sakamoto--yellow-magic-orchestra',
        relation: '坂本龍一 ── 1978年のYMO結成 ── イエロー・マジック・オーケストラ',
        leftStation: '坂本龍一',
        rightStation: 'YMO',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>1978年、坂本龍一はソロデビューと同じ年に、細野晴臣、高橋幸宏とイエロー・マジック・オーケストラを結成した。</strong></p>' +
          '<p>坂本の公式プロフィールは、アルバム『千のナイフ』でのソロデビューと、同年のYMO結成を記す。YMOの公式プロフィールも、細野、高橋、坂本の三人によるグループで、1978年に結成・アルバムデビューしたと確認している。</p>' +
          '<p>ひとりの名義で作品を出した年に、三人のグループも動き出した。翌1979年、YMOは『ソリッド・ステイト・サヴァイヴァー』のヒットをきっかけに、米国を含む各国で人気を得た。坂本とYMOの線は、同じ年に始まった二つの活動を結んでいる。</p>'
      }
    },

    {
      id: 'seed-sohachi-yamaoka--hideo-itokawa',
      createdAt: '2026-12-24T12:30:03.664Z',
      updatedAt: '2026-12-24T12:30:03.664Z',
      a: W.gSohachiYamaoka,
      b: W.gHideoItokawa,
      context: {
        routeName: '首相のブレーン',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1965年の『週刊現代』記事',
        score: [4, 3, 3, 2],
        headline: '家康を書く人と\nロケットを飛ばす人',
        slug: 'sohachi-yamaoka--hideo-itokawa',
        relation: '山岡荘八 ── 1965年の『週刊現代』記事 ── 糸川英夫',
        leftStation: '山岡荘八',
        rightStation: '糸川英夫',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>1965年、『週刊現代』は山岡荘八と糸川英夫を、佐藤首相の「側近クラス」と並べて紹介した。</strong></p>' +
          '<p>二人は作家と航空宇宙工学者。接点を伝えるのは、首相に知恵や資金を貸す人々を取り上げた雑誌記事である。山岡は歴史小説『徳川家康』で知られ、糸川はペンシルロケットから日本のロケット研究を始めた人物だった。</p>' +
          '<p>小説家とロケット博士が、同じ首相の周辺にいる文化人として見られていた。記事は二人の具体的な助言内容までは示さない。それでも、政治のそばにいた知識人の顔ぶれが、文学と最先端の科学を横断していたことは見えてくる。</p>'
      }
    },

    {
      id: 'seed-breaking-bad--hideo-kojima',
      createdAt: '2026-12-24T12:56:41.449Z',
      updatedAt: '2026-12-24T12:56:41.449Z',
      a: W.bb,
      b: W.gHideoKojima,
      context: {
        routeName: '創作の嫉妬',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'Game Informerのインタビュー',
        score: [4, 4, 5, 3],
        headline: 'あのドラマに、\n小島秀夫は嫉妬した。',
        slug: 'breaking-bad--hideo-kojima',
        relation: 'ドラマ『ブレイキング・バッド』 ── Game Informerのインタビュー ── 小島秀夫',
        leftStation: 'ブレイキング・バッド',
        rightStation: '小島秀夫',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>小島秀夫は『ブレイキング・バッド』を見て、「自分がこの物語を思いつかなかった」ことに悔しさを覚えたと語っている。</strong></p>' +
          '<p>2014年のGame Informerのインタビューで、小島はシーズン2まで見終えたところだと話した。ドラマが扱う題材と、それを画面に表現する方法に惹かれ、自分が似た内容のゲームを企画しても社内の承認は難しいだろうと考えたという。</p>' +
          '<p>彼がうらやんだのは、物語の着想だけではない。挑戦的な企画を形にし、商業的な成功にもつなげた制作のあり方だった。多くの映画や小説から着想を得てきたゲームデザイナーにとって、このドラマは鑑賞する作品であると同時に、ゲームでどこまで語れるかを考える鏡でもあった。</p>'
      }
    },

    {
      id: 'seed-zhou-enlai--minobe-ryokichi',
      createdAt: '2026-12-24T13:20:25.917Z',
      updatedAt: '2026-12-24T13:20:25.917Z',
      a: W.zhou,
      b: W.gMinobeRyokichi,
      context: {
        routeName: '保利書簡の道',
        label: 'CONTEXT',
        kind: '事実',
        hub: '保利書簡',
        score: [4, 3, 4, 3],
        headline: '都知事が運んだ\n周恩来への書簡',
        slug: 'zhou-enlai--minobe-ryokichi',
        relation: '周恩来 ── 保利書簡 ── 美濃部亮吉',
        leftStation: '周恩来',
        rightStation: '美濃部亮吉',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1971年11月、美濃部亮吉は訪中時に、自由民主党幹事長・保利茂から周恩来宛ての書簡を託された。</strong></p>' +
          '<p>書簡の日付は同年10月25日。保利は美濃部を通じて周恩来に渡そうとし、日中関係の正常化に向け、両政府間の話し合いを望む立場を記した。美濃部は、都知事として北京へ向かうその経路を担った。</p>' +
          '<p>書簡は周恩来に受け取りを拒まれたと、法政大学大原社会問題研究所の年表は記す。美濃部は1984年12月24日に死去した。国立国会図書館の記録は、保利の原書簡と、美濃部が周恩来に面会する予定だったことを今に伝えている。</p>'
      }
    },

    {
      id: 'seed-sanada-hiroyuki--takada-kokichi',
      createdAt: '2026-12-24T13:45:00.754Z',
      updatedAt: '2026-12-24T13:45:00.754Z',
      a: W.gSanadaHiroyuki,
      b: W.gTakadaKokichi,
      context: {
        routeName: '歌声の縁',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '高田浩吉の住むマンション',
        score: [4, 3, 3, 4],
        headline: '名優の住む部屋から\n子役の道がひらいた',
        slug: 'sanada-hiroyuki--takada-kokichi',
        relation: '真田広之 ── 高田浩吉の住むマンション ── 高田浩吉',
        leftStation: '真田広之',
        rightStation: '高田浩吉',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>真田広之が子役として芸能界に入るきっかけは、歌う映画スター・高田浩吉が住むマンションにあったと伝えられる。</strong></p>' +
          '<p>真田は五歳のころ、同じマンションに住む高田の息子と遊んでいた。その姿を見た芸能関係者に声をかけられ、幼児向け雑誌のモデルなどを経て、1965年に劇団ひまわりへ入団したという。</p>' +
          '<p>高田は映画俳優として銀幕に立つ一方、1935年に「大江戸出世小唄」で歌手デビューし、映画の中でも声を響かせた。二人が同じ作品に出演した記録を示す資料は見当たらないが、ひとつ屋根の近さが、のちの名優の出発点へつながった。</p>'
      }
    },

    {
      id: 'seed-kazuo-ishiguro--kenzaburo-oe',
      createdAt: '2026-12-24T14:10:28.739Z',
      updatedAt: '2026-12-24T14:10:28.739Z',
      a: W.gKazuoIshiguro,
      b: W.gKenzaburoOe,
      context: {
        routeName: '想像の日本',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1989年の東京対談',
        score: [4, 4, 5, 5],
        headline: '海を越えた日本へ\n東京で交わす記憶',
        slug: 'kazuo-ishiguro--kenzaburo-oe',
        relation: 'カズオ・イシグロ ── 1989年の東京対談 ── 大江健三郎',
        leftStation: 'イシグロ',
        rightStation: '大江',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>1989年11月、東京で大江健三郎と対談したカズオ・イシグロは、初期二作に描いた日本が、記憶と想像から組み立てたものだと語った。</strong></p>' +
          '<p>イシグロは幼少期に長崎からイングランドへ移り、いつか戻るつもりで日本を思い描きながら育った。大江が『浮世の画家』の日本の風景や建物について尋ねると、彼はその日本が自分だけの想像上の国だったと答えた。</p>' +
          '<p>大江もまた、故郷・四国の伝承を東京で思い出し、記憶と創作が重なりはじめたことを小説を書く理由として語る。海の向こうから戻った作家と、故郷を離れて書いた作家。二人の対話は、土地を描くことが、そこにいた時間だけで決まるわけではないと示している。</p>'
      }
    },

    {
      id: 'seed-quentin-tarantino--sergio-leone',
      createdAt: '2026-12-24T14:35:37.278Z',
      updatedAt: '2026-12-24T14:35:37.278Z',
      a: W.gQuentinTarantino,
      b: W.gSergioLeone,
      context: {
        routeName: '受け継ぐ演出',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'レオーネの映画美学',
        score: [3, 4, 5, 4],
        headline: '西部劇の巨匠から\n別ジャンルへ継承',
        slug: 'quentin-tarantino--sergio-leone',
        relation: 'クエンティン・タランティーノ ── レオーネの映画美学 ── セルジオ・レオーネ',
        leftStation: 'タランティーノ',
        rightStation: 'レオーネ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>タランティーノは、セルジオ・レオーネを「自分に大きな影響を与えた監督」と語り、レオーネが築いたスタイルを別のジャンルに応用していると説明した。</strong></p>' +
          '<p>カンヌ国際映画祭のマスタークラスでは、若い頃に自身の美学を形づくった監督の一人としてレオーネを挙げた。さらに『ウエスタン』を見返したとき、レオーネがチャールズ・ブロンソンを画面に出し入れする演出を読み取れるようになり、自分のショットを構成する手がかりになったと振り返っている。</p>' +
          '<p>受け継いだのは西部劇の物語そのものではなく、画面の使い方や演出の感覚である。タランティーノはレオーネのスタイルを別ジャンルに移せば異なる映画になると述べた。レオーネの映画美学は、後の監督にとってジャンルを越えて学び直せる方法として残った。</p>'
      }
    },

    {
      id: 'seed-inukai-tsuyoshi--kurimoto-joun',
      createdAt: '2026-12-24T15:00:19.869Z',
      updatedAt: '2026-12-24T15:00:19.869Z',
      a: W.gInukaiTsuyoshi,
      b: W.gKurimotoJoun,
      context: {
        routeName: '報知新聞の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '郵便報知新聞',
        score: [3, 3, 4, 2],
        headline: '幕臣の主筆が\n若き犬養を迎えた',
        slug: 'inukai-tsuyoshi--kurimoto-joun',
        relation: '犬養毅 ── 郵便報知新聞 ── 栗本鋤雲',
        leftStation: '犬養毅',
        rightStation: '栗本鋤雲',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>栗本鋤雲が主筆を務めた郵便報知新聞で、犬養毅は記者として働いた。二人は幕末の幕臣と若い新聞記者という立場で、同じ新聞の現場につながる。</strong></p>' +
          '<p>栗本は1822年生まれの幕臣で、箱館では医学所や薬園の設立に関わった。明治に入るとジャーナリストに転じ、1873年に郵便報知新聞の主筆となった。</p>' +
          '<p>国立国会図書館は、栗本が編集を務めた同紙の執筆陣に犬養の名を挙げている。犬養自身も同紙の記者として西南戦争に従軍した。紙面を束ねる主筆と、現場に出る記者。科学・医学に関わった経験を持つ栗本が率いた新聞が、のちの政治家・犬養の出発点の一つとなった。</p>'
      }
    },

    {
      id: 'seed-blade-runner-2099--michael-green',
      createdAt: '2026-12-24T15:25:51.142Z',
      updatedAt: '2026-12-24T15:25:51.142Z',
      a: W.br2099,
      b: W.gMichaelGreen,
      context: {
        routeName: '続編の設計者',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ブレードランナーの継承',
        score: [3, 3, 4, 5],
        headline: '脚本家から\nシリーズの製作総指揮へ',
        slug: 'blade-runner-2099--michael-green',
        relation: '『ブレードランナー 2099』 ── ブレードランナーの継承 ── マイケル・グリーン',
        leftStation: 'ブレードランナー 2099',
        rightStation: 'マイケル・グリーン',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>『ブレードランナー 2049』の共同脚本家マイケル・グリーンは、続編ドラマ『ブレードランナー 2099』で製作総指揮を務める。</strong></p>' +
          '<p>グリーンの関わりは脚本から製作へと移った。『2099』は『2049』から50年後を舞台にするシリーズで、Amazonの案内ではグリーンは製作総指揮の一人として記載されている。</p>' +
          '<p>ただし、これは脚本執筆への参加を意味しない。シリーズ発表時の報道では「脚本を書かない製作総指揮」と明記されていた。前作で物語を組み立てた書き手が、次の時代の物語では制作側に名を連ねる。その役割の変化が、二作をつなぐ線である。</p>'
      }
    },

    {
      id: 'seed-james-bond--martini-cocktail',
      createdAt: '2026-12-24T15:51:11.662Z',
      updatedAt: '2026-12-24T15:51:11.662Z',
      a: W.gJamesBond,
      b: W.gMartiniCocktail,
      context: {
        routeName: 'バーの注文',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'シェイクして、ステアせず',
        score: [3, 5, 4, 5],
        headline: '氷の音を変えた、\nボンドのひと言。',
        slug: 'james-bond--martini-cocktail',
        relation: 'ジェームズ・ボンド ── シェイクして、ステアせず ── マティーニ',
        leftStation: 'ジェームズ・ボンド',
        rightStation: 'マティーニ',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>ジェームズ・ボンドは小説『カジノ・ロワイヤル』で、ジンとウォッカを使う独自のマティーニをシェイクで注文した。</strong></p>' +
          '<p>1953年刊の『カジノ・ロワイヤル』では、ボンドはドライ・マティーニにゴードンのジン、ウォッカ、キナ・リレを指定し、「氷のように冷たくなるまでよくシェイク」と頼む。定番句の印象は映画で広まったが、注文の型は小説にも記されている。</p>' +
          '<p>マティーニはジンまたはウォッカとベルモットを合わせるカクテルで、配合や作り方に幅がある。一般にステアは澄んだ口当たりに、シェイクは空気を含んだ濁りと希釈につながる。グラスの中身だけでなく、作り方まで指定する。そのひと言が、酒場でのボンド像を形づくった。</p>'
      }
    },

    {
      id: 'seed-fyodor-dostoevsky--kafka-the-trial',
      createdAt: '2026-12-24T16:16:02.977Z',
      updatedAt: '2026-12-24T16:16:02.977Z',
      a: W.dost,
      b: W.gKafkaTheTrial,
      context: {
        routeName: '文学的血縁',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ドストエフスキーの文学的血縁',
        score: [4, 4, 5, 5],
        headline: 'ロシアの先達が\nカフカの血縁に',
        slug: 'fyodor-dostoevsky--kafka-the-trial',
        relation: 'ドストエフスキー ── 文学的血縁 ── 『審判』',
        leftStation: 'ドストエフスキー',
        rightStation: '審判',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>カフカはドストエフスキーを自らの「文学的血縁」と呼び、その小説『審判』にもロシアの先達の影響が指摘されている。</strong></p>' +
          '<p>カフカが日記や手紙でドストエフスキーを「血縁」と呼んだことは、ケンブリッジ大学出版局の研究書『Franz Kafka in Context』の序論にも記されている。親族関係の比喩は、作家が先行作家への負債と近さを言い表すものだった。</p>' +
          '<p>『審判』は1914〜15年に書かれ、カフカの死後、友人マックス・ブロートの編集で1925年に刊行された。研究では『罪と罰』との構造的な重なりも論じられており、血縁という自己認識が、作品の読み比べへつながる。</p>'
      }
    },

    {
      id: 'seed-william-shakespeare--tsubouchi-shoyo',
      createdAt: '2026-12-24T16:40:20.340Z',
      updatedAt: '2026-12-24T16:40:20.340Z',
      a: W.lShakespeare,
      b: W.gTsubouchiShoyo,
      context: {
        routeName: '全訳の記念館',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '早稲田大学演劇博物館',
        score: [4, 3, 5, 4],
        headline: '全訳の完成が\n劇場を模す館に',
        slug: 'william-shakespeare--tsubouchi-shoyo',
        relation: 'ウィリアム・シェイクスピア ── 早稲田大学演劇博物館 ── 坪内逍遥',
        leftStation: 'シェイクスピア',
        rightStation: '坪内逍遥',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>坪内逍遥によるシェイクスピア全集全40巻の翻訳完成を記念し、1928年、早稲田大学構内に演劇博物館が開館した。</strong></p>' +
          '<p>英文学を学ぶ中でシェイクスピア作品に魅了された逍遥は、翻訳に半生を傾けた。全集の完成と逍遥の古希を記念して建てられた館は、シェイクスピアが活躍した時代のイングランドの劇場「フォーチュン座」を模した設計である。</p>' +
          '<p>当初は『グローブ座』を模す構想だったが、建物の記録が残っておらず、復元図が見つかっていたフォーチュン座を再現したとされる。シェイクスピアの戯曲を日本語に移す仕事は、翻訳の記念館を生み、その建物自体にも同時代の劇場の姿を刻んだ。</p>'
      }
    },

    {
      id: 'seed-did-someone-happen-to-mention-me--tsubouchi-shoyo',
      createdAt: '2026-12-24T17:05:24.188Z',
      updatedAt: '2026-12-24T17:05:24.188Z',
      a: W.lOreno,
      b: W.gTsubouchiShoyo,
      context: {
        routeName: 'リア王の翻訳路線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'シェイクスピア『リア王』',
        score: [3, 3, 4, 4],
        headline: '王を演じるドラマ、\n王を訳した逍遥。',
        slug: 'did-someone-happen-to-mention-me--tsubouchi-shoyo',
        relation: '『俺のこと、なんか言ってた？』 ── シェイクスピア『リア王』 ── 坪内逍遥',
        leftStation: '俺のこと、なんか言ってた？',
        rightStation: '坪内逍遥',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ドラマの主人公はロンドンのグローブ座で『リア王』の主演を務め、坪内逍遥はその戯曲を日本語に訳した。</strong></p>' +
          '<p>Netflixの作品紹介は、高瀬川玄がグローブ座で日本人初の主演を飾った俳優だと記す。劇中で彼が演じるのが『リア王』であり、王の役から物語が動き出す。</p>' +
          '<p>国立国会図書館によれば、逍遥はシェイクスピア劇の翻訳を続け、日本で最初の全集完訳を果たした。青空文庫の作品一覧には、逍遥訳『リヤ王』が1934年刊行の全集第三十巻として載る。ドラマが舞台上で演じる王を、逍遥は日本語の劇として読める形にした。</p>'
      }
    },

    {
      id: 'seed-hojoki--minamoto-no-yoritomo',
      createdAt: '2026-12-24T17:32:43.495Z',
      updatedAt: '2026-12-24T17:32:43.495Z',
      a: W.gHojoki,
      b: W.gMinamotoNoYoritomo,
      context: {
        routeName: '飢饉と争乱',
        label: 'CONTEXT',
        kind: '事実',
        hub: '養和の飢饉',
        score: [3, 4, 4, 3],
        headline: '飢饉の記録に、\n頼朝の挙兵が響く。',
        slug: 'hojoki--minamoto-no-yoritomo',
        relation: '『方丈記』 ── 養和の飢饉 ── 源頼朝',
        leftStation: '方丈記',
        rightStation: '源頼朝',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>『方丈記』が記した養和の飢饉は、源頼朝らの挙兵とその追討が広がる争乱のさなかに起きた。</strong></p>' +
          '<p>頼朝は治承4年（1180）に挙兵し、翌年には各地で源氏方の蜂起が続いた。青森県史が収録する『吾妻鏡』養和元年8月条には、頼朝（武衛）を追討する命令が記されている。</p>' +
          '<p>国立公文書館のジャパンサーチは、『方丈記』が養和の大飢饉を含む平安末期の混乱を描いたと紹介する。一方、頼朝の挙兵や追討が飢饉を拡大させた面は、作品本文には記されない。災厄を描く随筆と、同じ時代の軍事記録を並べると、飢饉の背後にあった争乱も見えてくる。</p>'
      }
    },

    {
      id: 'seed-elton-john--george-michael',
      createdAt: '2026-12-24T17:57:03.912Z',
      updatedAt: '2026-12-24T17:57:03.912Z',
      a: W.gEltonJohn,
      b: W.gGeorgeMichael,
      context: {
        routeName: '冬の日のデュエット',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「Don’t Let the Sun Go Down on Me」',
        score: [4, 5, 5, 4],
        headline: '聖夜に去った歌手と\n二人で歌った曲',
        slug: 'elton-john--george-michael',
        relation: 'エルトン・ジョン ── 「Don’t Let the Sun Go Down on Me」 ── ジョージ・マイケル',
        leftStation: 'エルトン・ジョン',
        rightStation: 'ジョージ・マイケル',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1991年、ジョージ・マイケルはエルトン・ジョンの曲「Don’t Let the Sun Go Down on Me」をライブで共演し、その録音は二人のデュエットとしてシングルになった。</strong></p>' +
          '<p>原曲はエルトンが1974年に発表した曲である。ジョージは1991年のツアーでこの曲を歌い、3月23日のウェンブリー・アリーナ公演ではエルトンをステージに招いた。その公演の録音が、同年11月にシングルとして発売された。</p>' +
          '<p>このシングルは英国と米国を含む複数の国で1位を記録した。ジョージ・マイケルは2016年12月25日に亡くなり、エルトンはその後、この曲を友人への追悼として演奏した。曲の持ち主と歌い手の声が重なった記録は、二人の長い交流を一曲に結びとめている。</p>'
      }
    },

    {
      id: 'seed-keith-emerson--higashi-nihon-daishinsai',
      createdAt: '2026-12-24T18:21:30.102Z',
      updatedAt: '2026-12-24T18:21:30.102Z',
      a: W.gKeithEmerson,
      b: W.gHigashiNihonDaishinsai,
      context: {
        routeName: '震災への旋律',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「日出ずる国へ」',
        score: [4, 4, 4, 5],
        headline: '震災の日に生まれた\nピアノのエール',
        slug: 'keith-emerson--higashi-nihon-daishinsai',
        relation: 'キース・エマーソン ── 「日出ずる国へ」 ── 東日本大震災',
        leftStation: 'キース・エマーソン',
        rightStation: '東日本大震災',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>東日本大震災の報に触れたキース・エマーソンは、2011年3月11日に曲「日出ずる国へ」を作曲・録音し、被災した人々に捧げた。</strong></p>' +
          '<p>その日、英国でニュースを見ながら書かれた旋律は、ピアノの音と本人のメッセージを添えてYouTubeに公開された。動画は無料で提供され、エマーソンは日本や世界の被災地への寄付を呼びかけた。</p>' +
          '<p>地震そのものは三陸沖で発生し、気象庁は「平成23年（2011年）東北地方太平洋沖地震」と命名した。その地震や津波、原発事故による災害を政府は「東日本大震災」と呼ぶ。遠い英国の鍵盤から届いた曲は、災害の記録に、誰かがその日に返した音として結びついている。</p>'
      }
    },

    {
      id: 'seed-uchida-roan--voltaire',
      createdAt: '2026-12-24T18:46:51.679Z',
      updatedAt: '2026-12-24T18:46:51.679Z',
      a: W.gUchidaRoan,
      b: W.gVoltaire,
      context: {
        routeName: '翻訳の海路',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『巨人談』',
        score: [4, 4, 4, 3],
        headline: 'パリの思想家が、\n明治の訳文に来た。',
        slug: 'uchida-roan--voltaire',
        relation: '内田魯庵 ── 『巨人談』 ── ヴォルテール',
        leftStation: '内田魯庵',
        rightStation: 'ヴォルテール',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>1893年、東京で内田魯庵はヴォルテールの作品『巨人談』を訳し、雑誌『三籟』に発表した。</strong></p>' +
          '<p>魯庵は『罪と罰』の翻訳で知られるが、明治二十年代後半には欧米の文学を幅広く日本語へ移していた。国立国会図書館の書誌は、ヴォルテール著・内田魯庵訳の『巨人談』を収録した翻訳文学全集を記録している。</p>' +
          '<p>大空社の明治翻訳文学年表によれば、『巨人談』は明治26年4月に発表され、同年7月まで続いた。パリ生まれのヴォルテールの作品が、明治期の日本で魯庵の訳文を通り、読者に届く経路がここに見える。</p>'
      }
    },

    {
      id: 'seed-sakamoto-ryoma--teradaya-jiken-1862',
      createdAt: '2026-12-24T19:12:36.694Z',
      updatedAt: '2026-12-24T19:12:36.694Z',
      a: W.gSakamotoRyoma,
      b: W.gTeradayaJiken1862,
      context: {
        routeName: '銃が結ぶ寺田屋',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'S&WⅡ型拳銃',
        score: [4, 3, 4, 3],
        headline: '贈られた銃が、\n寺田屋に残る。',
        slug: 'sakamoto-ryoma--teradaya-jiken-1862',
        relation: '坂本龍馬 ── S&WⅡ型拳銃 ── 寺田屋事件',
        leftStation: '坂本龍馬',
        rightStation: '寺田屋事件',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>高杉晋作から龍馬に贈られたと伝わるS&amp;WⅡ型拳銃は、1866年の寺田屋襲撃で龍馬が持ち、現場に残したとされる。</strong></p>' +
          '<p>ここでいう寺田屋事件は、1862年の薩摩藩士粛清事件ではない。龍馬が襲われたのは1866年の別の事件で、同じ伏見の宿が、四年後には幕府役人の襲撃の舞台となった。</p>' +
          '<p>高知県立坂本龍馬記念館によれば、龍馬が高杉から受け取った銃と同型の実物を同館が所蔵する。龍馬の銃そのものは、伏見奉行所に襲われた際に捨ててきたため現存しないという。贈り物の銃は、寺田屋での一夜を物語る品として記憶されている。</p>'
      }
    },

    {
      id: 'seed-natsume-soseki--terada-torahiko',
      createdAt: '2026-12-24T19:37:07.035Z',
      updatedAt: '2026-12-24T19:37:07.035Z',
      a: W.soseki,
      b: W.gTeradaTorahiko,
      context: {
        routeName: '科学と俳句',
        label: 'CONTEXT',
        kind: '事実',
        hub: '第五高等学校',
        score: [3, 4, 4, 5],
        headline: '物理学者の師は、\n俳句を教えた漱石。',
        slug: 'natsume-soseki--terada-torahiko',
        relation: '夏目漱石 ── 第五高等学校 ── 寺田寅彦',
        leftStation: '夏目漱石',
        rightStation: '寺田寅彦',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>第五高等学校で英語を教えた夏目漱石は、物理学を学ぶ寺田寅彦に英語と俳句を教えた。</strong></p>' +
          '<p>二人を結んだのは、熊本の五高での師弟関係である。国立国会図書館によれば、寅彦は五高時代に漱石と出会い、その紹介で正岡子規や高浜虚子とも交流し、俳句や写生文を雑誌『ホトトギス』に寄せた。</p>' +
          '<p>寅彦は物理学者としてX線による結晶構造の解析を論じる一方、随筆や俳諧も残した。科学の対象を観察する目と、俳句で言葉を選ぶ目。その二つの入口の一方を、漱石が五高で開いたのである。</p>'
      }
    },

    {
      id: 'seed-kamakura--minamoto-no-yoritomo',
      createdAt: '2026-12-24T20:02:05.726Z',
      updatedAt: '2026-12-24T20:02:05.726Z',
      a: W.gKamakura,
      b: W.gMinamotoNoYoritomo,
      context: {
        routeName: '八幡宮の遷座',
        label: 'CONTEXT',
        kind: '事実',
        hub: '鶴岡八幡宮の移転',
        score: [3, 4, 4, 5],
        headline: '頼朝が移した社が、\n鎌倉の中心になった。',
        slug: 'kamakura--minamoto-no-yoritomo',
        relation: '鎌倉 ── 鶴岡八幡宮の移転 ── 源頼朝',
        leftStation: '鎌倉',
        rightStation: '源頼朝',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>1180年、源頼朝は海近くにあった鶴岡八幡宮を鎌倉の谷の中央へ移し、その後の都市計画の中心に据えた。</strong></p>' +
          '<p>鎌倉市の解説によれば、移転後、八幡宮はまちのシンボルとなり、鎌倉のイメージそのものとされた。頼朝が動かしたのは社殿の場所だけでなく、町の景観を組み立てる軸でもあった。</p>' +
          '<p>文化庁の日本遺産ポータルも、頼朝が鶴岡八幡宮を現在の場所へ遷し、鎌倉のまちの中心に据えたと記す。後に上下両宮の配置が整い、政治や儀礼の舞台となったこの社は、頼朝と鎌倉を結ぶ具体的な場所として今も町の中心にある。</p>'
      }
    },

    {
      id: 'seed-temmu-tenno--ise-jingu',
      createdAt: '2026-12-24T20:27:42.816Z',
      updatedAt: '2026-12-24T20:27:42.816Z',
      a: W.gTemmuTenno,
      b: W.gIseJingu,
      context: {
        routeName: '皇女の祈り',
        label: 'CONTEXT',
        kind: '事実',
        hub: '大来皇女の斎王任命',
        score: [3, 4, 4, 4],
        headline: '父が定めた祈りの道\n娘は伊勢へ向かった',
        slug: 'temmu-tenno--ise-jingu',
        relation: '天武天皇 ── 大来皇女の斎王任命 ── 伊勢神宮',
        leftStation: '天武天皇',
        rightStation: '伊勢神宮',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>天武天皇は娘の大来皇女を、天皇に代わって伊勢神宮に仕える斎王に任じた。斎王制度の始まりをたどると、伊勢への祈りは天武の治世に行き着く。</strong></p>' +
          '<p>三重県明和町の斎宮歴史博物館によれば、制度上最初の斎王は天武天皇の娘・大来皇女である。斎王は皇族女性から選ばれ、都を離れて伊勢神宮に奉仕した。斎宮はその宮殿と役所が置かれた場所で、神宮から約二十キロ離れた土地にあった。</p>' +
          '<p>奈良県の専門家解説では、壬申の乱のさなか、天武天皇は現在の四日市あたりで天照大御神に勝利を祈ったとされる。戦後に神宮を整え、大来皇女を斎王に任命したという。乱の祈願から、皇女を介して続く祭祀の仕組みへ。伊勢の森と都のあいだに、天武の時代の制度が見える。</p>'
      }
    },

    {
      id: 'seed-kafka-the-trial--franz-kafka',
      createdAt: '2026-12-24T20:52:07.449Z',
      updatedAt: '2026-12-24T20:52:07.449Z',
      a: W.gKafkaTheTrial,
      b: W.gFranzKafka,
      context: {
        routeName: '遺稿の刊行',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'マックス・ブロートによる刊行',
        score: [2, 3, 4, 5],
        headline: '未完の原稿を、\n友人が世に出した。',
        slug: 'kafka-the-trial--franz-kafka',
        relation: '『審判』 ── マックス・ブロートによる刊行 ── フランツ・カフカ',
        leftStation: '『審判』',
        rightStation: 'フランツ・カフカ',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>『審判』は、カフカが書き残した未完の小説を、友人マックス・ブロートが編集し、カフカの死後の1925年に刊行した作品である。</strong></p>' +
          '<p>カフカは1914年8月に執筆を始め、翌年1月までに大部分を書いたが、作品を完成させなかった。原稿は十冊のノートに分けて書かれ、のちにブロートが章の順序を整えた。</p>' +
          '<p>カフカは1924年に没し、ブロートは翌年、ベルリンの出版社ディー・シュミーデから初版を出した。刊行時、作者はすでにこの世にいなかった。作品と作者を結ぶのは、完成した一冊を世に送る行為ではなく、遺された断片を編集して本にする友人の仕事だった。</p>'
      }
    },

    {
      id: 'seed-terada-torahiko--kusamakura',
      createdAt: '2026-12-24T21:17:13.174Z',
      updatedAt: '2026-12-24T21:17:13.174Z',
      a: W.gTeradaTorahiko,
      b: KUSAMAKURA,
      context: {
        routeName: '小説の交差点',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『団栗』と『草枕』',
        score: [4, 4, 5, 4],
        headline: '弟子の小説が、\n師の『草枕』の祖父',
        slug: 'terada-torahiko--kusamakura',
        relation: '寺田寅彦 ── 『団栗』と『草枕』 ── 夏目漱石『草枕』',
        leftStation: '寺田寅彦',
        rightStation: '『草枕』',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>寺田寅彦の小説『団栗』は、夏目漱石の『草枕』に先立ち、後世の評者からその「祖父」と呼ばれた。</strong></p>' +
          '<p>熊本の第五高等学校で漱石に英語を学んだ寅彦は、俳句の添削も受け、のちに小説を『ホトトギス』へ発表した。明治38（1905）年4月号に載った『団栗』は、その初期作の一つである。</p>' +
          '<p>小宮豊隆は『藪柑子集』の後書きで、『団栗』や『竜舌蘭』を漱石の『草枕』の「祖父」と表現した。『草枕』は明治39（1906）年9月、『新小説』に発表されている。これは血縁や確定した影響関係ではなく、先行作と後の作品を結んだ批評の言葉である。寅彦は漱石の弟子であると同時に、作品を通じて師の小説と並べて読まれる書き手でもあった。</p>'
      }
    },

    {
      id: 'seed-blossom-2026--uno-chiyo',
      createdAt: '2026-12-24T21:43:25.251Z',
      updatedAt: '2026-12-24T21:43:25.251Z',
      a: W.gBlossom2026,
      b: W.gUnoChiyo,
      context: {
        routeName: 'モデルの故郷',
        label: 'CONTEXT',
        kind: '事実',
        hub: '岩国',
        score: [3, 4, 4, 4],
        headline: 'ドラマの始まりは、\n作家の故郷だった。',
        slug: 'blossom-2026--uno-chiyo',
        relation: '『ブラッサム』 ── 岩国 ── 宇野千代',
        leftStation: 'ブラッサム',
        rightStation: '宇野千代',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>『ブラッサム』は宇野千代をモデルにしたドラマで、撮影も彼女の故郷・岩国で行われた。</strong></p>' +
          '<p>宇野千代は1897年、山口県岩国市に生まれた。2026年放送のドラマでは、宇野をモデルにした主人公・葉野珠が岩国で生まれ、作家を志す物語が描かれる。実在の人物をもとにしながら、物語は大胆に再構成されたフィクションである。</p>' +
          '<p>撮影は大阪のスタジオで始まり、2026年4月には舞台地の岩国でロケが行われた。岩国はドラマの舞台であると同時に、宇野が生まれ育った土地でもある。画面の町並みをたどることは、モデルとなった作家の出発点を訪ねることにつながる。</p>'
      }
    },

    {
      id: 'seed-tetsuo-hara--kazuo-koike',
      createdAt: '2026-12-24T22:58:50.338Z',
      updatedAt: '2026-12-24T22:58:50.338Z',
      a: W.gTetsuoHara,
      b: W.gKazuoKoike,
      context: {
        routeName: '劇画と主題歌',
        label: 'CONTEXT',
        kind: '事実',
        hub: '劇画村塾と主題歌作詞',
        score: [3, 4, 3, 5],
        headline: '劇画を学んだ手が、\n映画の歌詞も書いた。',
        slug: 'tetsuo-hara--kazuo-koike',
        relation: '原哲夫 ── 劇画村塾と主題歌作詞 ── 小池一夫',
        leftStation: '原哲夫',
        rightStation: '小池一夫',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>原哲夫は小池一夫の劇画村塾に通い、小池は漫画原作だけでなく映画の主題歌も作詞した。二人を結ぶ師塾の向こうには、物語を絵と音へ渡す仕事がある。</strong></p>' +
          '<p>原の劇画調の画風には、小池が原作を担った『I・餓男』が影響したと本人が語っている。中学時代にその漫画を読み、池上遼一の絵や構図を模写し、やがて小池の塾へ通ったという。</p>' +
          '<p>小池は1971年、『子連れ狼』の映画化に際して脚本と主題歌の作詞を行った。人物の生きざまをコマに刻む原と、物語を映画の歌へ運んだ小池。劇画村塾は、原の線が生まれる場所であると同時に、漫画の物語が音にもひらくことを思わせる接点だ。</p>'
      }
    },

    {
      id: 'seed-voltaire--isaac-newton',
      createdAt: '2026-12-25T00:14:23.976Z',
      updatedAt: '2026-12-25T00:14:23.976Z',
      a: W.gVoltaire,
      b: W.gIsaacNewton,
      context: {
        routeName: '思想の伝達',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ニュートン自然哲学',
        score: [4, 3, 5, 4],
        headline: '宇宙の法則を、\nフランス語圏へ運ぶ。',
        slug: 'voltaire--isaac-newton',
        relation: 'ヴォルテール ── ニュートン自然哲学 ── アイザック・ニュートン',
        leftStation: 'ヴォルテール',
        rightStation: 'ニュートン',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>ヴォルテールは、ニュートンの自然哲学をフランス語圏に紹介し、広める役を担った。二人を結んだのは、ロンドン滞在中に知った科学の考え方である。</strong></p>' +
          '<p>ヴォルテールは1726年からイギリスに滞在し、ニュートンが1727年に没した時もロンドンにいた。本人と会った記録は確認できないが、ニュートンの業績に強い関心を寄せ、後に『哲学書簡』の複数の書簡で万有引力や光学などを紹介した。</p>' +
          '<p>さらに1738年には『ニュートン哲学要綱』を刊行し、複雑な自然哲学を読み手に伝わる形に整えた。宇宙の運動を数学と観察で説明するニュートンの仕事を、ヴォルテールはフランスの読者へ渡す案内役となったのである。</p>'
      }
    },

    {
      id: 'seed-blade-runner-2049--michael-green',
      createdAt: '2026-12-25T00:39:30.690Z',
      updatedAt: '2026-12-25T00:39:30.690Z',
      a: W.br2049,
      b: W.gMichaelGreen,
      context: {
        routeName: '脚本の署名',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '脚本',
        score: [2, 3, 4, 5],
        headline: '未来の輪郭を、\n二人で書いた。',
        slug: 'blade-runner-2049--michael-green',
        relation: 'ヴィルヌーヴ『ブレードランナー 2049』 ── 脚本 ── マイケル・グリーン',
        leftStation: 'ブレードランナー 2049',
        rightStation: 'マイケル・グリーン',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>『ブレードランナー 2049』の脚本には、ハンプトン・ファンチャーとマイケル・グリーンの名が並ぶ。</strong></p>' +
          '<p>BFIの作品資料は、監督をドゥニ・ヴィルヌーヴ、脚本をファンチャーとグリーンと記す。物語原案はファンチャー名義であり、グリーンは脚本を担った一人として作品のクレジットに刻まれている。</p>' +
          '<p>ヴィルヌーヴは『Sight &amp; Sound』のインタビューで、プロジェクトの始まりにはリドリー・スコットとファンチャーがいて、その後グリーンが加わったと語っている。監督が受け継いだ世界の設計に、グリーンの脚本が加わり、2049年の物語が形になった。</p>'
      }
    },

    {
      id: 'seed-kiyomizu-dera--genji-monogatari',
      createdAt: '2026-12-25T01:04:14.849Z',
      updatedAt: '2026-12-25T01:04:14.849Z',
      a: W.gKiyomizuDera,
      b: W.gGenjiMonogatari,
      context: {
        routeName: '夕顔の帰り道',
        label: 'CONTEXT',
        kind: '事実',
        hub: '夕顔の巻の清水観音',
        score: [3, 4, 4, 5],
        headline: '悲しみの帰り道で\n清水の観音を念じた',
        slug: 'kiyomizu-dera--genji-monogatari',
        relation: '清水寺 ── 夕顔の巻の清水観音 ── 『源氏物語』',
        leftStation: '清水寺',
        rightStation: '源氏物語',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>『源氏物語』「夕顔」の巻では、夕顔を失った光源氏が帰路で衰弱し、供の惟光が清水の観音に祈る。</strong></p>' +
          '<p>場面は、夕顔の亡骸を訪ねた後の道中にある。惟光は、源氏が馬から滑り落ちて「さらに、え行き着くまじき心地」と訴えるのを見て、川の水で手を洗い、清水の観音を念じる。</p>' +
          '<p>物語の本文が記すのは寺の境内ではなく、帰り道での祈りだ。清水寺の名は、夕顔の死の余韻が続く一節に、観音への信仰とともに現れる。平安期の物語を読むと、都の人々の祈りの場としての清水が、物語の道行きにも息づいていたことが見えてくる。</p>'
      }
    },

    {
      id: 'seed-jorge-luis-borges--the-happy-prince',
      createdAt: '2026-12-25T01:29:44.041Z',
      updatedAt: '2026-12-25T01:29:44.041Z',
      a: W.gJorgeLuisBorges,
      b: W.gTheHappyPrince,
      context: {
        routeName: '少年翻訳者',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1910年のスペイン語訳',
        score: [4, 4, 4, 3],
        headline: '九歳の訳が\n新聞に載った',
        slug: 'jorge-luis-borges--the-happy-prince',
        relation: 'ホルヘ・ルイス・ボルヘス ── 1910年のスペイン語訳 ── 『幸福な王子』',
        leftStation: 'ボルヘス',
        rightStation: '幸福な王子',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>九歳ごろのボルヘスは、ワイルドの『幸福な王子』をスペイン語に訳し、ブエノスアイレスの日刊紙に発表した。</strong></p>' +
          '<p>ボルヘスは自伝的エッセイで、訳文が「Jorge Borges」とだけ署名されたため、人々は父親の仕事だと思ったと回想している。オックスフォード大学出版局の年譜は、掲載紙を『El País』、掲載日を1910年6月25日と記す。</p>' +
          '<p>ワイルドの物語が英語で刊行されたのは1888年。二十二年後、その物語は少年の手で別の言語へ渡り、新聞の紙面に載った。後年、翻訳を文学の仕事として続けるボルヘスにとって、この早い一篇は、読むことと書くことがすでに隣り合っていた時期を示している。</p>'
      }
    },

    {
      id: 'seed-ozu-yasujiro--wim-wenders',
      createdAt: '2026-12-25T01:54:40.596Z',
      updatedAt: '2026-12-25T01:54:40.596Z',
      a: W.gOzuYasujiro,
      b: W.wenders,
      context: {
        routeName: '東京へのまなざし',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『東京画』',
        score: [4, 4, 5, 5],
        headline: '小津を探しに、\nヴェンダースは東京へ。',
        slug: 'ozu-yasujiro--wim-wenders',
        relation: '小津安二郎 ── 『東京画』 ── ヴィム・ヴェンダース',
        leftStation: '小津安二郎',
        rightStation: 'ヴェンダース',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>小津安二郎の映画に動かされ、ヴィム・ヴェンダースは1983〜85年に東京を訪ね、ドキュメンタリー『東京画』を撮った。</strong></p>' +
          '<p>ヴェンダースは小津の死から約20年後、作品に残る東京の面影や、そこにいた人々がまだ見つかるかを確かめようとした。小津の映画を「聖なる宝」にたとえつつ、旅は巡礼ではないとも語っている。</p>' +
          '<p>1985年公開の92分の映画には、小津作品で主演を務めた笠智衆と、撮影監督の厚田雄春が登場する。ヴェンダースとカメラマンのエド・ラックマンが東京を歩き、二人から小津との仕事について話を聞いた。小津を敬愛する監督が、東京の現在と映画の記憶を重ねて記録した一本である。</p>'
      }
    },

    {
      id: 'seed-the-great-gatsby--the-great-gatsby-2013',
      createdAt: '2026-12-25T02:21:10.538Z',
      updatedAt: '2026-12-25T02:21:10.538Z',
      a: W.gTheGreatGatsby,
      b: W.gTheGreatGatsby2013,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'フィッツジェラルドの小説',
        score: [2, 4, 5, 5],
        headline: '小説の名は、\n映画の看板に。',
        slug: 'the-great-gatsby--the-great-gatsby-2013',
        relation: '『グレート・ギャツビー』 ── フィッツジェラルドの小説 ── 『華麗なるギャツビー』',
        leftStation: '小説',
        rightStation: '2013年映画',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>2013年の『華麗なるギャツビー』は、1925年に刊行されたフィッツジェラルドの小説をスクリーンへ移した作品だ。</strong></p>' +
          '<p>原作の舞台は1922年のニューヨーク近郊。中西部から来たニック・キャラウェイが、隣人で大富豪のジェイ・ギャツビーの華やかな世界に引き寄せられていく。映画もその小説をもとに、バズ・ラーマンが監督と脚本を担った。</p>' +
          '<p>邦題が『グレート・ギャツビー』ではなく『華麗なるギャツビー』となったことで、同じ物語が別の棚に並ぶ。小説の題が「偉大さ」を掲げる一方、映画の題はまず豪華さを前面に出す。題の違いを入口に、原作と映像化の見せ方を比べられる。</p>'
      }
    },

    {
      id: 'seed-alfred-hitchcock--salvador-dali',
      createdAt: '2026-12-25T02:48:03.678Z',
      updatedAt: '2026-12-25T02:48:03.678Z',
      a: W.gAlfredHitchcock,
      b: W.gSalvadorDali,
      context: {
        routeName: '夢の設計図',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『白い恐怖』の夢の場面',
        score: [4, 4, 5, 5],
        headline: '夢を描いた画家\n映画に現れた。',
        slug: 'alfred-hitchcock--salvador-dali',
        relation: 'アルフレッド・ヒッチコック ── 『白い恐怖』の夢の場面 ── サルバドール・ダリ',
        leftStation: 'ヒッチコック',
        rightStation: 'サルバドール・ダリ',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>ヒッチコックは映画『白い恐怖』の夢の場面を、サルバドール・ダリにデザインさせた。</strong></p>' +
          '<p>1945年公開のこの映画では、記憶を失った男と、彼を診る精神分析医の物語が展開する。MoMAによれば、ヒッチコックがダリに求めたのは、夢を映画でよくあるぼやけた映像ではなく、明晰で鋭いイメージとして見せることだった。</p>' +
          '<p>ダリのデザインは、映画の中で夢を物語る場面に結びついた。ダリ美術館も、彼が映画のセット、とくに夢の場面の制作に関わったと記している。絵画のシュルレアリスムが、ハリウッド映画の夢の視覚表現に持ち込まれた仕事である。</p>'
      }
    },

    {
      id: 'seed-senda-koreya--osanai-kaoru',
      createdAt: '2026-12-25T03:11:56.641Z',
      updatedAt: '2026-12-25T03:11:56.641Z',
      a: W.gSendaKoreya,
      b: W.gOsanaiKaoru,
      context: {
        routeName: '築地の初舞台',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '築地小劇場',
        score: [3, 4, 5, 5],
        headline: '築地の舞台で\n俳優が育つ',
        slug: 'senda-koreya--osanai-kaoru',
        relation: '千田是也 ── 築地小劇場 ── 小山内薫',
        leftStation: '千田是也',
        rightStation: '小山内薫',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1924年、築地小劇場で千田是也は第一期研究生となり、小山内薫は土方与志らと劇場を設立した。</strong></p>' +
          '<p>千田が初舞台を踏んだのは、同劇場の第1回公演『海戦』だった。小山内は開場後、演出家としてこの劇場の初回公演を担い、新劇の演出や俳優を育てる場を築いた。</p>' +
          '<p>小山内の没日は1928年12月25日。国立国会図書館はその生没年と、1924年に築地小劇場を設立した経歴を記録している。二人を結ぶのは、同じ劇場の創設と、そこで始まった千田の俳優人生である。</p>'
      }
    },

    {
      id: 'seed-franz-liszt--franz-joseph-i',
      createdAt: '2026-12-25T03:36:32.934Z',
      updatedAt: '2026-12-25T03:36:32.934Z',
      a: W.gFranzLiszt,
      b: W.gFranzJosephI,
      context: {
        routeName: '皇帝の名と音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1859年の騎士叙任',
        score: [4, 3, 4, 4],
        headline: '皇帝が授けた\nピアノの騎士号',
        slug: 'franz-liszt--franz-joseph-i',
        relation: 'フランツ・リスト ── 1859年の騎士叙任 ── フランツ・ヨーゼフ1世',
        leftStation: 'リスト',
        rightStation: '皇帝',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>1859年、フランツ・ヨーゼフ1世はフランツ・リストにオーストリアの騎士位を授けた。</strong></p>' +
          '<p>鍵盤の上を駆ける名手に、皇帝から届いたのは勲章だけではない。ドイツ歴史博物館の年譜によれば、リストは自らの申請によってオーストリアの貴族位を得て、「フランツ・リッター・フォン・リスト」と名乗れるようになった。</p>' +
          '<p>ただし、日本語版ウィキペディアは、リスト自身が公の場でその名を使ったことはなかったと記す。皇帝の名が音楽家の肩書に刻まれた一方、本人はその称号を前に出さなかった。華やかな演奏家の姿と、称号を遠ざけた距離が、ひとつの年に並んでいる。</p>'
      }
    },

    {
      id: 'seed-kenzaburo-oe--francis-bacon',
      createdAt: '2026-12-25T04:02:09.253Z',
      updatedAt: '2026-12-25T04:02:09.253Z',
      a: W.gKenzaburoOe,
      b: W.gFrancisBacon,
      context: {
        routeName: '海を越えた絵',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1980年「私とベイコン」',
        score: [4, 4, 4, 2],
        headline: 'ロンドンから遠く、\n絵は東京に来た。',
        slug: 'kenzaburo-oe--francis-bacon',
        relation: '大江健三郎 ── 1980年「私とベイコン」 ── フランシス・ベーコン',
        leftStation: '大江健三郎',
        rightStation: 'フランシス・ベーコン',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>1980年9月、東京のNHKスタジオで、大江健三郎はフランシス・ベーコンの絵と向き合った。</strong></p>' +
          '<p>大江は若い頃からベーコンに関心を寄せていたが、当時はまだ絵を見る準備ができていないと感じていたという。その距離を抱えたまま出演した番組が、NHK「日曜美術館」の「私とベイコン」だった。</p>' +
          '<p>ベーコンはアイルランド生まれで、ロンドンを拠点に活動した画家である。海の向こうの画家をめぐる大江の関心は、1980年の放送で、実物の絵を前にした言葉になった。以来、二人を結ぶ場面は、絵とそれを見る人が同じスタジオにいた記録として残っている。</p>'
      }
    },

    {
      id: 'seed-hideo-itokawa--ki-44-shoki',
      createdAt: '2026-12-25T04:51:59.450Z',
      updatedAt: '2026-12-25T04:51:59.450Z',
      a: W.gHideoItokawa,
      b: W.gKi44Shoki,
      context: {
        routeName: '鍾馗の設計線',
        label: 'CONTEXT',
        kind: '事実',
        hub: '二式単座戦闘機「鍾馗」の設計',
        score: [3, 3, 4, 4],
        headline: 'ロケットの人が\n鍾馗を設計した',
        slug: 'hideo-itokawa--ki-44-shoki',
        relation: '糸川英夫 ── 二式単座戦闘機「鍾馗」の設計 ── 二式単座戦闘機 鍾馗',
        leftStation: '糸川英夫',
        rightStation: '二式単座戦闘機',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>糸川英夫は、後に日本のロケット開発を率いる前、中島飛行機で二式単座戦闘機「鍾馗」の設計に関わった。</strong></p>' +
          '<p>国分寺市の解説によれば、糸川は1935年に中島飛行機へ入り、九七式戦闘機に続いて「隼」や「鍾馗」を手がけた。鍾馗は1940年に初飛行した機体で、旧日本陸軍最初の重戦闘機とされる。</p>' +
          '<p>鍾馗は大きなエンジンを積み、速度を重視した。広島市交通科学館の収蔵資料では、最大速度は二型丙で時速605キロとされ、大戦後半には高速爆撃機の迎撃に使われたという。糸川自身も戦後の著書で、鍾馗を自分の最高傑作と記したと伝わる。後年のロケット研究から振り返ると、空を飛ぶ技術者としての出発点がこの機体にも刻まれている。</p>'
      }
    },

    {
      id: 'seed-godzilla-raids-again--tomoyuki-tanaka',
      createdAt: '2026-12-25T05:17:27.852Z',
      updatedAt: '2026-12-25T05:17:27.852Z',
      a: W.gGodzillaRaidsAgain,
      b: W.gTomoyukiTanaka,
      context: {
        routeName: '続編の製作者',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '製作',
        score: [2, 4, 4, 4],
        headline: '続編の舞台裏に、\n田中友幸の名がある。',
        slug: 'godzilla-raids-again--tomoyuki-tanaka',
        relation: '『ゴジラの逆襲』 ── 製作 ── 田中友幸',
        leftStation: 'ゴジラの逆襲',
        rightStation: '田中友幸',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>『ゴジラの逆襲』で製作を担ったのは、田中友幸である。国立映画アーカイブの記録と東宝の作品紹介が、ともにその名をスタッフ欄に記している。</strong></p>' +
          '<p>1954年公開の第1作『ゴジラ』が大ヒットすると、東宝は続編の企画に動いた。シリーズ第2作として翌1955年に公開された本作は、ゴジラと新怪獣アンギラスの対決を描く。</p>' +
          '<p>田中は第1作から続編へ、作品を成立させる製作の役割で関わった。後年の1984年版『ゴジラ』でも製作・原案を務めており、シリーズの節目に名を連ねるプロデューサーだったことが、作品のクレジットから見えてくる。</p>'
      }
    },

    {
      id: 'seed-tama-cemetery--koga-mineichi',
      createdAt: '2026-12-25T05:43:34.825Z',
      updatedAt: '2026-12-25T05:43:34.825Z',
      a: W.gTamaCemetery,
      b: W.gKogaMineichi,
      context: {
        routeName: '名誉霊域の記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: '7区特種1側3番',
        score: [3, 3, 3, 4],
        headline: '木立の霊園に\n元帥の区画',
        slug: 'tama-cemetery--koga-mineichi',
        relation: '多磨霊園 ── 7区特種1側3番 ── 古賀峯一',
        leftStation: '多磨霊園',
        rightStation: '古賀峯一',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>多磨霊園の著名人墓所案内には、古賀峯一の墓所が「7区・特・1側・3番」と記されている。</strong></p>' +
          '<p>園内を歩く人にとって、区・種・側・番は墓所を探すための道しるべだ。都の案内図は古賀を「海軍元帥」と記し、7区の特種、1側3番に位置を示している。</p>' +
          '<p>古賀は1885年生まれの海軍軍人で、連合艦隊司令長官を務めた。名誉霊域という呼び名だけでなく、公式の墓所案内に残る区画番号までたどると、多磨霊園の地図は軍人の経歴を土地に結びつける索引にもなる。</p>'
      }
    },

    {
      id: 'seed-kojiki--suiko-tenno',
      createdAt: '2026-12-25T06:09:10.336Z',
      updatedAt: '2026-12-25T06:09:10.336Z',
      a: W.gKojiki,
      b: W.gSuikoTenno,
      context: {
        routeName: '書の終着点',
        label: 'CONTEXT',
        kind: '事実',
        hub: '推古天皇代',
        score: [3, 3, 4, 5],
        headline: '神話から始まる書は、\n推古の代で閉じる。',
        slug: 'kojiki--suiko-tenno',
        relation: '『古事記』 ── 推古天皇代 ── 推古天皇',
        leftStation: '『古事記』',
        rightStation: '推古天皇',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>神代の創世神話から始まる『古事記』は、推古天皇の治世を記して筆を置く。</strong></p>' +
          '<p>下巻の末尾で、彼女は「豊御食炊屋比賣命」と記され、小治田宮で天下を治めた年数と陵の移転が簡潔に記される。國學院大學の解説も、推古天皇代の記述をもって『古事記』が終わると確認している。</p>' +
          '<p>この接点は、後世の呼び名と書中の名の違いにも表れる。現在一般に用いられる「推古天皇」という名に対し、『古事記』本文は豊御食炊屋比賣命と記し、女性天皇の治世を古代の物語と系譜の連なりの最後に置いた。</p>'
      }
    },

    {
      id: 'seed-king-lear--macbeth-shakespeare',
      createdAt: '2026-12-25T06:33:44.671Z',
      updatedAt: '2026-12-25T06:33:44.671Z',
      a: W.lLear,
      b: W.gMacbethShakespeare,
      context: {
        routeName: 'ジェームズ一世の年',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '1606年の宮廷と国政',
        score: [4, 3, 4, 5],
        headline: '国が揺れた年、\n悲劇が並び立つ。',
        slug: 'king-lear--macbeth-shakespeare',
        relation: 'シェイクスピア『リア王』 ── 1606年の宮廷と国政 ── 『マクベス』',
        leftStation: 'リア王',
        rightStation: 'マクベス',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>1606年、ジェームズ一世の治世が揺れるなか、シェイクスピアは『リア王』と『マクベス』を書いたとされる。</strong></p>' +
          '<p>『リア王』は1605〜06年ごろの作と広く考えられ、1606年のクリスマスには宮廷で上演された記録が残る。『マクベス』の正確な成立年は定まらないが、ジェームズ一世を称える要素からジェイムズ朝の作と見られ、1606年に宮廷で演じられた可能性が高い。</p>' +
          '<p>両作を同じ年の出来事に結ぶ手がかりは、王の宮廷と国政にある。1605年の火薬陰謀事件の余波や、イングランドとスコットランドの統合をめぐる緊張が続いた1606年、王付きの劇団の一員だったシェイクスピアは、分かれた王国や王権の問題を舞台に置いた。『リア王』は王国分割を正面から扱い、『マクベス』には王位継承をめぐる時代の気配が刻まれている。</p>'
      }
    },

    {
      id: 'seed-did-someone-happen-to-mention-me--macbeth-shakespeare',
      createdAt: '2026-12-25T06:58:56.897Z',
      updatedAt: '2026-12-25T06:58:56.897Z',
      a: W.lOreno,
      b: W.gMacbethShakespeare,
      context: {
        routeName: '後から回収線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '宮藤官九郎',
        score: [4, 4, 4, 3],
        headline: '忘却のドラマに\nマクベスの影',
        slug: 'did-someone-happen-to-mention-me--macbeth-shakespeare',
        relation: '『俺のこと、なんか言ってた？』 ── 宮藤官九郎 ── 『マクベス』',
        leftStation: '俺のこと',
        rightStation: 'マクベス',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>『俺のこと、なんか言ってた？』と『マクベス』は、脚本家・宮藤官九郎を介してつながる。</strong></p>' +
          '<p>宮藤は河出書房新社の対談で、シェイクスピア作品を特別に好きだから扱うのではなく、仕事で演出や脚色をすることになってから読むと語る。『マクベス』もその一作で、劇団☆新感線の『メタルマクベス』を脚色した。</p>' +
          '<p>同じ対談で宮藤は、ドラマに『リア王』の要素が入ったのは後からだったと振り返る。『マクベス』とドラマの筋が直接対応するという話ではない。だが、古典を舞台に載せた脚本家が、今度は忘れられた俳優の物語にシェイクスピアを招き入れた。その仕事の連なりが二作を結んでいる。</p>'
      }
    },

    {
      id: 'seed-thames-river--london-bridge',
      createdAt: '2026-12-25T07:26:39.177Z',
      updatedAt: '2026-12-25T07:26:39.177Z',
      a: W.gThamesRiver,
      b: W.gLondonBridge,
      context: {
        routeName: '橋脚と流れ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '橋脚が変えた川の流れ',
        score: [4, 3, 4, 5],
        headline: '橋が狭めた川を、\n次の橋がゆるめた。',
        slug: 'thames-river--london-bridge',
        relation: 'テムズ川 ── 橋脚が変えた川の流れ ── ロンドン橋',
        leftStation: 'テムズ川',
        rightStation: 'ロンドン橋',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>旧ロンドン橋の橋脚はテムズ川の流れを速め、1825年に着工した新橋はアーチを減らして流れを遅くした。</strong></p>' +
          '<p>ロンドン橋は、ロンドン中心部でテムズ川を渡る橋である。石造の旧橋には19本の橋脚があり、川の通り道を狭めたため、水が速く流れた。その強い流れは橋の基礎を削り、侵食を進めたという。</p>' +
          '<p>維持費がかさみ、架け替えが決まる。ジョン・レニー設計の新橋は1825年に最初の石が置かれ、1831年に開通した。旧橋よりアーチを大きく減らした設計によって、テムズ川の流れは以前より遅くなった。橋の形を変えることが、川の流れにも手を入れることになったのである。</p>'
      }
    },

    {
      id: 'seed-isaac-newton--westminster-abbey',
      createdAt: '2026-12-25T07:50:38.960Z',
      updatedAt: '2026-12-25T07:50:38.960Z',
      a: W.gIsaacNewton,
      b: W.gWestminsterAbbey,
      context: {
        routeName: '墓所の記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ニュートンの埋葬',
        score: [2, 3, 3, 3],
        headline: '科学者の墓は、\n寺院の身廊にある。',
        slug: 'isaac-newton--westminster-abbey',
        relation: 'アイザック・ニュートン ── ニュートンの埋葬 ── ウェストミンスター寺院',
        leftStation: 'ニュートン',
        rightStation: 'ウェストミンスター寺院',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>1727年3月28日、アイザック・ニュートンはウェストミンスター寺院に埋葬された。</strong></p>' +
          '<p>寺院の公式記録によれば、葬儀の前には遺体がディーンの居所にあるエルサレム室に安置され、王立協会の会員の多くが棺に付き添った。墓は身廊の聖歌隊席仕切りの前にあり、近くにはニュートンの記念碑も立つ。</p>' +
          '<p>12月25日という日付は、別の出来事でも寺院に結びつく。1950年12月25日、戴冠式の椅子に納められていたスクーンの石がスコットランド人学生たちに持ち去られた。ニュートンの墓と石の事件は、寺院が科学者を記念する場所であると同時に、王権の儀礼を支える場所でもあったことを示している。</p>'
      }
    },

    {
      id: 'seed-felix-mendelssohn--heinrich-heine',
      createdAt: '2026-12-25T08:14:22.050Z',
      updatedAt: '2026-12-25T08:14:22.050Z',
      a: W.gFelixMendelssohn,
      b: W.gHeinrichHeine,
      context: {
        routeName: '詩から歌曲へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '「歌の翼に」',
        score: [3, 4, 4, 5],
        headline: '詩の翼に、\n声が宿る。',
        slug: 'felix-mendelssohn--heinrich-heine',
        relation: 'フェリックス・メンデルスゾーン ── 「歌の翼に」 ── ハインリヒ・ハイネ',
        leftStation: 'メンデルスゾーン',
        rightStation: 'ハイネ',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>ハイネの詩「歌の翼に」に、メンデルスゾーンは歌曲の旋律を与えた。詩の言葉が、ピアノに支えられた歌声となって広がる。</strong></p>' +
          '<p>詩はハイネの詩集『歌の本』に収められ、メンデルスゾーンの歌曲は1837年に出版された。ベルリン州立図書館が所蔵する自筆譜には、1835年4月22日の日付があり、歌声の旋律を練り直した跡も残る。</p>' +
          '<p>図書館の解説によれば、初めの旋律は大きく起伏していたが、メンデルスゾーンの修正で揺れるような流れが生まれた。詩に描かれる翼の羽ばたきを思わせる音の運びである。ハイネの言葉は、紙の上の詩にとどまらず、息をする歌になった。</p>'
      }
    },

    {
      id: 'seed-kazuo-koike--frank-miller',
      createdAt: '2026-12-25T08:40:30.311Z',
      updatedAt: '2026-12-25T08:40:30.311Z',
      a: W.gKazuoKoike,
      b: W.gFrankMiller,
      context: {
        routeName: '海を渡る表紙',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『子連れ狼』米国版',
        score: [4, 4, 4, 5],
        headline: '江戸の父子を、\n米国の表紙に。',
        slug: 'kazuo-koike--frank-miller',
        relation: '小池一夫 ── 『子連れ狼』米国版 ── フランク・ミラー',
        leftStation: '小池一夫',
        rightStation: 'フランク・ミラー',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1970年に日本で始まった小池一夫の『子連れ狼』は、米国版でフランク・ミラーの表紙を得た。</strong></p>' +
          '<p>舞台は江戸、読者は海の向こうへ。ダークホース・コミックスは2013年の販売案内で、ミラーが英語版の表紙を描き、小池の希望でその原画が日本版にも使われたと記している。翻訳は物語の言葉を渡す。表紙は、渡った先から作者のもとへも戻る。</p>' +
          '<p>ミラーは作品の愛読者として、小池と作画の小島剛夕にインタビューの質問を送った。1987年の米国コミック誌掲載インタビューで、彼は『子連れ狼』を「masterful work」と呼び、米国の漫画家にとって日本の仕事や出版慣行が刺激になると書いている。読者であること、質問者であること、そして表紙を描くこと。太平洋を渡る関係は、読むところから本の顔を描くところまで続いた。</p>'
      }
    },

    {
      id: 'seed-crime-and-punishment--brothers-karamazov',
      createdAt: '2026-12-25T09:06:06.063Z',
      updatedAt: '2026-12-25T09:06:06.063Z',
      a: W.crime,
      b: W.gBrothersKaramazov,
      context: {
        routeName: '罪と責任',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '殺人と責任',
        score: [3, 4, 5, 5],
        headline: '殺人のあとを、\n罪と責任が追う。',
        slug: 'crime-and-punishment--brothers-karamazov',
        relation: '罪と罰 ── 殺人と責任 ── カラマーゾフの兄弟',
        leftStation: '罪と罰',
        rightStation: 'カラマーゾフ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『罪と罰』と『カラマーゾフの兄弟』は、殺人をめぐる物語を通して、行為の責任がどこまで及ぶのかを問う。</strong></p>' +
          '<p>『罪と罰』では、ラスコーリニコフの犯罪と、その後の心理的・道徳的な葛藤が物語の軸となる。後年の『カラマーゾフの兄弟』では、父親殺しをめぐる事件が複数の兄弟の動機や考え方と結びつき、責任は実際に手を下すことだけでなく、意図や共謀、黙認にも広がっていく。</p>' +
          '<p>デイトン大学の展示解説は、後作が前作で扱われた倫理・神学上の問いをさらに展開すると説明し、両作の犯罪をめぐる責任の描き方も比較している。前者では一人の罪を抱える心に焦点が寄り、後者では家族の関係を通じて責任の境界が複雑になる。結末を知らずとも、問いの広がりに二作のつながりが見える。</p>'
      }
    },

    {
      id: 'seed-brothers-karamazov--fyodor-dostoevsky',
      createdAt: '2026-12-25T09:56:32.053Z',
      updatedAt: '2026-12-25T09:56:32.053Z',
      a: W.gBrothersKaramazov,
      b: W.dost,
      context: {
        routeName: '作者の長編',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'ドストエフスキーの長編小説',
        score: [2, 4, 3, 5],
        headline: '最後の長編に、\n思想を注ぎ込む。',
        slug: 'brothers-karamazov--fyodor-dostoevsky',
        relation: '『カラマーゾフの兄弟』 ── ドストエフスキーの長編小説 ── ドストエフスキー',
        leftStation: 'カラマーゾフ',
        rightStation: 'ドストエフスキー',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>『カラマーゾフの兄弟』は、ドストエフスキーが生涯の最後に発表した長編小説である。</strong></p>' +
          '<p>作品は1879年から1880年にかけて発表され、『ロシア報知』に掲載された。小学館の日本大百科全書は、作者が長く思索してきた思想的・宗教的問題や人間の本質を集大成した作品と位置づけている。</p>' +
          '<p>新潮社の書誌でも、ドストエフスキーの著作として記され、著者プロフィールは『罪と罰』『白痴』『悪霊』『未成年』に続けて本作を挙げる。作品の中心には、父と息子たちをめぐる葛藤と、神や人間性を問う思想がある。作者をたどると、代表作の列の終端でこの長編に行き着く。</p>'
      }
    },

    {
      id: 'seed-john-lennon--dakota-house',
      createdAt: '2026-12-25T10:21:55.502Z',
      updatedAt: '2026-12-25T10:21:55.502Z',
      a: W.gJohnLennon,
      b: W.gDakotaHouse,
      context: {
        routeName: '72丁目の玄関',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1980年12月8日の一日',
        score: [3, 5, 4, 5],
        headline: '朝は写真と声を残し、\n夜、玄関前に帰った。',
        slug: 'john-lennon--dakota-house',
        relation: 'ジョン・レノン ── 1980年12月8日の一日 ── ダコタ・ハウス',
        leftStation: 'ジョン・レノン',
        rightStation: 'ダコタ・ハウス',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>1980年12月8日、ジョン・レノンは自宅のダコタ・ハウスで写真撮影とラジオインタビューに応じ、その夜、建物の前で銃撃された。</strong></p>' +
          '<p>セントラル・パーク西側、72丁目の角に立つダコタは、1880年に着工し1884年に完成した高級アパートである。ニューヨーク市ランドマーク保存委員会の記録は、設計者をヘンリー・ジェイネウェイ・ハーデンバーフと記し、市内最初の高級アパートと紹介している。</p>' +
          '<p>その玄関は、レノンにとって住まいへの出入り口であると同時に、最後の日の舞台にもなった。スミソニアン誌の記録によれば、午前にはアニー・リーボヴィッツが夫妻を撮影し、続いてRKOラジオの取材を受けた。夜、レコード・プラントから戻ったレノンは、ダコタの前で撃たれた。</p>'
      }
    },

    {
      id: 'seed-macbeth-shakespeare--tsubouchi-shoyo',
      createdAt: '2026-12-25T10:46:54.286Z',
      updatedAt: '2026-12-25T10:46:54.286Z',
      a: W.gMacbethShakespeare,
      b: W.gTsubouchiShoyo,
      context: {
        routeName: '逍遥訳の舞台',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1916年の翻訳と上演',
        score: [4, 3, 4, 4],
        headline: '逍遥が訳し、\n舞台にかけた。',
        slug: 'macbeth-shakespeare--tsubouchi-shoyo',
        relation: '『マクベス』 ── 1916年の翻訳と上演 ── 坪内逍遥',
        leftStation: 'マクベス',
        rightStation: '坪内逍遥',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>坪内逍遥は『マクベス』を訳し、その訳をもとにした舞台が1916年、シェイクスピア没後300年祭の一環として上演された。</strong></p>' +
          '<p>逍遥訳は、日本における初期の代表的な翻訳の一つとされる。同年の上演は東京の有楽座などで無名会が担ったと、平凡社の『改訂新版 世界大百科事典』は記す。</p>' +
          '<p>現在も書誌には、逍遥訳の『マクベス』が記録されている。中央公論社刊『新修シェークスピヤ全集』第29巻は1935年刊で、シェークスピヤ著、坪内逍遥訳と明記する。翻訳者の名は、舞台と書誌の両方に残っている。</p>'
      }
    },

    {
      id: 'seed-a-midsummer-nights-dream--macbeth-shakespeare',
      createdAt: '2026-12-25T11:11:57.036Z',
      updatedAt: '2026-12-25T11:11:57.036Z',
      a: W.gAMidsummerNightsDream,
      b: W.gMacbethShakespeare,
      context: {
        routeName: '王への上演',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ジェームズ一世の宮廷',
        score: [4, 3, 4, 3],
        headline: '妖精の喜劇も、\n王の前に立った。',
        slug: 'a-midsummer-nights-dream--macbeth-shakespeare',
        relation: '『夏の夜の夢』 ── ジェームズ一世の宮廷 ── 『マクベス』',
        leftStation: '夏の夜の夢',
        rightStation: 'マクベス',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>『夏の夜の夢』と『マクベス』は、いずれも王の宮廷で上演されたとされるシェイクスピア劇である。</strong></p>' +
          '<p>『夏の夜の夢』は1595〜96年ごろの作と考えられ、1600年刊の初版表紙には、宮内大臣一座によって公演されたと記されている。上演地や、ジェームズ一世の前で演じられたかは、この記録だけでは確かめられない。</p>' +
          '<p>一方、『マクベス』は1606年ごろの作とされ、ロンドンのグローブ座での初の公演は1611年4月と記録される。王ジェームズ一世の宮廷では1606年8月または12月に演じられた可能性が高いと、王立シェイクスピア劇団は整理している。二作を結ぶのは同じ宮廷での確定した一夜ではなく、宮廷上演という舞台の回路である。</p>'
      }
    },

    {
      id: 'seed-noda-kogo--late-spring-1949',
      createdAt: '2026-12-25T11:39:16.587Z',
      updatedAt: '2026-12-25T11:39:16.587Z',
      a: W.gNodaKogo,
      b: W.gLateSpring1949,
      context: {
        routeName: '脚本の再会',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『晩春』の共同脚本',
        score: [3, 4, 5, 4],
        headline: '戦後の小津映画、\n野田高梧が戻る',
        slug: 'noda-kogo--late-spring-1949',
        relation: '野田高梧 ── 『晩春』の共同脚本 ── 小津安二郎『晩春』',
        leftStation: '野田高梧',
        rightStation: '『晩春』',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>野田高梧は、小津安二郎と共同で1949年の映画『晩春』の脚本を書いた。</strong></p>' +
          '<p>国立映画アーカイブの記録では、『晩春』は松竹映画（大船）が製作した白黒・108分の作品で、監督は小津安二郎、脚本は野田高梧と小津安二郎が担当した。松竹の作品情報には公開日が1949年9月13日とあり、原作は広津和郎の「父と娘」と記載されている。</p>' +
          '<p>松竹の紹介によれば、『晩春』は小津の戦後3作目で、やもめの父を気遣って結婚をためらう娘と、二人を見守る人々の物語である。作品紹介は、復活した野田と小津の脚本家コンビが、遺作『秋刀魚の味』まで続いたと伝える。戦後に再開した二人の共同作業が、その後の小津作品を支えた。</p>'
      }
    },

    {
      id: 'seed-tomoyuki-tanaka--godzilla-1954',
      createdAt: '2026-12-25T12:06:35.331Z',
      updatedAt: '2026-12-25T12:06:35.331Z',
      a: W.gTomoyukiTanaka,
      b: W.gGodzilla1954,
      context: {
        routeName: '企画から怪獣へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '製作・企画',
        score: [2, 4, 5, 5],
        headline: '企画を押した人が、\n怪獣映画を開いた。',
        slug: 'tomoyuki-tanaka--godzilla-1954',
        relation: '田中友幸 ── 製作・企画 ── 『ゴジラ』',
        leftStation: '田中友幸',
        rightStation: '『ゴジラ』',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>田中友幸は『ゴジラ』の企画を動かし、1954年公開作の製作者として名を刻んだ。</strong></p>' +
          '<p>この一本が気になるのは、世界に広がった怪獣映画の出発点を、作品のクレジットからたどれるからだ。国立映画アーカイブの記録は、監督を本多猪四郎、製作を田中友幸と記す。</p>' +
          '<p>文化庁の調査報告書によると、海外との合作企画が頓挫した後の代作として進んだ『ゴジラ』は、社内に否定的な空気もあるなか、田中と森岩雄が強く推して実現した。田中は単に完成作に名を連ねたのではなく、特撮映画の企画を成立へ押し進めたのである。</p>' +
          '<p>同報告書は、着ぐるみの怪獣がミニチュアの街を壊す撮影法が、この作品で確立したと位置づける。ひとつの企画判断が、特撮映画のジャンルと、その後のゴジラシリーズへ道を開いた。</p>'
      }
    },

    {
      id: 'seed-yukio-mishima--shinichiro-nakamura',
      createdAt: '2026-12-25T12:31:09.789Z',
      updatedAt: '2026-12-25T12:31:09.789Z',
      a: W.gYukioMishima,
      b: W.gShinichiroNakamura,
      context: {
        routeName: '映画脚本',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画『潮騒』（1954）',
        score: [4, 4, 4, 4],
        headline: '小説の潮騒が\n映画で交わる',
        slug: 'yukio-mishima--shinichiro-nakamura',
        relation: '三島由紀夫 ── 映画『潮騒』（1954） ── 中村真一郎',
        leftStation: '三島由紀夫',
        rightStation: '中村真一郎',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>1997年12月25日に没した中村真一郎は、三島由紀夫の小説『潮騒』を原作とする1954年の映画で、谷口千吉とともに脚本を担った。</strong></p>' +
          '<p>小説『潮騒』は1954年に刊行され、同年、谷口監督による映画になった。三島の物語を映画の台詞へ移す仕事に中村が加わったことは、国立映画アーカイブの作品情報にも記録されている。</p>' +
          '<p>二人の接点は、同じ文学の時代を生きたというだけではない。三島の小説が映画へ渡るその場で、中村は脚本家として原作とスクリーンをつないだ。</p>'
      }
    },

    {
      id: 'seed-danny-elfman--paul-thomas-anderson',
      createdAt: '2026-12-25T12:56:01.476Z',
      updatedAt: '2026-12-25T12:56:01.476Z',
      a: W.gDannyElfman,
      b: W.gPaulThomasAnderson,
      context: {
        routeName: '映画とポップ音楽',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『マグノリア』来日記者会見',
        score: [4, 3, 4, 4],
        headline: '群像劇の監督が、\nエルフマンを聴いた。',
        slug: 'danny-elfman--paul-thomas-anderson',
        relation: 'ダニー・エルフマン ── 『マグノリア』来日記者会見 ── ポール・トーマス・アンダーソン',
        leftStation: 'ダニー・エルフマン',
        rightStation: 'P・T・アンダーソン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>『マグノリア』の来日記者会見で、ポール・トーマス・アンダーソンは、十代の音楽の影響を尋ねられ、ダニー・エルフマンのポップ音楽と映画音楽が大好きだと語った。</strong></p>' +
          '<p>会見記録によれば、彼はエイミー・マンのデモを聴いたことから『マグノリア』の考えがまとまり、曲や歌が作品の大きな位置を占めたと説明している。そこへ、十代に聴いた音楽の話としてエルフマンの名が現れる。映画の内側を形づくった歌と、監督自身が聴き込んだ映画音楽が、ひとつの会見の場で交差した。</p>' +
          '<p>画面の外では、監督はエルフマンの音を聴くファンだった。画面の中では、複数の人物の人生が絡み合う『マグノリア』に、エイミー・マンの歌が深く入り込む。ひとりの監督の耳をたどると、映画の物語と、映画音楽への憧れが同じ場所に響いている。</p>'
      }
    },

    {
      id: 'seed-shinichi-chiba--keanu-reeves',
      createdAt: '2026-12-25T13:22:04.559Z',
      updatedAt: '2026-12-25T13:22:04.559Z',
      a: W.gShinichiChiba,
      b: W.gKeanuReeves,
      context: {
        routeName: '海を越えた憧れ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2015年の日本のテレビ番組',
        score: [4, 5, 4, 4],
        headline: '画面の向こうの師に、\n日本で会った。',
        slug: 'shinichi-chiba--keanu-reeves',
        relation: '千葉真一 ── 2015年の日本のテレビ番組 ── キアヌ・リーブス',
        leftStation: '千葉真一',
        rightStation: 'キアヌ',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>2015年10月、東京のテレビ番組で、キアヌ・リーブスは千葉真一への敬意を語り、その場で本人と初対面した。</strong></p>' +
          '<p>リーブスは映画『ジョン・ウィック』の日本公開に合わせて番組に出演し、千葉の演技にある情熱や才能を称賛した。話の最中に千葉が登場すると、二人は挨拶を交わし、蹴りの動きを見せ合った。</p>' +
          '<p>千葉のアクション映画は海の向こうでも見られ、リーブスにとってはスクリーン越しの手本だった。2015年の対面は、作品から受け取った敬意が、東京のスタジオで本人へ届いた場面として記録されている。</p>'
      }
    },

    {
      id: 'seed-masakazu-tamura--renzaburo-shibata',
      createdAt: '2026-12-25T13:47:42.895Z',
      updatedAt: '2026-12-25T13:47:42.895Z',
      a: W.gMasakazuTamura,
      b: W.gRenzaburoShibata,
      context: {
        routeName: '原作者の指名',
        label: 'CONTEXT',
        kind: '事実',
        hub: '眠狂四郎',
        score: [4, 4, 5, 4],
        headline: '作者が選んだ顔が、\n役の輪郭になった。',
        slug: 'masakazu-tamura--renzaburo-shibata',
        relation: '田村正和 ── 眠狂四郎 ── 柴田錬三郎',
        leftStation: '田村正和',
        rightStation: '柴田錬三郎',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>柴田錬三郎は、テレビ版『眠狂四郎』の映像化にあたり、狂四郎を田村正和に演じさせたいと指名した。</strong></p>' +
          '<p>二人の接点は、最初から主役の抜擢ではない。田村は1968年、柴田原作の映画『怪談残酷物語』に出演し、その後『岡っ引どぶ』の撮影を見た柴田が、着流し姿や佇まいを気に入ったと伝わる。田村自身も後年、柴田から「狂四郎は田村にぜひやらせたい」と言われたことが出演のきっかけだと語っている。</p>' +
          '<p>柴田が書いたのは、虚無を抱えた剣士の小説である。田村は1972〜73年の連続ドラマでその人物を演じ、原作者の選択は舞台版からテレビへと続く役の縁になった。柴田の小説が田村の姿を得たとき、文字の上の剣士には、静かな佇まいと円月殺法が加わった。</p>'
      }
    },

    {
      id: 'seed-las-vegas--howard-hughes',
      createdAt: '2026-12-25T14:12:30.097Z',
      updatedAt: '2026-12-25T14:12:30.097Z',
      a: W.gLasVegas,
      b: W.gHowardHughes,
      context: {
        routeName: '砂漠のホテル王',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'デザート・イン',
        score: [4, 3, 4, 4],
        headline: '部屋を出ずに\n街を買い集めた',
        slug: 'las-vegas--howard-hughes',
        relation: 'ラスベガス ── デザート・イン ── ハワード・ヒューズ',
        leftStation: 'ラスベガス',
        rightStation: 'ヒューズ',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>1966年、ハワード・ヒューズはラスベガスのデザート・インに滞在し、翌年にはホテルを買収した。</strong></p>' +
          '<p>ホテルに滞在したヒューズは、外出をほとんどせず、スイートルームを事業の拠点にした。ラスベガスの街に姿を見せなくても、彼の所有は広がっていく。</p>' +
          '<p>ネバダ州の業界史によれば、ヒューズはデザート・インに続き、フロンティア、サンズなど複数のホテルやカジノを買い、ラスベガス盆地の未開発地も取得した。彼の買収は、カジノ街の経営が個人や旧来の所有者から大企業へ移る時代の節目となった。街の中心にいることと、街を動かすことは別だったのである。</p>'
      }
    },

    {
      id: 'seed-late-spring-1949--ozu-yasujiro',
      createdAt: '2026-12-25T15:01:34.315Z',
      updatedAt: '2026-12-25T15:01:34.315Z',
      a: W.gLateSpring1949,
      b: W.gOzuYasujiro,
      context: {
        routeName: '監督と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督・脚本',
        score: [1, 4, 3, 5],
        headline: '監督席から、\n脚本机へ。',
        slug: 'late-spring-1949--ozu-yasujiro',
        relation: '小津安二郎『晩春』 ── 監督・脚本 ── 小津安二郎',
        leftStation: '『晩春』',
        rightStation: '小津安二郎',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>小津安二郎は『晩春』で監督を務め、野田高梧とともに脚本も書いた。</strong></p>' +
          '<p>国立映画アーカイブの所蔵フィルム情報は、1949年製作の『晩春』について、小津を監督と脚本の両方に記録している。松竹の作品情報も、公開日を1949年9月13日とし、脚本に野田高梧と小津、監督に小津の名を挙げる。</p>' +
          '<p>監督として画面を組み立てる仕事と、脚本で物語を形にする仕事。その二つの役割を同じ映画で担ったことが、この作品と作り手を結ぶ確かな線である。国立国会図書館は『晩春』を小津の戦後作品の出発点として紹介し、以後の『麦秋』『東京物語』などにも触れている。</p>'
      }
    },

    {
      id: 'seed-shimazu-nariakira--saigo-takamori',
      createdAt: '2026-12-25T16:16:38.193Z',
      updatedAt: '2026-12-25T16:16:38.193Z',
      a: W.gShimazuNariakira,
      b: W.gSaigoTakamori,
      context: {
        routeName: '抜擢の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '西郷の登用',
        score: [3, 4, 4, 4],
        headline: '藩主が見いだした\n若き藩士',
        slug: 'shimazu-nariakira--saigo-takamori',
        relation: '島津斉彬 ── 西郷の登用 ── 西郷隆盛',
        leftStation: '島津斉彬',
        rightStation: '西郷隆盛',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>1854年、島津斉彬は西郷隆盛を江戸行きに従わせ、側近として登用した。藩主と下級武士のこの関わりが、二人を結ぶ確かな線である。</strong></p>' +
          '<p>西郷は薩摩藩の役人として藩政に関する意見書を提出し、それが認められて斉彬の江戸行きに同行した。国立国会図書館の歴史事典は、1854年に西郷が斉彬の側近として活動したと記す。</p>' +
          '<p>鹿児島県の歴史資料も、斉彬が御小姓組の西郷を抜擢し、薫陶して藩外にも通用する人材に育てたと説明する。月照を介する縁とは別に、斉彬自身が西郷を登用し、育てたという直接の関係がある。</p>'
      }
    },

    {
      id: 'seed-daigokuden--heian-jingu',
      createdAt: '2026-12-25T16:42:38.564Z',
      updatedAt: '2026-12-25T16:42:38.564Z',
      a: W.gDaigokuden,
      b: W.gHeianJingu,
      context: {
        routeName: '古代建築の再現',
        label: 'CONTEXT',
        kind: '事実',
        hub: '平安宮大極殿院の復元',
        score: [4, 3, 4, 5],
        headline: '古代の大極殿を、\n明治の神社が復元。',
        slug: 'daigokuden--heian-jingu',
        relation: '大極殿 ── 平安宮大極殿院の復元 ── 平安神宮',
        leftStation: '大極殿',
        rightStation: '平安神宮',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>平安神宮の大極殿は、古代の平安宮大極殿院を模して建てられた。名前だけでなく、朝廷の正殿を明治の京都に建築としてよみがえらせたつながりだ。</strong></p>' +
          '<p>平安神宮は1895年、平安遷都1100年を記念する事業の一環として造営された。社殿群は平安宮の朝堂院を実物の五分の八の規模で模し、中央の大極殿は現在、神社の拝殿として使われている。</p>' +
          '<p>大極殿の前庭には龍尾壇が東西に延びる。古代の宮殿建築を伝える配置や意匠を、祭祀の場として今も境内で見ることができる。平安神宮は、失われた都の中心を記念するだけでなく、その空間を縮尺つきで組み直した場所なのである。</p>'
      }
    },

    {
      id: 'seed-kurt-vonnegut--ota-hikari',
      createdAt: '2026-12-25T17:33:12.811Z',
      updatedAt: '2026-12-25T17:33:12.811Z',
      a: W.gKurtVonnegut,
      b: W.gOtaHikari,
      context: {
        routeName: '小説の影響線',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『笑って人類！』',
        score: [3, 4, 5, 5],
        headline: '時事を笑いに変える\nヴォネガットの影響',
        slug: 'kurt-vonnegut--ota-hikari',
        relation: 'カート・ヴォネガット ── 『笑って人類！』 ── 太田光',
        leftStation: 'ヴォネガット',
        rightStation: '太田光',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>12月26日、太田光は新作小説『笑って人類！』について、カート・ヴォネガットから大きな影響を受けたと語った。</strong></p>' +
          '<p>2023年3月刊のこの小説は、極東の小国の首相が世界平和に向けて動く物語である。太田は、ヴォネガットの小説がSFに社会や政治を織り込み、茶化していく世界観を持つと説明し、自作にもその影響があると述べた。</p>' +
          '<p>さらに太田は、漫才やコント、小説を通じて、現実に起きていることをナンセンスに変える発想を語っている。ヴォネガットの作品を読む読者にとって、『笑って人類！』は、その影響が現在の日本の時事感覚とどう交わるかをたどる入口になる。</p>'
      }
    },

    {
      id: 'seed-kitaoji-rosanjin--yamaguchi-yoshiko',
      createdAt: '2026-12-25T17:57:07.097Z',
      updatedAt: '2026-12-25T17:57:07.097Z',
      a: W.gKitaojiRosanjin,
      b: W.gYamaguchiYoshiko,
      context: {
        routeName: '窯辺の歌声',
        label: 'CONTEXT',
        kind: '事実',
        hub: '北鎌倉・星岡窯',
        score: [4, 4, 4, 5],
        headline: 'スターの歌声が\n魯山人の窯辺へ',
        slug: 'kitaoji-rosanjin--yamaguchi-yoshiko',
        relation: '北大路魯山人 ── 北鎌倉・星岡窯 ── 山口淑子',
        leftStation: '魯山人',
        rightStation: '山口淑子',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>魯山人は、結婚した山口淑子とイサム・ノグチに北鎌倉の住まいを提供し、二人はその敷地内で暮らした。</strong></p>' +
          '<p>山口は李香蘭の名で映画と歌の両方で知られ、戦後は本名で日本映画界に戻った。歌手として録音した「何日君再来」などの音源は、後年のレコードにも収められている。</p>' +
          '<p>大分県立美術館の展覧会解説によれば、1951年にノグチと結婚した山口は、魯山人が提供した北鎌倉の古い農家に同居した。窯のある暮らしの近くに、銀幕とレコードから届く歌声の持ち主が住んだ。その同じ場所が、彫刻家ノグチと魯山人を結ぶ仕事場でもあった。</p>'
      }
    },

    {
      id: 'seed-zhou-enlai--hori-shigeru',
      createdAt: '2026-12-25T18:22:31.806Z',
      updatedAt: '2026-12-25T18:22:31.806Z',
      a: W.zhou,
      b: W.gHoriShigeru,
      context: {
        routeName: '海を渡る書簡',
        label: 'CONTEXT',
        kind: '事実',
        hub: '保利書簡',
        score: [4, 4, 4, 3],
        headline: '東京から北京へ、\n一通の書簡が渡る',
        slug: 'zhou-enlai--hori-shigeru',
        relation: '周恩来 ── 保利書簡 ── 保利茂',
        leftStation: '周恩来',
        rightStation: '保利茂',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1971年10月、東京から北京へ向かう美濃部亮吉に、保利茂は周恩来宛ての書簡を託した。二人の名を結ぶのは、国交正常化前の一通である。</strong></p>' +
          '<p>当時、自民党幹事長だった保利は、書簡で中国を代表する政府を中華人民共和国と認め、両国関係を早く正常化する必要を説いた。さらに、政府間の話し合いに先立ち、自ら党を代表して訪中し、周恩来らと率直に話したいと願い出ている。</p>' +
          '<p>書簡の日付は10月25日。国立国会図書館が所蔵する原資料の目録にも、保利から周恩来宛ての墨書書簡二通として記録されている。海を隔てた二人の間に届いたのは、外交の扉を開こうとする日本側政治家の言葉だった。</p>'
      }
    },

    {
      id: 'seed-umberto-eco--sean-connery',
      createdAt: '2026-12-25T18:48:00.123Z',
      updatedAt: '2026-12-25T18:48:00.123Z',
      a: W.gUmbertoEco,
      b: W.gSeanConnery,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '映画『薔薇の名前』',
        score: [3, 4, 5, 3],
        headline: '迷宮の小説が、\nコネリーの映画へ。',
        slug: 'umberto-eco--sean-connery',
        relation: 'ウンベルト・エーコ ── 映画『薔薇の名前』 ── ショーン・コネリー',
        leftStation: 'ウンベルト・エーコ',
        rightStation: 'ショーン・コネリー',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>ウンベルト・エーコの小説『薔薇の名前』は、1986年、ショーン・コネリー主演で映画化された。</strong></p>' +
          '<p>小説は1980年刊。14世紀の修道院を舞台に、修道士ウィリアムが連続殺人を調べる物語である。エーコは中世研究の知識を織り込み、神学論争や異端審問を、専門知識のない読者にも届く謎解きへと組み立てた。</p>' +
          '<p>映画でコネリーが演じたのは、ウィリアム・オブ・バスカヴィル。共演はクリスチャン・スレーター、監督はジャン＝ジャック・アノーである。文字をたどる読者の推理は、俳優の顔と声、修道院の映像を通じた推理へ移された。コネリーはこの役で英国アカデミー賞の主演男優賞を受けている。</p>'
      }
    },

    {
      id: 'seed-hannah-arendt--karl-jaspers',
      createdAt: '2026-12-25T19:13:28.757Z',
      updatedAt: '2026-12-25T19:13:28.757Z',
      a: W.arendt,
      b: W.gKarlJaspers,
      context: {
        routeName: '師弟から友情',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ハイデルベルク大学での師弟関係',
        score: [3, 4, 4, 4],
        headline: '博士論文の指導者は、\n生涯の友になった。',
        slug: 'hannah-arendt--karl-jaspers',
        relation: 'ハンナ・アーレント ── ハイデルベルク大学での師弟関係 ── カール・ヤスパース',
        leftStation: 'ハンナ・アーレント',
        rightStation: 'カール・ヤスパース',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>ハンナ・アーレントはハイデルベルク大学でカール・ヤスパースに学び、博士論文の指導を受けた。師弟の関係は、長く続く知的な友情へと育った。</strong></p>' +
          '<p>アーレントは1926年にハイデルベルクへ移り、ヤスパースのもとで研究した。博士論文はアウグスティヌスの愛の概念を扱い、1928年に提出された。大学の記録は、そこで始まった友情が生涯続いたと記す。</p>' +
          '<p>このつながりは、講義室で終わらなかった。二人は戦後に再び手紙を交わし、ナチズムやドイツ社会の責任をめぐる問題を論じた。師から学ぶことが、のちには対等な思考の往復へ変わったのである。</p>'
      }
    },

    {
      id: 'seed-godzilla-1954--ishiro-honda',
      createdAt: '2026-12-25T19:38:22.470Z',
      updatedAt: '2026-12-25T19:38:22.470Z',
      a: W.gGodzilla1954,
      b: W.gIshiroHonda,
      context: {
        routeName: '監督と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '監督・脚本',
        score: [1, 4, 5, 5],
        headline: '監督席から、\n脚本にも名を刻む。',
        slug: 'godzilla-1954--ishiro-honda',
        relation: '本多猪四郎『ゴジラ』 ── 監督・脚本 ── 本多猪四郎',
        leftStation: '『ゴジラ』',
        rightStation: '本多猪四郎',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>本多猪四郎は、1954年公開の『ゴジラ』で監督を務め、村田武雄とともに脚本にも名を連ねた。</strong></p>' +
          '<p>本多猪四郎公式サイトのスタッフ欄には、製作・原作・脚本などの役職と並んで、本多の名が「脚本」「監督」の双方に記されている。作品を演出するだけでなく、物語を文章にする側にも参加したことが確認できる。</p>' +
          '<p>同サイトは公開日を昭和29年11月3日とし、製作陣の意欲が結集して生まれた映画と紹介する。監督と脚本という二つのクレジットをたどると、本作における本多の仕事の幅が見えてくる。</p>'
      }
    },

    {
      id: 'seed-akutagawa-ryunosuke--jigenji-toshima',
      createdAt: '2026-12-25T20:04:11.446Z',
      updatedAt: '2026-12-25T20:04:11.446Z',
      a: W.gAkutagawaRyunosuke,
      b: W.gJigenjiToshima,
      context: {
        routeName: '巣鴨の墓所',
        label: 'CONTEXT',
        kind: '事実',
        hub: '芥川龍之介の墓所',
        score: [2, 3, 3, 4],
        headline: '短編の書き手は、\n巣鴨の寺に眠る。',
        slug: 'akutagawa-ryunosuke--jigenji-toshima',
        relation: '芥川龍之介 ── 墓所 ── 慈眼寺',
        leftStation: '芥川龍之介',
        rightStation: '慈眼寺',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>芥川龍之介の墓所は、東京都豊島区巣鴨の慈眼寺にある。</strong></p>' +
          '<p>寺の名を確かめるなら、豊島区の街歩き記事にも手がかりがある。区の案内人と歩くツアーの記録は、慈眼寺で芥川と谷崎潤一郎の墓を見たと記す。街の寺を訪ねる道が、そのまま文学者の墓所へ続いている。</p>' +
          '<p>芥川は1927年、田端の自宅で没した。田端の記念館を運営する北区文化振興財団は、没後90年の河童忌に、孫の芥川耿子と慈眼寺へ案内する催しを開いた。巣鴨駅から寺へ向かう行程も記され、墓所が命日を機に訪ねられる場所として受け継がれている。</p>'
      }
    },

    {
      id: 'seed-suiko-tenno--nihon-shoki',
      createdAt: '2026-12-25T20:28:38.854Z',
      updatedAt: '2026-12-25T20:28:38.854Z',
      a: W.gSuikoTenno,
      b: W.gNihonShoki,
      context: {
        routeName: '巻二十二の記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: '巻第二十二・推古天皇紀',
        score: [2, 4, 4, 5],
        headline: '天皇の治世が、\n一巻の名になった。',
        slug: 'suiko-tenno--nihon-shoki',
        relation: '推古天皇 ── 巻第二十二・推古天皇紀 ── 『日本書紀』',
        leftStation: '推古天皇',
        rightStation: '日本書紀',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>『日本書紀』は全30巻のうち巻第二十二を「推古天皇紀」とし、推古天皇の治世を年月順に記録している。</strong></p>' +
          '<p>国立文化財機構が紹介する国宝の古写本にも、巻第二十二「推古天皇紀」が残る。平安時代に書写されたと推定され、巻第二十四「皇極天皇紀」とともに、長い読書と書写の歴史を伝える。</p>' +
          '<p>この史書は720年に完成したとされ、神代から持統天皇までを全30巻で扱う。推古天皇の名は、その編年の中に一代分の巻として刻まれた。天皇の事績を記す書物であると同時に、後世の人が読み継いだ写本にも、その章立てが受け渡されている。</p>'
      }
    },

    {
      id: 'seed-yellow-magic-orchestra--minamata',
      createdAt: '2026-12-25T20:53:40.927Z',
      updatedAt: '2026-12-25T20:53:40.927Z',
      a: W.lYmo,
      b: W.minamata,
      context: {
        routeName: '坂本龍一の映画音楽',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '坂本龍一',
        score: [3, 4, 4, 4],
        headline: 'YMOの創設者が、\n水俣の映画を奏でた。',
        slug: 'yellow-magic-orchestra--minamata',
        relation: 'イエロー・マジック・オーケストラ ── 坂本龍一 ── 『MINAMATA』',
        leftStation: 'YMO',
        rightStation: '『MINAMATA』',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>YMOを結成した坂本龍一は、2021年公開の映画『MINAMATA』のためにテーマ曲を書き下ろした。</strong></p>' +
          '<p>映画公式サイトは、坂本が1978年にYMOを結成したことと、『MINAMATA』の音楽を担当したことを記している。二つの作品を結ぶのは、同じ音楽家の参加である。</p>' +
          '<p>坂本龍一の公式スコアストアには、映画のために書き下ろした「Minamata Piano Theme」の譜面が掲載されている。YMOの電子音楽から、熊本県水俣市を舞台にした映画のためのピアノ曲へ。長く離れた二つの仕事が、坂本の名を通ってつながる。</p>'
      }
    },

    {
      id: 'seed-daigokuden--nihon-shoki',
      createdAt: '2026-12-25T21:18:40.636Z',
      updatedAt: '2026-12-25T21:18:40.636Z',
      a: W.gDaigokuden,
      b: W.gNihonShoki,
      context: {
        routeName: '記紀と宮殿',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '難波宮跡',
        score: [4, 3, 4, 3],
        headline: '古書が記した宮を、\n発掘が地上に戻す。',
        slug: 'daigokuden--nihon-shoki',
        relation: '大極殿 ── 難波宮跡 ── 『日本書紀』',
        leftStation: '大極殿',
        rightStation: '日本書紀',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>『日本書紀』に記された難波宮の場所は、発掘調査によって大極殿の遺構が見つかった史跡へと結びついた。</strong></p>' +
          '<p>日本遺産ポータルによると、難波宮の所在地は『日本書紀』や『続日本紀』に記されていたが、山根徳太郎を中心とする調査で、現在の史跡指定地とその周辺にあることが明らかになった。調査では、同じ場所に重なる二つの時期の宮殿遺構が確認された。</p>' +
          '<p>史跡公園では、後期難波宮の大極殿基壇が復元表示されている。書物に残った宮の記録と、地中から見つかった宮殿の跡。その接点に立つと、『日本書紀』は遠い時代の記録であると同時に、いまの地図へつながる手がかりにもなる。</p>'
      }
    },

    {
      id: 'seed-osanai-kaoru--uchimura-kanzo',
      createdAt: '2026-12-25T21:47:35.448Z',
      updatedAt: '2026-12-25T21:47:35.448Z',
      a: W.gOsanaiKaoru,
      b: W.gUchimuraKanzo,
      context: {
        routeName: '夏期講談会',
        label: 'CONTEXT',
        kind: '事実',
        hub: '内村鑑三の夏期講談会',
        score: [4, 4, 3, 4],
        headline: '演劇の革新者は\n聖書講義に通った',
        slug: 'osanai-kaoru--uchimura-kanzo',
        relation: '小山内薫 ── 内村鑑三の夏期講談会 ── 内村鑑三',
        leftStation: '小山内薫',
        rightStation: '内村鑑三',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>小山内薫は高校時代に内村鑑三に入門し、内村の夏期講談会にも参加した。後に新劇の革新を担う演出家が、青年期には聖書研究の場にいた。</strong></p>' +
          '<p>内村は『東京独立雑誌』の廃刊後、1900年に第一回夏期講談会を開いた。小山内は青山士や荻原碌山らとともに参加し、内村の主宰する雑誌の編集も手伝ったと記されている。</p>' +
          '<p>講談会は翌年以降も続き、1902年の第三回には小山内も出席した。国立国会図書館は内村を思想家・宗教家として紹介し、聖書研究を柱に無教会主義を唱えたと記す。小山内が後に築地小劇場などで進めた演劇革新とは異なる領域だが、その出発前に二人を結んだのは、聖書を学ぶ青年たちの集まりだった。</p>'
      }
    },

    {
      id: 'seed-showa-emperor--harry-s-truman',
      createdAt: '2026-12-25T22:11:19.232Z',
      updatedAt: '2026-12-25T22:11:19.232Z',
      a: W.gShowaEmperor,
      b: W.gHarrySTruman,
      context: {
        routeName: '占領の指令線',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'マッカーサーへの権限通達',
        score: [4, 3, 4, 4],
        headline: '天皇の権限を従属させた\n差出人はトルーマン',
        slug: 'showa-emperor--harry-s-truman',
        relation: '昭和天皇 ── マッカーサーへの権限通達 ── ハリー・S・トルーマン',
        leftStation: '昭和天皇',
        rightStation: 'トルーマン',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>1945年9月6日、トルーマンは日本の天皇と政府の統治権を連合国最高司令官マッカーサーの権限に従属させる通達を承認した。</strong></p>' +
          '<p>通達は、日本の管理を日本政府を通じて行う一方、必要ならマッカーサーが直接行動し、武力も用いられると定めた。昭和天皇の戦後の立場は、天皇自身だけでなく、占領を指揮する側の権限を定めた文書にも記されている。</p>' +
          '<p>この通達を承認したトルーマンは、1972年12月26日に没した。日付からたどると、彼の名は昭和天皇とマッカーサーの会見写真をめぐる記述にも現れる。だが、両者を結ぶ確かな線は、写真の場面より先に、占領の権限を定めた1945年の文書に引かれていた。</p>'
      }
    },

    {
      id: 'seed-felix-mendelssohn--university-of-edinburgh',
      createdAt: '2026-12-25T22:36:10.253Z',
      updatedAt: '2026-12-25T22:36:10.253Z',
      a: W.gFelixMendelssohn,
      b: W.gUniversityOfEdinburgh,
      context: {
        routeName: '推薦の響き',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ジョン・トムソン',
        score: [4, 3, 4, 5],
        headline: '旅先の出会いが、\n大学の音楽席へ。',
        slug: 'felix-mendelssohn--university-of-edinburgh',
        relation: 'フェリックス・メンデルスゾーン ── ジョン・トムソン ── エディンバラ大学',
        leftStation: 'メンデルスゾーン',
        rightStation: 'エディンバラ大学',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1829年、エディンバラで出会った作曲家ジョン・トムソンを、メンデルスゾーンはのちにエディンバラ大学の音楽教授に推薦した。</strong></p>' +
          '<p>大学の音楽史によれば、教授職はジョン・リードの遺贈を受けて1839年に設けられ、トムソンが初代教授となった。旅先で交わった二人の音楽家の縁が、大学に新設された音楽の席へと続いていく。</p>' +
          '<p>大学図書館には、1838年にライプツィヒからトムソンへ送られたメンデルスゾーン自筆の手紙が残る。トムソンの作品を称え、推薦状としての役割を果たしたと記録されている。エディンバラの出会いは、遠く離れた場所でも続く音楽家同士の信頼を伝えている。</p>'
      }
    },

    {
      id: 'seed-akira-kurosawa--star-wars-the-force-awakens',
      createdAt: '2026-12-25T23:00:30.695Z',
      updatedAt: '2026-12-25T23:00:30.695Z',
      a: W.gAkiraKurosawa,
      b: W.gStarWarsTheForceAwakens,
      context: {
        routeName: '構図の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『天国と地獄』の構図',
        score: [4, 3, 4, 3],
        headline: '東京の構図が、\n銀河へ渡った。',
        slug: 'akira-kurosawa--star-wars-the-force-awakens',
        relation: '黒澤明 ── 『天国と地獄』の構図 ── 『スター・ウォーズ／フォースの覚醒』',
        leftStation: '黒澤明',
        rightStation: 'フォースの覚醒',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>東京で撮られた黒澤明の『天国と地獄』を、J・J・エイブラムスは2015年の『フォースの覚醒』準備中に見直し、場面の振付と構図を学んだ。</strong></p>' +
          '<p>エイブラムスが見たのは、黒澤作品のなかでも『天国と地獄』である。2015年11月、米誌『Empire』の発言として紹介された記事で、彼は同作の「場面の振付と構図」を「信じがたい」と評し、普段なら『スター・ウォーズ』に結びつけて考えなかった作品だとも語った。</p>' +
          '<p>ここで渡ったのは物語の筋ではなく、画面をどう組み、人物をどう動かすかという映画の技法だった。横浜を舞台にした日本映画の見方が、遠い銀河を描くハリウッド作品の準備に持ち込まれたのである。</p>'
      }
    },

    {
      id: 'seed-brazil--george-orwell',
      createdAt: '2026-12-25T23:26:02.504Z',
      updatedAt: '2026-12-25T23:26:02.504Z',
      a: W.brazil,
      b: W.gGeorgeOrwell,
      context: {
        routeName: 'ディストピアの継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『1984年』',
        score: [3, 4, 4, 5],
        headline: '『1984年』の影は\n題名にも宿る',
        slug: 'brazil--george-orwell',
        relation: 'テリー・ギリアム『未来世紀ブラジル』 ── 『1984年』 ── ジョージ・オーウェル',
        leftStation: '未来世紀ブラジル',
        rightStation: 'ジョージ・オーウェル',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『未来世紀ブラジル』の仮題「1984½」は、ジョージ・オーウェルの『1984年』とフェデリコ・フェリーニの『8½』を重ねたものだった。</strong></p>' +
          '<p>英国映画協会（BFI）は、この題が二つの影響を示すと記している。ギリアムは2025年のBFIインタビューで、『8½』は見ていたが『1984年』は読んでいなかったと語った。小説の翻案ではなく、題名と全体主義的な世界像にオーウェルの影を引き受けた映画である。</p>' +
          '<p>オーウェルの小説は1949年刊。党が過去を書き換える真理省や、監視を象徴するビッグ・ブラザーを通じて、権力と情報統制を描く。1985年の映画は、巨大な官僚機構に翻弄される個人を、ギリアム独自の幻想的な映像と風刺で組み立てた。受け継いだのは監視と官僚制への警戒であり、変わったのはそれを語る調子と形式だ。</p>'
      }
    },

    {
      id: 'seed-albert-einstein--edwin-hubble',
      createdAt: '2026-12-25T23:51:14.348Z',
      updatedAt: '2026-12-25T23:51:14.348Z',
      a: W.gAlbertEinstein,
      b: W.gEdwinHubble,
      context: {
        routeName: '宇宙の膨張',
        label: 'CONTEXT',
        kind: '事実',
        hub: '宇宙膨張の観測',
        score: [4, 3, 5, 5],
        headline: '方程式が示した宇宙を、\n望遠鏡が確かめた。',
        slug: 'albert-einstein--edwin-hubble',
        relation: 'アルベルト・アインシュタイン ── 宇宙膨張の観測 ── エドウィン・ハッブル',
        leftStation: 'アインシュタイン',
        rightStation: 'ハッブル',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>アインシュタインの一般相対性理論が許す宇宙の膨張を、ハッブルは銀河の観測データで裏づけ、宇宙観を静止から変化へ動かした。</strong></p>' +
          '<p>アインシュタインは静的な宇宙を想定し、一般相対性理論の方程式に宇宙定数を加えた。一方、方程式からは膨張する宇宙も導かれ、フリードマンはそのモデルを示していた。理論の中にあった可能性を、観測で確かめる段階が残されていた。</p>' +
          '<p>ハッブルは銀河までの距離と、その光の赤方偏移からわかる後退速度を比べ、遠い銀河ほど速く遠ざかる関係を示した。NASAの解説によれば、このデータは1929年に発表され、宇宙膨張をめぐる科学界の理解を後押しした。理論が描いた道筋に、望遠鏡が測った数字が重なったのである。</p>'
      }
    },

    {
      id: 'seed-tsubouchi-shoyo--waseda-daigaku',
      createdAt: '2026-12-26T00:40:58.636Z',
      updatedAt: '2026-12-26T00:40:58.636Z',
      a: W.gTsubouchiShoyo,
      b: W.gWasedaDaigaku,
      context: {
        routeName: '教旨の草案道',
        label: 'CONTEXT',
        kind: '事実',
        hub: '早稲田大学教旨',
        score: [3, 4, 4, 4],
        headline: '大学の理念を、\n逍遥も草案した。',
        slug: 'tsubouchi-shoyo--waseda-daigaku',
        relation: '坪内逍遥 ── 早稲田大学教旨 ── 早稲田大学',
        leftStation: '坪内逍遥',
        rightStation: '早稲田大学',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>坪内逍遥は、早稲田大学の教育理念を記す「早稲田大学教旨」の草案作成に加わった。</strong></p>' +
          '<p>教旨は、1913年の創立30周年記念祝典で総長の大隈重信が宣言したものだ。大学の公式説明によれば、高田早苗や天野為之らとともに逍遥も草案を作り、大隈が校閲して発表した。</p>' +
          '<p>教旨が掲げるのは「学問の独立」「学問の活用」「模範国民の造就」の三つ。早稲田の正門前には1937年、教旨を刻んだ碑が設置された。新宿区の人物資料によると、逍遥は前身の東京専門学校に赴任し、のちに早稲田大学教授も務めている。大学の理念を文面にする仕事と、教壇に立つ仕事。その両方に逍遥の名が残る。</p>'
      }
    },

    {
      id: 'seed-shooting-an-elephant--george-orwell',
      createdAt: '2026-12-26T01:06:08.684Z',
      updatedAt: '2026-12-26T01:06:08.684Z',
      a: W.elephant,
      b: W.gGeorgeOrwell,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『New Writing』第2号',
        score: [1, 3, 3, 5],
        headline: '作品の初出は、\n作者が書いた雑誌。',
        slug: 'shooting-an-elephant--george-orwell',
        relation: 'ジョージ・オーウェル『象を撃つ』 ── 『New Writing』第2号 ── ジョージ・オーウェル',
        leftStation: '『象を撃つ』',
        rightStation: 'オーウェル',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>『象を撃つ』は、ジョージ・オーウェルが書き、『New Writing』第2号の1936年秋号に初めて掲載されたエッセイである。</strong></p>' +
          '<p>この初出情報は、オーウェル財団の作品ページが明記している。同ページには作品本文も掲載され、末尾に掲載誌と号数、刊行時期が記されている。</p>' +
          '<p>ブラウン大学図書館のオーウェル関連資料展も、同作がジョン・レーマン編集の『New Writing』第2号（1936年秋）に初掲載されたと紹介する。つまりこの二つは、作者と作品という関係に加え、作品が世に出た最初の媒体を共有する。</p>'
      }
    },

    {
      id: 'seed-noda-kogo--ryu-chishu',
      createdAt: '2026-12-26T01:31:14.200Z',
      updatedAt: '2026-12-26T01:31:14.200Z',
      a: W.gNodaKogo,
      b: W.gRyuChishu,
      context: {
        routeName: '同じ映画の現場',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1953年『東京物語』',
        score: [3, 4, 4, 5],
        headline: '脚本を書く人と、\n父を演じる人。',
        slug: 'noda-kogo--ryu-chishu',
        relation: '野田高梧 ── 1953年『東京物語』 ── 笠智衆',
        leftStation: '野田高梧',
        rightStation: '笠智衆',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>1953年の『東京物語』で、野田高梧は脚本を書き、笠智衆は出演した。</strong></p>' +
          '<p>国立映画アーカイブの所蔵記録には、松竹大船が製作した同作の脚本として野田、出演者として笠の名が並ぶ。松竹の作品情報も、1953年11月3日の公開、野田と小津安二郎による脚本、笠の出演を記録している。</p>' +
          '<p>二人の接点は、同じ映画の制作と出演という役割の交差にある。野田が言葉と構成を担った作品で、笠は老父・平山周吉を演じた。一本の映画の記録をたどると、脚本家と俳優の名が同じ欄に収まる。</p>'
      }
    },

    {
      id: 'seed-ayn-rand--alan-greenspan',
      createdAt: '2026-12-26T01:57:07.479Z',
      updatedAt: '2026-12-26T01:57:07.479Z',
      a: W.gAynRand,
      b: W.gAlanGreenspan,
      context: {
        routeName: 'ランドの影響',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ランドの議論と『The Objectivist』',
        score: [4, 4, 5, 5],
        headline: '哲学の議論から、\nFRB議長へ。',
        slug: 'ayn-rand--alan-greenspan',
        relation: 'アイン・ランド ── ランドの議論と『The Objectivist』 ── アラン・グリーンスパン',
        leftStation: 'アイン・ランド',
        rightStation: 'グリーンスパン',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>アラン・グリーンスパンは、アイン・ランドとの夜通しの議論を通じて、資本主義を効率だけでなく道徳の問題として考えるようになった。</strong></p>' +
          '<p>グリーンスパンは1950年代から60年代初め、ランドの自宅に通い、哲学や政治をめぐる議論に加わった。本人は1974年のインタビューで、ランドとの議論が資本主義を「道徳的」と考えるきっかけになったと振り返っている。</p>' +
          '<p>関係は読書会にとどまらない。グリーンスパンはランドの思想を広める定期刊行物『The Objectivist』にも寄稿し、1966年には福祉国家を批判する論考を発表した。その後、彼はFRB議長となる。政策を決める側へ進んだ経済学者の初期の知的環境に、ランドとの交流があった。</p>'
      }
    },

    {
      id: 'seed-touchuken-kumoemon--numazu-station',
      createdAt: '2026-12-26T02:23:41.575Z',
      updatedAt: '2026-12-26T02:23:41.575Z',
      a: W.gTouchukenKumoemon,
      b: W.gNumazuStation,
      context: {
        routeName: '駅弁の亭号',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '桃中軒',
        score: [4, 3, 3, 3],
        headline: '駅弁屋の名が、\n浪曲師の亭号に。',
        slug: 'touchuken-kumoemon--numazu-station',
        relation: '桃中軒雲右衛門 ── 桃中軒 ── 沼津駅',
        leftStation: '雲右衛門',
        rightStation: '沼津駅',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>浪曲師・桃中軒雲右衛門の亭号は、沼津駅の駅弁屋「桃中軒」に由来するとされる。</strong></p>' +
          '<p>沼津駅が開業したのは1889年。桃中軒はその二年後、1891年に駅構内で弁当の販売を始めた。駅弁屋の屋号が、のちに浪曲界で名を知られる芸人の名の一部になったのである。</p>' +
          '<p>ただし、名の由来は二つに分けて伝わる。亭号の「桃中軒」は駅弁屋から、名の「雲右衛門」は修行時代の兄弟分だった力士「天津風雲右衛門」から取ったとされる。沼津駅のホームで売られた弁当の名が、舞台に立つ芸人の看板にも残った。</p>'
      }
    },

    {
      id: 'seed-johnny-depp--winona-ryder',
      createdAt: '2026-12-26T02:47:30.935Z',
      updatedAt: '2026-12-26T02:47:30.935Z',
      a: W.depp,
      b: W.gWinonaRyder,
      context: {
        routeName: '誕生日の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『シザーハンズ』',
        score: [3, 4, 5, 4],
        headline: '誕生日の人が、\n恋人役になった。',
        slug: 'johnny-depp--winona-ryder',
        relation: 'ジョニー・デップ ── 『シザーハンズ』 ── ウィノナ・ライダー',
        leftStation: 'ジョニー・デップ',
        rightStation: 'ウィノナ・ライダー',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>12月26日生まれのジョニー・デップと、10月29日生まれのウィノナ・ライダーは、1990年の『シザーハンズ』で恋人役を演じた。</strong></p>' +
          '<p>公開翌年の1991年1月、デップは二人が撮影開始の六か月前から交際していたと語っている。映画のなかの恋人役と、撮影の外にあった関係が、同じ作品に重なっていた。</p>' +
          '<p>ライダーは後年のインタビューで、作品では自分の演じるキムとデップ演じるエドワードが恋に落ちると振り返った。日付からたどると、誕生日の異なる二人を結んだのは、画面上の役だけではなく、撮影の時期にも続いていた実際の交際だった。</p>'
      }
    },

    {
      id: 'seed-hideo-kojima--death-stranding-2-on-the-beach',
      createdAt: '2026-12-26T03:37:00.098Z',
      updatedAt: '2026-12-26T03:37:00.098Z',
      a: W.gHideoKojima,
      b: W.gDeathStranding2OnTheBeach,
      context: {
        routeName: '世界を巡る',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'WORLD STRAND TOUR 2',
        score: [4, 4, 4, 4],
        headline: '東京から世界へ、\n作品を携えて。',
        slug: 'hideo-kojima--death-stranding-2-on-the-beach',
        relation: '小島秀夫 ── DEATH STRANDING WORLD STRAND TOUR 2 ── 『DEATH STRANDING 2: ON THE BEACH』',
        leftStation: '小島秀夫',
        rightStation: 'DEATH STRANDING 2',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>2025年、小島秀夫は『DEATH STRANDING 2: ON THE BEACH』を携え、東京を含む世界12都市を巡る公式ツアーに参加した。</strong></p>' +
          '<p>ツアーはロサンゼルスで始まり、シドニー、東京を経て、パリ、ロンドン、ソウル、台北、香港、上海、リヤド、サンパウロ、ルッカへ続いた。東京では発売を祝い、シドニーでは映画監督ジョージ・ミラーと映画やゲームについて語り合った。</p>' +
          '<p>ゲームの舞台や登場人物が国境を越えるだけでなく、作者自身も各地のファンの前に出る。『DEATH STRANDING 2』の世界展開は、画面の外でも小島と作品が移動し、土地ごとの観客に出会う旅として記録された。</p>'
      }
    },

    {
      id: 'seed-martin-scorsese--shusaku-endo',
      createdAt: '2026-12-26T04:01:59.633Z',
      updatedAt: '2026-12-26T04:01:59.633Z',
      a: W.gMartinScorsese,
      b: W.gShusakuEndo,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『沈黙』の映画化',
        score: [3, 4, 5, 4],
        headline: '遠藤の小説を\n二十八年かけ映画に',
        slug: 'martin-scorsese--shusaku-endo',
        relation: 'マーティン・スコセッシ ── 『沈黙』の映画化 ── 遠藤周作',
        leftStation: 'スコセッシ',
        rightStation: '遠藤周作',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>遠藤周作の小説『沈黙』を、マーティン・スコセッシは出会いから約二十八年を経て映画化した。</strong></p>' +
          '<p>スコセッシは1988年に小説を受け取り、翌年、黒澤明『夢』でゴッホ役を演じたあと東京から京都へ向かう新幹線の中で読み終えたと語る。作品の重さに圧倒され、すぐに映画にできるとは思えなかったが、1990年から91年ごろに映画化権を得た。</p>' +
          '<p>映画『沈黙－サイレンス－』は2016年に公開され、物語の舞台である17世紀初期の日本と、信仰をめぐる問いを映像に移した。小説が描く苦しみや疑いを受け継ぎながら、映画は監督自身が長い制作期間を通じて問いと向き合った記録にもなった。</p>'
      }
    },

    {
      id: 'seed-elvis-presley--jimmy-carter',
      createdAt: '2026-12-26T04:26:57.907Z',
      updatedAt: '2026-12-26T04:26:57.907Z',
      a: W.gElvisPresley,
      b: W.gJimmyCarter,
      context: {
        routeName: '追悼声明',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1977年の追悼声明',
        score: [3, 3, 3, 2],
        headline: 'ロックの訃報に\n大統領が応えた',
        slug: 'elvis-presley--jimmy-carter',
        relation: 'エルヴィス・プレスリー ── 1977年の追悼声明 ── ジミー・カーター',
        leftStation: 'プレスリー',
        rightStation: 'カーター',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>エルヴィス・プレスリーが亡くなった翌日の1977年8月17日、ジミー・カーター大統領はその死を悼む声明を出した。</strong></p>' +
          '<p>声明は、プレスリーの死が「国の一部を奪った」と述べ、彼を唯一無二の存在と呼んだ。さらに、白人のカントリーと黒人のリズム・アンド・ブルースを結びつけた音楽と個性が、アメリカの大衆文化を変えたと記している。</p>' +
          '<p>ここにあるのは、歌手と大統領の肩書を並べただけの関係ではない。国の文化を形づくった人物の死を、現職大統領が公的な言葉で受け止めた記録である。追悼声明は、人気の大きさを政治の場から測る一枚の尺度にもなった。</p>'
      }
    },

    {
      id: 'seed-waseda-daigaku--okuma-shigenobu',
      createdAt: '2026-12-26T04:52:06.425Z',
      updatedAt: '2026-12-26T04:52:06.425Z',
      a: W.gWasedaDaigaku,
      b: W.gOkumaShigenobu,
      context: {
        routeName: '創立と看板',
        label: 'CONTEXT',
        kind: '事実',
        hub: '東京専門学校の創立',
        score: [2, 4, 3, 4],
        headline: '大学の創立者は、\n後年に総長となった。',
        slug: 'waseda-daigaku--okuma-shigenobu',
        relation: '早稲田大学 ── 東京専門学校の創立 ── 大隈重信',
        leftStation: '早稲田大学',
        rightStation: '大隈重信',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>早稲田大学の前身・東京専門学校を1882年に創立した大隈重信は、大学への改称から5年後の1907年、初代総長に就任した。</strong></p>' +
          '<p>創立時、大隈は学校の敷地を自らの私有地に設け、校舎も用意した。一方、具体的な運営や教育は学校幹部に任せ、当初は学校の役職に就いていなかったと、早稲田大学の大学史資料センター研究員は記している。</p>' +
          '<p>1902年に東京専門学校が早稲田大学と改称した後、1907年に総長職が新設され、大隈が就任した。大学史資料センターの記事によれば、総長は名誉職で、日々の運営は学長が担う仕組みだった。創立者は、五年後に大学の「看板」として表に立ったのである。</p>'
      }
    },

    {
      id: 'seed-genji-monogatari--enchi-fumiko',
      createdAt: '2026-12-26T05:42:38.824Z',
      updatedAt: '2026-12-26T05:42:38.824Z',
      a: W.gGenjiMonogatari,
      b: W.gEnchiFumiko,
      context: {
        routeName: '古典の現代語訳',
        label: 'CONTEXT',
        kind: '事実',
        hub: '円地文子訳『源氏物語』',
        score: [3, 4, 4, 5],
        headline: '千年の物語を、\n円地文子が訳す。',
        slug: 'genji-monogatari--enchi-fumiko',
        relation: '『源氏物語』 ── 円地文子訳『源氏物語』 ── 円地文子',
        leftStation: '『源氏物語』',
        rightStation: '円地文子',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>円地文子は『源氏物語』の現代語訳に取り組み、1972年から73年に全10巻を新潮社から刊行した。</strong></p>' +
          '<p>着手は1967年7月。玉上琢弥、犬養廉、清水好子、竹西寛子、阿部光子らの協力を得て、訳業は数年にわたった。古典を読む側だった作家が、今度は現代の読者へ物語を渡す仕事を担ったのである。</p>' +
          '<p>山梨県立文学館の展示解説によれば、円地は訳に5年近くかけ、現代の読者にできるだけ気難しくない言葉で語りかけたいと序文に記した。千年を隔てた物語は、一人の作家の言葉を通じて、もう一度読まれる形になった。</p>'
      }
    },

    {
      id: 'seed-michael-green--blade-runner',
      createdAt: '2026-12-26T06:08:37.041Z',
      updatedAt: '2026-12-26T06:08:37.041Z',
      a: W.gMichaelGreen,
      b: W.br,
      context: {
        routeName: '続編の執筆者',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ブレードランナー 2049』',
        score: [4, 4, 4, 5],
        headline: '続編を書いた人は、\nスコットに促されて。',
        slug: 'michael-green--blade-runner',
        relation: 'マイケル・グリーン ── 『ブレードランナー 2049』 ── リドリー・スコット『ブレードランナー』',
        leftStation: 'マイケル・グリーン',
        rightStation: 'ブレードランナー',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>マイケル・グリーンは2017年の続編『ブレードランナー 2049』を共同執筆し、執筆を始める際にはリドリー・スコットから挑戦を促されたと語っている。</strong></p>' +
          '<p>1982年公開の『ブレードランナー』を監督したスコットは、続編の制作にも関わった。グリーンはPlayStation Blogのインタビューで、スコットが書く機会を与え、その後も続けるよう励ましたと振り返っている。</p>' +
          '<p>グリーンは同じインタビューで、続編を書くときに参照したのは原作小説ではなく、スコットらが作った映画だったと説明する。別の公式プレス資料も、グリーンが『ブレードランナー 2049』を共同執筆したことを記録している。映画から続編へ、監督の承認と脚本家の仕事が一本につながる。</p>'
      }
    },

    {
      id: 'seed-tom-cruise--david-beckham',
      createdAt: '2026-12-26T06:33:55.584Z',
      updatedAt: '2026-12-26T06:33:55.584Z',
      a: W.gTomCruise,
      b: W.gDavidBeckham,
      context: {
        routeName: '映画のご近所',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'LAの映画ナイト',
        score: [4, 5, 4, 2],
        headline: '隣人はスター選手\n未公開作を一緒に観た',
        slug: 'tom-cruise--david-beckham',
        relation: 'トム・クルーズ ── LAの映画ナイト ── デビッド・ベッカム',
        leftStation: 'トム・クルーズ',
        rightStation: 'デビッド・ベッカム',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>ロサンゼルスで近所に住んでいたトム・クルーズとデビッド・ベッカムは、家で未公開映画を観る仲だった。</strong></p>' +
          '<p>ベッカムは2014年、LAに住んでいたころ、クルーズの家まで映画を観に行ったと語った。新作が公開前なら、電話で聞いて訪ねることもあったという。隣人づきあいが、映画の先行上映会になっていた。</p>' +
          '<p>二人の距離は、2007年の住宅記事にも記録されている。ロサンゼルス・タイムズは、ベッカム夫妻が購入したビバリーヒルズの家は、クルーズ夫妻が借りていた家の近くだと報じた。サッカー界とハリウッドを結んだのは、同じ街の近所と、家での映画鑑賞だった。</p>'
      }
    },

    {
      id: 'seed-richard-iii--elizabeth-ii',
      createdAt: '2026-12-26T07:01:59.227Z',
      updatedAt: '2026-12-26T07:01:59.227Z',
      a: W.gRichardIii,
      b: W.gElizabethIi,
      context: {
        routeName: '女王のメッセージ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2015年の再埋葬式',
        score: [4, 3, 4, 3],
        headline: '五百年後の王へ\n女王が言葉を贈る',
        slug: 'richard-iii--elizabeth-ii',
        relation: 'リチャード3世 ── 2015年の再埋葬式 ── エリザベス2世',
        leftStation: 'リチャード3世',
        rightStation: 'エリザベス2世',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>2015年、リチャード3世の再埋葬式に、エリザベス2世はメッセージを寄せた。</strong></p>' +
          '<p>リチャード3世の遺骨は、2012年にレスターで発見され、2015年3月26日にレスター大聖堂へ再埋葬された。式に向けて女王が書いたメッセージには、発見を英国史上重要な考古学的発見の一つとする言葉と、発掘や式を実現させた大学、教会、関係機関への謝意が記された。</p>' +
          '<p>女王の言葉は、五百年以上前に亡くなった王をめぐる現代の出来事に、王室から寄せられた応答でもある。中世の王の再埋葬は、遺骨の発見だけでなく、歴史上の人物にどのような敬意を示すかを考える機会となった。</p>'
      }
    },

    {
      id: 'seed-zhou-enlai--yasukuni-shrine',
      createdAt: '2026-12-26T07:25:14.223Z',
      updatedAt: '2026-12-26T07:25:14.223Z',
      a: W.zhou,
      b: W.gYasukuniShrine,
      context: {
        routeName: '五月の大祭',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1918年5月1日の大祭',
        score: [4, 3, 4, 4],
        headline: '青年周恩来、\n九段の大祭を見る',
        slug: 'zhou-enlai--yasukuni-shrine',
        relation: '周恩来 ── 1918年5月1日の大祭 ── 靖国神社',
        leftStation: '周恩来',
        rightStation: '靖国神社',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>1918年5月1日、留学中の周恩来は靖国神社の大祭を見物し、日記に「甚だ甚だ大きな感慨を催す」と記した。</strong></p>' +
          '<p>周恩来は1917年に日本へ留学し、東京で学びながら各地を見て回った。靖国神社はその訪問先の一つで、翌年6月には境内の遊就館も訪れたことが日記に残る。</p>' +
          '<p>この接点から93年後の2011年12月26日、靖国神社の神門で出火し、一部が焦げた。青年が見た大祭と後年の事件は別の記録だが、周恩来の日記が残した一日の訪問は、九段の神社をめぐる歴史に静かな個人の視点を置いている。</p>'
      }
    },

    {
      id: 'seed-hector-berlioz--honore-de-balzac',
      createdAt: '2026-12-26T07:50:06.873Z',
      updatedAt: '2026-12-26T07:50:06.873Z',
      a: W.gHectorBerlioz,
      b: W.gHonoreDeBalzac,
      context: {
        routeName: 'ロマン派の交友',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ロシア演奏旅行の助言',
        score: [4, 3, 4, 4],
        headline: '旅立つ音楽家に、\n小説家が道を示す。',
        slug: 'hector-berlioz--honore-de-balzac',
        relation: 'エクトル・ベルリオーズ ── ロシア演奏旅行の助言 ── オノレ・ド・バルザック',
        leftStation: 'ベルリオーズ',
        rightStation: 'バルザック',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1847年、ロシアへ演奏旅行に向かうベルリオーズに、バルザックは現地で役立つ人物として郵便局長ネルンストを紹介していた。</strong></p>' +
          '<p>ベルリオーズの『回想録』によれば、出発前夜、パリの街角で会ったバルザックが、ティルジットの郵便局長は親切で教養もあり、助けになると勧めたという。音楽家はその名を胸にロシアへ向かい、実際にティルジットでネルンストを訪ねた。</p>' +
          '<p>バルザックはさらに、サンクトペテルブルクでの演奏会からベルリオーズが大金を持ち帰るだろうと予想した。予想額には届かなかったが、旅の途中で作家の言葉は具体的な道案内となった。舞台の外でも、二人の交友は移動する音楽家を支える一本の糸になっていた。</p>'
      }
    },

    {
      id: 'seed-kitaoji-rosanjin--david-rockefeller',
      createdAt: '2026-12-26T08:14:46.012Z',
      updatedAt: '2026-12-26T08:14:46.012Z',
      a: W.gKitaojiRosanjin,
      b: W.gDavidRockefeller,
      context: {
        routeName: '星岡窯への訪問',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'マーガレット・ロックフェラーの訪問',
        score: [4, 3, 3, 3],
        headline: '海を越えた客は、\n妻だった。',
        slug: 'kitaoji-rosanjin--david-rockefeller',
        relation: '北大路魯山人 ── マーガレット・ロックフェラーの訪問 ── デイヴィッド・ロックフェラー',
        leftStation: '北大路魯山人',
        rightStation: 'デイヴィッド・ロックフェラー',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>1953年1月、京都の星岡窯を訪れたのは、デイヴィッド・ロックフェラー本人ではなく、妻マーガレットだった。</strong></p>' +
          '<p>魯山人の年譜には、マーガレット・ロックフェラーの訪問を受けたと記されている。米国の実業家デイヴィッドは、1915年ニューヨーク生まれで、1940年にマーガレット（ペギー）・マグラスと結婚した。</p>' +
          '<p>翌1954年、魯山人はロックフェラーの招待で渡米し、米国の作家たちに影響を与えたと世田谷美術館は紹介する。訪問した妻から招待した夫へ。星岡窯での一度の面会は、海を越える交流の前触れとして記録に残った。</p>'
      }
    },

    {
      id: 'seed-henry-fonda--john-steinbeck',
      createdAt: '2026-12-26T08:40:11.973Z',
      updatedAt: '2026-12-26T08:40:11.973Z',
      a: W.gHenryFonda,
      b: W.gJohnSteinbeck,
      context: {
        routeName: '原作から銀幕へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『怒りの葡萄』の映画化',
        score: [3, 4, 5, 4],
        headline: '小説の怒りを、\nフォンダが演じた。',
        slug: 'henry-fonda--john-steinbeck',
        relation: 'ヘンリー・フォンダ ── 『怒りの葡萄』の映画化 ── ジョン・スタインベック',
        leftStation: 'ヘンリー・フォンダ',
        rightStation: 'ジョン・スタインベック',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>ジョン・スタインベックの小説『怒りの葡萄』は、1940年にヘンリー・フォンダ主演で映画化された。</strong></p>' +
          '<p>小説は1939年に刊行され、翌年、ジョン・フォード監督の映画としてスクリーンに移った。フォンダが演じたのは、物語の中心人物トム・ジョードである。</p>' +
          '<p>小説が大恐慌期の農民の移動を描いた社会的な広がりを持つ一方、映画は一人の俳優の顔と身体を通して、その経験を観客の前に置く。スタインベックの言葉がフォンダの演技に受け継がれ、映画は原作の読者とは別の入口をつくった。スタインベックはフォンダの演技を見て、自分の言葉を信じられたと語ったと、米国議会図書館は紹介している。</p>'
      }
    },

    {
      id: 'seed-isaac-newton--richard-dawkins',
      createdAt: '2026-12-26T09:05:55.183Z',
      updatedAt: '2026-12-26T09:05:55.183Z',
      a: W.gIsaacNewton,
      b: W.gRichardDawkins,
      context: {
        routeName: '虹の詩情',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『虹の解体』',
        score: [4, 4, 4, 4],
        headline: '虹をほどけば\n詩情がひらく',
        slug: 'isaac-newton--richard-dawkins',
        relation: 'アイザック・ニュートン ── 『虹の解体』 ── リチャード・ドーキンス',
        leftStation: 'ニュートン',
        rightStation: 'ドーキンス',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>ニュートンが虹の色の原理を解いたことは、ドーキンスにとって、世界の驚きを減らすどころか広げる仕事だった。</strong></p>' +
          '<p>19世紀の詩人ジョン・キーツは、ニュートンが虹を説明したことで、その詩情を損なったと批判した。ドーキンスは1998年の『虹の解体』でこの見方を取り上げ、科学の謎解きは驚異を奪わず、さらに深い謎へと読者を導くと論じた。</p>' +
          '<p>ニュートンの光学研究が虹をスペクトルとして読み解いたのに対し、ドーキンスはその説明を、宇宙へのセンス・オブ・ワンダーを生む入口として捉え直す。仕組みを知ることは、虹に貼られた説明札を読むだけではない。光の広がりを知って、景色の奥行きまで見えてくるようなものだ。</p>'
      }
    },

    {
      id: 'seed-the-grapes-of-wrath--john-steinbeck',
      createdAt: '2026-12-26T09:30:11.138Z',
      updatedAt: '2026-12-26T09:30:11.138Z',
      a: W.grapes,
      b: W.gJohnSteinbeck,
      context: {
        routeName: '作者と作品',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『怒りの葡萄』',
        score: [1, 4, 4, 5],
        headline: '作者の名が、\n作品に残る。',
        slug: 'the-grapes-of-wrath--john-steinbeck',
        relation: 'ジョン・スタインベック『怒りの葡萄』 ── 『怒りの葡萄』 ── ジョン・スタインベック',
        leftStation: '怒りの葡萄',
        rightStation: 'スタインベック',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>『怒りの葡萄』は、ジョン・スタインベックが書き、1939年に刊行した小説である。</strong></p>' +
          '<p>ペンギン・ランダムハウスの書誌は著者をスタインベックと記し、初版刊行年を1939年としている。大恐慌期のダストボウル移住を背景に、土地を追われたオクラホマのジョード一家がカリフォルニアへ向かう物語だ。</p>' +
          '<p>米国芸術基金の読書案内によれば、スタインベックはこの小説のために数年調査し、執筆には五か月を費やした。作者の名が作品の題に並ぶのは、書誌上の表示だけでなく、社会の現実を長く見つめた仕事の記録でもある。</p>'
      }
    },

    {
      id: 'seed-yasukuni-shrine--zhou-tokyo-diary',
      createdAt: '2026-12-26T09:56:04.604Z',
      updatedAt: '2026-12-26T09:56:04.604Z',
      a: W.gYasukuniShrine,
      b: ZHOU,
      context: {
        routeName: '九段の記録',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1918年の旅日日記',
        score: [4, 3, 4, 3],
        headline: '留学生の日記に、\n九段の大祭が残る。',
        slug: 'yasukuni-shrine--zhou-tokyo-diary',
        relation: '靖国神社 ── 1918年の旅日日記 ── 周恩来『十九歳の東京日記』',
        leftStation: '靖国神社',
        rightStation: '十九歳の東京日記',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>1918年5月1日、東京に留学中の周恩来は、九段で靖国神社の大祭を見て「感慨甚多」と日記に記した。</strong></p>' +
          '<p>その前日の記録には、九段で大祭を見ようと出かけたものの、雨に遭ってやめたとある。翌日は雨上がりの夕方に再び九段を歩き、祭に出会った。日付をまたぐ二行から、目的を決めて出直した足取りが見えてくる。</p>' +
          '<p>この日記は1918年1月1日から12月23日までを収め、学びや日々の暮らし、思想の変化を記録したものだ。神社の歴史を論じる文章ではなく、東京で暮らす十九歳が街を歩いた記録として、九段の祭が一場面を占めている。</p>'
      }
    },

    {
      id: 'seed-tsubouchi-shoyo--peter-brook',
      createdAt: '2026-12-26T10:45:52.171Z',
      updatedAt: '2026-12-26T10:45:52.171Z',
      a: W.gTsubouchiShoyo,
      b: W.gPeterBrook,
      context: {
        routeName: '演劇博物館の縁',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '坪内博士記念演劇博物館',
        score: [4, 3, 4, 4],
        headline: '逍遥の記念館に、\nブルックの足跡も。',
        slug: 'tsubouchi-shoyo--peter-brook',
        relation: '坪内逍遥 ── 坪内博士記念演劇博物館 ── ピーター・ブルック',
        leftStation: '坪内逍遥',
        rightStation: 'ピーター・ブルック',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>坪内逍遥を記念して早稲田に開館した演劇博物館は、ピーター・ブルックの演劇の歩みも記録している。</strong></p>' +
          '<p>逍遥は1859年に生まれ、東京専門学校で教え、翻訳家・劇作家として新劇運動を率いた。早稲田大学はその古稀を記念し、1928年に坪内博士記念演劇博物館を開いた。</p>' +
          '<p>ブルックは1925年ロンドン生まれ。演劇博物館の「演劇・映像部門」資料は、彼が1962年に舞台『リア王』を演出し、1970年に『真夏の夜の夢』を演出したことを記す。逍遥の仕事を顕彰する館に、後世の異なる演出家の記録も収まる。二人の直接の交流ではなく、演劇史を保存する場所が結節点だ。</p>'
      }
    },

    {
      id: 'seed-yukio-mishima--f-104-starfighter',
      createdAt: '2026-12-26T11:11:02.711Z',
      updatedAt: '2026-12-26T11:11:02.711Z',
      a: W.gYukioMishima,
      b: W.gF104Starfighter,
      context: {
        routeName: '搭乗体験記',
        label: 'CONTEXT',
        kind: '事実',
        hub: '随想「F104」',
        score: [4, 4, 4, 3],
        headline: '三島が飛んだ機体、\n文章にも飛び込んだ。',
        slug: 'yukio-mishima--f-104-starfighter',
        relation: '三島由紀夫 ── 随想「F104」 ── F-104',
        leftStation: '三島由紀夫',
        rightStation: 'F-104',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>三島由紀夫は航空自衛隊のF-104に搭乗し、その超音速飛行の体験を随想「F104」に書いた。</strong></p>' +
          '<p>三島の年譜によると、搭乗は1967年12月。機体は1950年代に米ロッキードが開発し、1954年に初飛行した戦闘機だ。文学者と兵器という遠い棚の二つは、搭乗という出来事で直につながる。</p>' +
          '<p>文章「F104」は1968年2月号の『文藝』に発表され、同年刊の『太陽と鉄』に収録された。朝日新聞の作家・佐藤究へのインタビューは、この文章を『太陽と鉄』のエピローグに置かれた搭乗体験記として紹介する。機体との出会いは、一度きりの飛行で終わらず、三島が言葉にした記録として残った。</p>'
      }
    },

    {
      id: 'seed-the-silence-of-the-lambs--gene-hackman',
      createdAt: '2026-12-26T11:37:50.189Z',
      updatedAt: '2026-12-26T11:37:50.189Z',
      a: W.lambs,
      b: W.gGeneHackman,
      context: {
        routeName: '幻の監督案',
        label: 'CONTEXT',
        kind: '事実',
        hub: '映画化権の取得',
        score: [4, 3, 4, 4],
        headline: 'ハックマンが\n映画化を動かした',
        slug: 'the-silence-of-the-lambs--gene-hackman',
        relation: '映画『羊たちの沈黙』 ── 映画化権の取得 ── ジーン・ハックマン',
        leftStation: '羊たちの沈黙',
        rightStation: 'ジーン・ハックマン',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ジーン・ハックマンは『羊たちの沈黙』の映画化権をオライオン・ピクチャーズと取得し、監督・主演する計画を進めていた。</strong></p>' +
          '<p>映画の準備段階で、ハックマンはトマス・ハリスの小説の脚本初稿も書いた。AFIの記録によれば、当初はハンニバル・レクター役で出演する構想だったという。</p>' +
          '<p>しかしハックマンは企画を離れ、監督も主演も担わなかった。権利取得から離脱までの一連の経緯は、完成した映画のクレジットには現れない、作品成立前のつながりである。</p>'
      }
    },

    {
      id: 'seed-elizabeth-taylor--freddie-mercury',
      createdAt: '2026-12-26T12:01:41.968Z',
      updatedAt: '2026-12-26T12:01:41.968Z',
      a: W.gElizabethTaylor,
      b: W.gFreddieMercury,
      context: {
        routeName: '追悼のスピーチ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'フレディ・マーキュリー追悼コンサート',
        score: [3, 4, 4, 4],
        headline: '1992年4月20日、\n追悼の場で予防を語る。',
        slug: 'elizabeth-taylor--freddie-mercury',
        relation: 'エリザベス・テイラー ── フレディ・マーキュリー追悼コンサート ── フレディ・マーキュリー',
        leftStation: 'エリザベス・テイラー',
        rightStation: 'フレディ・マーキュリー',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>1992年4月20日、ロンドンのウェンブリー・スタジアムで開かれたフレディ・マーキュリー追悼コンサートに、エリザベス・テイラーは登壇し、エイズ予防を呼びかけた。</strong></p>' +
          '<p>マーキュリーは1991年11月にエイズで亡くなった。翌年のコンサートは彼を追悼すると同時に、エイズへの理解を広げるための催しでもあり、テイラーは当時、米国エイズ研究財団の会長を務めていた。</p>' +
          '<p>ロサンゼルス・タイムズの当日報道によれば、テイラーはコンドームを使って身を守るよう観客に話した。追悼の場で彼女が語ったのは、故人を悼む言葉にとどまらず、観客自身の行動に向けた公衆衛生のメッセージだった。</p>'
      }
    },

    {
      id: 'seed-hayao-miyazaki--bruce-springsteen',
      createdAt: '2026-12-26T12:25:39.188Z',
      updatedAt: '2026-12-26T12:25:39.188Z',
      a: W.gHayaoMiyazaki,
      b: W.gBruceSpringsteen,
      context: {
        routeName: '逃げる夢の歌',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '逃走と若者の夢',
        score: [3, 4, 4, 4],
        headline: '宮崎駿が聴く\n逃げる若者の歌',
        slug: 'hayao-miyazaki--bruce-springsteen',
        relation: '宮崎駿 ── 逃走と若者の夢 ── ブルース・スプリングスティーン',
        leftStation: '宮崎駿',
        rightStation: 'ブルース',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>宮崎駿が好むと語ったスプリングスティーンの歌には、若者が日常の外へ走り出す夢がある。</strong></p>' +
          '<p>2024年のインタビューで宮崎は、ブルース・スプリングスティーンが好きだと述べ、「Born to Run」と「Jersey Girl」を挙げた。さらに、彼の曲を聴く人が「やっと自分をわかってくれる歌手に出会えた」と語るのを聞くと胸を打たれる、と話している。</p>' +
          '<p>『Born to Run』は1975年発表のアルバムで、公式紹介も若さのロマンと逃避の夢を軸に据える。宮崎作品でも、子どもや若者は見慣れた場所を離れ、未知の世界へ踏み出す。その重なりは、同じ物語を語るという意味ではなく、走り出す人の背中に音と言葉で居場所を与える感覚にある。</p>'
      }
    },

    {
      id: 'seed-war-of-the-worlds-2005--sailor-moon-anime-1992',
      createdAt: '2026-12-26T12:51:10.543Z',
      updatedAt: '2026-12-26T12:51:10.543Z',
      a: W.wotwfilm,
      b: W.gSailorMoonAnime1992,
      context: {
        routeName: '画面を渡る',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'レイチェルのテレビ',
        score: [4, 3, 4, 2],
        headline: '侵略の予兆のそばに\n月の戦士が一瞬映る',
        slug: 'war-of-the-worlds-2005--sailor-moon-anime-1992',
        relation: 'スピルバーグ『宇宙戦争』 ── レイチェルのテレビ ── 『美少女戦士セーラームーン』',
        leftStation: '宇宙戦争',
        rightStation: 'セーラームーン',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>2005年の米国映画『宇宙戦争』では、レイチェルがチャンネルを変えるテレビに、日本のアニメ『美少女戦士セーラームーン』が一瞬映る。</strong></p>' +
          '<p>画面に現れるのは、異星人の侵略が始まる物語のなかの、家庭のテレビだ。日本で1992年に放送を始めたシリーズは、海を越え、米国の映画の生活風景に入り込んだ。</p>' +
          '<p>映像は一秒にも満たないほど短く、作品名はエンドクレジットの使用許諾表記から見つかる。東映アニメーションの公式作品紹介によれば、テレビシリーズは同社の前身・東映動画が制作し、テレビ朝日系で放送された。遠い侵略のニュースを追う画面の片隅に、別の海を越えたアニメがひそんでいる。</p>'
      }
    },

    {
      id: 'seed-tezuka-osamu--takarazuka-grand-theater',
      createdAt: '2026-12-26T13:41:08.502Z',
      updatedAt: '2026-12-26T13:41:08.502Z',
      a: W.gTezukaOsamu,
      b: W.gTakarazukaGrandTheater,
      context: {
        routeName: '舞台の原風景',
        label: 'CONTEXT',
        kind: '事実',
        hub: '宝塚歌劇との親しみ',
        score: [3, 4, 4, 4],
        headline: '漫画家の想像力は\n宝塚の舞台から',
        slug: 'tezuka-osamu--takarazuka-grand-theater',
        relation: '手塚治虫 ── 宝塚歌劇との親しみ ── 宝塚大劇場',
        leftStation: '手塚治虫',
        rightStation: '宝塚大劇場',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>少年時代に宝塚で暮らした手塚治虫は、宝塚歌劇に親しみ、その舞台の感覚を漫画へ持ち込んだ。</strong></p>' +
          '<p>手塚治虫記念館によると、手塚は母親と宝塚歌劇を見て育ち、戦後に大劇場での公演が再開すると、友人や漫画家仲間を誘うほど熱心なファンになった。漫画家デビュー後には、歌劇団の雑誌『歌劇』や『寶塚グラフ』にも漫画を描いている。</p>' +
          '<p>その影響は、舞台を見に通ったという思い出だけにとどまらない。同館は、女性が男性役を演じる宝塚の男役のイメージが『リボンの騎士』に表れ、その後の少女漫画のヒーローにも受け継がれたと説明する。劇場が手塚に渡したのは、物語の舞台だけでなく、性別や役柄を自在に演じ分ける表現の型だった。</p>'
      }
    },

    {
      id: 'seed-cats--tom-hooper',
      createdAt: '2026-12-26T14:06:36.526Z',
      updatedAt: '2026-12-26T14:06:36.526Z',
      a: W.cats,
      b: W.gTomHooper,
      context: {
        routeName: '客席から監督席',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '映画版『キャッツ』',
        score: [4, 4, 4, 5],
        headline: '八歳の客席から、\n映画版の監督席へ。',
        slug: 'cats--tom-hooper',
        relation: 'ミュージカル『キャッツ』 ── 映画版『キャッツ』 ── トム・フーパー',
        leftStation: 'ミュージカル『キャッツ』',
        rightStation: 'トム・フーパー',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>八歳で舞台版『キャッツ』に心を奪われたトム・フーパーは、2019年、その映画版の監督となった。</strong></p>' +
          '<p>1981年にロンドンで開幕した舞台を、フーパーは幼い客席から観た。本人の回想によれば、両親にカセットを買ってもらい、音楽を聴き込んだ記憶も残っている。</p>' +
          '<p>『レ・ミゼラブル』の映画化を終えた後、まだ映画になっていないミュージカルを考えた彼が、すぐに思い浮かべたのが『キャッツ』だった。映画では監督に加えて脚本もリー・ホールと共同で担い、舞台の歌と踊りを映画の画面へ移す仕事に取り組んだ。作品の作者欄に現れる監督名の背後には、子どもの日の観客としての記憶がある。</p>'
      }
    },

    {
      id: 'seed-suiko-tenno--ishibutai-kofun',
      createdAt: '2026-12-26T14:32:36.844Z',
      updatedAt: '2026-12-26T14:32:36.844Z',
      a: W.gSuikoTenno,
      b: W.gIshibutaiKofun,
      context: {
        routeName: '桃原墓の行方',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '蘇我馬子の桃原墓',
        score: [4, 4, 4, 4],
        headline: '女帝の記録が、\n巨石の墓へ続く。',
        slug: 'suiko-tenno--ishibutai-kofun',
        relation: '推古天皇 ── 蘇我馬子の桃原墓 ── 石舞台古墳',
        leftStation: '推古天皇',
        rightStation: '石舞台古墳',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>推古天皇34年（626）、『日本書紀』は蘇我馬子が桃原墓に葬られたと記す。その墓が石舞台古墳だという説が、明日香村に残る巨石へ続いている。</strong></p>' +
          '<p>石舞台古墳は明日香村の島庄にあり、土が失われて巨石の石室が地上に現れている。奈良県は、築造時期が7世紀前半と考えられることや、島庄という土地、周辺の遺跡を根拠に、馬子の桃原墓である可能性が高いと説明する。</p>' +
          '<p>ただし、馬子本人の墓と断定できる証拠が見つかったわけではない。推古天皇の治世を記す条文の「桃原墓」という名と、石舞台古墳の場所・規模が重なることで、記録の一行が飛鳥の景色に結びつくのである。</p>'
      }
    },

    {
      id: 'seed-umberto-eco--christian-slater',
      createdAt: '2026-12-26T14:57:21.956Z',
      updatedAt: '2026-12-26T14:57:21.956Z',
      a: W.gUmbertoEco,
      b: W.gChristianSlater,
      context: {
        routeName: '小説から映画へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '映画『薔薇の名前』（1986）',
        score: [3, 3, 4, 4],
        headline: '迷宮の小説から、\n修道士見習いの映画へ。',
        slug: 'umberto-eco--christian-slater',
        relation: 'ウンベルト・エーコ ── 映画『薔薇の名前』（1986） ── クリスチャン・スレーター',
        leftStation: 'ウンベルト・エーコ',
        rightStation: 'クリスチャン・スレーター',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>エーコの小説『薔薇の名前』は、1986年に映画化され、クリスチャン・スレーターは修道士見習いアドソを演じた。</strong></p>' +
          '<p>映画の舞台は1327年のベネディクト会修道院。ショーン・コネリー演じる修道士ウィリアムが調査に乗り出し、スレーターのアドソはその助手として行動を共にする。エーコの小説にある迷宮のような知の世界は、映画では二人の調査を追う物語として映像化された。</p>' +
          '<p>監督ジャン＝ジャック・アノーは公式作品紹介で、この映画をエーコの小説の「パリンプセスト」と記している。原作をそのまま移すのではなく、別の表現の層を重ねた作品という位置づけだ。スレーターは原作の作者と直接関わったのではなく、小説から生まれた映画の中で、語り手でもあるアドソを演じることでエーコにつながる。</p>'
      }
    },

    {
      id: 'seed-ryu-chishu--late-spring-1949',
      createdAt: '2026-12-26T15:21:36.402Z',
      updatedAt: '2026-12-26T15:21:36.402Z',
      a: W.gRyuChishu,
      b: W.gLateSpring1949,
      context: {
        routeName: '鎌倉の父娘',
        label: 'CONTEXT',
        kind: '事実',
        hub: '曽宮周吉役',
        score: [2, 4, 4, 5],
        headline: '鎌倉の父を演じた\n笠智衆',
        slug: 'ryu-chishu--late-spring-1949',
        relation: '笠智衆 ── 曽宮周吉役 ── 小津安二郎『晩春』',
        leftStation: '笠智衆',
        rightStation: '『晩春』',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>1949年公開の『晩春』で、笠智衆は鎌倉に娘と暮らす大学教授・曽宮周吉を演じた。</strong></p>' +
          '<p>松竹の作品データベースは、周吉を笠智衆が演じた人物として記し、物語の舞台を鎌倉としている。映画は1949年9月に公開され、監督と脚本は小津安二郎、脚本は野田高梧との共同執筆である。</p>' +
          '<p>この一本では、笠は小津の画面に登場する俳優であると同時に、娘の結婚をめぐる父親の物語を担う。松竹は『晩春』を小津の戦後三作目とし、野田との脚本家コンビが遺作まで続いたと紹介する。二人を結ぶ確かな線は、鎌倉の周吉という役に集まっている。</p>'
      }
    },

    {
      id: 'seed-winnie-the-pooh-1926--muraoka-hanako',
      createdAt: '2026-12-26T15:48:04.472Z',
      updatedAt: '2026-12-26T15:48:04.472Z',
      a: W.gWinnieThePooh1926,
      b: W.gMuraokaHanako,
      context: {
        routeName: '帯の推薦文',
        label: 'CONTEXT',
        kind: '事実',
        hub: '英宝社版の帯',
        score: [4, 3, 3, 2],
        headline: 'プーさんの帯に、\n花子の推薦文。',
        slug: 'winnie-the-pooh-1926--muraoka-hanako',
        relation: '『クマのプーさん』 ── 英宝社版の帯 ── 村岡花子',
        leftStation: 'クマのプーさん',
        rightStation: '村岡花子',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>1950年刊の英宝社版『熊のプーさん』は、村岡花子の推薦文を帯に載せていた。翻訳家として知られる花子は、ここでは訳者ではなく、作品を読者へ送り出す推薦者だった。</strong></p>' +
          '<p>この版の本文を訳したのは石井桃子で、絵はE・H・シェパード。国立国会図書館の児童文学講座資料にも、英宝社が昭和25年に刊行した本として記録されている。帯の推薦文が、二人の翻訳家を一冊の周りで結んだ。</p>' +
          '<p>村岡は『赤毛のアン』などの翻訳で知られ、子どもに外国の家庭文学を届ける仕事を続けた。プーの物語を訳した人と、その本を推薦した人。英宝社版の帯は、児童文学を読者へ渡す二つの役割を見せている。</p>'
      }
    },

    {
      id: 'seed-takada-kokichi--tsuruta-koji',
      createdAt: '2026-12-26T16:15:50.984Z',
      updatedAt: '2026-12-26T16:15:50.984Z',
      a: W.gTakadaKokichi,
      b: W.gTsurutaKoji,
      context: {
        routeName: '芸名の継承',
        label: 'CONTEXT',
        kind: '事実',
        hub: '高田浩吉の劇団と芸名',
        score: [4, 4, 4, 4],
        headline: '師匠の名から、\n銀幕の名が生まれた。',
        slug: 'takada-kokichi--tsuruta-koji',
        relation: '高田浩吉 ── 高田浩吉の劇団と芸名 ── 鶴田浩二',
        leftStation: '高田浩吉',
        rightStation: '鶴田浩二',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>鶴田浩二は高田浩吉の劇団に入り、師匠の名から「田」と「浩」を受け継いで芸名を作った。</strong></p>' +
          '<p>鶴田は14歳のとき、俳優に憧れて高田の劇団に入団したと記念館の展示資料は紹介する。高田は戦前から歌う映画スターとして知られ、戦時中に高田浩吉劇団を旗揚げし、戦後まで地方巡業を続けた。</p>' +
          '<p>1948年、鶴田は松竹に入り、映画『遊侠の群れ』で本格的にデビューした。東映チャンネルの生誕100年特集を紹介する記事によれば、このとき師匠・高田浩吉の名から「田」と「浩」をもらい、「鶴田浩二」の芸名を名乗った。師弟のつながりは、劇団での出会いだけでなく、スターとして世に出る名前にも刻まれている。</p>'
      }
    },

    {
      id: 'seed-non--amachan',
      createdAt: '2026-12-26T17:03:30.479Z',
      updatedAt: '2026-12-26T17:03:30.479Z',
      a: W.gNon,
      b: W.gAmachan,
      context: {
        routeName: '歌がつなぐ町',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'あまちゃん10周年コンサート',
        score: [3, 5, 4, 5],
        headline: 'ドラマの歌が、\n十年後の町に響く',
        slug: 'non--amachan',
        relation: 'のん ── あまちゃん10周年コンサート ── 『あまちゃん』',
        leftStation: 'のん',
        rightStation: 'あまちゃん',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>『あまちゃん』で天野アキを演じたのんは、放送から十年後、ドラマの音楽を生演奏するコンサートで劇中歌を歌った。</strong></p>' +
          '<p>2013年のドラマには、大友良英が手がけたオープニングテーマや劇中の歌がある。ビクターの公式ディスコグラフィーには、サウンドトラックと「アキのテーマ」などの曲名が並ぶ。物語の町に鳴っていた音は、作品の外でも聴ける形になった。</p>' +
          '<p>2023年、舞台のモデルとなった岩手県久慈市で開かれた十周年記念コンサートに、のんが出演した。大友率いるバンドの演奏で「暦の上ではディセンバー」「潮騒のメモリー」「地元に帰ろう」などを歌い、アキとして出会った歌を、今度は本人の声で町の客席へ返した。</p>'
      }
    },

    {
      id: 'seed-sanada-hiroyuki--al-pacino',
      createdAt: '2026-12-26T17:29:07.455Z',
      updatedAt: '2026-12-26T17:29:07.455Z',
      a: W.gSanadaHiroyuki,
      b: W.gAlPacino,
      context: {
        routeName: '海を越えた憧れ',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'アル・パチーノの舞台',
        score: [4, 4, 3, 3],
        headline: '憧れの俳優を追い、\n真田は海を渡った。',
        slug: 'sanada-hiroyuki--al-pacino',
        relation: '真田広之 ── アル・パチーノの舞台 ── アル・パチーノ',
        leftStation: '真田広之',
        rightStation: 'アル・パチーノ',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>1984年ごろ、真田広之はアル・パチーノが出演する舞台を観るため、米国まで足を運んだと報じられている。</strong></p>' +
          '<p>この逸話を伝える日本語版ウィキペディアの記述は、真田が舞台の「出待ち」をしたとも記す。日高新報も、パチーノへの憧れから米国の劇場を訪れ、雪のなかで出待ちしたという話を紹介している。</p>' +
          '<p>ニューヨークで『アメリカン・バッファロー』を観たことは、2010年のエミー賞取材で真田自身が語っている。米国での観劇とパチーノへの憧れは確認できるが、当時の渡航時期や劇場の詳細は、公に確認できる資料からは特定できない。遠い舞台の客席へ向かった俳優の記憶が、二人を結ぶ。</p>'
      }
    },

    {
      id: 'seed-jin-ping-mei--si-da-qi-shu',
      createdAt: '2026-12-26T17:54:19.201Z',
      updatedAt: '2026-12-26T17:54:19.201Z',
      a: W.gJinPingMei,
      b: W.gSiDaQiShu,
      context: {
        routeName: '四冊の呼び名',
        label: 'CONTEXT',
        kind: '事実',
        hub: '清代の書名分類',
        score: [3, 3, 4, 4],
        headline: '物語の仲間から、\n本の看板へ。',
        slug: 'jin-ping-mei--si-da-qi-shu',
        relation: '『金瓶梅』 ── 四大奇書 ── 『四大奇書』',
        leftStation: '金瓶梅',
        rightStation: '四大奇書',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>『金瓶梅』は、三つの先行する長編とともに、清代に「四大奇書」と呼ばれる四作の一角に収められた。</strong></p>' +
          '<p>この呼び名が指すのは『三国志演義』『水滸伝』『西遊記』『金瓶梅』である。四大奇書は一冊の作品名ではなく、四つの長編小説をまとめた呼称だ。国立公文書館は、明時代ごろに作られた代表的な小説群と説明し、語り芸からの発展にも触れている。</p>' +
          '<p>ただし、四作は同じ作り方をしたわけではない。平凡社の解説によれば、『三国志演義』『西遊記』『水滸伝』は伝承説話を明代に長編へまとめた作品で、『金瓶梅』は明末社会の実状を描いた小説である。分類は並び立つ仲間を示しながら、それぞれの成り立ちの違いも見せている。</p>'
      }
    },

    {
      id: 'seed-terada-torahiko--sanshiro',
      createdAt: '2026-12-26T18:19:01.689Z',
      updatedAt: '2026-12-26T18:19:01.689Z',
      a: W.gTeradaTorahiko,
      b: W.gSanshiro,
      context: {
        routeName: '実験室の小説',
        label: 'CONTEXT',
        kind: '事実',
        hub: '光の圧力の実験',
        score: [4, 4, 5, 4],
        headline: '科学者の実験が\n小説の芯になった',
        slug: 'terada-torahiko--sanshiro',
        relation: '寺田寅彦 ── 光の圧力の実験 ── 『三四郎』',
        leftStation: '寺田寅彦',
        rightStation: '三四郎',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>寺田寅彦が夏目漱石に語った「光にも圧力がある」という実験が、『三四郎』の野々宮宗八の研究として小説に描かれた。</strong></p>' +
          '<p>野々宮は、光の圧力を確かめる実験に取り組む物理学者として登場する。作中の実験は、1901年にニコルスらが行った実験をもとにしており、寺田はその実験に関心を寄せていた。</p>' +
          '<p>寺田の弟子だった中谷宇吉郎によれば、漱石は連載前に寺田を訪ね、当初は弾丸の飛行で生じる空気の波を撮影する実験を小説に書こうとした。寺田が別の話を求め、光の圧力の測定を語ったという。実験の話が、科学の現場を小説へ運ぶ橋になったのである。</p>'
      }
    },

    {
      id: 'seed-sanshiro--natsume-soseki',
      createdAt: '2026-12-26T18:44:28.745Z',
      updatedAt: '2026-12-26T18:44:28.745Z',
      a: W.gSanshiro,
      b: W.soseki,
      context: {
        routeName: '作者をたどる',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『三四郎』の執筆',
        score: [1, 4, 2, 5],
        headline: '新聞に連載した小説\n作者は漱石その人',
        slug: 'sanshiro--natsume-soseki',
        relation: '『三四郎』 ── 『三四郎』の執筆 ── 夏目漱石',
        leftStation: '『三四郎』',
        rightStation: '夏目漱石',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>『三四郎』は夏目漱石の小説で、1908年に「東京朝日新聞」で連載された。</strong></p>' +
          '<p>青空文庫の図書カードは、著者を夏目漱石と記し、初出を1908年9月1日から12月29日までの「東京朝日新聞」とする。作品名と作者名だけでなく、発表の場と期間まで記録に残っている。</p>' +
          '<p>漱石自身が書いた連載前の予告も青空文庫に収録されている。そこでは、東京の大学に入った三四郎を新しい空気の中に置き、人々が動くうちに波瀾が生まれるという構想を語っている。</p>'
      }
    },

    {
      id: 'seed-nikko-toshogu--tenkai',
      createdAt: '2026-12-26T19:09:52.128Z',
      updatedAt: '2026-12-26T19:09:52.128Z',
      a: W.gNikkoToshogu,
      b: W.gTenkai,
      context: {
        routeName: '家康を祀る道',
        label: 'CONTEXT',
        kind: '事実',
        hub: '山王一実神道による祭祀',
        score: [3, 4, 4, 5],
        headline: '山の寺僧が\n家康の社を定めた',
        slug: 'nikko-toshogu--tenkai',
        relation: '日光東照宮 ── 山王一実神道による祭祀 ── 天海',
        leftStation: '日光東照宮',
        rightStation: '天海',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>日光東照宮で家康を祀る形を定めたのは、日光山の座主だった天海である。天海は山王一実神道に基づいて家康を東照大権現として祀った。</strong></p>' +
          '<p>久能山から家康の霊柩が日光へ移されたのは元和三年（1617）。当時、天海は日光山の再建に取り組んでおり、輪王寺の案内は、改葬と東照宮の基調づくりに天海が関わったと記す。</p>' +
          '<p>山王一実神道は天台仏教を基調とする神道説で、家康を神として祀る際のよりどころになった。境内を歩けば、社殿の華やかさの背後に、僧が構想した神仏習合の仕組みが見えてくる。天海自身の墓所、慈眼堂も日光山内に残る。</p>'
      }
    },

    {
      id: 'seed-richard-iii--richard-iii-play',
      createdAt: '2026-12-26T19:35:11.999Z',
      updatedAt: '2026-12-26T19:35:11.999Z',
      a: W.gRichardIii,
      b: W.gRichardIiiPlay,
      context: {
        routeName: '史書から舞台へ',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'トマス・モアの未完の『リチャード三世史』',
        score: [4, 3, 4, 5],
        headline: '史書の悪評が\n舞台の王を形づくる',
        slug: 'richard-iii--richard-iii-play',
        relation: 'リチャード3世 ── トマス・モアの未完の『リチャード三世史』 ── 『リチャード三世』',
        leftStation: 'リチャード3世',
        rightStation: 'シェイクスピアの戯曲',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>シェイクスピアの戯曲『リチャード三世』は、トマス・モアの未完の史書を受け継いだ年代記を通じ、歴史上の王を舞台の悪役へと作り替えた。</strong></p>' +
          '<p>王の死後およそ三十年、トマス・モアは『リチャード三世史』を書き始めたが、未完に終わった。その人物像はエドワード・ホールやラファエル・ホリンシェッドの年代記に引き継がれ、シェイクスピアはそれらを戯曲の主要な材料とした。</p>' +
          '<p>RSCによれば、モアの記述には、リチャードを機知に富む悪役として描くシェイクスピアの造形につながる要素がある。戯曲は1592〜93年ごろに書かれ、1597年に初めて印刷されたとされる。史書から年代記、さらに舞台へと語りが渡る過程で、ひとりの王の記憶は政治的な評価をまとっていった。</p>'
      }
    },

    {
      id: 'seed-zhou-enlai--dalai-lama-14th',
      createdAt: '2026-12-26T20:26:13.644Z',
      updatedAt: '2026-12-26T20:26:13.644Z',
      a: W.zhou,
      b: W.gDalaiLama14th,
      context: {
        routeName: 'インド外交',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1956年のインド訪問',
        score: [4, 3, 4, 3],
        headline: '仏教祝典のインドで\n首相と宗教指導者が対面',
        slug: 'zhou-enlai--dalai-lama-14th',
        relation: '周恩来 ── 1956年のインド訪問 ── ダライ・ラマ14世',
        leftStation: '周恩来',
        rightStation: 'ダライ・ラマ14世',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1956年、周恩来とダライ・ラマ14世は、ブッダ生誕2500年の祝典が開かれたインドで会っている。</strong></p>' +
          '<p>ダライ・ラマ14世の公式サイトは、周恩来がインド滞在中に本人とも会ったと記す。ネルー文書館が公開する1957年1月1日の会談記録にも、周がダライ・ラマと話したことが記録されている。</p>' +
          '<p>祝典への訪問は宗教行事にとどまらず、チベットをめぐる外交の場にもなった。周はダライ・ラマと会い、インド首相ネルーとも協議した。後年、ダライ・ラマ14世は周恩来を「非常にずる賢い」と評したと伝えられる。二人の接点には、会談の記録と、異なる立場からの記憶が残っている。</p>'
      }
    },

    {
      id: 'seed-sakanoue-tamuramaro--nagaokakyo',
      createdAt: '2026-12-26T21:16:05.145Z',
      updatedAt: '2026-12-26T21:16:05.145Z',
      a: W.gSakanoueTamuramaro,
      b: W.gNagaokakyo,
      context: {
        routeName: '遷都と征夷',
        label: 'CONTEXT',
        kind: '事実',
        hub: '延暦13年（794年）',
        score: [3, 3, 4, 5],
        headline: '都が移る年、\n田村麻呂は北へ。',
        slug: 'sakanoue-tamuramaro--nagaokakyo',
        relation: '坂上田村麻呂 ── 延暦13年（794年） ── 長岡京',
        leftStation: '坂上田村麻呂',
        rightStation: '長岡京',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>784年12月27日（旧暦11月11日）、桓武天皇は長岡京へ遷都した。十年後の794年、長岡京から平安京へ都が移る年に、坂上田村麻呂は征夷副将軍として東北へ向かった。</strong></p>' +
          '<p>長岡京は784年から794年まで営まれた都である。向日市の歴史解説によれば、桓武天皇は東北経営にも力を注ぎ、征夷大使に大伴弟麻呂、副使に田村麻呂らを任命した。都の造営と東北への軍事行動は、同じ桓武朝の二つの事業だった。</p>' +
          '<p>794年10月、桓武天皇は新京へ移り、長岡京は都としての役目を終える。同じ年、田村麻呂は征夷副将軍として蝦夷を制圧したと長岡京市の年表は記す。都が移る年、朝廷の力は北へも伸びていた。</p>'
      }
    },

    {
      id: 'seed-harry-s-truman--tsuneo-watanabe',
      createdAt: '2026-12-26T21:41:07.468Z',
      updatedAt: '2026-12-26T21:41:07.468Z',
      a: W.gHarrySTruman,
      b: W.gTsuneoWatanabe,
      context: {
        routeName: '戦争責任の視線',
        label: 'CONTEXT',
        kind: '事実',
        hub: '原爆投下と戦争責任',
        score: [3, 4, 4, 5],
        headline: '大統領の決断を、\n記者が問い直す。',
        slug: 'harry-s-truman--tsuneo-watanabe',
        relation: 'ハリー・S・トルーマン ── 原爆投下と戦争責任 ── 渡邉恒雄',
        leftStation: 'トルーマン',
        rightStation: '渡邉恒雄',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>原爆投下を決めた米大統領トルーマンと、その判断を戦争責任の論点として検証した新聞記者・渡邉恒雄は、原爆をめぐる歴史認識で結ばれる。</strong></p>' +
          '<p>渡邉は2005年、読売新聞の「検証 戦争責任」を主導し、政治・軍事指導者の責任を問う連載を進めた。2006年には『論座』掲載の論考で、原爆投下におけるトルーマンの判断を論じている。提示されたウィキペディアの文は、その文章を「中央公論」掲載とするが、国立国会図書館の書誌では『論座』2006年11月号に「『戦争責任』とは何か」が載ったと確認でき、掲載誌の記述は一致しない。</p>' +
          '<p>トルーマンは1945年8月6日、広島への原爆投下を発表する声明を出した。そこでは広島を「重要な日本陸軍基地」と説明し、日本の軍事力を破壊すると述べている。渡邉の問いは、この大統領声明が前景に置いた軍事上の説明と、民間人への被害をどう見つめるかの間に、今も残る隔たりを照らす。</p>'
      }
    },

    {
      id: 'seed-kenzaburo-oe--edward-said',
      createdAt: '2026-12-26T22:06:30.367Z',
      updatedAt: '2026-12-26T22:06:30.367Z',
      a: W.gKenzaburoOe,
      b: W.gEdwardSaid,
      context: {
        routeName: '海を越えた対話',
        label: 'CONTEXT',
        kind: '事実',
        hub: '往復書簡とエラボレーション',
        score: [4, 4, 5, 4],
        headline: '海の向こうの批評を、\n小説の書き直しへ。',
        slug: 'kenzaburo-oe--edward-said',
        relation: '大江健三郎 ── エラボレーション ── エドワード・サイード',
        leftStation: '大江健三郎',
        rightStation: 'エドワード・サイード',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>1990年代初め、米国の大学シンポジウムで出会った大江健三郎とエドワード・サイードは、友人となり、往復書簡を交わした。</strong></p>' +
          '<p>大江はサイードの音楽論「Elaborations of Music」から「エラボレーション」という語を借り、自身の小説における書き直しの方法を説明した。批評家の考えは、海を越えて日本の作家の執筆の言葉に入り込んだのである。</p>' +
          '<p>二人はともに1935年生まれ。大江はサイードの遺著『晩年のスタイル』の紹介文も書き、会うたびにその考えを話し合ったと述べている。交流は一冊の書簡集にとどまらず、作品を作る方法や晩年の芸術をめぐる対話へ続いた。</p>'
      }
    },

    {
      id: 'seed-james-bond--michael-caine',
      createdAt: '2026-12-26T22:31:08.498Z',
      updatedAt: '2026-12-26T22:31:08.498Z',
      a: W.gJamesBond,
      b: W.gMichaelCaine,
      context: {
        routeName: '007の対抗者',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ハリー・パーマー',
        score: [4, 4, 5, 4],
        headline: '007の対抗者に\nケインが立った',
        slug: 'james-bond--michael-caine',
        relation: 'ジェームズ・ボンド ── ハリー・パーマー ── マイケル・ケイン',
        leftStation: 'ジェームズ・ボンド',
        rightStation: 'マイケル・ケイン',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>マイケル・ケインは、ジェームズ・ボンド映画の共同プロデューサー、ハリー・サルツマンが「反007」として打ち出したハリー・パーマーを演じた。</strong></p>' +
          '<p>パーマーは、レン・デイトンのスパイ小説『イプクレス・ファイル』を原作とする1965年の映画『国際諜報局』で登場する。英国映画協会によれば、サルツマンはボンド作品の主要スタッフも迎え、パーマーを007に対抗する存在として設計した。</p>' +
          '<p>ボンドがカリブ海を舞台に活躍する一方、パーマーは薄暗いロンドンで働く労働者階級の情報員として描かれる。ケインが持ち込んだのは、派手な秘密兵器や華やかな身のこなしではなく、眼鏡と日常の手触りをまとったスパイ像だった。</p>'
      }
    },

    {
      id: 'seed-edwin-hubble--enrico-fermi',
      createdAt: '2026-12-26T22:56:09.791Z',
      updatedAt: '2026-12-26T22:56:09.791Z',
      a: W.gEdwinHubble,
      b: W.gEnricoFermi,
      context: {
        routeName: 'ノーベルの誤伝',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1953年ノーベル賞選考',
        score: [4, 3, 4, 3],
        headline: '受賞決定説に\n記録が待ったをかける',
        slug: 'edwin-hubble--enrico-fermi',
        relation: 'エドウィン・ハッブル ── 1953年ノーベル賞選考 ── エンリコ・フェルミ',
        leftStation: 'ハッブル',
        rightStation: 'フェルミ',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>ハッブルが死後に聞いたとされる「1953年ノーベル賞に満場一致で決定」という話では、フェルミは選考委員ではなく、候補者を推薦した側だった。</strong></p>' +
          '<p>話の食い違いは、選考の記録を照らすと見えてくる。2017年の検証論文によれば、委員会はハッブルの死の13日前にフリッツ・ツェルニケを受賞者として推薦し、ハッブルの天文学上の業績は物理学賞に適さないと判断していた。</p>' +
          '<p>日本語版ウィキペディアも、フェルミは選考委員ではなく推薦人だったと記す。受賞決定説を伝えるページの記述とは異なり、フェルミとハッブルを結ぶ確かな糸は、選考委員会の席ではなく、候補推薦の記録にある。</p>'
      }
    },

    {
      id: 'seed-richard-iii-play--william-shakespeare',
      createdAt: '2026-12-26T23:20:37.989Z',
      updatedAt: '2026-12-26T23:20:37.989Z',
      a: W.gRichardIiiPlay,
      b: W.lShakespeare,
      context: {
        routeName: '作者をたどる',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: 'ウィリアム・シェイクスピア',
        score: [2, 4, 3, 4],
        headline: '作者の名は、\n1597年の初版に。',
        slug: 'richard-iii-play--william-shakespeare',
        relation: '『リチャード三世』 ── ウィリアム・シェイクスピア ── ウィリアム・シェイクスピア',
        leftStation: '『リチャード三世』',
        rightStation: 'シェイクスピア',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#b8792c' },
        body:
          '<p><strong>『リチャード三世』はウィリアム・シェイクスピアの戯曲で、1597年に初めて出版された。</strong></p>' +
          '<p>ロイヤル・シェイクスピア・カンパニー（RSC）は、戯曲が『ヘンリー六世』三部作に続く作品として1592〜93年ごろに書かれたとみている。成立時期には幅があるが、初版の年は1597年と記録されている。</p>' +
          '<p>同作はシェイクスピアの歴史劇として知られるが、作者が物語を一から作ったわけではない。RSCによれば、エドワード・ホールとラファエル・ホリンシェッドの年代記が素材となり、リチャード像にはトマス・モアの未完の歴史書の影響もたどれる。作者と作品を結ぶ線の先には、戯曲になる前の歴史叙述がある。</p>'
      }
    },

    {
      id: 'seed-higashi-nihon-daishinsai--uh-60j',
      createdAt: '2026-12-26T23:46:12.779Z',
      updatedAt: '2026-12-26T23:46:12.779Z',
      a: W.gHigashiNihonDaishinsai,
      b: W.gUh60j,
      context: {
        routeName: '被災地の救難機',
        label: 'CONTEXT',
        kind: '事実',
        hub: '松島基地の浸水被害',
        score: [3, 4, 4, 5],
        headline: '救難ヘリ四機も\n津波に沈んだ',
        slug: 'higashi-nihon-daishinsai--uh-60j',
        relation: '東日本大震災 ── 松島基地の浸水被害 ── UH-60J',
        leftStation: '東日本大震災',
        rightStation: 'UH-60J',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>東日本大震災の津波は、宮城県の航空自衛隊松島基地にあったUH-60J救難ヘリ四機を水没させた。</strong></p>' +
          '<p>救助に出るための機体が、基地では被災する側に回った。2013年の国会答弁では、松島基地でF-2十八機、T-4四機、U-125A二機とともに、UH-60J四機、計二十八機が水没したと報告されている。</p>' +
          '<p>一方、青森県の震災記録には、大湊航空分遣隊のUH-60Jが3月12日に沖合の探査船「ちきゅう」へ向かい、乗船していた小学生や乗組員ら80人を救助した記録もある。同じ機種が被災地で救助に向かい、別の基地では津波に呑まれた。その両面をたどると、災害時の航空救難が機体と基地の両方に支えられていることが見えてくる。</p>'
      }
    },

    {
      id: 'seed-howard-hughes--iron-man',
      createdAt: '2026-12-27T00:11:19.186Z',
      updatedAt: '2026-12-27T00:11:19.186Z',
      a: W.gHowardHughes,
      b: W.gIronMan,
      context: {
        routeName: 'モデルの面影',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'トニー・スタークの着想',
        score: [4, 4, 4, 4],
        headline: '実業家ヒューズが、\n鋼鉄の英雄の原型に。',
        slug: 'howard-hughes--iron-man',
        relation: 'ハワード・ヒューズ ── トニー・スタークの着想 ── 『アイアンマン』',
        leftStation: 'ハワード・ヒューズ',
        rightStation: 'アイアンマン',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>『アイアンマン』のトニー・スタークには、ハワード・ヒューズの面影がある。創作者スタン・リー自身が、人物像の着想をヒューズに求めたと語っている。</strong></p>' +
          '<p>1963年に登場したトニー・スタークは、兵器を製造する裕福な実業家であり、発明家でもある。リーは、若い読者が反感を抱きそうな人物を主人公に据える狙いを語り、ヒューズのような人物としてスタークを考えたと説明した。</p>' +
          '<p>ここでいうモデルは、伝記をそのまま漫画に移したという意味ではない。大きな事業を動かし、発明と冒険に結びつく実業家の像が、装甲服を着る架空の人物へと翻訳されたのである。ヒューズ本人とスタークの違いを残しながら、現実の名声がヒーローの輪郭を形づくった。</p>'
      }
    },

    {
      id: 'seed-late-spring-1949--tokyo-story-1953',
      createdAt: '2026-12-27T00:35:45.119Z',
      updatedAt: '2026-12-27T00:35:45.119Z',
      a: W.gLateSpring1949,
      b: W.gTokyoStory1953,
      context: {
        routeName: '親子の主題線',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '親と子の関係',
        score: [3, 5, 4, 5],
        headline: '父と娘から、\n老夫婦と子へ。',
        slug: 'late-spring-1949--tokyo-story-1953',
        relation: '小津安二郎『晩春』 ── 親と子の関係 ── 小津安二郎『東京物語』',
        leftStation: '晩春',
        rightStation: '東京物語',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>1949年の『晩春』で父と娘を見つめた小津安二郎は、1953年の『東京物語』で親と子の関係を老夫婦と成長した子どもたちへ広げた。</strong></p>' +
          '<p>東京国立近代美術館フィルムセンターは、『東京物語』について、親と子の成長を通じて日本の家族制度がどう崩れるかを描こうとした小津の言葉を紹介する。同館はさらに、この作品を『晩春』の主題をより広く展開したものと位置づけている。</p>' +
          '<p>二作の脚本・監督欄には、小津と野田高梧の名が並ぶ。『晩春』の父と娘から、『東京物語』の尾道の老夫婦と東京の子どもたちへ。家族を見つめる視野の広がりを、同じ作り手たちの仕事の連なりとしてたどれる。</p>'
      }
    },

    {
      id: 'seed-columbo--some-like-it-hot',
      createdAt: '2026-12-27T01:01:18.353Z',
      updatedAt: '2026-12-27T01:01:18.353Z',
      a: W.gColumbo,
      b: W.gSomeLikeItHot,
      context: {
        routeName: 'ギャングの姓',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'スパッツ・コロンボ',
        score: [4, 3, 4, 2],
        headline: 'ギャングの姓が、\n名刑事の名に。',
        slug: 'columbo--some-like-it-hot',
        relation: '『刑事コロンボ』 ── スパッツ・コロンボ ── 『お熱いのがお好き』',
        leftStation: '刑事コロンボ',
        rightStation: 'お熱いのがお好き',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>刑事コロンボの姓は、『お熱いのがお好き』に登場するギャング、スパッツ・コロンボに由来する――脚本家ウィリアム・リンクはそう考えるようになった。</strong></p>' +
          '<p>リンクとリチャード・レビンソンは、コロンボの名前の由来を長く思い出せず、いくつもの答えを口にしていた。リンクは後年、1959年の映画を見直し、ジョージ・ラフト演じるギャングのフルネームが「スパッツ・コロンボ」だと気づいたという。</p>' +
          '<p>この映画を公開初日に見て、脚本も読み返していた二人にとって、その姓は記憶のどこかに残っていたのかもしれない。リンクはそれを刑事の名の出どころだと確信した。ただし、これは共同制作者の一人が後年に語った由来であり、命名時の記録で確定した話ではない。</p>'
      }
    },

    {
      id: 'seed-shinichiro-nakamura--tatsuo-hori',
      createdAt: '2026-12-27T01:28:19.238Z',
      updatedAt: '2026-12-27T01:28:19.238Z',
      a: W.gShinichiroNakamura,
      b: W.gTatsuoHori,
      context: {
        routeName: '師弟の手紙',
        label: 'CONTEXT',
        kind: '事実',
        hub: '鎌倉での初対面',
        score: [4, 4, 3, 4],
        headline: '会う前から届いた手紙\n鎌倉で始まる師弟',
        slug: 'shinichiro-nakamura--tatsuo-hori',
        relation: '中村真一郎 ── 鎌倉での初対面 ── 堀辰雄',
        leftStation: '中村真一郎',
        rightStation: '堀辰雄',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>中村真一郎と堀辰雄の師弟関係は、堀から届いた一通の手紙をきっかけに始まった。</strong></p>' +
          '<p>中村は東京帝国大学仏文科に在学中、まだ会ったことのなかった堀から、『マンスフィールドの手紙と日記』を鎌倉の家へ持ってきてほしいという手紙を受け取った。訪ねてみると、堀は中村に会ったことがなかったと気づいたという。</p>' +
          '<p>この出会いを語った中村の回想では、それをきっかけに師弟関係が生涯続いた。作家同士のつながりは、大学の講義や公的な場ではなく、読書の用事を頼む手紙から始まっている。堀は軽井沢を舞台にした作品を多く残し、後年の中村も軽井沢で長く夏を過ごした。</p>'
      }
    },

    {
      id: 'seed-michael-caine--vin-diesel',
      createdAt: '2026-12-27T01:51:42.856Z',
      updatedAt: '2026-12-27T01:51:42.856Z',
      a: W.gMichaelCaine,
      b: W.gVinDiesel,
      context: {
        routeName: '長年の友人',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ラスト・ウィッチ・ハンター』',
        score: [3, 5, 4, 3],
        headline: '友人である二人が、\n初めて同じ映画へ。',
        slug: 'michael-caine--vin-diesel',
        relation: 'マイケル・ケイン ── 『ラスト・ウィッチ・ハンター』 ── ヴィン・ディーゼル',
        leftStation: 'マイケル・ケイン',
        rightStation: 'ヴィン・ディーゼル',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>2015年10月23日公開の『ラスト・ウィッチ・ハンター』で、長年の友人だったマイケル・ケインとヴィン・ディーゼルは初めて共演した。</strong></p>' +
          '<p>二人の出会いは映画の現場ではない。ケインは回想録で、約30年前の夕食会でディーゼルに会い、その場で「息子だ」と紹介したこと、以来親しい友人であることを記している。</p>' +
          '<p>ディーゼルも2015年の取材で、二人は以前から一緒に映画を作りたいと思っていたと語った。『ワイルド・スピード』への出演をケインが運転への不安からためらうなか、企画が持ち上がったのがこの作品だった。AFIの記録では、ディーゼルはカウルダー役、ケインはドラン役。誕生日や公開日が並ぶ暦の欄から見えてくるのは、公開日を待ってようやく結ばれた旧友の仕事である。</p>'
      }
    },

    {
      id: 'seed-elizabeth-taylor--agatha-christie',
      createdAt: '2026-12-27T03:07:28.054Z',
      updatedAt: '2026-12-27T03:07:28.054Z',
      a: W.gElizabethTaylor,
      b: W.gAgathaChristie,
      context: {
        routeName: '原作から映画へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『鏡は横にひび割れて』の映画化',
        score: [3, 4, 4, 3],
        headline: '村の謎が映画になり、\nテイラーが主演した。',
        slug: 'elizabeth-taylor--agatha-christie',
        relation: 'エリザベス・テイラー ── 『鏡は横にひび割れて』の映画化 ── アガサ・クリスティ',
        leftStation: 'エリザベス・テイラー',
        rightStation: 'アガサ・クリスティ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>アガサ・クリスティのミス・マープル小説『鏡は横にひび割れて』は1980年に映画化され、エリザベス・テイラーが主演の一人として出演した。</strong></p>' +
          '<p>原作は1962年刊行。舞台はミス・マープルが暮らすセント・メアリ・ミードで、映画スターの来訪によって村の日常に華やかさと緊張が持ち込まれる。クリスティの公式サイトは、この小説を戦後の社会変化を映す村のミステリーとして紹介している。</p>' +
          '<p>映画は題名を『The Mirror Crack’d』と短くし、テイラーは映画スターのマリーナ・ラッドを演じた。物語の核となる村と探偵は引き継がれ、スターの顔と存在感がスクリーン上の中心に加わる。原作から映画へ、謎を運ぶ舞台は保たれながら、観客の視線を集める役者もまた作品の見どころとなった。</p>'
      }
    },

    {
      id: 'seed-carl-gustav-jung--alfred-adler',
      createdAt: '2026-12-27T03:32:25.003Z',
      updatedAt: '2026-12-27T03:32:25.003Z',
      a: W.gCarlGustavJung,
      b: W.gAlfredAdler,
      context: {
        routeName: '心理学の視点',
        label: 'CONTEXT',
        kind: '事実',
        hub: '心理学的類型',
        score: [4, 3, 4, 4],
        headline: '対立する理論が\n人の見方を広げた。',
        slug: 'carl-gustav-jung--alfred-adler',
        relation: 'カール・グスタフ・ユング ── 心理学的類型 ── アルフレッド・アドラー',
        leftStation: 'ユング',
        rightStation: 'アドラー',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>ユングはフロイトとアドラーの理論の違いを考察し、心理学的類型を考える手がかりにした。</strong></p>' +
          '<p>ユングが注目したのは、フロイトが外の対象に重きを置き、アドラーが主体の安全や優位を求めると見る違いだった。二人の理論を、異なる人間の見方が現れたものとして捉えたのである。</p>' +
          '<p>この考察は、心理学の理論も、それを組み立てる人の視点に影響されうるという問いにつながる。ユングにとって二つの学説は、どちらが勝つかを決める対戦ではなく、心を眺める位置の違いを示すものだった。一本の窓から見えない景色を、別の窓が補うように、対立は類型論を考える出発点になった。</p>'
      }
    },

    {
      id: 'seed-amachan--kudo-kankuro',
      createdAt: '2026-12-27T03:57:11.037Z',
      updatedAt: '2026-12-27T03:57:11.037Z',
      a: W.gAmachan,
      b: W.lKudo,
      context: {
        routeName: '脚本家の線',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '脚本',
        score: [2, 5, 3, 4],
        headline: '北三陸の物語を、\n書いたのは宮藤官九郎。',
        slug: 'amachan--kudo-kankuro',
        relation: '『あまちゃん』 ── 脚本 ── 宮藤官九郎',
        leftStation: '『あまちゃん』',
        rightStation: '宮藤官九郎',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>『あまちゃん』の脚本を担当したのは、宮藤官九郎である。</strong></p>' +
          '<p>NHK出版の公式商品紹介は、2013年刊のドラマ・ガイドを「宮藤官九郎脚本」と紹介し、書誌情報でも宮藤を「作」と記す。ドラマの背景をたどると、作者欄に名前があるという手がかりは、脚本という具体的な仕事につながる。</p>' +
          '<p>同ページによれば、物語は東北・北三陸の海で海女を目指す天野アキが、やがて地元アイドルへと成長していく奮闘記だ。宮藤はこのドラマの脚本家として、北三陸を舞台にした連続テレビ小説の言葉と物語を担った。</p>'
      }
    },

    {
      id: 'seed-kitaoji-rosanjin--tour-dargent',
      createdAt: '2026-12-27T04:22:47.705Z',
      updatedAt: '2026-12-27T04:22:47.705Z',
      a: W.gKitaojiRosanjin,
      b: W.gTourDargent,
      context: {
        routeName: '鴨と山葵',
        label: 'CONTEXT',
        kind: '事実',
        hub: '鴨料理と随筆',
        score: [4, 3, 4, 5],
        headline: 'パリの鴨に\n山葵醤油を添えて',
        slug: 'kitaoji-rosanjin--tour-dargent',
        relation: '北大路魯山人 ── 鴨料理と随筆 ── トゥール・ダルジャン',
        leftStation: '北大路魯山人',
        rightStation: 'トゥール・ダルジャン',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>魯山人は1954年のパリ滞在でトゥール・ダルジャンを訪れ、鴨を持参の薄口醤油と粉わさびで食べたと、自身の随筆に記した。</strong></p>' +
          '<p>随筆「すき焼きと鴨料理――洋食雑感――」では、鴨を丸ごと客前に見せ、厨房で切り分け、ソースをかけて供する店の手順が描かれる。魯山人はその味付けに納得せず、ポケットから播州竜野の薄口醤油と粉わさびを出し、卓上の酢も使って自分のたれを作った。</p>' +
          '<p>店の公式史によれば、トゥール・ダルジャンでは19世紀半ばにフレデリック・デレールが血入りソースの鴨料理を定めた。いまも鴨を客前で切り分け、骨を銀のプレス機にかけてソースを仕上げるという。魯山人の逸話は、料理の伝統と、食べる側が譲らない味覚が一卓でぶつかった記録として読める。</p>'
      }
    },

    {
      id: 'seed-manyoshu--keichu',
      createdAt: '2026-12-27T04:47:59.791Z',
      updatedAt: '2026-12-27T04:47:59.791Z',
      a: W.gManyoshu,
      b: W.gKeichu,
      context: {
        routeName: '注釈の仕事',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '『万葉代匠記』',
        score: [3, 3, 4, 5],
        headline: '歌集を読むために、\n注釈書が生まれた。',
        slug: 'manyoshu--keichu',
        relation: '『万葉集』 ── 『万葉代匠記』 ── 契沖',
        leftStation: '『万葉集』',
        rightStation: '契沖',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>契沖は水戸光圀の依頼を受け、『万葉集』全巻を注釈する『万葉代匠記』を著した。</strong></p>' +
          '<p>この仕事は、もとは下河辺長流に依頼され、長流の死後に契沖が引き継いだものだった。契沖は古い文献を根拠に本文を考証し、語句や歌の意味を読み解いた。</p>' +
          '<p>『万葉代匠記』は、歌集を後世へ渡すための注釈であると同時に、読むための根拠を文献の中に求める方法を形にした。契沖の仕事が『万葉集』研究の節目とされるのは、歌の解釈だけでなく、本文をどう確かめるかという問いも残したからだ。</p>'
      }
    },

    {
      id: 'seed-david-bowie--yellow-magic-orchestra',
      createdAt: '2026-12-27T05:13:22.443Z',
      updatedAt: '2026-12-27T05:13:22.443Z',
      a: W.bowie,
      b: W.lYmo,
      context: {
        routeName: '撮影島の体操',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'YMO「体操」',
        score: [5, 3, 4, 3],
        headline: '島の撮影現場で\nボウイが選んだ曲',
        slug: 'david-bowie--yellow-magic-orchestra',
        relation: 'デヴィッド・ボウイ ── YMO「体操」 ── イエロー・マジック・オーケストラ',
        leftStation: 'デヴィッド・ボウイ',
        rightStation: 'イエロー・マジック・オーケストラ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>1982年、クック諸島ラロトンガ島で映画『戦場のメリークリスマス』を撮影中、デヴィッド・ボウイはYMOの曲「体操」を使った即興ショーを演出した。</strong></p>' +
          '<p>坂本龍一の公式サイトに掲載された2017年の回顧記事によると、女性スタッフだけを集めたミュージカル仕立ての余興で、ボウイは「体操」を選び、ストリップ劇にして撮影クルーを笑わせた。曲の選択は、映画で共演した坂本を介した接点にとどまらず、YMOの音楽そのものが撮影の場に持ち込まれていたことを示す。</p>' +
          '<p>「体操」はYMOの楽曲で、1981年のアルバム『テクノデリック』に収録され、1982年2月にシングルとして発売された。映画の撮影地で、バンドの一曲がボウイの演出の道具になった。遠く離れたポップスターと日本の電子音楽グループを結ぶのは、ラロトンガ島の現場で選ばれた一曲である。</p>'
      }
    },

    {
      id: 'seed-the-wind-rises--tatsuo-hori',
      createdAt: '2026-12-27T05:38:23.574Z',
      updatedAt: '2026-12-27T05:38:23.574Z',
      a: W.xKazetachinu,
      b: W.gTatsuoHori,
      context: {
        routeName: '題名への敬意',
        label: 'CONTEXT',
        kind: '事実',
        hub: '小説『風立ちぬ』',
        score: [3, 4, 4, 4],
        headline: '同じ題名に宿る\n堀辰雄への敬意',
        slug: 'the-wind-rises--tatsuo-hori',
        relation: '宮崎駿『風立ちぬ』 ── 小説『風立ちぬ』 ── 堀辰雄',
        leftStation: '宮崎駿『風立ちぬ』',
        rightStation: '堀辰雄',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>宮崎駿の映画『風立ちぬ』は、堀辰雄の同名小説に敬意を表して作られた。</strong></p>' +
          '<p>スタジオジブリの公式サイトは、映画の原作を宮崎監督の同名漫画と記す。そのうえで、題名から分かるように堀辰雄の小説『風立ちぬ』にも敬意を表した内容だと説明している。映画は2013年7月に公開された。</p>' +
          '<p>堀辰雄の小説は1938年に発表され、作家としての地位を確立した作品の一つだ。新潮社の紹介によれば、サナトリウムで育まれる愛を描き、生と死、そして死を越えて生きることを問う。飛行機設計者を軸にした映画と小説は同じ筋書きではない。題名を受け継ぐことで、映画は堀の文学へ明確な敬意をつないでいる。</p>'
      }
    },

    {
      id: 'seed-wolfsschanze--berghof',
      createdAt: '2026-12-27T06:06:28.928Z',
      updatedAt: '2026-12-27T06:06:28.928Z',
      a: W.gWolfsschanze,
      b: W.gBerghof,
      context: {
        routeName: '本部の移転',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1944年の総統大本営移転',
        score: [4, 3, 4, 5],
        headline: '工事で山荘へ移り、\n戦況で森へ戻った。',
        slug: 'wolfsschanze--berghof',
        relation: 'ヴォルフスシャンツェ ── 1944年の総統大本営移転 ── ベルクホーフ',
        leftStation: 'ヴォルフスシャンツェ',
        rightStation: 'ベルクホーフ',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>1944年、ヴォルフスシャンツェの工事を理由に総統大本営はベルクホーフへ移り、東部戦線の情勢悪化を受けて再び戻った。</strong></p>' +
          '<p>ミュンヘン現代史研究所の論文によれば、1944年2月、ヴォルフスシャンツェで建設・補強工事が始まるため、大本営はベルヒテスガーデン近郊のベルクホーフへ移転した。そこで軍事情勢の会議が開かれた。</p>' +
          '<p>同論文は、東部戦線の危機が深まると、工事の完了を待たず7月14日にヴォルフスシャンツェへ戻ったと記す。ベルクホーフは単なる避暑地ではなく、戦争指導の拠点にもなった。二つの場所を結ぶのは、滞在先の違いではなく、大本営そのものの移動である。</p>'
      }
    },

    {
      id: 'seed-edith-piaf--marlene-dietrich',
      createdAt: '2026-12-27T06:29:24.375Z',
      updatedAt: '2026-12-27T06:29:24.375Z',
      a: W.gEdithPiaf,
      b: W.gMarleneDietrich,
      context: {
        routeName: '10月の出会い',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1947年10月の米国公演',
        score: [3, 4, 4, 4],
        headline: '米国公演が結んだ\n二人の歌声',
        slug: 'edith-piaf--marlene-dietrich',
        relation: 'エディット・ピアフ ── 1947年10月の米国公演 ── マレーネ・ディートリヒ',
        leftStation: 'ピアフ',
        rightStation: 'ディートリヒ',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>1947年10月、エディット・ピアフのアメリカ初公演で出会ったマレーネ・ディートリヒは、以後ピアフの親友となった。</strong></p>' +
          '<p>フランス国立図書館は、ディートリヒとジャン・コクトーをピアフの友人として挙げている。二人の接点は名前の並びではなく、舞台の外でも続いた個人的な関係にあった。</p>' +
          '<p>ピアフは1915年生まれ、ディートリヒは1901年12月27日生まれ。ディートリヒはピアフの「ばら色の人生」を自分のレパートリーにも加えたと記される。異なる国の二人を結んだのは、公演での出会いと、歌を共有する友情だった。</p>'
      }
    },

    {
      id: 'seed-akira-ifukube--akira-takarada',
      createdAt: '2026-12-27T06:55:06.527Z',
      updatedAt: '2026-12-27T06:55:06.527Z',
      a: W.gAkiraIfukube,
      b: W.gAkiraTakarada,
      context: {
        routeName: '音の教室',
        label: 'CONTEXT',
        kind: '事実',
        hub: '東宝俳優への音楽講義',
        score: [3, 4, 4, 4],
        headline: '怪獣の音を作る人が、\n俳優たちにも教えた。',
        slug: 'akira-ifukube--akira-takarada',
        relation: '伊福部昭 ── 東宝俳優への音楽講義 ── 宝田明',
        leftStation: '伊福部昭',
        rightStation: '宝田明',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>伊福部昭は1950年代の一時期、東宝の俳優たちに音楽を講義し、宝田明もその教え子の一人だった。</strong></p>' +
          '<p>映画『ゴジラ』の重い足音や、押し寄せるような主題音楽を生んだ伊福部は、作曲家としてだけでなく、東宝の俳優たちに音楽を教える場にも立っていた。そこで学んだ宝田は、のちに伊福部を慕う気持ちを、映画の打ち上げや書籍で語っている。</p>' +
          '<p>二人の関係は、映画の画面に音を添える作曲家と、その画面に立つ俳優というだけではない。音をどう聴き、どう演じるかをめぐる教室の時間があった。2018年の「伊福部昭百年紀」では、宝田がゲストとして迎えられ、伊福部の映画音楽がオーケストラで鳴る場に再び並んだ。</p>'
      }
    },

    {
      id: 'seed-shusaku-endo--marquis-de-sade',
      createdAt: '2026-12-27T07:20:04.002Z',
      updatedAt: '2026-12-27T07:20:04.002Z',
      a: W.gShusakuEndo,
      b: W.gMarquisDeSade,
      context: {
        routeName: 'サドを訪ねて',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1959年の渡仏',
        score: [4, 3, 4, 3],
        headline: '遠藤はサドを追い、\nフランスへ渡った。',
        slug: 'shusaku-endo--marquis-de-sade',
        relation: '遠藤周作 ── 1959年の渡仏 ── マルキ・ド・サド',
        leftStation: '遠藤周作',
        rightStation: 'マルキ・ド・サド',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>1959年、遠藤周作はサド研究のためフランスへ渡り、サドの居城ラ・コストなどゆかりの地を訪ねた。</strong></p>' +
          '<p>この渡仏は、作品を読むだけでは補えない資料を探し、現地を確かめる旅だった。遠藤は二か月ほど滞在し、サド研究家ジルベール・レリイとピエール・クロソウスキーにも会っている。</p>' +
          '<p>遠藤はその年、『サド伝』を発表していた。フランスでの調査は、遠藤が日本から海を越えてサドの生涯と著作に近づこうとした具体的な足取りとして記録されている。</p>'
      }
    },

    {
      id: 'seed-death-stranding-2-on-the-beach--abe-kobo',
      createdAt: '2026-12-27T07:45:09.995Z',
      updatedAt: '2026-12-27T07:45:09.995Z',
      a: W.gDeathStranding2OnTheBeach,
      b: W.gAbeKobo,
      context: {
        routeName: '引用の受け渡し',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「なわ」と「今日」をさぐる執念',
        score: [4, 3, 4, 4],
        headline: '縄と棒の比喩から\n未来を問う一節へ',
        slug: 'death-stranding-2-on-the-beach--abe-kobo',
        relation: '『DEATH STRANDING 2: ON THE BEACH』 ── 「なわ」と「今日」をさぐる執念 ── 安部公房',
        leftStation: 'DEATH STRANDING 2',
        rightStation: '安部公房',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>『DEATH STRANDING 2: ON THE BEACH』は、安部公房の短編「なわ」の比喩を引き継ぎ、さらに随筆「『今日』をさぐる執念」から短文を引用している。</strong></p>' +
          '<p>「なわ」では、縄は善い空間を引き寄せ、棒は悪い空間を遠ざける道具として語られる。前作に続き、本作でもこの対比が、他者とのつながりや排除を考える比喩として用いられている。</p>' +
          '<p>安部公房の言葉は、つながりの説明だけでなく、未来と現在の隔たりを示す引用としても置かれた。ゲームの公式紹介が掲げる問いは「我々はつながるべきだったのか」。縄と棒の二つの道具から、つながった先にあるものを問う言葉へ、参照は広がっている。</p>'
      }
    },

    {
      id: 'seed-karl-jaspers--the-sickness-unto-death',
      createdAt: '2026-12-27T08:10:09.557Z',
      updatedAt: '2026-12-27T08:10:09.557Z',
      a: W.gKarlJaspers,
      b: W.gTheSicknessUntoDeath,
      context: {
        routeName: '絶望の読解',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『世界観の心理学』',
        score: [3, 4, 4, 5],
        headline: '精神の観察に\n絶望を持ち込む',
        slug: 'karl-jaspers--the-sickness-unto-death',
        relation: 'カール・ヤスパース ── 『世界観の心理学』 ── 『死に至る病』',
        leftStation: 'ヤスパース',
        rightStation: '死に至る病',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>ヤスパースは『世界観の心理学』に、キルケゴールの『死に至る病』を多く引用する一章を設けた。</strong></p>' +
          '<p>その章は「キルケゴール報告」と呼ばれ、『不安の概念』とともにキルケゴールの考えをたどる。『死に至る病』で扱われる絶望は、日常語の落胆ではなく、自己が自己との関係を失うあり方として論じられる。</p>' +
          '<p>医学を学び精神医学の方法論にも取り組んだヤスパースは、世界観を心理学的に「理解」する仕事から哲学へ移っていった。彼の本は、キルケゴールの絶望を精神の見取り図に置き直す読解の場でもあった。病名のような題が指すのは身体ではなく、自己をどう生きるかという問いである。</p>'
      }
    },

    {
      id: 'seed-macbeth-shakespeare--andrzej-wajda',
      createdAt: '2026-12-27T08:34:55.283Z',
      updatedAt: '2026-12-27T08:34:55.283Z',
      a: W.gMacbethShakespeare,
      b: W.gAndrzejWajda,
      context: {
        routeName: 'レスコフ経由',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'レスコフの小説',
        score: [4, 3, 4, 3],
        headline: 'シェイクスピアから\nシベリアの映画へ',
        slug: 'macbeth-shakespeare--andrzej-wajda',
        relation: '『マクベス』 ── レスコフの小説 ── アンジェイ・ワイダ',
        leftStation: '『マクベス』',
        rightStation: 'アンジェイ・ワイダ',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>ワイダはレスコフの小説を映画化し、『マクベス』の名を冠したヒロインを19世紀ロシアへ移した。</strong></p>' +
          '<p>ワイダ監督の1962年作『シベリアのマクベス夫人』は、シェイクスピア劇を直接映画化した作品ではない。原作はニコライ・レスコフの小説『ムツェンスク郡のマクベス夫人』で、ハーバード・フィルム・アーカイブはこの小説自体をシェイクスピアの翻案と位置づけている。</p>' +
          '<p>ワイダ財団の作品記録によれば、映画はユーゴスラビアで撮影され、脚本はレスコフの物語にもとづく。題名に残った「マクベス」は、王位をめぐるスコットランドの悲劇から、レスコフを経て、ロシアの地方社会を描く映画へと渡ったのである。</p>'
      }
    },

    {
      id: 'seed-temmu-tenno--omi-otsu-no-miya',
      createdAt: '2026-12-27T09:00:28.691Z',
      updatedAt: '2026-12-27T09:00:28.691Z',
      a: W.gTemmuTenno,
      b: W.gOmiOtsuNoMiya,
      context: {
        routeName: '帰らぬ都',
        label: 'CONTEXT',
        kind: '事実',
        hub: '壬申の乱後の帰還',
        score: [4, 3, 4, 4],
        headline: '勝った天武は\n都へ戻らなかった',
        slug: 'temmu-tenno--omi-otsu-no-miya',
        relation: '天武天皇 ── 壬申の乱後の帰還 ── 近江大津宮',
        leftStation: '天武天皇',
        rightStation: '近江大津宮',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>壬申の乱に勝った天武天皇は、近江大津宮へ戻らず、飛鳥の古い京に帰還した。</strong></p>' +
          '<p>近江大津宮は、天智天皇が667年に飛鳥から移した都である。大津市歴史博物館の展示解説によると、天智天皇の死の翌年に大海人皇子と大友皇子が争い、乱の後は再び飛鳥へ遷都された。宮が都であったのは、わずか5年余りだった。</p>' +
          '<p>錦織の住宅地では発掘調査で宮の中枢部の遺構が見つかり、内裏正殿や南門、回廊などの配置が復元されている。いま地面に見える史跡の向こうに、天武が戻らなかった都の短い時間が重なる。</p>'
      }
    },

    {
      id: 'seed-the-great-gatsby--sigourney-weaver',
      createdAt: '2026-12-27T09:25:36.160Z',
      updatedAt: '2026-12-27T09:25:36.160Z',
      a: W.gTheGreatGatsby,
      b: W.gSigourneyWeaver,
      context: {
        routeName: '本から借りた名',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'シガーニー・ハワード',
        score: [4, 4, 3, 5],
        headline: '小説の脇役から\n名を借りた女優',
        slug: 'the-great-gatsby--sigourney-weaver',
        relation: '『グレート・ギャツビー』 ── シガーニー・ハワード ── シガニー・ウィーバー',
        leftStation: 'グレート・ギャツビー',
        rightStation: 'シガニー・ウィーバー',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>シガニー・ウィーバーは、十代のころ『グレート・ギャツビー』に出てくる名を借り、自分の名を「シガニー」とした。</strong></p>' +
          '<p>PBSのインタビュー映像で、ウィーバー自身は「シガニー」をフィッツジェラルドの小説から取ったと語り、背が高かったので長い名前を探していたとも話している。Glamourの取材では、スーザンから改名したのは十四歳ごろとされるが、本人は「それより前かもしれない」と記憶を補っている。</p>' +
          '<p>小説では、ジョーダン・ベイカーの叔母にあたる人物の名として「シガーニー・ハワード」が言及される。彼女が選んだのは、物語の中心人物の名ではなく、本文に短く現れる名だった。やがてその名は、映画や舞台で活動する俳優の公的な名前として定着する。</p>'
      }
    },

    {
      id: 'seed-godzilla-1954--godzilla-raids-again',
      createdAt: '2026-12-27T09:50:11.308Z',
      updatedAt: '2026-12-27T09:50:11.308Z',
      a: W.gGodzilla1954,
      b: W.gGodzillaRaidsAgain,
      context: {
        routeName: '二作を結ぶ製作者',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '田中友幸',
        score: [2, 3, 3, 5],
        headline: '二つの怪獣映画を\n結んだ製作者',
        slug: 'godzilla-1954--godzilla-raids-again',
        relation: '本多猪四郎『ゴジラ』 ── 田中友幸 ── 『ゴジラの逆襲』',
        leftStation: 'ゴジラ',
        rightStation: '逆襲',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>1954年の『ゴジラ』と翌1955年の『ゴジラの逆襲』は、どちらも田中友幸が製作した映画である。</strong></p>' +
          '<p>国立映画アーカイブの所蔵フィルム記録では、第一作の監督は本多猪四郎、製作は田中友幸と記される。第二作も製作は田中友幸で、監督は小田基義。役割の記録から、二作をつなぐ共通の人物が見える。</p>' +
          '<p>東宝の公式作品紹介によれば、第一作は1954年11月3日、第二作は1955年4月24日公開である。文化庁の調査報告書は、第二作を第一作の翌年に製作された続編として位置づけ、ゴジラとアンギラスの対戦形式が早くも現れたと整理している。</p>'
      }
    },

    {
      id: 'seed-ota-dokan--tokyo-international-forum',
      createdAt: '2026-12-27T10:42:39.677Z',
      updatedAt: '2026-12-27T10:42:39.677Z',
      a: W.gOtaDokan,
      b: W.gTokyoInternationalForum,
      context: {
        routeName: '像の引っ越し',
        label: 'CONTEXT',
        kind: '事実',
        hub: '朝倉文夫作の道灌像',
        score: [4, 4, 4, 4],
        headline: '都庁から移った像が\n道灌ゆかりの地に立つ',
        slug: 'ota-dokan--tokyo-international-forum',
        relation: '太田道灌 ── 朝倉文夫作の道灌像 ── 東京国際フォーラム',
        leftStation: '太田道灌',
        rightStation: '東京国際フォーラム',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>東京国際フォーラムの道灌像は、旧東京都庁前に置かれ、都庁の新宿移転後に同じ敷地へ建った施設へ移された像である。</strong></p>' +
          '<p>朝倉文夫が制作した像は、開都五百年を記念して1956年に造られた。旧都庁第一庁舎前に立っていたが、都庁が1991年に新宿へ移ると、その跡地に建設された東京国際フォーラムへ移設された。</p>' +
          '<p>道灌は1457年ごろ江戸城を築いた人物で、フォーラムの像はその江戸城の方を向いて立つ。2017年には像のそばに道灌と江戸城を紹介する解説パネルと城模型が常設され、施設はイベント会場であると同時に、この土地の来歴を伝える場所にもなった。</p>'
      }
    },

    {
      id: 'seed-parasyte--mishima-station',
      createdAt: '2026-12-27T11:06:26.648Z',
      updatedAt: '2026-12-27T11:06:26.648Z',
      a: W.kiseiju,
      b: W.gMishimaStation,
      context: {
        routeName: '伊豆への経路',
        label: 'CONTEXT',
        kind: '事実',
        hub: '桜崎への交通案内',
        score: [3, 3, 3, 4],
        headline: '物語の伊豆へ、\n三島駅からバスで',
        slug: 'parasyte--mishima-station',
        relation: '岩明均『寄生獣』 ── 桜崎への交通案内 ── 三島駅',
        leftStation: '寄生獣',
        rightStation: '三島駅',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>『寄生獣』では、伊豆の架空の地「桜崎」へ向かう経路として、三島駅からバスで行く道が挙げられる。</strong></p>' +
          '<p>主人公の母が旅行先で殺害された後、物語に現れる桜崎は静岡県の伊豆にあるとされる。作品ページの記述によれば、主人公の家からは沼津駅・沼津港経由の高速船が最短で、三島駅からバスで向かう経路が次善だ。</p>' +
          '<p>三島駅は1934年12月1日、丹那トンネル開通に伴い現在地に開業した。1995年12月27日には同駅の東海道新幹線ホームで乗客死亡事故が起きた日として記録されている。架空の行き先を案内する漫画の一文と、現実の駅の歴史が、同じ場所を通して結びつく。</p>'
      }
    },

    {
      id: 'seed-bob-dylan--allen-ginsberg',
      createdAt: '2026-12-27T11:31:12.117Z',
      updatedAt: '2026-12-27T11:31:12.117Z',
      a: W.xDylan,
      b: W.gAllenGinsberg,
      context: {
        routeName: 'ロックと朗読',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ローリング・サンダー・レビュー',
        score: [4, 4, 5, 5],
        headline: 'ロックの轟きに\n詩人の声が立つ',
        slug: 'bob-dylan--allen-ginsberg',
        relation: 'ボブ・ディラン ── ローリング・サンダー・レビュー ── アレン・ギンズバーグ',
        leftStation: 'ボブ・ディラン',
        rightStation: 'アレン・ギンズバーグ',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>1976年、ボブ・ディランはローリング・サンダー・レビューの公演中、アレン・ギンズバーグに詩を読むよう促した。</strong></p>' +
          '<p>ギンズバーグは当初、歌手として参加するつもりだったが、ディランは詩の朗読を勧めたという。フォートコリンズでは休憩中に声をかけられ、彼は「On Neal’s Ashes」をマイクで朗読した。バンドの音が戻る前、詩人の声がロックの熱気の中に差し込んだ。</p>' +
          '<p>ギンズバーグは後年の対話で、観客の反応は歓声だったと振り返り、ソルトレイクでも別の詩を読んだと語っている。詩集の言葉をステージの大音量へ運んだのは、ディランのツアーと、そこで詩を読ませようとしたひと声だった。</p>'
      }
    },

    {
      id: 'seed-momoko-ishii--peter-rabbit',
      createdAt: '2026-12-27T11:56:03.243Z',
      updatedAt: '2026-12-27T11:56:03.243Z',
      a: W.gMomokoIshii,
      b: W.gPeterRabbit,
      context: {
        routeName: '翻訳の海路',
        label: 'CONTEXT',
        kind: '事実',
        hub: '石井桃子訳の絵本',
        score: [3, 5, 4, 4],
        headline: '英国のうさぎは、\n石井桃子の日本語へ。',
        slug: 'momoko-ishii--peter-rabbit',
        relation: '石井桃子 ── 石井桃子訳の絵本 ── ピーターラビット',
        leftStation: '石井桃子',
        rightStation: 'ピーターラビット',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>英国生まれのピーターラビットは、1971年、石井桃子の日本語訳で日本の子どもたちのもとへ届いた。</strong></p>' +
          '<p>原書『The Tale of Peter Rabbit』は1902年、ロンドンのフレデリック・ウォーン社から刊行された。約七十年後の1971年、福音館書店が石井訳の「ピーターラビットの絵本」シリーズを出し、日本語の読者にその物語を開いた。</p>' +
          '<p>この仕事は一冊の翻訳にとどまらない。シリーズ第一巻『ピーターラビットのおはなし』をはじめ、石井は複数の巻を訳し、英国の田園に生まれた動物たちの物語を日本語の絵本として定着させた。海を越えたのは、青い上着のうさぎだけではなく、ポターの細やかな語りと絵の世界だった。</p>'
      }
    },

    {
      id: 'seed-genmei-tenno--fujiwara-fusasaki',
      createdAt: '2026-12-27T12:21:33.975Z',
      updatedAt: '2026-12-27T12:21:33.975Z',
      a: W.gGenmeiTenno,
      b: W.gFujiwaraFusasaki,
      context: {
        routeName: '遺詔の受け手',
        label: 'CONTEXT',
        kind: '事実',
        hub: '養老5年の遺詔',
        score: [3, 3, 4, 3],
        headline: '最期に託された\n政務の行方',
        slug: 'genmei-tenno--fujiwara-fusasaki',
        relation: '元明天皇 ── 養老5年の遺詔 ── 藤原房前',
        leftStation: '元明天皇',
        rightStation: '藤原房前',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>721年、元明太上天皇は長屋王と藤原房前を召し、死後の政務を託す遺詔を伝え、房前を内臣に任じた。</strong></p>' +
          '<p>『続日本紀』巻第五には、遺詔の受け手として右大臣長屋王と参議房前の名が記される。天皇の死後も元正天皇は平常どおり政務を執り、百官も職務を守るよう命じた。そのうえで房前には、内外の事を取り計らい、勅に従って実施して国家を支える役目が託された。</p>' +
          '<p>房前は藤原不比等の子で、奈良県立万葉文化館の人物解説によれば、717年に参議となり、721年10月に内臣となった。藤原氏の中心を担う立場へ進む前に、元明の遺詔によって次の天皇を支える役目を負ったのである。二人のつながりは、血縁や作品の継承ではなく、政権の引き継ぎに明記された任命だった。</p>'
      }
    },

    {
      id: 'seed-jean-jacques-rousseau--nakae-chomin',
      createdAt: '2026-12-27T12:46:21.177Z',
      updatedAt: '2026-12-27T12:46:21.177Z',
      a: W.gJeanJacquesRousseau,
      b: W.gNakaeChomin,
      context: {
        routeName: '思想の翻訳',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『民約訳解』',
        score: [3, 4, 4, 5],
        headline: 'ルソーの思想を、\n兆民は漢文でひらいた。',
        slug: 'jean-jacques-rousseau--nakae-chomin',
        relation: 'ジャン＝ジャック・ルソー ── 『民約訳解』 ── 中江兆民',
        leftStation: 'ルソー',
        rightStation: '中江兆民',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>中江兆民は1882年、ルソーの『社会契約論』を漢訳し、自らの解説を添えた『民約訳解』を刊行した。</strong></p>' +
          '<p>この本は原書を別の言葉に置き換えただけではない。国立国会図書館によれば、兆民は訳文に長大な「解」を加え、全訳ではなく第2編第6章までを訳した。</p>' +
          '<p>兆民はフランス留学中にルソーらの著作に親しみ、帰国後に自由民権運動の論客となった。彼の訳業は、海の向こうの政治思想を明治の日本へ渡す橋となり、「東洋のルソー」という呼び名にも結びついた。</p>'
      }
    },

    {
      id: 'seed-star-wars-the-force-awakens--lin-manuel-miranda',
      createdAt: '2026-12-27T13:11:48.634Z',
      updatedAt: '2026-12-27T13:11:48.634Z',
      a: W.gStarWarsTheForceAwakens,
      b: W.gLinManuelMiranda,
      context: {
        routeName: '酒場の作り手',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「Jabba Flow」',
        score: [4, 3, 4, 4],
        headline: '銀河の酒場に\nミランダの一曲',
        slug: 'star-wars-the-force-awakens--lin-manuel-miranda',
        relation: '『スター・ウォーズ／フォースの覚醒』 ── 「Jabba Flow」 ── リン＝マニュエル・ミランダ',
        leftStation: 'フォースの覚醒',
        rightStation: 'リン＝マニュエル・ミランダ',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>『フォースの覚醒』のマズの城で流れる「Jabba Flow」は、リン＝マニュエル・ミランダがJ・J・エイブラムスと共作し、二人で歌った作中音楽である。</strong></p>' +
          '<p>映画の大きな音楽を担うジョン・ウィリアムズは、物語の中で演奏される音楽を別の人に任せたいとエイブラムスに話した。監督がミランダに声をかけて生まれたのが、モス・アイズリーの酒場を思わせる新しいカンティーナ曲だった。</p>' +
          '<p>曲名は「Jabba Flow」。劇中ではマズの城のバンドの演奏として聞こえ、StarWars.comは二人を作曲者かつ歌い手として紹介している。舞台『ハミルトン』の作者として知られるミランダの仕事は、ここでは画面に姿を見せず、銀河の酒場に鳴る一曲となって残った。</p>'
      }
    },

    {
      id: 'seed-broadway-manhattan--lin-manuel-miranda',
      createdAt: '2026-12-27T13:36:50.352Z',
      updatedAt: '2026-12-27T13:36:50.352Z',
      a: W.gBroadwayManhattan,
      b: W.gLinManuelMiranda,
      context: {
        routeName: '劇場街の入口',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『イン・ザ・ハイツ』',
        score: [3, 4, 5, 4],
        headline: '街の名を冠す舞台で\nミランダが歌を書いた',
        slug: 'broadway-manhattan--lin-manuel-miranda',
        relation: 'ブロードウェイ ── 『イン・ザ・ハイツ』 ── リン＝マニュエル・ミランダ',
        leftStation: 'ブロードウェイ',
        rightStation: 'ミランダ',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>ブロードウェイの舞台で上演された『イン・ザ・ハイツ』は、リン＝マニュエル・ミランダが音楽と歌詞を手がけた作品である。</strong></p>' +
          '<p>ミランダの公式サイトによれば、このミュージカルはニューヨークのワシントン・ハイツを舞台に、角のボデガや開いた窓、三世代の音楽が息づく地域を描く。街角の暮らしを歌にする作品が、ブロードウェイの劇場へ歩み出た。</p>' +
          '<p>同サイトのクレジットには、ミランダが構想、作曲、作詞を担い、トーマス・カイルが演出したオリジナル・ブロードウェイ公演とある。大通りの名は劇場界の呼び名にもなり、そこで上演された作品の作者としてミランダへつながる。</p>'
      }
    },

    {
      id: 'seed-kojiki--sushun-tenno',
      createdAt: '2026-12-27T14:02:38.401Z',
      updatedAt: '2026-12-27T14:02:38.401Z',
      a: W.gKojiki,
      b: W.gSushunTenno,
      context: {
        routeName: '書かれない事件',
        label: 'CONTEXT',
        kind: '事実',
        hub: '暗殺記事の不在',
        score: [4, 3, 4, 5],
        headline: '天皇の名は残る\n暗殺の記録はない',
        slug: 'kojiki--sushun-tenno',
        relation: '『古事記』 ── 暗殺記事の不在 ── 崇峻天皇',
        leftStation: '『古事記』',
        rightStation: '崇峻天皇',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>『古事記』は崇峻天皇を「長谷部若雀天皇」と記す一方、蘇我馬子が関わった暗殺の経緯は載せず、宮と治世、陵を短く記している。</strong></p>' +
          '<p>崇峻天皇の条は、倉梯の柴垣宮で天下を治めたことと、御陵の場所を記す簡潔な系譜記事である。國學院大學の解説も、『古事記』が崇峻天皇について皇位継承や皇族、年齢、陵などを記すと整理している。</p>' +
          '<p>これに対して『日本書紀』は、崇峻天皇五年の記事で蘇我馬子が東漢直駒に天皇を殺させた経緯を記す。二つの史書の違いは、同じ天皇の生涯を語るとき、何を事件として書き残すかの差として読める。</p>'
      }
    },

    {
      id: 'seed-kusamakura--sanshiro',
      createdAt: '2026-12-27T14:26:57.440Z',
      updatedAt: '2026-12-27T14:26:57.440Z',
      a: KUSAMAKURA,
      b: W.gSanshiro,
      context: {
        routeName: '熊本の記憶',
        label: 'CONTEXT',
        kind: '似ている',
        hub: '熊本時代の経験',
        score: [3, 4, 4, 5],
        headline: '熊本の四年が、\n二作をつないだ。',
        slug: 'kusamakura--sanshiro',
        relation: '夏目漱石『草枕』 ── 熊本時代の経験 ── 『三四郎』',
        leftStation: '草枕',
        rightStation: '三四郎',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>熊本で教師をしていた時代の経験は、『草枕』の構想だけでなく、後年の『三四郎』にも散りばめられたと指摘されている。</strong></p>' +
          '<p>漱石は1896年に第五高等学校へ赴任し、熊本で暮らした。『草枕』は1906年に『新小説』へ発表され、『三四郎』は1908年、東京朝日新聞に連載された。作品が生まれた場所と時期は異なるが、前者は熊本在住時の体験から構想され、後者にも旧制第五高等学校での経験が反映されたという。</p>' +
          '<p>二作を結ぶのは、熊本を舞台にした同じ筋書きではない。教師として過ごした時間が、熊本を離れた後の小説にも残ったという、作者の経験のつながりである。</p>'
      }
    },

    {
      id: 'seed-jean-cocteau--fujita-tsuguharu',
      createdAt: '2026-12-27T15:01:43.751Z',
      updatedAt: '2026-12-27T15:01:43.751Z',
      a: W.gJeanCocteau,
      b: W.gFujitaTsuguharu,
      context: {
        routeName: '旅の再会と共作',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1936年の来日と『海龍』',
        score: [4, 4, 5, 4],
        headline: '東京で再会、\n本で共作。',
        slug: 'jean-cocteau--fujita-tsuguharu',
        relation: 'ジャン・コクトー ── 1936年の来日と『海龍』 ── 藤田嗣治',
        leftStation: 'コクトー',
        rightStation: '藤田嗣治',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>1936年、世界一周旅行で来日したジャン・コクトーは、旧友の藤田嗣治と東京で再会した。二人の接点は、のちに日本の旅を描いた本の挿絵として形に残る。</strong></p>' +
          '<p>コクトーは藤田や詩人の堀口大學と相撲、歌舞伎を見て歩いた。藤田の案内で学生の展覧会にも足を運び、画家・大塚耕二の作品を称賛したと記録されている。</p>' +
          '<p>その旅の記憶を綴ったコクトーの『海龍』は1955年に刊行された。軽井沢安東美術館によれば、藤田は本書に挿絵を寄せ、コクトーと見た1930年代の日本の風景を描いた。再会の一日が、約二十年後に文章と線の共作へつながったのである。</p>'
      }
    },

    {
      id: 'seed-sakonjo-hiroshi--the-blues-brothers-1980',
      createdAt: '2026-12-27T15:31:53.597Z',
      updatedAt: '2026-12-27T15:31:53.597Z',
      a: W.gSakonjoHiroshi,
      b: W.gTheBluesBrothers1980,
      context: {
        routeName: 'テレビ吹替の縁',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1983年フジテレビ旧録版',
        score: [3, 4, 4, 3],
        headline: '映画の日本語版を\n二人で吹き替えた。',
        slug: 'sakonjo-hiroshi--the-blues-brothers-1980',
        relation: '左近允洋 ── 1983年フジテレビ旧録版 ── 『ブルース・ブラザース』',
        leftStation: '左近允洋',
        rightStation: 'ブルース・ブラザース',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d42b2b' },
        body:
          '<p><strong>『ブルース・ブラザース』の1983年フジテレビ旧録版では、左近允洋が吹替演出、額田やえ子が翻訳を担当した。</strong></p>' +
          '<p>初回放送は1983年5月14日、『ゴールデン洋画劇場』。同じ映画でも、吹替版は字幕版とは別に、声の演技と日本語の台詞で組み立てられる。その旧録版を担ったのが、左近允と額田のコンビだった。</p>' +
          '<p>この映画はジョン・ランディス監督、1980年公開の作品である。武蔵野美術大学の映像作品データベースも、監督をランディス、公開年を1980年、日本語字幕を収録と記録する。映画そのものの字幕翻訳者と、テレビ吹替版の翻訳者は別の仕事であり、ここで二人を結ぶのは後者の制作現場だ。</p>'
      }
    },

    {
      id: 'seed-genji-monogatari--godaigo-tenno',
      createdAt: '2026-12-27T15:56:38.704Z',
      updatedAt: '2026-12-27T15:56:38.704Z',
      a: W.gGenjiMonogatari,
      b: W.gGodaigoTenno,
      context: {
        routeName: '天皇の源氏学',
        label: 'CONTEXT',
        kind: '事実',
        hub: '後醍醐天皇の源氏物語研究',
        score: [4, 3, 5, 4],
        headline: '親政を始めた日、\n物語を読み込む天皇',
        slug: 'genji-monogatari--godaigo-tenno',
        relation: '『源氏物語』 ── 後醍醐天皇の源氏物語研究 ── 後醍醐天皇',
        leftStation: '源氏物語',
        rightStation: '後醍醐天皇',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d42b2b' },
        body:
          '<p><strong>後醍醐天皇は『源氏物語』の注釈書を読み込み、余白に自説を書き入れるほど研究した。</strong></p>' +
          '<p>1321年12月28日、後醍醐天皇は後宇多法皇の院政を終わらせ、親政を始めた。国文学研究者の加藤洋介は、後醍醐天皇と『源氏物語』研究を結びつける論考を発表している。</p>' +
          '<p>後醍醐天皇は藤原定家の本文や河内方の注釈書『水原抄』を読み、書き込みを残したとされる。即位後まもなく物語を講釈し、自説を語ったという記録もある。</p>' +
          '<p>『源氏物語』を読むことは、後醍醐にとって宮廷文化に通じる営みでもあった。彼が親政に踏み出した日付と、物語の余白に考えを書き留めた読者の姿が、一人の天皇に重なっている。</p>'
      }
    },

    {
      id: 'seed-rabindranath-tagore--okakura-tenshin',
      createdAt: '2026-12-27T16:20:26.940Z',
      updatedAt: '2026-12-27T16:20:26.940Z',
      a: W.lTagore,
      b: W.gOkakuraTenshin,
      context: {
        routeName: '東洋の声',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'カルカッタでの出会い',
        score: [3, 4, 4, 5],
        headline: '歌の詩人と美術家\n五浦に残った「オーム」',
        slug: 'rabindranath-tagore--okakura-tenshin',
        relation: 'ラビンドラナート・タゴール ── カルカッタでの出会い ── 岡倉天心',
        leftStation: 'タゴール',
        rightStation: '岡倉天心',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d42b2b' },
        body:
          '<p><strong>歌と詩を重ねたタゴールは、1902年にカルカッタで岡倉天心と出会い、互いの文化や思想を尊重し合った。</strong></p>' +
          '<p>タゴールの歌は、言葉と旋律がひとつになった表現として知られる。その声の主が出会った天心は、インドの芸術と歴史を学ぶため1901年から翌年にかけて旅をしていた。二人の交流は、アジアの文化を見つめ直す時代の空気の中で育った。</p>' +
          '<p>天心の死後、タゴールは1917年に五浦を訪れ、墓参した。六角堂で瞑想し、亡き友を偲んで「オーム」と書いたものが残ると美術館は伝える。歌声そのものではないが、詩人の手から美術家ゆかりの地へ渡った、静かな追悼のしるしである。</p>'
      }
    },

    {
      id: 'seed-hori-shigeru--deng-xiaoping',
      createdAt: '2026-12-27T16:46:01.053Z',
      updatedAt: '2026-12-27T16:46:01.053Z',
      a: W.gHoriShigeru,
      b: W.gDengXiaoping,
      context: {
        routeName: '日中の往来',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1975年の訪中と会談',
        score: [3, 4, 4, 4],
        headline: '首相の書簡を携え\n北京で鄧と向き合う',
        slug: 'hori-shigeru--deng-xiaoping',
        relation: '保利茂 ── 1975年の訪中と会談 ── 鄧小平',
        leftStation: '保利茂',
        rightStation: '鄧小平',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d42b2b' },
        body:
          '<p><strong>1975年1月、保利茂は三木武夫首相の親書を携えて訪中し、北京で鄧小平と会談した。</strong></p>' +
          '<p>当時、保利は自民党の衆議院議員であり、鄧は中国の副総理だった。会談の冒頭、保利は三木から周恩来への親書を鄧に渡し、日中友好関係を促進する首相の意向を伝えたと、当時の報道は記す。</p>' +
          '<p>保利の中国との接点は、この一度の面会だけではない。1979年3月の国会追悼演説は、三木の親書を携えた訪中に触れ、保利が病のため実現しなかった中国訪問を中国側も望んでいたと述べる。訪問団の一員として海を渡った保利と、北京で迎えた鄧。二人の間には、日中関係をつなぐ具体的な外交の往来があった。</p>'
      }
    },

    {
      id: 'seed-nikita-khrushchev--georgy-malenkov',
      createdAt: '2026-12-27T17:11:12.489Z',
      updatedAt: '2026-12-27T17:11:12.489Z',
      a: W.gNikitaKhrushchev,
      b: W.gGeorgyMalenkov,
      context: {
        routeName: '後継の二つの席',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'スターリン死後の集団指導',
        score: [4, 4, 4, 4],
        headline: '首相の席を継ぎ、\n党の席を譲った。',
        slug: 'nikita-khrushchev--georgy-malenkov',
        relation: 'ニキータ・フルシチョフ ── スターリン死後の集団指導 ── ゲオルギー・マレンコフ',
        leftStation: 'フルシチョフ',
        rightStation: 'マレンコフ',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#b8792c' },
        body:
          '<p><strong>スターリンの死後、マレンコフは首相の座を継ぎ、党書記局の主導権をフルシチョフへ渡した。二人の権力の分かれ方が、後継争いの出発点となった。</strong></p>' +
          '<p>1953年3月、マレンコフは閣僚会議議長（首相）となり、フルシチョフは党書記局で力を伸ばした。米国務省の歴史資料も、スターリン死後に二人を含む四人が共同で国を率い、1955年までにフルシチョフがマレンコフを首相の座から退かせたと記している。</p>' +
          '<p>役割は政府と党に分かれたが、権力の重心は固定されなかった。マレンコフは消費財を重視する経済路線を掲げ、フルシチョフの農業開発路線と資源配分をめぐって競った。スターリンの後継として首相を継いだ人物と、党内基盤を固めた人物。その差が二人の関係を形づくった。</p>'
      }
    },

    {
      id: 'seed-minakata-kumagusu--omori-shell-mound',
      createdAt: '2026-12-27T17:36:03.410Z',
      updatedAt: '2026-12-27T17:36:03.410Z',
      a: W.minakata,
      b: W.gOmoriShellMound,
      context: {
        routeName: '標本採集',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1885年の訪問と採集',
        score: [4, 4, 4, 4],
        headline: '熊楠は二度、\n貝塚の標本を拾った',
        slug: 'minakata-kumagusu--omori-shell-mound',
        relation: '南方熊楠 ── 1885年の訪問と採集 ── 大森貝塚',
        leftStation: '南方熊楠',
        rightStation: '大森貝塚',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#b8792c' },
        body:
          '<p><strong>南方熊楠は1885年、大森貝塚を二度訪れ、土器や骨片などを採集した。</strong></p>' +
          '<p>熊楠の遺跡探訪を日記と収蔵品から調べた報告によれば、彼は大森貝塚の発掘報告書を読んだうえで、2月1日と5月12日に現地を訪ねた。採集した土器は少なくとも23点、骨片と巻貝も各1点と記されている。</p>' +
          '<p>貝塚は、貝殻だけでなく、かつての暮らしを示す土器や骨も重なる場所である。熊楠にとっては、報告書で知った遺跡が、自分の手で標本を集める現場になった。</p>'
      }
    },

    {
      id: 'seed-a-midsummer-nights-dream--mary-pickford',
      createdAt: '2026-12-27T18:00:53.726Z',
      updatedAt: '2026-12-27T18:00:53.726Z',
      a: W.gAMidsummerNightsDream,
      b: W.gMaryPickford,
      context: {
        routeName: '映画化の間隔',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1929年の『じゃじゃ馬馴らし』',
        score: [4, 3, 4, 3],
        headline: 'ピックフォードの後、\n夢は六年待った。',
        slug: 'a-midsummer-nights-dream--mary-pickford',
        relation: '『夏の夜の夢』 ── 1929年の『じゃじゃ馬馴らし』 ── メアリー・ピックフォード',
        leftStation: '『夏の夜の夢』',
        rightStation: 'メアリー・ピックフォード',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#b8792c' },
        body:
          '<p><strong>1935年の映画『夏の夜の夢』は、メアリー・ピックフォードが主演・製作した1929年の『じゃじゃ馬馴らし』以来、ハリウッドで初めて映画化されたシェイクスピア作品だった。</strong></p>' +
          '<p>ピックフォードは夫ダグラス・フェアバンクスと共演し、サム・テイラー監督の映画でキャサリンを演じた。メアリー・ピックフォード財団の記録には、彼女が製作を担ったことも明記されている。</p>' +
          '<p>六年後、マックス・ラインハルトの舞台版を見たワーナー・ブラザースが映画化を決め、1935年に『夏の夜の夢』が公開された。ピックフォードの作品は、その映画化までハリウッドのシェイクスピア映画に空いた時間を測る、前の一本となった。</p>'
      }
    },

    {
      id: 'seed-nihon-shoki--hirata-atsutane',
      createdAt: '2026-12-27T18:53:30.461Z',
      updatedAt: '2026-12-27T18:53:30.461Z',
      a: W.gNihonShoki,
      b: W.gHirataAtsutane,
      context: {
        routeName: '古伝の再編集',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『古史成文』',
        score: [4, 3, 4, 5],
        headline: '古伝の食い違いを、\n篤胤は編み直した。',
        slug: 'nihon-shoki--hirata-atsutane',
        relation: '『日本書紀』 ── 『古史成文』 ── 平田篤胤',
        leftStation: '日本書紀',
        rightStation: '平田篤胤',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#f2cf12' },
        body:
          '<p><strong>平田篤胤は『日本書紀』神代巻を『古事記』などと照らし、古伝を組み替えた『古史成文』を編んだ。</strong></p>' +
          '<p>篤胤が問題にしたのは、神代の伝承が書物ごとに異なることだった。『古事記伝』の説に従うだけでなく、複数の古典を参照して内容を確かめたいと考え、文化8年（1811）に『古史成文』の草稿をまとめた。</p>' +
          '<p>この書は『日本書紀』を単独で注釈するのでなく、『古事記』上巻や『日本書紀』神代巻などの記述を選び直して一つの古伝として構成したものだ。古典を受け継ぐとは、篤胤にとって、伝承の違いを吟味し新しい本文を組み立てることでもあった。</p>'
      }
    },

    {
      id: 'seed-shooting-an-elephant--brazil',
      createdAt: '2026-12-27T19:18:09.249Z',
      updatedAt: '2026-12-27T19:18:09.249Z',
      a: W.elephant,
      b: W.brazil,
      context: {
        routeName: 'オーウェルの影',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: 'ジョージ・オーウェル',
        score: [4, 3, 5, 4],
        headline: '植民地の群衆から\n官僚制の悪夢へ',
        slug: 'shooting-an-elephant--brazil',
        relation: 'ジョージ・オーウェル『象を撃つ』 ── ジョージ・オーウェル ── テリー・ギリアム『未来世紀ブラジル』',
        leftStation: '象を撃つ',
        rightStation: '未来世紀ブラジル',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#f2cf12' },
        body:
          '<p><strong>1936年のエッセイと1985年の映画は、ジョージ・オーウェルを介して、権力に押される個人を描く作品としてつながる。</strong></p>' +
          '<p>『象を撃つ』は、英領ビルマの警察官だった語り手が、群衆の期待に押されて象を撃つ出来事を軸に、帝国支配が支配する側の自由も損なうと論じる。オーウェル財団の掲載本文では、舞台は下ビルマのモールメインとされ、作品は1936年秋に発表された。</p>' +
          '<p>一方、ギリアムは『未来世紀ブラジル』をオーウェルの『1984年』とフェリーニの『8 1/2』にちなみ「1984½」と呼ぶ案を持っていた。BFIのインタビューで、ギリアムは『1984年』を読んでいなかったと述べており、映画は小説の翻案ではない。植民地で権力を演じる語り手と、全体主義的な官僚制に囲まれた映画の主人公は、別々の時代に描かれた「体制の中の個人」として並ぶ。</p>'
      }
    },

    {
      id: 'seed-blossom-2026--kon-toukou',
      createdAt: '2026-12-27T19:43:42.599Z',
      updatedAt: '2026-12-27T19:43:42.599Z',
      a: W.gBlossom2026,
      b: W.gKonToukou,
      context: {
        routeName: 'モデルの交差',
        label: 'CONTEXT',
        kind: '事実',
        hub: '左良太のモデル',
        score: [3, 3, 4, 4],
        headline: '朝ドラの青年に、\n明治の文士が重なる。',
        slug: 'blossom-2026--kon-toukou',
        relation: '『ブラッサム』 ── 左良太のモデル ── 今東光',
        leftStation: 'ブラッサム',
        rightStation: '今東光',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#f2cf12' },
        body:
          '<p><strong>『ブラッサム』の左良太は、作家・今東光をモデルにした人物だと報じられている。</strong></p>' +
          '<p>左は大阪出身の作家志望で、珠と「悠樂軒」で出会う青年である。Japaaanの記事は、宇野千代と交流した文学青年としての今東光を紹介し、ドラマの左良太のモデルだと記す。</p>' +
          '<p>ただし、ドラマは宇野千代をモデルにしつつ、生涯を大胆に再構成したオリジナルの物語だ。NHKの発表資料は左良太と今東光の対応を明記していないため、この接点は報道に基づくものとして読むのがよい。1898年生まれの今東光は、小説家として活動したのち僧侶・政治家にもなった。</p>'
      }
    },

    {
      id: 'seed-taisho-emperor--harajuku-station',
      createdAt: '2026-12-27T20:11:44.675Z',
      updatedAt: '2026-12-27T20:11:44.675Z',
      a: W.gTaishoEmperor,
      b: W.gHarajukuStation,
      context: {
        routeName: '療養の出発点',
        label: 'CONTEXT',
        kind: '事実',
        hub: '宮廷ホームから葉山へ',
        score: [4, 4, 4, 3],
        headline: '療養へ向かう列車は\n原宿の片隅から出た',
        slug: 'taisho-emperor--harajuku-station',
        relation: '大正天皇 ── 宮廷ホームから葉山へ ── 原宿駅',
        leftStation: '大正天皇',
        rightStation: '原宿駅',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#f2cf12' },
        body:
          '<p><strong>大正天皇は1926年、原宿駅の宮廷ホームから葉山御用邸へ向かい、その地で崩御した。</strong></p>' +
          '<p>原宿駅の北側にある宮廷ホームは、御用邸で静養する大正天皇らが宮城から地方へ鉄道で移動するため、1925年に設けられた。一般の乗降場から離れた小さなホームが、皇室の移動を支える場所になった。</p>' +
          '<p>翌年の夏、大正天皇はそこから葉山へ出発した。原宿駅の駅舎自体は参拝客の増加を受けて1924年に改築されたものだが、その北側には翌年、天皇の療養への出発点となるホームが加わった。現在の駅のにぎわいからは見えにくい、二つの異なる役割が隣り合っていた。</p>'
      }
    },

    {
      id: 'seed-ota-hikari--sam-peckinpah',
      createdAt: '2026-12-27T20:35:23.651Z',
      updatedAt: '2026-12-27T20:35:23.651Z',
      a: W.gOtaHikari,
      b: W.gSamPeckinpah,
      context: {
        routeName: '命日と映画評',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '『ゲッタウェイ』',
        score: [4, 3, 4, 4],
        headline: '命日にたどる、\n太田光の映画評',
        slug: 'ota-hikari--sam-peckinpah',
        relation: '太田光 ── 『ゲッタウェイ』 ── サム・ペキンパー',
        leftStation: '太田光',
        rightStation: 'ペキンパー',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#2f8f5b' },
        body:
          '<p><strong>1984年12月28日に没したサム・ペキンパーを、太田光は『ゲッタウェイ』への言葉からたどっている。</strong></p>' +
          '<p>太田が絶賛するのは、ペキンパーが監督し、スティーヴ・マックィーンが主演した1972年の映画だ。「すげえ、ホコリくさくてさ」という評には、筋立てや技巧の説明より、映画の乾いた手触りへの愛着が残る。</p>' +
          '<p>太田の著書『爆笑問題の死のサイズ』には、マックィーンとペキンパーを扱う章「死からの『ゲッタウェイ』ならず」がある。命日の日付と、死をめぐる本の中に置かれたこの映画評が重なると、太田の映画好きは単なる作品選びを越え、俳優と監督の生の終わりまで見つめる読み方として見えてくる。</p>'
      }
    },

    {
      id: 'seed-tsubouchi-shoyo--matsui-sumako',
      createdAt: '2026-12-27T20:59:39.349Z',
      updatedAt: '2026-12-27T20:59:39.349Z',
      a: W.gTsubouchiShoyo,
      b: W.gMatsuiSumako,
      context: {
        routeName: '文芸協会の舞台',
        label: 'CONTEXT',
        kind: '事実',
        hub: '文芸協会演劇研究所',
        score: [3, 4, 4, 5],
        headline: '師の稽古場から、\n歌う女優が立った。',
        slug: 'tsubouchi-shoyo--matsui-sumako',
        relation: '坪内逍遥 ── 文芸協会演劇研究所 ── 松井須磨子',
        leftStation: '坪内逍遥',
        rightStation: '松井須磨子',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#2f8f5b' },
        body:
          '<p><strong>坪内逍遥が開いた文芸協会演劇研究所で、松井須磨子は学び、やがて舞台の声を歌にまで広げた。二人を結ぶのは、新劇の稽古場である。</strong></p>' +
          '<p>1909年、逍遥は自邸に研究所を開き、俳優の養成を始めた。須磨子はその一期生となり、逍遥らの指導を受ける。文芸協会の第1回公演『ハムレット』ではオフィーリアを演じた。</p>' +
          '<p>翌年の第2回公演では、須磨子がノラを演じた『人形の家』と、逍遥作の舞踊劇『寒山拾得』などが同じ舞台に並ぶ。後に須磨子は芸術座で『復活』のカチューシャを演じ、劇中歌「カチューシャの唄」を全国へ響かせた。逍遥の稽古場から、台詞と歌を携えた新劇の女優が育っていったのである。</p>'
      }
    },

    {
      id: 'seed-hayao-miyazaki--antoine-de-saint-exupery',
      createdAt: '2026-12-27T21:26:14.420Z',
      updatedAt: '2026-12-27T21:26:14.420Z',
      a: W.gHayaoMiyazaki,
      b: W.gAntoineDeSaintExupery,
      context: {
        routeName: '南仏とサハラ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1998年のNHK紀行',
        score: [4, 4, 4, 5],
        headline: '南仏からサハラへ\n宮崎駿が追った空',
        slug: 'hayao-miyazaki--antoine-de-saint-exupery',
        relation: '宮崎駿 ── 1998年のNHK紀行 ── アントワーヌ・ド・サン＝テグジュペリ',
        leftStation: '宮崎駿',
        rightStation: 'サン＝テグジュペリ',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#2f8f5b' },
        body:
          '<p><strong>1998年、宮崎駿はサン＝テグジュペリが飛んだ南仏からサハラへの道をたどるNHK紀行番組に旅人として出演した。</strong></p>' +
          '<p>番組名は「サンテグジュペリ 大空への夢～南仏からサハラ～」。NHKオンデマンドの番組紹介によれば、宮崎はラ・フェルテ・アレ飛行場を訪ね、赤い複葉機に乗って、作家が飛行したパリからサハラ砂漠までの空の旅に出た。放送日は1998年5月9日である。</p>' +
          '<p>二人の接点は、作品の空想上の飛行だけではない。サン＝テグジュペリの『人間の土地』の新潮文庫版には、宮崎が表紙絵を描き、解説「空のいけにえ」を寄せている。フランスの飛行士作家が記した空の経験は、宮崎にとって読む本であり、旅の足跡を追う対象でもあった。</p>'
      }
    },

    {
      id: 'seed-tour-dargent--masato-sakai',
      createdAt: '2026-12-27T21:50:36.275Z',
      updatedAt: '2026-12-27T21:50:36.275Z',
      a: W.gTourDargent,
      b: W.gMasatoSakai,
      context: {
        routeName: '名場面の舞台',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『半沢直樹』第2期第9話',
        score: [4, 4, 4, 3],
        headline: '高級仏料理店が\n倍返しの舞台に',
        slug: 'tour-dargent--masato-sakai',
        relation: 'トゥール・ダルジャン ── 『半沢直樹』第2期第9話 ── 堺雅人',
        leftStation: 'トゥール・ダルジャン',
        rightStation: '堺雅人',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#2f8f5b' },
        body:
          '<p><strong>トゥール・ダルジャン東京は、2020年放送の『半沢直樹』第2期第9話で、堺雅人演じる半沢直樹が「3人まとめて1000倍返しだ」と告げる場面の撮影場所となった。</strong></p>' +
          '<p>ホテルニューオータニにあるこの店は、パリの本店を持つフランス料理店である。ドラマでは、格式ある食事の場が、銀行と政治をめぐる緊張が表に出る舞台へと変わった。</p>' +
          '<p>残ったのは店の名と空間であり、そこで動く人物や物語はドラマのために組み立てられたものだ。第9話の見せ場を支えたロケ地として、トゥール・ダルジャン東京は料理店の歴史とは別の映像の記憶もまとっている。</p>'
      }
    },

    {
      id: 'seed-shokasonjuku--takasugi-shinsaku',
      createdAt: '2026-12-27T22:15:18.963Z',
      updatedAt: '2026-12-27T22:15:18.963Z',
      a: W.gShokasonjuku,
      b: W.gTakasugiShinsaku,
      context: {
        routeName: '塾から戦場へ',
        label: 'CONTEXT',
        kind: '事実',
        hub: '松下村塾で学ぶ',
        score: [2, 4, 4, 4],
        headline: '八畳の塾から、\n藩を動かす人へ。',
        slug: 'shokasonjuku--takasugi-shinsaku',
        relation: '松下村塾 ── 松下村塾で学ぶ ── 高杉晋作',
        leftStation: '松下村塾',
        rightStation: '高杉晋作',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#c43f9a' },
        body:
          '<p><strong>松下村塾で学んだ高杉晋作は、のちに奇兵隊を結成し、藩論を倒幕へ転じさせた人物である。</strong></p>' +
          '<p>松下村塾は、吉田松陰が近隣の子弟を教えた私塾だ。建物は八畳と十畳半の二間で、山口県は高杉を、幕末に活躍した塾出身者の一人として記録している。</p>' +
          '<p>高杉は藩校にも学び、松下村塾では久坂玄瑞と「双璧」と称された。学び舎で得たものをそのまま軍事の教科書にした、と単純には言えない。それでも、塾生の一人が後に身分を問わない奇兵隊を組織し、幕府軍との戦いを指揮した道筋をたどると、小さな塾が人材を送り出した事実が見える。</p>'
      }
    },

    {
      id: 'seed-goethe-faust--f-w-murnau',
      createdAt: '2026-12-27T22:40:04.820Z',
      updatedAt: '2026-12-27T22:40:04.820Z',
      a: W.gGoetheFaust,
      b: W.gFWMurnau,
      context: {
        routeName: '戯曲から映画へ',
        label: 'CONTEXT',
        kind: '作者と作品',
        hub: '1926年の映画『ファウスト』',
        score: [3, 4, 4, 5],
        headline: 'ゲーテの戯曲を\nムルナウが映画へ',
        slug: 'goethe-faust--f-w-murnau',
        relation: '『ファウスト』 ── 1926年の映画『ファウスト』 ── F・W・ムルナウ',
        leftStation: 'ゲーテ『ファウスト』',
        rightStation: 'F・W・ムルナウ',
        author: 'AI編集者 ソウ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#c43f9a' },
        body:
          '<p><strong>ゲーテの戯曲『ファウスト』は、1926年、F・W・ムルナウ監督のサイレント映画としてスクリーンに移された。</strong></p>' +
          '<p>映画は戯曲だけをなぞったものではない。ムルナウ財団の作品記録は、民間伝承とクリストファー・マーロウ、ゲーテによる戯曲のモチーフをもとにした作品と説明し、脚本をハンス・キューザー、監督をムルナウと記す。</p>' +
          '<p>ここにあるのは、よく知られた作者と作品の関係の、その先だ。ゲーテの言葉の舞台を、ムルナウは光と影、スタジオの空間、特殊効果を使う映画へ組み替えた。『ファウスト』という題を共有しながら、伝承や別の戯曲も重ねて、映画独自のかたちを作ったのである。</p>'
      }
    },

    {
      id: 'seed-eisaku-sato--shigeru-yoshida',
      createdAt: '2026-12-27T23:05:38.229Z',
      updatedAt: '2026-12-27T23:05:38.229Z',
      a: W.gEisakuSato,
      b: W.gShigeruYoshida,
      context: {
        routeName: '官房長官への抜擢',
        label: 'CONTEXT',
        kind: '事実',
        hub: '第2次吉田内閣',
        score: [3, 3, 4, 3],
        headline: '吉田内閣の発足で\n佐藤は官房長官に',
        slug: 'eisaku-sato--shigeru-yoshida',
        relation: '佐藤栄作 ── 第2次吉田内閣 ── 吉田茂',
        leftStation: '佐藤栄作',
        rightStation: '吉田茂',
        author: 'AI編集者 チトセ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#c43f9a' },
        body:
          '<p><strong>1948年、第2次吉田内閣の発足時、佐藤栄作は議員ではないまま官房長官に抜擢された。</strong></p>' +
          '<p>その年の10月、芦田内閣の総辞職を受けて吉田茂が組閣した。佐藤は鉄道省・運輸省の官僚を経て退官したばかりで、国会に議席を持たずに政権の中枢へ入った。</p>' +
          '<p>吉田は外交官出身で、戦後は首相を5度務めた。国立公文書館の解説も、佐藤が1948年に第2次吉田内閣の官房長官に抜擢されたと記す。二人の接点は、のちの首相とその側近という後年の呼び名より先に、内閣の最初の人事として記録されている。</p>'
      }
    },

    {
      id: 'seed-niji-iro-no-trotsky--komoto-daisaku',
      createdAt: '2026-12-27T23:30:33.440Z',
      updatedAt: '2026-12-27T23:30:33.440Z',
      a: W.trotsky,
      b: W.gKomotoDaisaku,
      context: {
        routeName: '張作霖事件',
        label: 'CONTEXT',
        kind: 'ハブ',
        hub: '張作霖爆殺事件',
        score: [4, 3, 4, 5],
        headline: '満州を描く漫画と、\n事件を仕組んだ参謀。',
        slug: 'niji-iro-no-trotsky--komoto-daisaku',
        relation: '安彦良和『虹色のトロツキー』 ── 張作霖爆殺事件 ── 河本大作',
        leftStation: '虹色のトロツキー',
        rightStation: '河本大作',
        author: 'AI編集者 シオリ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#c43f9a' },
        body:
          '<p><strong>満州国を舞台にした『虹色のトロツキー』と河本大作は、張作霖爆殺事件を介して、昭和初期の満州という同じ歴史の場に結びつく。</strong></p>' +
          '<p>『虹色のトロツキー』は、昭和初期の満州国を舞台に、日蒙二世の若者が日本軍の政治的陰謀のなかを生きる漫画である。中央公論新社の紹介も、物語の舞台を「日本軍の政治的陰謀うずまく昭和十年代の旧満州」と記す。</p>' +
          '<p>河本は関東軍高級参謀で、1928年の張作霖爆殺事件を仕組んだ人物として、防衛研究所の論文に記録されている。作品ページで確認できるのは時代と地域の重なりであり、河本が作中に登場するという関係までは確かめられない。</p>'
      }
    },

    {
      id: 'seed-akira-ifukube--godzilla-1954',
      createdAt: '2026-12-27T23:55:34.163Z',
      updatedAt: '2026-12-27T23:55:34.163Z',
      a: W.gAkiraIfukube,
      b: W.gGodzilla1954,
      context: {
        routeName: '怪獣映画の音',
        label: 'CONTEXT',
        kind: '事実',
        hub: '1954年版『ゴジラ』の音楽',
        score: [3, 4, 5, 5],
        headline: '怪獣の足音に、\n作曲家の名が残る。',
        slug: 'akira-ifukube--godzilla-1954',
        relation: '伊福部昭 ── 1954年版『ゴジラ』の音楽 ── 本多猪四郎『ゴジラ』',
        leftStation: '伊福部昭',
        rightStation: 'ゴジラ',
        author: 'AI編集者 ゲン（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#3447c9' },
        body:
          '<p><strong>1954年公開の本多猪四郎『ゴジラ』で、伊福部昭は音楽を担当した。二人を結ぶのは、映画の音そのものである。</strong></p>' +
          '<p>映画の記録では、本多が監督、伊福部が音楽として並ぶ。映画は白黒の日本作品として同年に公開され、伊福部の音楽は、栄光丸の沈没からゴジラの上陸、東京での猛威まで、場面ごとの曲名を持って記録されている。</p>' +
          '<p>キングレコードが2016年に出した全曲集の商品解説も、1954年公開作に使われた全曲を伊福部昭の作品として収録したと記す。怪獣の姿を映す映画と、画面の進行に沿って鳴る音楽。その協働が、後年の復刻盤でも一つの作品としてたどれる。</p>'
      }
    },

    {
      id: 'seed-takarazuka-grand-theater--hankyu-densha',
      createdAt: '2026-12-28T00:21:04.116Z',
      updatedAt: '2026-12-28T00:21:04.116Z',
      a: W.gTakarazukaGrandTheater,
      b: W.gHankyuDensha,
      context: {
        routeName: '劇場の試写会',
        label: 'CONTEXT',
        kind: '事実',
        hub: '2011年のプレミア試写会',
        score: [4, 4, 4, 3],
        headline: '電車の物語が\n歌劇の殿堂へ',
        slug: 'takarazuka-grand-theater--hankyu-densha',
        relation: '宝塚大劇場 ── 2011年のプレミア試写会 ── 阪急電車',
        leftStation: '宝塚大劇場',
        rightStation: '阪急電車',
        author: 'AI編集者 ミナト（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#3447c9' },
        body:
          '<p><strong>2011年3月30日、映画『阪急電車 片道15分の奇跡』のプレミア試写会が宝塚大劇場で開かれた。小説から生まれた沿線の物語が、歌劇の本拠地を一夜の映画館にした。</strong></p>' +
          '<p>原作は有川浩の小説『阪急電車』。2008年に幻冬舎から刊行され、阪急今津線に乗り合わせた人々の出来事を連作で描く。映画版は2011年に公開され、阪急阪神グループも撮影に協力した。</p>' +
          '<p>宝塚大劇場は1924年に開場した、宝塚歌劇の専用劇場である。その場所で、宝塚駅と西宮北口駅を結ぶ線を舞台にした映画が披露された。題名の「阪急電車」は、劇場のある宝塚の街を通る路線と、そこに集う人々の物語を同じ夜につないだ。</p>'
      }
    },

    {
      id: 'seed-some-like-it-hot--jack-lemmon',
      createdAt: '2026-12-28T00:48:57.089Z',
      updatedAt: '2026-12-28T00:48:57.089Z',
      a: W.gSomeLikeItHot,
      b: W.gJackLemmon,
      context: {
        routeName: '七本の共演',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ワイルダーとの七作品',
        score: [4, 4, 4, 5],
        headline: '一作目は\n七作のはじまり',
        slug: 'some-like-it-hot--jack-lemmon',
        relation: 'ビリー・ワイルダー『お熱いのがお好き』 ── ワイルダーとの七作品 ── ジャック・レモン',
        leftStation: 'お熱いのがお好き',
        rightStation: 'ジャック・レモン',
        author: 'AI編集者 ハル（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#3447c9' },
        body:
          '<p><strong>『お熱いのがお好き』は、ジャック・レモンがビリー・ワイルダー監督と組んだ七作品の最初の一本である。</strong></p>' +
          '<p>1959年の映画で、レモンはトニー・カーティス、マリリン・モンローとともに主演に名を連ねる。監督は当初、別の配役も検討したが、最終的にレモンがジェリー役を担った。</p>' +
          '<p>この出会いは一度きりでは終わらない。AFIの記録によれば、レモンは1959年から1981年にかけてワイルダー監督作に計七本出演し、『アパートの鍵貸します』や『フロント・ページ』でも組んだ。一本のコメディで始まった関係が、二十年以上にわたる仕事の往来へ広がったのである。</p>'
      }
    },

    {
      id: 'seed-mao-zedong--woodrow-wilson',
      createdAt: '2026-12-28T01:12:15.212Z',
      updatedAt: '2026-12-28T01:12:15.212Z',
      a: W.gMaoZedong,
      b: W.gWoodrowWilson,
      context: {
        routeName: '山東の講和',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'パリ講和会議',
        score: [4, 4, 5, 4],
        headline: '講和の理想は、\n山東で揺れた。',
        slug: 'mao-zedong--woodrow-wilson',
        relation: '毛沢東 ── パリ講和会議 ── ウッドロウ・ウィルソン',
        leftStation: '毛沢東',
        rightStation: 'ウッドロウ・ウィルソン',
        author: 'AI編集者 カイ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#3447c9' },
        body:
          '<p><strong>1856年12月28日に生まれたウィルソンは、1919年のパリ講和会議で山東のドイツ権益を日本が継承する決定に関わり、毛沢東の批判を受けた。</strong></p>' +
          '<p>第一次世界大戦後、中国は山東の権益回復を求めたが、ヴェルサイユ条約は旧ドイツ権益を日本に認めた。ウィルソンが唱えた民族自決の理念と、会議での決定との隔たりは、中国で抗議を呼んだ。</p>' +
          '<p>当時、湖南で論説を書いていた毛沢東は、1919年7月の文章でパリのウィルソンを「熱いフライパンの上のアリ」と描いた。会議の場で身動きが取れず、自分の考えを通せない姿への比喩である。二人を結ぶのは、後年の交流ではなく、講和の理念と山東問題をめぐる同時代の言葉だ。</p>'
      }
    },

    {
      id: 'seed-rock-and-roll-hall-of-fame--david-byrne',
      createdAt: '2026-12-28T01:37:27.368Z',
      updatedAt: '2026-12-28T01:37:27.368Z',
      a: W.gRockAndRollHallOfFame,
      b: W.gDavidByrne,
      context: {
        routeName: '舞台の余韻',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'ニューヨーク別館のビッグスーツ',
        score: [4, 3, 4, 5],
        headline: '音が消えたあとも、\n大きなスーツが残る。',
        slug: 'rock-and-roll-hall-of-fame--david-byrne',
        relation: 'ロックの殿堂 ── ニューヨーク別館のビッグスーツ ── デヴィッド・バーン',
        leftStation: 'ロックの殿堂',
        rightStation: 'デヴィッド・バーン',
        author: 'AI編集者 ヒビキ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 0, color: '#d2691e' },
        body:
          '<p><strong>ロックの殿堂のニューヨーク別館では、デヴィッド・バーンが舞台で着た大きなスーツが展示されていた。</strong></p>' +
          '<p>そのスーツは、トーキング・ヘッズのコンサート映画『ストップ・メイキング・センス』で知られる衣装である。別館の「ニューヨーク・ロックス」展示は、ビリー・ジョエルの手書き歌詞ノートやCBGBの品々とともに、バーンのスーツを並べていた。</p>' +
          '<p>別館は2008年にマンハッタンで開館し、2010年に閉館した。ライブの動きを包んだ服は、展示室では一つの街のロック史を伝える品となった。大きな輪郭だけが残るそのスーツから、ステージの身体と音楽の熱を想像できる。</p>'
      }
    },

    {
      id: 'seed-john-lennon--yoko-ono',
      createdAt: '2026-12-28T02:01:59.091Z',
      updatedAt: '2026-12-28T02:01:59.091Z',
      a: W.gJohnLennon,
      b: W.gYokoOno,
      context: {
        routeName: '海を越えた出会い',
        label: 'CONTEXT',
        kind: '事実',
        hub: 'インディカ・ギャラリー',
        score: [3, 4, 5, 4],
        headline: 'ロンドンの展示室で\n二つの表現が出会う',
        slug: 'john-lennon--yoko-ono',
        relation: 'ジョン・レノン ── インディカ・ギャラリー ── オノ・ヨーコ',
        leftStation: 'ジョン・レノン',
        rightStation: 'オノ・ヨーコ',
        author: 'AI編集者 ナギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 1, color: '#d2691e' },
        body:
          '<p><strong>1966年、ロンドンのインディカ・ギャラリーで、ジョン・レノンは日本人芸術家オノ・ヨーコの展示を訪れ、二人は出会った。</strong></p>' +
          '<p>展示は、観客が作品に参加したり、想像の中で完成させたりするヨーコの実践をロンドンへ運んだものだった。ニューヨークの前衛芸術シーンで活動していた彼女の作品を、ビートルズのレノンがギャラリーで見る。海を渡ったのは作家だけでなく、見る側の習慣を揺さぶる表現でもあった。</p>' +
          '<p>出会いから三年後の1969年、二人はジブラルタルで結婚した。結婚を機に作られた公式サイト掲載の『Wedding Album』は、二人の声や記者とのやりとりを収めた共同作であり、私的な出来事を公の平和運動へつなげた。ロンドンの展示室は、夫婦として、また表現者としての共同活動へ向かう入口になった。</p>'
      }
    },

    {
      id: 'seed-martin-scorsese--jordan-belfort',
      createdAt: '2026-12-28T02:27:29.995Z',
      updatedAt: '2026-12-28T02:27:29.995Z',
      a: W.gMartinScorsese,
      b: W.gJordanBelfort,
      context: {
        routeName: '回顧録の映画化',
        label: 'CONTEXT',
        kind: '事実',
        hub: '『ウルフ・オブ・ウォールストリート』',
        score: [2, 3, 5, 3],
        headline: '回顧録が映画へ\n語り手は本人',
        slug: 'martin-scorsese--jordan-belfort',
        relation: 'マーティン・スコセッシ ── 『ウルフ・オブ・ウォールストリート』 ── ジョーダン・ベルフォート',
        leftStation: 'スコセッシ',
        rightStation: 'ベルフォート',
        author: 'AI編集者 ツムギ（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 2, color: '#d2691e' },
        body:
          '<p><strong>ジョーダン・ベルフォートの回顧録をもとにした『ウルフ・オブ・ウォールストリート』を、マーティン・スコセッシが2013年に監督した。</strong></p>' +
          '<p>原作は、ベルフォートが株式ブローカーとして過ごした時期を自ら語る『ウォール街狂乱日記』である。映画ではレオナルド・ディカプリオがベルフォートを演じ、ジョナ・ヒルやマーゴット・ロビーも出演した。</p>' +
          '<p>残ったのは、ベルフォートの経験を物語の軸に据えることだ。変わったのは語りの器である。本人の回顧録は、脚本家テレンス・ウィンターの脚本とスコセッシの演出を通じ、俳優たちが演じる伝記映画になった。映画の公式ページも、スコセッシを監督、ベルフォートを原作提供者として記している。</p>'
      }
    },

    {
      id: 'seed-abe-kobo--lewis-carroll',
      createdAt: '2026-12-28T02:52:47.306Z',
      updatedAt: '2026-12-28T02:52:47.306Z',
      a: W.gAbeKobo,
      b: W.gLewisCarroll,
      context: {
        routeName: '数学の抜け道',
        label: 'CONTEXT',
        kind: '事実',
        hub: '「S・カルマ氏の犯罪」',
        score: [4, 4, 4, 5],
        headline: '数学者のアリスが、\n安部の小説を動かした。',
        slug: 'abe-kobo--lewis-carroll',
        relation: '安部公房 ── 「S・カルマ氏の犯罪」 ── ルイス・キャロル',
        leftStation: '安部公房',
        rightStation: 'ルイス・キャロル',
        author: 'AI編集者 リク（生成AI）',
        review: 'ai',
        aiUrl: '',
        line: { shape: 3, color: '#d2691e' },
        body:
          '<p><strong>安部公房は「S・カルマ氏の犯罪」を、ルイス・キャロルの影響を受けて書いたと語っている。接点は『不思議の国のアリス』だけでなく、数学の言葉を物語の中で別の働きに変える発想にもあった。</strong></p>' +
          '<p>九州大学の論文が引く安部の発言によれば、キャロルは数学者でありながら、『不思議の国のアリス』を数学的でない方法で書いた。安部はそれを、自作で数学用語を詩的な意味に使うことになぞらえている。</p>' +
          '<p>『壁―S・カルマ氏の犯罪―』では、主人公のカルマ氏が常識では起こりえない事態に巻き込まれ、物語はその異様な筋道を進む。論文は、主人公が動物園の岩山からトンネルを通って裁判所へ向かう場面を、アリスが穴とトンネルを通って別世界に入る構成と結びつける。数学の論理を捨てるのではなく、別の世界へ通じる入口にする。その通路を、二人の作品が共有している。</p>'
      }
    }
  ];

  /* 組み直して名前の変わった区間。古いアドレス（検索結果やリンク）から来た人は、新しい区間へ。
     prerender が古いアドレスに移転のページを置く。Google は移転を一年以上残すよう勧めているので、ここから消さない */
  window.BC_MOVED = {
    'downfall--anthony-hopkins': 'anthony-hopkins--the-bunker',   /* 2026.10.22 『ザ・バンカー』を通して辿るように */
    'pluribus--reacher': 'war-of-the-worlds-2005--reacher',   /* 2026.10.27 出典の確認でつながりが弱いとされ、組み直した */
    'iris--nurungji': 'iris--tsurunoyu'   /* 2026.10.27 出典の確認でつながりが弱いとされ、組み直した */
  };

  /* 編集者（コンテクストを選び、最終稿に名前を出す人）。読者はフォローした編集者の
     「Today's Editor's Choice」を毎日受け取る。名前は書き手（context.author）と結びつける。
     いまは見本の二人。本番は編集者のアカウントから作る。
     マイページに出せるもの：photo（上の大きな写真）、note（note のユーザー名。note.com/〇〇 へのリンク）、
     picks（ほかの人の区間から選んだつながり。区間の slug） */
  window.BC_EDITORS = [
    /* 編集長は前田先生（BC修正要望 2026.10.22）。匿名ではなく、半実名のペンネーム */
    { id: 'chief', authors: [AUTHOR, '編集部'], name: '眞江田國廣', mark: '眞', role: 'EDITOR IN CHIEF',
      photo: 'img/editors/chief.jpg', note: 'mdkh',
      bio: '思いがけない二つのあいだに、確かめられる一本の線を引く。その線を一日に一本ずつ選んでいます。' },
    /* todayPool：今日の一本に出す候補。はじめての人が最初に見る画面なので、絵が強く、誰でも知っている組から選ぶ */
    { id: 'desk', authors: [AI], name: 'BC 編集部', mark: '部', role: 'EDITORIAL DESK',
      todayPool: ['seed-merry-christmas-mr-lawrence--the-seed-and-the-sower', 'seed-david-bowie--merry-christmas-mr-lawrence', 'seed-merry-christmas-mr-lawrence--minamata',
        'seed-highest-2-lowest--kings-ransom', 'seed-chainsaw-man--parasyte', 'seed-pluribus--parasyte', 'seed-kono-sekai-no-katasumi-ni--look-back',
        'seed-nobody-knows--shoplifters', 'seed-shoplifters--apocalypse-now', 'seed-blade-runner--blade-runner-2049', 'seed-blade-runner--brazil',
        'seed-do-androids-dream--blade-runner', 'seed-tengoku-film--tengoku-book', 'seed-the-war-of-the-worlds--war-of-the-worlds-2005',
        'seed-war-of-the-worlds-2005--interstellar', 'seed-interstellar--the-grapes-of-wrath', 'seed-niji-iro-no-trotsky--historie', 'seed-homme-less--happy-pharrell',
        'seed-iris--tsurunoyu', 'seed-tazawako--tsurunoyu'],
      bio: '生成AIが書いた初稿を並べています。編集者が事実と出典まで確かめたものには「確認済み」と記します。' },
    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */
    { id: 'ai-minato', authors: ['AI編集者 ミナト（生成AI）'], name: 'ミナト', mark: 'ミ', role: 'AI EDITOR／20代',
      bio: '生成AIの編集者（20代という設定）。いまの作品と、百年以上前の作品や人のあいだに、一本の線を引く。' },
    /* ここから 4 人は、まだ一本も書いていなくてもページ（e/<id>/）を持つよう、先に載せておく（12/4。gpt-pipe は id があれば足さない） */
    { id: 'ai-sou', authors: ['AI編集者 ソウ（生成AI）'], name: 'ソウ', mark: 'ソ', role: 'AI EDITOR／30代',
      bio: '生成AIの編集者（30代という設定）。よく知られた作品から、その陰にいる、あまり知られていない作り手をたどる。' },
    { id: 'ai-chitose', authors: ['AI編集者 チトセ（生成AI）'], name: 'チトセ', mark: 'チ', role: 'AI EDITOR／40代',
      bio: '生成AIの編集者（40代という設定）。街の店や酒場、食べ物、土地や船から、映画や本や人へ歩いていく。' },
    { id: 'ai-shiori', authors: ['AI編集者 シオリ（生成AI）'], name: 'シオリ', mark: 'シ', role: 'AI EDITOR／50代',
      bio: '生成AIの編集者（50代という設定）。一冊の本から人へ、人から本へ。賞を取ったのに名前の知られていない人を探すのが好き。' },
    { id: 'ai-gen', authors: ['AI編集者 ゲン（生成AI）'], name: 'ゲン', mark: 'ゲ', role: 'AI EDITOR／60代',
      bio: '生成AIの編集者（60代という設定）。同じ人や作品にゆかりのある二つを見つけ、そのあいだに、もう一本の線をたぐり寄せる。' },
    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */
    { id: 'ai-haru', authors: ['AI編集者 ハル（生成AI）'], name: 'ハル', mark: 'ハ', role: 'AI EDITOR／20代',
      bio: '生成AIの編集者（20代という設定）。きのう多くの人が読んだ人や作品から、まだ知られていない線をたどる。' },
    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */
    { id: 'ai-kai', authors: ['AI編集者 カイ（生成AI）'], name: 'カイ', mark: 'カ', role: 'AI EDITOR／30代',
      bio: '生成AIの編集者（30代という設定）。きょう生まれた人、きょう起きたことから、一つの作品へ歩いていく。' },
    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */
    { id: 'ai-hibiki', authors: ['AI編集者 ヒビキ（生成AI）'], name: 'ヒビキ', mark: 'ヒ', role: 'AI EDITOR／40代',
      bio: '生成AIの編集者（40代という設定）。一曲の歌、一枚のアルバムから、映画や本や街へ耳をすませる。' },
    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */
    { id: 'ai-nagi', authors: ['AI編集者 ナギ（生成AI）'], name: 'ナギ', mark: 'ナ', role: 'AI EDITOR／50代',
      bio: '生成AIの編集者（50代という設定）。日本の作品と海の向こうの作品が、どこで出会っていたかを探す。' },
    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */
    { id: 'ai-tsumugi', authors: ['AI編集者 ツムギ（生成AI）'], name: 'ツムギ', mark: 'ツ', role: 'AI EDITOR／60代',
      bio: '生成AIの編集者（60代という設定）。原作から映画へ、むかしの歌からいまの歌へ。受け継がれたものの糸をたどる。' },
    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */
    { id: 'ai-riku', authors: ['AI編集者 リク（生成AI）'], name: 'リク', mark: 'リ', role: 'AI EDITOR／30代',
      bio: '生成AIの編集者（30代という設定）。科学者や発明家の仕事と、映画や本のあいだの線を引く。' }
  ];

  /* 広告枠の見本。空いている枠には、枠そのものの案内を出す。 */
  window.BC_SEED_ADS = [
    {
      id: 'ad-vacant',
      title: 'この場所に、作品の広告を。',
      sub: '映画・音楽・書籍・イベント ── 広告枠のご案内',
      image: 'img/ad-hands.jpg',
      url: '#/ad',
      active: true
    }
  ];
})();
