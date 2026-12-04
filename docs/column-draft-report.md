# コラム追加（レビュー用ブランチ）

**このブランチは main にマージしないでください。竹山さんの承認があるまでマージ禁止です。**

本番の GitHub Pages 設定は変更していません。デプロイもしていません。

## ブランチ

`cursor/column-draft-a403`

（作業指示の候補名は `feature/column-draft`。この環境のブランチ名は `cursor/` で始まる名前にしている。）

## プルリクエスト

https://github.com/gate-inc/lp-test/pull/3

ドラフトのまま開いている。main にはマージしていない。

## トップページに適用した title と meta description（SEO案 A）

レビュー用の提案であり、公開中の文言を置き換える確定変更ではない。

**title**

池袋駅東口徒歩2分｜クラフトビールと本格イタリアン｜ニホンバシブルワリー 池袋店

**meta description**

池袋駅東口から徒歩2分、豊島区東池袋のニホンバシブルワリー 池袋店。日によって銘柄が変わる樽生クラフトビールと、イタリア産プロシュートに卵黄をからめる看板料理「生ハムビスマルク」をどうぞ。ランチは11時から。ネット予約は24時間受付。

`og:title` / `og:description` / `twitter:title` / `twitter:description` も同じ文言に揃えた。

`canonical` と `og:url` は従来の `https://bigbabyboy24-collab.github.io/lp-test/` のまま。`og:image` も変更していない。

## 新しいファイル

| パス | 役割 |
|---|---|
| `column/index.html` | コラム一覧（3記事） |
| `column/ikebukuro-east-lunch.html` | 池袋駅東口のランチ |
| `column/prosciutto-bismarck.html` | 生ハムビスマルク |
| `column/craft-beer-pairing.html` | クラフトビールと料理 |

各記事の title、見出し、本文は入稿原稿のまま。予約リンクはトレタ `https://yoyaku.toreta.in/ikbbrewery/` と電話 `080-4116-7056`（`tel:08041167056`）。

新規ページの canonical / `og:url` / sitemap の絶対URLは `https://gate-inc.github.io/lp-test/column/...`。`bigbabyboy24-collab` のURLは新規ページでは使っていない。

## 既存ファイルの変更

- `index.html` — 上記の title / description。ヘッダーとフッターに「コラム」リンク。横並びナビは幅 1200px 以上（項目が増えたため。それより狭い画面はメニューボタン）。
- `sitemap.xml` — コラム4URLを追加。トップの loc は従来のまま。

## 変えていないもの

Instagram、営業時間、ビールの杯数（本文の「十二種」）、採用ページ、旧 canonical / og URL、GitHub Pages の設定。

## 確認してほしい点

- A案の説明文は「日によって銘柄が変わる」。ページ本文は「常時十二種」のまま。杯数は変えていない。A案を公開するなら、本文との差を確認する。
- 記事中の予算（ランチ1,000円〜、ディナー3,000円〜）は原稿どおり。既存サイトでも仮の目安。
- 記事本文の階数表記は原稿どおり「2階」。ヘッダー外のフッター表記は従来どおり「2F」。
- 求人3ページは `noindex` のまま。この作業では条件を変えていない。

## 検証

- HTMLの入れ子、見出しの飛び、JSON-LD、内部リンクとアンカー、画像の alt / width / height / loading、コントラスト比 4.5:1 以上を確認した。
- 年号・運営会社名は入っていない。
- ローカルの静的サーバーで、トップ（ナビの「コラム」）、コラム一覧、記事3本（デスクトップ）と一覧のモバイル幅を表示確認した。スクリーンショットはプルリクエストに添付する。

## 期待できることとリスク

- コラムは、池袋駅東口のランチ・看板料理・ビールと料理の組み合わせを検索した人を、予約と電話へつなぐ受け皿になる。
- トップの title / description は駅からの近さと生ハムビスマルクを検索結果に出せる。公開前のレビュー用であり、本文の「十二種」と説明文が違う状態のままマージしない。
- 表示速度は、記事ページが CSS と JS を各ファイルに持っているため HTML は増える。画像の追加はない。
