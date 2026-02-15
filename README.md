# Backlog Markdown Helper

Backlogの編集画面でマークダウン記法を簡単に入力できるChrome DevTools Snippetです。

## 機能

- **Ctrl+B**: 選択テキストを太字（**text**）で囲む、または既存の太字記法を削除
- **Ctrl+Shift+X**: 選択テキストを打ち消し（~~text~~）で囲む、または既存の打ち消し記法を削除
- テキスト未選択時はカーソル位置にマーカーを挿入

## プロジェクト構造

```
.
├── backlog-markdown-helper.js  # メインのSnippetコード
├── .cursor_workflow/
│   └── specs/              # 仕様書ディレクトリ
│       ├── requirements.md # 要件定義
│       ├── design.md      # 設計仕様
│       └── implementations.md # 実装計画
├── .cursor/
│   └── rules/
│       └── spec-driven-development.mdc # 開発フロールール
└── README.md
```

## 使い方

### 1. Chrome DevToolsでSnippetを作成

1. Backlogの編集画面を開く
2. Chrome DevToolsを開く（F12キー）
3. **Sources**タブを選択
4. 左側のパネルで**Snippets**を選択
5. 右クリック > **New snippet** を選択
6. ファイル名を入力（例: `backlog-markdown-helper`）
7. `backlog-markdown-helper.js` の内容をコピー＆ペースト

### 2. Snippetを実行

1. 作成したSnippetを右クリック
2. **Run** を選択（または右クリックメニューから実行）
3. コンソールに「Backlog Markdown Helper: 初期化完了」と表示されれば成功

### 3. 使用方法

- テキストエリアでテキストを選択して **Ctrl+B** を押すと太字に変換
- テキストエリアでテキストを選択して **Ctrl+Shift+X** を押すと打ち消しに変換
- 既にマークダウン記法が適用されている場合は、記法を削除してテキストのみに戻る
- テキスト未選択時はカーソル位置にマーカーが挿入される

### 注意事項

- Backlogのドメイン（*.backlog.com または *.backlog.jp）でのみ動作します
- ページをリロードするとSnippetの実行が解除されます（再実行が必要）
- テキストエリアにフォーカスがある時のみ動作します

## 仕様駆動開発について

このプロジェクトは**仕様駆動開発（Specification-Driven Development）**を採用しています。

仕様駆動開発は、コードを書く前に仕様書を作成し、その仕様に基づいて開発を進める手法です。

### メリット
- **明確な目標**: 何を作るべきかが明確になる
- **AI活用の効率化**: 仕様書があることで、AI（Cursor）に対して明確な指示が出せる
- **品質向上**: 事前に設計を検討することで、バグを減らせる
- **ドキュメント化**: 仕様書がそのままドキュメントになる

### 開発フロー

1. **要件定義**: `specs/requirements.md` に要件を記述
2. **設計**: `specs/design.md` に設計仕様を記述
3. **実装計画**: `specs/implementations.md` に実装タスクを分解
4. **実装**: 計画に基づいてコードを実装
5. **検証**: 受入基準に基づいてテスト

詳細は `.cursor/rules/spec-driven-development.mdc` を参照してください。

## 仕様書

- **要件定義**: `.cursor_workflow/specs/requirements.md`
- **設計仕様**: `.cursor_workflow/specs/design.md`
- **実装計画**: `.cursor_workflow/specs/implementations.md`
