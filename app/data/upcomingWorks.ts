import type { UpcomingWork } from "../lib/types";

/**
 * GitHub Actionsが自動更新するUPCOMINGデータです。
 * 新しい取得元・公開日・制作状況は既存作品へ統合し、内容が変わった場合だけコミットします。
 * 公開済み・キャンセル済み作品と、180日を過ぎた未確認発表は自動的に整理します。
 */
export const manualUpcomingWorks: UpcomingWork[] = [
  {
    "key": "tmdb-movie-1846158",
    "kind": "announcement",
    "mediaType": "movie",
    "title": "Carry On",
    "originalTitle": "Carry On",
    "character": "The Mage",
    "overview": "デイヴィッド・テナントはThe Mage役で出演します。制作予定として掲載されています。公開・放送予定は2028年11月17日です。",
    "releaseDate": "2028-11-17",
    "status": "planned",
    "source": "TMDB",
    "sourceUrl": "https://www.themoviedb.org/movie/1846158",
    "confirmed": false,
    "sources": [
      {
        "name": "TMDB",
        "url": "https://www.themoviedb.org/movie/1846158"
      }
    ],
    "reviewReason": "TMDBの1取得元のみで、公式発表または別の独立した取得元による裏付けを確認できていないため。",
    "updatedAt": "2026-11-26",
    "lastCheckedAt": "2026-11-26"
  },
  {
    "key": "tmdb-movie-1377495",
    "kind": "announcement",
    "mediaType": "movie",
    "title": "The Amazing Maurice: The Waters of Life",
    "originalTitle": "The Amazing Maurice: The Waters of Life",
    "character": "Dangerous Beans (voice)",
    "overview": "海賊、吸血鬼、狼男、セイレーンたちが登場するこの物語で、マリシア、キース、そしてクラン・ラッツの一行に、アドミラル・カッツという名の毛のない猫が加わり、伝説の「生命の水」を探す危険な旅へと旅立つ。",
    "status": "filming",
    "source": "TMDB",
    "sourceUrl": "https://www.themoviedb.org/movie/1377495",
    "confirmed": false,
    "sources": [
      {
        "name": "TMDB",
        "url": "https://www.themoviedb.org/movie/1377495"
      }
    ],
    "reviewReason": "TMDBの1取得元のみで、公式発表または別の独立した取得元による裏付けを確認できていないため。",
    "updatedAt": "2026-07-24",
    "lastCheckedAt": "2026-07-24"
  },
  {
    "key": "tmdb-movie-1736676",
    "kind": "work",
    "mediaType": "movie",
    "title": "The Joy of Sex",
    "originalTitle": "The Joy of Sex",
    "character": "",
    "overview": "軟体動物の生涯にわたる研究を専門とする英国の科学教授、アレックス・コンフォートは、自分が「戦争に対する解毒剤」を執筆しているのだと考えていた。彼と妻のルース、そしてルースの親友ジェーン――1970年代のロンドン北部、静かな郊外で暮らす型破りな3人組――は、社会の規範に挑み、その共同生活を10年間続けた。 その実験室こそが、マニュアルに記されたレシピや、毛深いヒッピーたちがセックスをしている様子を描いた、一目でそれとわかる手描きのスケッチが生まれた場所だった。この本は官能的であり、ユーモラスであり、かつ健全なもので、一般の人々のためのセックスと愛を再定義し、彼らに初めてセックスを楽しむことを許した。",
    "status": "filming",
    "source": "Deadline",
    "sourceUrl": "https://deadline.com/2026/07/sharon-maguire-directs-colin-firth-julianne-moore-joy-of-sex-1237001551/",
    "confirmed": true,
    "sources": [
      {
        "name": "Deadline",
        "url": "https://deadline.com/2026/07/sharon-maguire-directs-colin-firth-julianne-moore-joy-of-sex-1237001551/"
      },
      {
        "name": "TMDB",
        "url": "https://www.themoviedb.org/movie/1736676",
        "summary": "TMDBでは、「The Joy of Sex」が制作中・撮影中の作品として掲載されています。デイヴィッド・テナントの出演情報あり、公開・放送日は未定です。"
      },
      {
        "name": "ScreenRant Movie News",
        "url": "https://screenrant.com/joy-of-sex-movie-adaptation-colin-firth-david-tennant-casting/",
        "publishedDate": "2026-07-23",
        "summary": "ScreenRantでは、『The Joy of Sex』の映画化とデイヴィッド・テナントを含むキャスト情報が紹介されています。"
      }
    ],
    "updatedAt": "2026-07-24",
    "lastCheckedAt": "2026-07-24"
  },
  {
    "key": "official-neverending-pillow-fort",
    "kind": "work",
    "mediaType": "movie",
    "title": "ネバーエンディング・ピロー・フォート（仮題）",
    "originalTitle": "The Neverending Pillow Fort",
    "overview": "子どもたちの想像力から生まれた世界を描く長編アニメーション映画。デイヴィッド・テナントは声の出演者として参加します。",
    "status": "planned",
    "source": "Deadline",
    "sourceUrl": "https://deadline.com/2026/04/david-tennant-guy-pearce-to-star-the-neverending-pillow-fort-1236877211/",
    "confirmed": true,
    "sources": [
      {
        "name": "Deadline",
        "url": "https://deadline.com/2026/04/david-tennant-guy-pearce-to-star-the-neverending-pillow-fort-1236877211/"
      },
      {
        "name": "TMDB",
        "url": "https://www.themoviedb.org/movie/1685578",
        "summary": "TMDBでは、「ネバーエンディング・ピロー・フォート（仮題）」が制作予定として掲載されています。デイヴィッド・テナントの出演情報あり、公開・放送日は未定です。"
      }
    ],
    "updatedAt": "2026-07-17",
    "lastCheckedAt": "2026-07-17"
  },
  {
    "key": "tmdb-movie-850538",
    "kind": "announcement",
    "mediaType": "movie",
    "title": "The Wind in the Willows",
    "originalTitle": "The Wind in the Willows",
    "character": "Basil",
    "overview": "無謀運転の罪で投獄された、やんちゃなトード氏は、愛するトード・ホールが狡猾なイタチたちに脅かされることになり、刑務所から脱走せざるを得なくなった。イタチたちは、トード氏自身が彼らに売却したその牧草地に、ドッグフード工場を建設しようとしているのだ。",
    "status": "planned",
    "source": "TMDB",
    "sourceUrl": "https://www.themoviedb.org/movie/850538",
    "confirmed": false,
    "sources": [
      {
        "name": "TMDB",
        "url": "https://www.themoviedb.org/movie/850538"
      }
    ],
    "reviewReason": "TMDBの1取得元のみで、公式発表または別の独立した取得元による裏付けを確認できていないため。",
    "updatedAt": "2026-07-24",
    "lastCheckedAt": "2026-07-24"
  },
  {
    "key": "youtube-blsz1t",
    "kind": "announcement",
    "mediaType": "other",
    "title": "&#39;Rivals&#39; actors on stage #NationalTheatreatHome",
    "overview": "ドラマ『ライバルズ』のキャストたちが、名だたる演劇作品の役柄で舞台に登場しました。デヴィッド・テナントからエイダン・ターナーまで、ナショナル・シアターの…",
    "publishedDate": "2026-11-11",
    "status": "unknown",
    "source": "YouTube · National Theatre",
    "sourceUrl": "https://www.youtube.com/watch?v=Tn5WW3nsriE",
    "confirmed": false,
    "sources": [
      {
        "name": "YouTube · National Theatre",
        "url": "https://www.youtube.com/watch?v=Tn5WW3nsriE",
        "publishedDate": "2026-11-11"
      }
    ],
    "reviewReason": "作品名を特定できる公式情報がまだ確認できていないため。",
    "updatedAt": "2026-11-12",
    "lastCheckedAt": "2026-11-12"
  },
  {
    "key": "rss-ew4kfg",
    "kind": "announcement",
    "mediaType": "other",
    "title": "『四季』",
    "originalTitle": "&#8216;The Four Seasons&#8217;",
    "overview": "【独占】『ザ・フォー・シーズンズ』のラストに登場したデヴィッド・テナントのカメオ出演 シーズン2のフィナーレでのデヴィッド・テナントのカメオ出演は、アン（ケリー・ケニー＝シルバー）がシーズン序盤に思い描いていた架空の彼氏への単なるユーモラスなオマージュにとどまらず――それ以上の意味を持っていた。 あのクリフハンガーの後、テナントのシーズン3への復帰が予想されていたが、『Deadline』が明らかにしたところによると、[……]",
    "publishedDate": "2026-11-24",
    "status": "unknown",
    "source": "Deadline",
    "sourceUrl": "https://deadline.com/2026/11/david-tennant-the-four-seasons-series-regular-gianpiero-s3-1237232014/",
    "confirmed": false,
    "sources": [
      {
        "name": "Deadline",
        "url": "https://deadline.com/2026/11/david-tennant-the-four-seasons-series-regular-gianpiero-s3-1237232014/",
        "publishedDate": "2026-11-24"
      }
    ],
    "reviewReason": "出演情報と、制作中・公開予定であることを同時に確認できる根拠が不足しているため。",
    "updatedAt": "2026-11-24",
    "lastCheckedAt": "2026-11-24"
  },
  {
    "key": "scraped-article-wfxago",
    "kind": "work",
    "mediaType": "other",
    "title": "『ドクター・フー』の今後に関する最新情報",
    "originalTitle": "An Update on the Future of Doctor Who",
    "overview": "本日、『ドクター・フー』の今後の展開に関する最新情報をお知らせいたします。",
    "status": "filming",
    "source": "Doctor Who Official",
    "sourceUrl": "https://www.doctorwho.tv/news-and-features/an-update-on-the-future-of-doctor-who",
    "confirmed": true,
    "sources": [
      {
        "name": "Doctor Who Official",
        "url": "https://www.doctorwho.tv/news-and-features/an-update-on-the-future-of-doctor-who"
      }
    ],
    "updatedAt": "2026-08-20",
    "lastCheckedAt": "2026-08-20"
  },
  {
    "key": "youtube-bjwxud",
    "kind": "announcement",
    "mediaType": "other",
    "title": "David Tennant&#39;s Hilarious False Teeth Had Everyone Talking on Only Murders in the Building | BAFTA",
    "overview": "スティーブ・マーティンとマーティン・ショートが、ロンドンでの『オンリー・マーダーズ・イン・ザ・ビルディング』の撮影について語る。二人は、その時間をどれほど楽しんだかを語っている……",
    "publishedDate": "2026-12-09",
    "status": "unknown",
    "source": "YouTube · BAFTA",
    "sourceUrl": "https://www.youtube.com/watch?v=64wDZepCVsQ",
    "confirmed": false,
    "lastCheckedAt": "2026-12-09",
    "sources": [
      {
        "name": "YouTube · BAFTA",
        "url": "https://www.youtube.com/watch?v=64wDZepCVsQ",
        "publishedDate": "2026-12-09"
      }
    ],
    "reviewReason": "作品名を特定できる公式情報がまだ確認できていないため。",
    "updatedAt": "2026-12-09"
  },
  {
    "key": "youtube-w1ufru",
    "kind": "announcement",
    "mediaType": "other",
    "title": "David Tennant talks about his character in Time S3",
    "overview": "俳優のデヴィッド・テナントが、新シリーズ『タイム』に登場する自身の演じるキャラクター「ボビー・ベイリー」について語っています。#TimeBBC #DavidTennant #Drama A ...",
    "publishedDate": "2026-10-22",
    "status": "unknown",
    "source": "YouTube · BBC",
    "sourceUrl": "https://www.youtube.com/watch?v=5zjfsaHnrxU",
    "confirmed": false,
    "sources": [
      {
        "name": "YouTube · BBC",
        "url": "https://www.youtube.com/watch?v=5zjfsaHnrxU",
        "publishedDate": "2026-10-22"
      }
    ],
    "reviewReason": "作品名を特定できる公式情報がまだ確認できていないため。",
    "updatedAt": "2026-10-23",
    "lastCheckedAt": "2026-10-23"
  },
  {
    "key": "youtube-ovtcus",
    "kind": "announcement",
    "mediaType": "other",
    "title": "David Tennant talks about the young cast of Time S3 - BBC",
    "overview": "「みんなとても熱心で、生き生きとしている。」 #TimeBBC #DavidTennant #Drama ある悲劇が少年院を揺るがす……",
    "publishedDate": "2026-11-04",
    "status": "unknown",
    "source": "YouTube · BBC",
    "sourceUrl": "https://www.youtube.com/watch?v=fdIikWooTOY",
    "confirmed": false,
    "sources": [
      {
        "name": "YouTube · BBC",
        "url": "https://www.youtube.com/watch?v=fdIikWooTOY",
        "publishedDate": "2026-11-04"
      }
    ],
    "reviewReason": "作品名を特定できる公式情報がまだ確認できていないため。",
    "updatedAt": "2026-11-05",
    "lastCheckedAt": "2026-11-05"
  },
  {
    "key": "official-tenth-doctor-adventures-2027",
    "kind": "work",
    "mediaType": "other",
    "title": "ドクター・フー：10代目ドクター・アドベンチャーズ",
    "originalTitle": "Doctor Who: The Tenth Doctor Adventures",
    "character": "10代目ドクター（The Tenth Doctor）",
    "overview": "デイヴィッド・テナントが10代目ドクター役に復帰する、全15話のフルキャスト・オーディオドラマです。最初の12話は2027年夏から隔月で発売予定です。",
    "releaseDate": "2027",
    "status": "scheduled",
    "source": "Doctor Who公式",
    "sourceUrl": "https://www.doctorwho.tv/news-and-features/the-tenth-doctor-returns-in-a-new-series-of-audio-adventures",
    "confirmed": true,
    "sources": [
      {
        "name": "Doctor Who公式",
        "url": "https://www.doctorwho.tv/news-and-features/the-tenth-doctor-returns-in-a-new-series-of-audio-adventures"
      }
    ],
    "updatedAt": "2026-07-17",
    "lastCheckedAt": "2026-07-17"
  },
  {
    "key": "rss-66yhwr",
    "kind": "announcement",
    "mediaType": "other",
    "title": "『ドクター・フー』第10代ドクターの冒険 ビッグ・フィニッシュ・エピソード『リターン』",
    "originalTitle": "Doctor Who the Tenth Doctor Adventures Big Finish Episode Return",
    "overview": "デヴィッド・テナントは、来年放送される『ドクター・フー』の新エピソードで第10代ドクター役を再演することになっており、その第1話のスケールがどれほど壮大になるかについてほのめかした。",
    "publishedDate": "2026-08-29",
    "status": "unknown",
    "source": "ScreenRant TV News",
    "sourceUrl": "https://screenrant.com/doctor-who-the-tenth-doctor-adventures-big-finish-episode-return-david-tennant/",
    "confirmed": false,
    "sources": [
      {
        "name": "ScreenRant TV News",
        "url": "https://screenrant.com/doctor-who-the-tenth-doctor-adventures-big-finish-episode-return-david-tennant/",
        "publishedDate": "2026-08-29"
      }
    ],
    "reviewReason": "出演情報と、制作中・公開予定であることを同時に確認できる根拠が不足しているため。",
    "updatedAt": "2026-08-30",
    "lastCheckedAt": "2026-08-30"
  },
  {
    "key": "youtube-z8vc84",
    "kind": "announcement",
    "mediaType": "other",
    "title": "From stage to &#39;Rivals&#39; | National Theatre at Home",
    "overview": "『ライバルズ』のキャストが、名だたる演劇作品の役柄で舞台に立つ姿をご覧ください。デヴィッド・テナントからエイダン・ターナーまで、ナショナル・シアターの魅力を発見してください……",
    "publishedDate": "2026-11-10",
    "status": "unknown",
    "source": "YouTube · National Theatre",
    "sourceUrl": "https://www.youtube.com/watch?v=_h-j83cVgZc",
    "confirmed": false,
    "sources": [
      {
        "name": "YouTube · National Theatre",
        "url": "https://www.youtube.com/watch?v=_h-j83cVgZc",
        "publishedDate": "2026-11-10"
      }
    ],
    "reviewReason": "作品名を特定できる公式情報がまだ確認できていないため。",
    "updatedAt": "2026-11-11",
    "lastCheckedAt": "2026-11-11"
  },
  {
    "key": "scraped-article-lfr2xk",
    "kind": "announcement",
    "mediaType": "other",
    "title": "メディアセンター",
    "originalTitle": "Media Centre",
    "overview": "BBCに関する最新ニュース、メディア向け資料、番組情報",
    "status": "unknown",
    "source": "BBC Media Centre",
    "sourceUrl": "https://www.bbc.co.uk/mediacentre/",
    "confirmed": false,
    "sources": [
      {
        "name": "BBC Media Centre",
        "url": "https://www.bbc.co.uk/mediacentre/"
      }
    ],
    "reviewReason": "出演情報と、制作中・公開予定であることを同時に確認できる根拠が不足しているため。",
    "updatedAt": "2026-07-18",
    "lastCheckedAt": "2026-07-18"
  },
  {
    "key": "rss-h780us",
    "kind": "announcement",
    "mediaType": "other",
    "title": "『ライバルズ』シーズン2 第2部",
    "originalTitle": "Rivals Season 2 Part 2",
    "overview": "ディズニーのR指定ドラマシリーズが復活し、デヴィッド・テナントが自身の帝国を守るために奮闘する姿が描かれる。同作は今年後半、シーズン2の第2部として放送される予定だ。",
    "publishedDate": "2026-09-29",
    "status": "unknown",
    "source": "ScreenRant TV News",
    "sourceUrl": "https://screenrant.com/rivals-season-2-part-2-trailer-david-tennant/",
    "confirmed": false,
    "sources": [
      {
        "name": "ScreenRant TV News",
        "url": "https://screenrant.com/rivals-season-2-part-2-trailer-david-tennant/",
        "publishedDate": "2026-09-29"
      }
    ],
    "reviewReason": "出演情報と、制作中・公開予定であることを同時に確認できる根拠が不足しているため。",
    "updatedAt": "2026-09-30",
    "lastCheckedAt": "2026-09-30"
  },
  {
    "key": "rss-u05trn",
    "kind": "announcement",
    "mediaType": "other",
    "title": "『フォー・シーズンズ』シーズン3の撮影開始がNetflixにより正式に発表された",
    "originalTitle": "The Four Seasons Season 3 Filming Start Confirmed Netflix",
    "overview": "シーズン2の最終回で初登場した、デヴィッド・テナント主演のこのNetflixシリーズは、新たな画像を通じてシーズン3の制作が開始されたことを明らかにした。",
    "publishedDate": "2026-09-23",
    "status": "filming",
    "source": "ScreenRant TV News",
    "sourceUrl": "https://screenrant.com/the-four-seasons-season-3-filming-start-confirmed-netflix/",
    "confirmed": false,
    "sources": [
      {
        "name": "ScreenRant TV News",
        "url": "https://screenrant.com/the-four-seasons-season-3-filming-start-confirmed-netflix/",
        "publishedDate": "2026-09-23"
      }
    ],
    "reviewReason": "ScreenRant TV Newsの1取得元のみで、公式発表または別の独立した取得元による裏付けを確認できていないため。",
    "updatedAt": "2026-09-24",
    "lastCheckedAt": "2026-09-24"
  },
  {
    "key": "youtube-jh0sja",
    "kind": "announcement",
    "mediaType": "other",
    "title": "Young cast of Time S3 interview each other - BBC",
    "overview": "『タイム』の若手キャストたちが、デヴィッド・テナントやシボーン・フィネランと共演した感想を語っています。#TimeBBC #DavidTennant ...",
    "publishedDate": "2026-11-03",
    "status": "unknown",
    "source": "YouTube · BBC",
    "sourceUrl": "https://www.youtube.com/watch?v=fnSBrSZR9c0",
    "confirmed": false,
    "sources": [
      {
        "name": "YouTube · BBC",
        "url": "https://www.youtube.com/watch?v=fnSBrSZR9c0",
        "publishedDate": "2026-11-03"
      }
    ],
    "reviewReason": "作品名を特定できる公式情報がまだ確認できていないため。",
    "updatedAt": "2026-11-03",
    "lastCheckedAt": "2026-11-03"
  },
  {
    "key": "tvmaze-tv-57469",
    "kind": "announcement",
    "mediaType": "tv",
    "title": "HIDE／ハイド（仮題）",
    "originalTitle": "Hide",
    "character": "役名未発表",
    "overview": "『ジキル博士とハイド氏』を陰謀スリラーとして再構成する企画です。失脚した記者が、キャリアを立て直せる特ダネを目撃したことで正体不明の敵に追われ、事故をきっかけに自分にも異変が起きていることを知ります。",
    "status": "planned",
    "source": "TVmaze",
    "sourceUrl": "https://www.tvmaze.com/shows/57469/hide",
    "confirmed": false,
    "sources": [
      {
        "name": "TVmaze",
        "url": "https://www.tvmaze.com/shows/57469/hide"
      }
    ],
    "reviewReason": "TVmazeの1取得元のみで、公式発表または別の独立した取得元による裏付けを確認できていないため。",
    "updatedAt": "2026-07-17",
    "lastCheckedAt": "2026-07-17"
  },
  {
    "key": "official-only-murders-season-6",
    "kind": "work",
    "mediaType": "tv",
    "title": "マーダーズ・イン・ビルディング シーズン6",
    "originalTitle": "Only Murders in the Building",
    "overview": "ニューヨークの高級アパートを舞台にしたミステリー・コメディの第6シーズン。デイヴィッド・テナントの出演が発表され、制作が進められています。",
    "status": "filming",
    "source": "Deadline",
    "sourceUrl": "https://deadline.com/2026/06/only-murders-in-the-building-david-tennant-nicola-coughlan-1236955027/",
    "confirmed": true,
    "sources": [
      {
        "name": "Deadline",
        "url": "https://deadline.com/2026/06/only-murders-in-the-building-david-tennant-nicola-coughlan-1236955027/",
        "publishedDate": "2026-11-15"
      },
      {
        "name": "ScreenRant TV News",
        "url": "https://screenrant.com/only-murders-in-the-building-season-6-david-tennant-cameo-explained/",
        "publishedDate": "2026-11-15",
        "summary": "ScreenRant TV Newsでは、「マーダーズ・イン・ビルディング シーズン6」が制作中・撮影中の作品として掲載されています。デイヴィッド・テナントの出演情報あり、公開・放送日は未定です。"
      }
    ],
    "publishedDate": "2026-11-15",
    "updatedAt": "2026-11-16",
    "lastCheckedAt": "2026-11-16"
  },
  {
    "key": "official-four-seasons-season-3",
    "kind": "announcement",
    "mediaType": "tv",
    "title": "ザ・フォー・シーズンズ シーズン3",
    "originalTitle": "The Four Seasons",
    "character": "ジャンピエロ（Gianpiero）",
    "overview": "長年の友人グループが四季ごとの旅行を重ねるコメディドラマの第3シーズンです。出演継続の詳細は追加発表を確認中です。",
    "status": "rumored",
    "source": "Netflix Tudum",
    "sourceUrl": "https://www.netflix.com/tudum/articles/the-four-seasons-renewed-season-3",
    "confirmed": false,
    "sources": [
      {
        "name": "Netflix Tudum",
        "url": "https://www.netflix.com/tudum/articles/the-four-seasons-renewed-season-3"
      }
    ],
    "reviewReason": "デイヴィッド・テナントの出演、または出演継続を示す正式発表を確認できていないため。",
    "updatedAt": "2026-07-17",
    "lastCheckedAt": "2026-07-17"
  }
];
