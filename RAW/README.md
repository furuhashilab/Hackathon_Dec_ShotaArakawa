# RAWデータ（元データ）

ハッカソン提出用の元データです。加工済みの地図データとは分けて格納しています。

| ファイル | データ内容 |
| --- | --- |
| [vegetation-source.zip](vegetation-source.zip) | 環境省 現存植生図2024 関東ブロック：未加工の取得応答・メタデータ・クエリ |
| [gsi-vector-tiles.zip](gsi-vector-tiles.zip) | 国土地理院 地理院地図Vector提供実験：元のベクトルタイル12枚 |
| [N03-180101_11_GML.zip](N03-180101_11_GML.zip) | 国土交通省 国土数値情報 行政区域データ（2018年・埼玉県）の公式ZIP |

取得経緯・出典・ライセンスの詳細は [データ出典・加工記録](../data/README.md) を参照してください。植生とベクトルタイルは2026年12月21日に同一公式データから再取得したものです。

Web表示用のGeoJSONは [植生・主要道路など](../data/processed/yokoze.geojson) と [その他の道](../data/processed/local-roads.geojson) です。
