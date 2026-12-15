# ブログの足し方

池袋と人形町で、ブログは1つです。場所は `blog/` です。
今は記事が0件です。見本の記事は置いていません。
0件のあいだ、ヘッダー・フッター・サイトマップにはブログを出しません。

## 1. テンプレートをコピーする

`blog/_template.html` をコピーし、次の名前で保存します。

`blog/YYYY-MM-DD-スラッグ.html`

例: `blog/2026-12-20-hall-day.html`

`_template.html` はそのままにします。リンクは張りません。

## 2. 中身を書き換える

コピーしたファイルで、【】を実際の内容にします。

- `title` と `description`
- 日付（ファイル名と同じ `YYYY-MM-DD`）
- カテゴリ。次の4つのどれかです。店の様子 / スタッフ紹介 / 1日の流れ / 研修
- 本文
- `canonical` と `og:url` を、コピーしたファイルのURLに合わせる
- `og:image` と `twitter:image` を、その記事の画像のURLに変える
- 公開するとき、`<meta name="robots" content="noindex">` を消す

画像は `assets/img/` に置きます。横は1200px前後。
本文の `img` には、`alt` と `width` と `height` を書きます。

## 3. 一覧用のメモに足す

`blog/posts.json` の `posts` に、1件足します。

```json
{
  "title": "記事のタイトル",
  "date": "2026-12-20",
  "category": "店の様子",
  "url": "2026-12-20-hall-day.html",
  "description": "一覧に出す短い説明"
}
```

## 4. 最初の1件を出すとき

`posts` が1件以上になったら、次を全部やります。

1. `blog/index.html` の `<meta name="robots" content="noindex">` を消す
2. `blog/index.html` の「公開中の記事はまだありません。」を、記事へのリンクに差し替える
3. 記事側の `noindex` を消す（手順2）
4. 両店のナビとフッターに、下のリンクを足す
5. `sitemap.xml` に、ブログのURLを足す

### ナビとフッターに足すリンク

池袋（サイトの直下のページ）:

```html
<a href="blog/index.html">ブログ</a>
```

人形町（`matsushima/` のページ）:

```html
<a href="../blog/index.html">ブログ</a>
```

足す場所は、ヘッダーのメニュー、トップページの「サイト案内」、トップページ下部のメニュー、フッターです。
言語ページには足さなくてよいです。

### サイトマップに足すURL

```xml
<url>
  <loc>https://gate-inc.github.io/lp-test/blog/</loc>
  <changefreq>monthly</changefreq>
  <priority>0.6</priority>
</url>
<url>
  <loc>https://gate-inc.github.io/lp-test/blog/2026-12-20-hall-day.html</loc>
  <changefreq>monthly</changefreq>
  <priority>0.6</priority>
</url>
```

`blog/_template.html` は、サイトマップに入れません。`noindex` のままにします。
