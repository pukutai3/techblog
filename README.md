# pukutaiのものづくりブログ

[ブログを開く](https://pukutai3.github.io/pukutai-monozukuri-blog/) ・ [RSS](https://pukutai3.github.io/pukutai-monozukuri-blog/index.xml)

Hugo と GitHub Pages で運営しています。GitHub Pages には main ブランチの `docs/` を配信します。

## 更新方法

1. 下書きはリポジトリの外に保存します。このリポジトリでは、ソースも履歴も公開されます。
2. 公開する原稿だけを `published/posts/記事名/index.md` に置きます。冒頭に `title`、タイムゾーン付きの `date`、`draft = false` を設定します。
3. Hugo 0.172.3 で `hugo server` を実行して、トップ・記事・RSS を確認します。
4. `hugo --destination docs --panicOnWarning` を実行します。ファイルの改名や取り下げの際は、生成先に以前のファイルが残っていないか確認してください。
5. ソースと生成結果の差分を確認して main へ反映します。

標準の下書き設定は `draft = true` です。これは Hugo の通常ビルドから記事を除外する設定です。Git に追加したファイルはこの設定にかかわらず公開されます。
