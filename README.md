# IgxGrid 列に独自のソートルールを実装する

IgxGrid の特定の列に、独自のソートルールを適用するサンプルです。
列の `sortStrategy` に `ISortingStrategy` を実装したクラスのインスタンスを指定すると、その列だけ独自のルールでソートできます。
このサンプルでは、2 列目 (ReorderLevel 列) に、偶数を後ろ (降順のときは前) に寄せる `CustomSortStrategy` を指定しています。

詳しい解説は、KB 記事「[IgxGrid 列に独自のソートルールを実装する](https://kb.jp.infragistics.com/?p=4479)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `ISortingStrategy` を実装した `CustomSortStrategy` クラスの `sort` メソッドで、独自のソートルールを実装しています。
- [src/app/home/home.html](src/app/home/home.html): ReorderLevel 列の `sortStrategy` に、`CustomSortStrategy` のインスタンスをバインドしています。
- [src/app/home/data.ts](src/app/home/data.ts): グリッドに表示するサンプルデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

ReorderLevel 列のソートアイコンをクリックすると、独自のルールでソートされます。

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
