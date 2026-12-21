# データ出典・加工記録

## 主データ：現存植生図2024_関東ブロック

- 出典：環境省生物多様性センター、[環境ジオポータル データセット](https://geoportal.env.go.jp/datasets/490a48eaae6d464f8feacc50ad5bf6e5_0/explore)
- [ArcGIS FeatureServer](https://svr-moej.gisservice.jp/arcgis/rest/services/Hosted/veg2024bk3/FeatureServer/0)
- 利用条件：[生物多様性センター利用規約](https://www.biodic.go.jp/copyright/terms_of_service.html)、公共データ利用規約（PDL1.0）に基づく。CC BY 4.0と互換性のある条件。提供元の規約が優先される。
- RAW：[RAW/vegetation-source.zip](../RAW/vegetation-source.zip) に取得時の未加工JSON応答13ファイル、メタデータ、取得クエリを保存。2026-12-21に公式サーバーから再取得したスナップショット。対象bbox (139.086,35.927,139.179,36.009) と交差する996フィーチャー。
- Ver.11内の公開用データは元のプロトタイプの加工済みGeoJSONを使用（町界レイヤーのみ公式2018年データへ差し替え）。RAWは当時のダウンロードファイルそのものではなく、同一公式データの再取得であり、完全な再現性を保証するものではない。

## 背景・行政区域

- 出典：国土地理院 [地理院地図Vector提供実験](https://github.com/gsi-cyberjapan/gsimaps-vector-experiment)。実験ベクトルタイル `https://cyberjapandata.gsi.go.jp/xyz/experimental_bvmap/{z}/{x}/{y}.pbf` の道路・河川などを抽出して編集。原データ12タイルは [RAW/gsi-vector-tiles.zip](../RAW/gsi-vector-tiles.zip)（2026-12-21再取得）。[地理院タイル利用条件](https://maps.gsi.go.jp/help/use.html) / [測量成果の利用手続](https://www.gsi.go.jp/LAW/2930-index.html) に従う。
- 行政境界：国土交通省 [国土数値情報 行政区域データ N03（2018年）](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-v2_4.html)。この年のデータは公式にオープンデータと明記されている。取得元：[埼玉県データZIP](https://nlftp.mlit.go.jp/ksj/gml/data/N03/N03-2018/N03-180101_11_GML.zip)。元のZIPをそのまま [RAW/N03-180101_11_GML.zip](../RAW/N03-180101_11_GML.zip) に保存し、同梱GeoJSONから行政区域コード11361を抽出。町界の表示を差し替えた。既存の植生・道路等の加工データはプロトタイプ作成時に2020年町界を使用したもの（町界の面積差はおよそ0.14%未満の対称差）。学習用の分類・クイズの内容は変更していない。
- ランドマークは [OpenStreetMap contributors（ODbL）](https://www.openstreetmap.org/copyright)、[横瀬町公式サイト](https://www.town.yokoze.saitama.jp/)、[秩父札所連合会](https://chichibufudasho.com/fudasho/) 等を参照した学習用表示。

## Web表示用データ

`processed/yokoze.geojson` は、Ver.11の植生域・背景・学習用グリッドを単一のFeatureCollection（座標系 WGS84、約0.92 MB）にまとめたもの。植生690、学習グリッド60、河川806、道路35、町域1の計1592フィーチャー。植生の分類・エリアをもとに教材の出題を行う。実際の個体分布を測定したデータではない。

植生データの出典・加工内容はWeb画面でも表示。外部データはそれぞれの提供元の利用条件に従い、オリジナル教材に限りCC BY 4.0を適用する。
