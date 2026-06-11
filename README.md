# detox&care salon peridot 非公式デモサイト

三重県御浜町の女性向けプライベートサロン「detox&care salon peridot」様へ、ホームページ制作を提案するための1ページデモサイトです。

公式サイトではありません。公開情報をもとに、サロンの魅力、メニュー、予約導線、店舗情報がスマートフォンで分かりやすく伝わる構成を作成しています。

## サイト名

`detox&care salon peridot | ホームページ制作提案用デモ`

## 制作方針

- 35歳以降の女性が感じやすい頭の重さ、疲労感、首・肩のこわばりに寄り添う構成
- 淡いペリドットグリーン、白、ベージュによる清潔感と親しみやすさ
- 主力メニュー「脳洗浄®︎100分」と初回価格を分かりやすく表示
- LINE・Instagram DMへの予約導線をファーストビュー、最終CTA、スマホ固定バーに配置
- 医療・治療・改善を断定する表現を避け、リラクゼーション目的のケアとして紹介
- 実店舗写真やInstagram画像は使わず、オリジナルのAI生成イメージのみ使用
- 公式サイトとの誤認防止のため、上部とフッターに非公式デモ表記を配置
- 検索結果への登録を避けるため `noindex, nofollow, noarchive` を設定

## ファイル構成

```text
peridot-salon-demo-site/
├─ index.html
├─ styles.css
├─ script.js
├─ server.cjs
├─ _headers
├─ wrangler.toml
├─ README.md
└─ images/
   ├─ peridot-salon-room.png
   ├─ peridot-head-care.png
   └─ peridot-herbal-tea.png
```

## ローカル確認

依存パッケージやビルドは不要です。Node.js 20以上を使用します。

PowerShell:

```powershell
cd peridot-salon-demo-site
node server.cjs
```

ブラウザで `http://127.0.0.1:4173` を開いて確認します。ポートを変更する場合は、`$env:PORT=8080; node server.cjs` のように指定できます。

## Cloudflare Pagesで公開

### GitHub連携

1. このフォルダをGitHubリポジトリへ保存します。
2. Cloudflare Dashboardの `Workers & Pages` から `Create application` を選びます。
3. `Pages`、`Connect to Git` の順に選び、対象リポジトリを指定します。
4. 以下の設定でデプロイします。

| 項目 | 設定値 |
| --- | --- |
| Framework preset | None |
| Build command | 空欄 |
| Build output directory | `/` |
| Root directory | `/` |

### Wranglerで直接公開

```powershell
npx wrangler@latest pages deploy . --project-name peridot-salon-demo-site
```

`wrangler.toml` を使う場合も、公開対象はこのフォルダ全体です。

## 正式受注後に確認・差し替える項目

- 公式LINEのURL
- InstagramアカウントのURL
- 各メニューの最新内容、料金、所要時間
- 男性受付、当日予約、服装、持ち物に関する正式案内
- 営業時間、定休日、最終受付
- オーナー様の許可を得た実店舗写真
- Googleマップの正式な店舗リンク
- 電話予約を受け付けるかどうか

現時点のLINE・Instagramボタンは、誤ったアカウントへ誘導しないようデモ動作にしています。

## 使用画像

以下の3枚は、実在店舗や実在人物を特定しないオリジナルAI生成イメージです。

| ファイル | 使用箇所 |
| --- | --- |
| `images/peridot-salon-room.png` | ファーストビュー |
| `images/peridot-head-care.png` | 脳洗浄®︎紹介 |
| `images/peridot-herbal-tea.png` | 初回の流れ |

ページ内でも各画像に「AI生成イメージ」と表示しています。
