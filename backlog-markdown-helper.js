/**
 * Backlog マークダウン記法補助 Snippet
 * 
 * 機能:
 * - Ctrl+B: 選択テキストを太字（**text**）で囲む、または既存の太字記法を削除
 * - Ctrl+Shift+X: 選択テキストを打ち消し（~~text~~）で囲む、または既存の打ち消し記法を削除
 * 
 * 使用方法:
 * 1. Chrome DevToolsを開く（F12）
 * 2. Sourcesタブ > Snippets を選択
 * 3. このファイルをSnippetとして保存
 * 4. Backlogの編集画面でSnippetを実行
 */

(function() {
  'use strict';

  // Backlogのドメインをチェック
  const isBacklogDomain = /\.backlog\.(com|jp)$/.test(window.location.hostname);
  
  if (!isBacklogDomain) {
    console.warn('Backlog Markdown Helper: このページはBacklogのドメインではありません。');
    return;
  }

  /**
   * テキストエリアを取得
   */
  function getTextarea() {
    const textareas = document.querySelectorAll('textarea');
    // 編集画面のテキストエリアを特定（通常は複数ある場合は最初の編集可能なものを使用）
    for (let textarea of textareas) {
      if (textarea.offsetParent !== null) { // 表示されている要素
        return textarea;
      }
    }
    return textareas[0] || null;
  }

  /**
   * テキストエリアで選択されているテキストを取得
   */
  function getSelectedText(textarea) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    return {
      text: textarea.value.substring(start, end),
      start: start,
      end: end
    };
  }

  /**
   * 既存のマークダウン記法を削除
   * @param {string} text - 対象テキスト
   * @param {string} marker - マーカー（'**' または '~~'）
   */
  function removeMarkdown(text, marker) {
    // マーカーで囲まれている場合、マーカーを削除
    const regex = new RegExp(`^\\${marker}(.*?)\\${marker}$`, 's');
    const match = text.match(regex);
    if (match) {
      return match[1];
    }
    return text;
  }

  /**
   * テキストをマークダウン記法で囲む、または既存の記法を削除
   * @param {HTMLTextAreaElement} textarea - テキストエリア要素
   * @param {string} marker - マーカー（'**' または '~~'）
   */
  function toggleMarkdown(textarea, marker) {
    const selection = getSelectedText(textarea);
    const selectedText = selection.text;
    
    let newText;
    let newStart, newEnd;

    if (selectedText) {
      // テキストが選択されている場合
      const cleanedText = removeMarkdown(selectedText, marker);
      
      // 既にマークダウン記法が適用されているかチェック
      if (cleanedText !== selectedText) {
        // 既に記法が適用されている場合は削除
        newText = cleanedText;
      } else {
        // 記法が適用されていない場合は追加
        newText = marker + cleanedText + marker;
      }

      // テキストを置換
      const beforeText = textarea.value.substring(0, selection.start);
      const afterText = textarea.value.substring(selection.end);
      const newValue = beforeText + newText + afterText;
      
      textarea.value = newValue;
      
      // カーソル位置を設定（新しいテキストの終わり）
      newStart = selection.start + newText.length;
      newEnd = newStart;
    } else {
      // テキストが選択されていない場合、カーソル位置にマーカーを挿入
      const cursorPos = textarea.selectionStart;
      const beforeText = textarea.value.substring(0, cursorPos);
      const afterText = textarea.value.substring(cursorPos);
      
      // マーカーを2つ挿入（開始と終了）
      const markerPair = marker + marker;
      const newValue = beforeText + markerPair + afterText;
      
      textarea.value = newValue;
      
      // カーソルをマーカーの間に配置
      newStart = cursorPos + marker.length;
      newEnd = newStart;
    }

    // カーソル位置を設定
    textarea.setSelectionRange(newStart, newEnd);
    textarea.focus();
  }

  /**
   * 太字変換（Ctrl+B）
   */
  function handleBold(event) {
    if (event.ctrlKey && event.key === 'b' && !event.shiftKey && !event.altKey) {
      const textarea = getTextarea();
      if (textarea && document.activeElement === textarea) {
        event.preventDefault();
        toggleMarkdown(textarea, '**');
      }
    }
  }

  /**
   * 打ち消し（Ctrl+Shift+X）
   */
  function handleStrikethrough(event) {
    if (event.ctrlKey && event.shiftKey && event.key === 'X' && !event.altKey) {
      const textarea = getTextarea();
      if (textarea && document.activeElement === textarea) {
        event.preventDefault();
        toggleMarkdown(textarea, '~~');
      }
    }
  }

  /**
   * キーボードイベントハンドラー
   */
  function handleKeyDown(event) {
    handleBold(event);
    handleStrikethrough(event);
  }

  // イベントリスナーを追加
  document.addEventListener('keydown', handleKeyDown, true);

  console.log('Backlog Markdown Helper: 初期化完了');
  console.log('- Ctrl+B: 太字変換');
  console.log('- Ctrl+Shift+X: 打ち消し');

  // クリーンアップ関数（必要に応じて）
  window.backlogMarkdownHelperCleanup = function() {
    document.removeEventListener('keydown', handleKeyDown, true);
    console.log('Backlog Markdown Helper: イベントリスナーを削除しました');
  };
})();
