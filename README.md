# よこぜで植物さがし（Ver.11）

古橋研究室 2026年12月ハッカソン｜制作：荒川翔汰

**[ゲームを開く（GitHub Pages）](https://furuhashilab.github.io/Hackathon_Dec_ShotaArakawa/)**

小学校中学年以上を対象に、横瀬町を中心とした横瀬川流域の植生を地図で探し、植物の写真・図鑑・3択クイズで学べる教材です。地図を読み取る問題も含みます。MapLibre GL JSで表示します。

## 使い方

地図のエリアを選んで、植物のクイズに挑戦しましょう。図鑑はブラウザ内に保存されます。地点・植生域は学習用で、個々の木の正確な生育地点や現在の状況を示すものではありません。また、町域の境界は流域界ではありません。

地図の下の「道路」で、大きな道とその他の道をまとめて表示・非表示にできます。初期表示はONです。細い道は地図を拡大すると見やすくなります。

## データ・ライセンス

- 主データ：[環境省 環境ジオポータル 現存植生図2024_関東ブロック](https://geoportal.env.go.jp/datasets/490a48eaae6d464f8feacc50ad5bf6e5_0/explore)
- **[RAWデータ（元データ一式）](RAW/)** — ハッカソン提出用
- 元データの出典・加工記録：[data/README.md](data/README.md)
- 植物写真27枚の著作者・出典・個別ライセンス：[PHOTO_CREDITS.md](PHOTO_CREDITS.md)
- オリジナル教材・キャラクター・コード：荒川翔汰、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（[LICENSE](LICENSE)）。
- 第三者の写真・地理空間データ・MapLibre GL JS等はそれぞれの提供元のライセンス・利用条件に従います。CC BY-SAの写真は同ライセンスのまま掲載しています。

## ファイル構成

- `index.html` — 完成版の画面、スタイル、出典表示
- `assets/app.js` — 地図・クイズ・図鑑
- `assets/maplibre-gl.js` — MapLibre GL JS v5.24.0（BSD-3-Clause）
- `assets/photos/` — 植物写真
- `data/processed/yokoze.geojson` — 植生・主要道路・河川・町界・グリッド
- [data/processed/local-roads.geojson](data/processed/local-roads.geojson) — 主要道路以外の道路
- `RAW/` — 元データの取得ファイル（リポジトリ直下）

GitHub Pagesでは main ブランチのルートを公開します。ローカルの場合はディレクトリ内で `python -m http.server 8000` を実行し、http://localhost:8000/ を開いてください。

ルール：[ハッカソン Issue #42](https://github.com/furuhashilab/README/issues/42) / [YOKOZEatlas2026](https://github.com/furuhashilab/YOKOZEatlas2026)
