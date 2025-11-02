# Gitコマンド完全ガイド（初心者向け）

## 目次
1. [Gitコマンドとは？](#gitコマンドとは)
2. [基本的なコマンド](#基本的なコマンド)
3. [よく使うシナリオ別ガイド](#よく使うシナリオ別ガイド)
4. [トラブルシューティング](#トラブルシューティング)

---

## Gitコマンドとは？

**Gitコマンド** = コンピューターに「Gitでこんなことをしたい」と指示するための言葉

例：
- 「変更を保存したい」→ `git commit`
- 「何が変わったか見たい」→ `git status`
- 「過去に戻したい」→ `git reset`

---

## 基本的なコマンド

### 1. `git status` - 状態を確認する

**意味**: 「今、どんなファイルが変更されているか」を確認する

**使い方**:
```bash
git status
```

**表示される内容**:
```
変更されたファイル: app/page.tsx
新しいファイル: app/newpage.tsx
削除されたファイル: app/oldpage.tsx
```

**いつ使う？**
- 作業の前に「何を変更したっけ？」
- コミットする前に「本当に保存していいものか確認したい」

**例**:
```
$ git status
On branch master
Changes not staged for commit:
  (変更したけど、まだ保存していないファイル)
        modified:   app/page.tsx

Untracked files:
  (新しく作ったファイル)
        app/newpage.tsx
```

---

### 2. `git add` - 保存する準備をする

**意味**: 「この変更を記録したい」とマークする

**使い方**:
```bash
# すべての変更を準備する（一番よく使う）
git add .

# 特定のファイルだけ準備する
git add app/page.tsx
```

**具体例**:
```
変更したファイル：
- app/page.tsx（保存したい）
- app/test.tsx（まだテスト中で保存したくない）

# app/page.tsxだけ保存したい場合
git add app/page.tsx

# すべて保存したい場合
git add .
```

**なぜ必要なの？**
- 間違えて保存したくないファイルを除外できる
- 「これは保存、これはまだ」と選べる

**例**:
```
$ git add app/page.tsx
# 何も表示されない = 成功

$ git status
Changes to be committed:
  (保存する準備ができたファイル)
        modified:   app/page.tsx
```

---

### 3. `git commit` - 変更を記録する（保存する）

**意味**: 「この変更を正式に記録する」= 変更履歴に書き込む

**使い方**:
```bash
git commit -m "変更内容の説明"
```

**`-m` とは？**
- メッセージ（説明文）を指定するためのオプション
- 必ず「何を変更したか」を書く

**良いコミットメッセージの例**:
```
git commit -m "ホーム画面に新機能を追加"
git commit -m "ログインボタンのデザインを修正"
git commit -m "バグを修正：投稿が表示されない問題"
git commit -m "プロフィール画面のレイアウトを改善"
```

**悪い例**（避けるべき）:
```
git commit -m "更新"
git commit -m "修正"
git commit -m "test"
# → 後で見たときに何をしたか分からない！
```

**例**:
```
$ git commit -m "ホーム画面のレイアウトを修正"
[master abc1234] ホーム画面のレイアウトを修正
 1 file changed, 15 insertions(+), 3 deletions(-)
```

**説明**:
- `[master abc1234]` = ブランチ名とコミットID（番号）
- `1 file changed` = 1つのファイルが変更された
- `15 insertions` = 15行追加された
- `3 deletions` = 3行削除された

---

### 4. `git log` - 過去の記録を見る

**意味**: 「今までどんな変更をしたか」の履歴を見る

**使い方**:
```bash
# 簡易版（コミットメッセージだけ）
git log --oneline

# 詳細版（全部見る）
git log

# 最新5件だけ見る
git log --oneline -5
```

**例**:
```
$ git log --oneline
abc1234 ホーム画面のレイアウトを修正
def5678 新機能：リアクション機能を追加
ghi9012 バグ修正：ログインエラーを修正
jkl3456 Initial commit: 女ラク現役×OG構想プロジェクト
```

**いつ使う？**
- 「3日前に何を変更したっけ？」
- 「いつこの機能を追加したっけ？」
- 「過去の状態に戻したいとき、どの時点に戻せばいいか確認」

---

### 5. `git diff` - 変更内容を見る

**意味**: 「具体的に何が変わったか」を詳しく見る

**使い方**:
```bash
# すべての変更を見る
git diff

# 特定のファイルだけ見る
git diff app/page.tsx

# 最後のコミットと比較
git diff HEAD
```

**表示例**:
```
$ git diff app/page.tsx
-  const oldCode = "古いコード"
+  const newCode = "新しいコード"
   ↑マイナスは削除、プラスは追加
```

**いつ使う？**
- 「ちょっと変更したけど、何を変えたっけ？」
- コミットする前に「本当にこの変更でいいか確認したい」

---

### 6. `git restore` - 変更を元に戻す

**意味**: 「変更をやめて、元の状態に戻す」

**使い方**:
```bash
# 特定のファイルを元に戻す（一番安全）
git restore app/page.tsx

# すべての変更を元に戻す（注意！）
git restore .
```

**例**:
```
$ git status
Changes not staged for commit:
        modified:   app/page.tsx  （変更したけど、やっぱり戻したい）

$ git restore app/page.tsx
# → app/page.tsxが変更前の状態に戻る

$ git status
nothing to commit, working tree clean
# → 変更がない状態になった
```

**いつ使う？**
- 「変更したけど、やっぱり元に戻したい」
- 「間違えて削除してしまった」
- 「テストで変更したけど、元に戻したい」

---

### 7. `git add .` と `git commit` の違い

**よくある混乱**: この2つは何が違うの？

**`git add .`**:
- 「この変更を保存する準備をする」= ステージング
- まだ記録には残っていない
- 何度でもやり直せる

**`git commit`**:
- 「正式に記録する」= 履歴に書き込む
- これで履歴に残る
- 後から見返せる

**例え話**:
```
git add .     = 「この商品を買い物かごに入れる」
git commit    = 「レジで支払いを済ませる（正式に買う）」
```

---

## よく使うシナリオ別ガイド

### シナリオ1: コードを変更して保存する（基本パターン）

**状況**: `app/page.tsx`を編集した。これを記録したい。

**手順**:
```bash
# 1. 何が変わったか確認
git status

# 2. 変更を保存する準備
git add .

# 3. 記録する（保存する）
git commit -m "ホーム画面のデザインを改善"
```

**実行例**:
```
$ git status
Changes not staged for commit:
        modified:   app/page.tsx

$ git add .
# （何も表示されない = 成功）

$ git commit -m "ホーム画面のデザインを改善"
[master abc1234] ホーム画面のデザインを改善
 1 file changed, 10 insertions(+), 5 deletions(-)
```

---

### シナリオ2: 変更したけど、やっぱり元に戻したい

**状況**: テストで変更したけど、失敗した。元に戻したい。

**手順**:
```bash
# 1. 何を変更したか確認
git status

# 2. 元に戻す
git restore app/page.tsx

# 3. 確認
git status
```

**実行例**:
```
$ git status
Changes not staged for commit:
        modified:   app/page.tsx

$ git restore app/page.tsx

$ git status
nothing to commit, working tree clean
# → 元の状態に戻った！
```

---

### シナリオ3: 過去の変更を確認したい

**状況**: 「3日前に何を変更したっけ？」

**手順**:
```bash
# 1. 過去の記録を見る
git log --oneline

# 2. 特定のコミットの詳細を見る
git log -1 abc1234

# 3. そのコミットでの変更内容を見る
git diff abc1234~1 abc1234
```

**実行例**:
```
$ git log --oneline -5
abc1234 ホーム画面のデザインを改善
def5678 新機能追加
ghi9012 バグ修正

# abc1234のコミットの詳細を見る
$ git log -1 abc1234
commit abc1234
Author: あなたの名前
Date:   2024-01-15 10:30:00
    ホーム画面のデザインを改善
```

---

### シナリオ4: 一部のファイルだけ保存したい

**状況**: 
- `app/page.tsx` → 保存したい（完成した）
- `app/test.tsx` → まだ保存したくない（テスト中）

**手順**:
```bash
# 1. 状態を確認
git status

# 2. 保存したいファイルだけ準備
git add app/page.tsx

# 3. 保存
git commit -m "ホーム画面の完成版"
```

**実行例**:
```
$ git status
Changes not staged for commit:
        modified:   app/page.tsx
        modified:   app/test.tsx

$ git add app/page.tsx
# app/page.tsxだけ準備した

$ git commit -m "ホーム画面の完成版"
[master abc1234] ホーム画面の完成版
 1 file changed, app/page.tsx

$ git status
Changes not staged for commit:
        modified:   app/test.tsx
# → app/test.tsxはまだ保存されていない
```

---

## トラブルシューティング

### エラー1: "nothing to commit"

**意味**: 保存する変更がない

**原因**:
- `git add`を忘れている
- 本当に変更がない

**解決方法**:
```bash
# git addを忘れていないか確認
git status

# もし「Changes not staged for commit」と出ていたら
git add .

# もう一度コミット
git commit -m "メッセージ"
```

---

### エラー2: "fatal: not a git repository"

**意味**: Gitリポジトリじゃない場所にいる

**解決方法**:
```bash
# プロジェクトのフォルダに移動
cd "c:\Users\Owner\Desktop\女ラク【現役×OG構想】"

# 確認
git status
```

---

### エラー3: "Please tell me who you are"

**意味**: Gitがあなたの名前とメールを知らない

**解決方法**:
```bash
# 一度だけ設定する（あなたの情報に変えてください）
git config --global user.name "あなたの名前"
git config --global user.email "あなたのメールアドレス"

# 確認
git config --global user.name
git config --global user.email
```

---

## よく使うコマンド一覧表

| コマンド | 意味 | いつ使う？ |
|---------|------|-----------|
| `git status` | 変更を確認 | 作業前、作業後 |
| `git add .` | すべて準備 | 保存する前 |
| `git add ファイル名` | 特定ファイルだけ準備 | 一部だけ保存したい |
| `git commit -m "メッセージ"` | 保存 | 変更を記録する |
| `git log --oneline` | 過去を見る | 履歴を確認 |
| `git diff` | 変更内容を見る | 何が変わったか確認 |
| `git restore ファイル名` | 元に戻す | 変更をやめたい |

---

## 実践：毎日の使い方パターン

### パターンA: シンプルに全部保存

```bash
git add .
git commit -m "今日の変更"
```

### パターンB: 確認しながら保存

```bash
git status          # 何が変わったか確認
git diff            # 詳細を確認
git add .           # 準備
git commit -m "具体的な説明"
```

### パターンC: 一部だけ保存

```bash
git status                    # 確認
git add app/page.tsx         # 特定ファイルだけ
git commit -m "ホーム画面の修正"
```

---

## まとめ

**絶対に覚えるべき3つのコマンド**:
1. `git status` - 確認
2. `git add .` - 準備
3. `git commit -m "メッセージ"` - 保存

**この3つだけ覚えれば、80%のことはできる！**

他のコマンドは必要になったときにこのガイドを見返してください。

---

## 困ったときは

```bash
# 現在の状態を確認
git status

# このガイドを見る
cat GIT使い方ガイド.md

# コマンドのヘルプを見る
git コマンド名 --help
例: git commit --help
```

---

最後に：**完璧を目指さなくていい！**
- 最初は3つのコマンドだけ使えばOK
- 慣れてきたら他のコマンドを覚える
- 間違えても大丈夫（`git restore`で戻せる）

Happy Coding! 🚀

