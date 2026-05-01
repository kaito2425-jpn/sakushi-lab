# 錯視ラボ

子供向けのめのふしぎ・錯視たんけんアプリ。
パフォーマンスアーティスト [K@ITO](https://lit.link/kaitojack) の世界へつながる入口。

## 内容

8つの錯視を遊びながら学べる：

| カテゴリ | 錯視 |
|---|---|
| サイズ | 同じ大きさ？（エビングハウス） |
| 長さ | 長さくらべ（ミュラー・リヤー） |
| 色 | 同じ色？（同時対比） |
| パターン | 黒い点が出る！？（ヘルマン格子） |
| 残像 | 色がうかぶ！（補色残像） |
| 幾何 | 線がゆがむ！（カフェウォール） |
| 不可能図形 | ありえない三角！（ペンローズ） |
| トポロジー | 終わらないリボン（メビウスの輪） |

## 構成

- `index.html` — 単一ページ。ホーム + 8つの錯視ビュー
- `style.css` — 子供向けポップなデザイン、アニメーション、PWA対応
- `script.js` — ビュー切替、タイマー、トレースアニメ、紙吹雪、シェア
- `manifest.json` — PWA設定（ホーム画面追加対応）
- `images/` — 錯視のリアル画像 + K@ITOキャラ + アイコン

## ローカルプレビュー

ビルド不要。Pythonのhttp.serverで配信できます：

```bash
cd /path/to/illusion-app
python3 -m http.server 8000
# → http://localhost:8000/
```

## デプロイ

[Vercel](https://vercel.com/) に GitHub 連携でデプロイ。
mainブランチにpushすると自動で本番反映されます。

## SNS

- Instagram: [@kaito_jack](https://www.instagram.com/kaito_jack/)
- 公式LINE: [@kaitojack](https://lin.ee/zn3tnVq)
- リットリンク: [lit.link/kaitojack](https://lit.link/kaitojack)
