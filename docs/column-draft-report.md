# コラム追加

竹山さんの承認（「説明文を十二種に合わせて公開して」）を受けて公開する。

本番の GitHub Pages 設定はこの作業では変更しない。公開は main へのマージで行われる。

## ブランチ

`cursor/column-draft-a403`

（作業指示の候補名は `feature/column-draft`。この環境のブランチ名は `cursor/` で始まる名前にしている。）

## プルリクエスト

https://github.com/gate-inc/lp-test/pull/3

## トップページに適用した title と meta description（SEO案 A）

**title**

池袋駅東口徒歩2分｜クラフトビールと本格イタリアン｜ニホンバシブルワリー 池袋店

**meta description**

池袋駅東口から徒歩2分、豊島区東池袋のニホンバシブルワリー 池袋店。常時十二種のクラフトビールと、イタリア産プロシュートに卵黄をからめる看板料理「生ハムビスマルク」をどうぞ。ランチは11時から。ネット予約は24時間受付。

`og:description` と `twitter:description` も同じ文言。JSON-LD の Restaurant には description 項目がないため、そこは変更していない。

canonical、`og:url`、`og:image`、JSON-LD の `url` / `@id` は `https://gate-inc.github.io/lp-test/`。

## 新しいファイル

| パス | 役割 |
|---|---|
| `column/index.html` | コラム一覧（3記事） |
| `column/ikebukuro-east-lunch.html` | 池袋駅東口のランチ |
| `column/prosciutto-bismarck.html` | 生ハムビスマルク |
| `column/craft-beer-pairing.html` | クラフトビールと料理 |

各記事の title、見出し、本文は入稿原稿のまま。予約リンクはトレタ `https://yoyaku.toreta.in/ikbbrewery/` と電話 `080-4116-7056`（`tel:08041167056`）。

新規ページの canonical / `og:url` / sitemap の絶対URLは `https://gate-inc.github.io/lp-test/column/...`。

## 既存ファイルの変更

- `index.html` — 上記の title / description。ヘッダーとフッターに「コラム」リンク。横並びナビは幅 1200px 以上（項目が増えたため。それより狭い画面はメニューボタン）。canonical などの絶対URLは `https://gate-inc.github.io/lp-test/`。
- `sitemap.xml` — トップとコラム4URL。採用ページはコメントのまま未収録。
- `robots.txt` — Sitemap 行を同じホストに更新。
- 採用4ページ — canonical / og / JSON-LD のホストのみ。本文・noindex は変更していない。

## 変えていないもの

Instagram、営業時間、ビールの杯数（本文の「十二種」）、採用ページの本文と noindex、GitHub Pages の設定。

## 確認事項

- 説明文の「常時十二種のクラフトビール」は、ページ本文の「常時十二種」に合わせた。杯数そのものは変えていない。
- 記事中の予算（ランチ1,000円〜、ディナー3,000円〜）は原稿どおり。既存サイトでも仮の目安。
- 記事本文の階数表記は原稿どおり「2階」。フッター表記は「2F」。
- 求人ページは `noindex` のまま。sitemap には入れていない。

## 検証

- HTMLの入れ子、見出しの飛び、JSON-LD、内部リンクとアンカー、画像の alt / width / height / loading、コントラスト比 4.5:1 以上を確認した。
- 年号・運営会社名は入っていない。
- ローカルの静的サーバーで、トップ（ナビの「コラム」）、コラム一覧、記事3本（デスクトップ）と一覧のモバイル幅を表示確認した。スクリーンショットはプルリクエストに添付する。

## 期待できることとリスク

- コラムは、池袋駅東口のランチ・看板料理・ビールと料理の組み合わせを検索した人を、予約と電話へつなぐ受け皿になる。
- トップの title / description は駅からの近さと生ハムビスマルクを検索結果に出せる。説明文の杯数は本文の「常時十二種」と揃えている。
- 表示速度は、記事ページが CSS と JS を各ファイルに持っているため HTML は増える。画像の追加はない。
