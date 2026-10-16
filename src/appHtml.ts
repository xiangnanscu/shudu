// HTML, CSS and JS for Kids Sudoku SPA
export const APP_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>🌟 童趣数独乐园 - 儿童启蒙数独</title>
  <meta name="description" content="专为儿童设计的趣味数独单页游戏，从4宫格启蒙开始，炫彩数字模式，智能启发式提示与正向奖励！">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🧩</text></svg>">
  <style>
    :root {
      --primary: #FF6B6B;
      --primary-hover: #EE5253;
      --secondary: #48DBFB;
      --accent: #FECA57;
      --accent-green: #1DD1A1;
      --accent-purple: #9B59B6;
      --bg-gradient: linear-gradient(135deg, #FFF9E6 0%, #E8F7FE 50%, #F5E8FE 100%);
      --card-bg: rgba(255, 255, 255, 0.95);
      --board-bg: #FFFFFF;
      --cell-bg: #F8FAFC;
      --cell-initial: #EFF6FF;
      --cell-selected: #DFF9FB;
      --cell-highlight: #FFF2D6;
      --cell-match: #E3F2FD;
      --cell-conflict: #FFD2D2;
      --cell-hint: #FFF3CD;
      --border-thick: #2C3E50;
      --border-thin: #CBD5E1;
      --font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Comic Sans MS", cursive, sans-serif;
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-sm: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
      --shadow-md: 0 8px 16px -2px rgba(0, 0, 0, 0.1);
      --shadow-lg: 0 14px 28px rgba(0, 0, 0, 0.12);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
      -webkit-user-select: none;
    }

    body {
      font-family: var(--font-family);
      background: var(--bg-gradient);
      min-height: 100vh;
      min-height: -webkit-fill-available;
      display: flex;
      flex-direction: column;
      align-items: center;
      color: #2D3748;
      overflow-x: hidden;
      touch-action: manipulation;
    }

    /* Container */
    .app-container {
      width: 100%;
      max-width: 540px;
      padding: 6px 12px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }

    /* Header */
    header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 2px 2px;
    }

    .brand-title {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 1.25rem;
      font-weight: 800;
      background: linear-gradient(45deg, #FF6B6B, #FF9F43, #1DD1A1, #54A0FF);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-shadow: 0 2px 4px rgba(0,0,0,0.05);
      letter-spacing: -0.5px;
    }

    .brand-title .logo-icon {
      font-size: 1.45rem;
      -webkit-text-fill-color: initial;
      animation: gentle-bounce 2s infinite ease-in-out;
    }

    @keyframes gentle-bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-3px); }
    }

    .top-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .icon-btn {
      background: var(--card-bg);
      border: 2px solid #E2E8F0;
      border-radius: 50%;
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.05rem;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .icon-btn:hover {
      transform: scale(1.08);
      border-color: var(--secondary);
    }

    .icon-btn:active {
      transform: scale(0.92);
    }

    .icon-btn.muted {
      opacity: 0.5;
      filter: grayscale(1);
    }

    /* Level Selector */
    .selection-panel {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 5px;
      background: var(--card-bg);
      padding: 6px 10px;
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-sm);
      border: 2px solid #F1F5F9;
    }

    .selector-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }

    .selector-label {
      font-size: 0.8rem;
      font-weight: 700;
      color: #64748B;
      display: flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
    }

    .segmented-group {
      display: flex;
      background: #F1F5F9;
      padding: 2px;
      border-radius: var(--radius-md);
      gap: 3px;
      flex: 1;
      justify-content: flex-end;
    }

    .seg-btn {
      border: none;
      background: transparent;
      padding: 4px 8px;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 700;
      color: #64748B;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 3px;
      transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
      white-space: nowrap;
    }

    .seg-btn.active {
      background: #FFFFFF;
      color: var(--primary);
      box-shadow: 0 2px 6px rgba(255, 107, 107, 0.25);
      transform: scale(1.02);
    }

    .seg-btn:hover:not(.active) {
      color: #334155;
    }

    /* Stats Bar (Timer, Difficulty, Star count) */
    .stats-bar {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 12px;
      font-size: 0.88rem;
      font-weight: 700;
      color: #475569;
    }

    .stat-pill {
      display: flex;
      align-items: center;
      gap: 5px;
      background: rgba(255, 255, 255, 0.8);
      padding: 4px 10px;
      border-radius: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid #E2E8F0;
    }

    .star-count {
      color: #F59E0B;
    }

    /* Helper Bubble (Owl Guide) */
    .guide-banner {
      width: 100%;
      background: #FFFFFF;
      border-radius: var(--radius-md);
      padding: 5px 10px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: var(--shadow-sm);
      border: 2px solid #FEF08A;
      position: relative;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .guide-banner:hover {
      border-color: #FACC15;
    }

    .guide-avatar {
      font-size: 1.5rem;
      line-height: 1;
      animation: pulse-avatar 2s infinite ease-in-out;
      flex-shrink: 0;
    }

    @keyframes pulse-avatar {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1) rotate(5deg); }
    }

    .guide-text-wrap {
      flex: 1;
      overflow: hidden;
    }

    .guide-title {
      font-size: 0.8rem;
      font-weight: 800;
      color: #D97706;
      margin-bottom: 1px;
    }

    .guide-desc {
      font-size: 0.76rem;
      color: #475569;
      line-height: 1.25;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }

    .guide-btn-action {
      background: #FEF3C7;
      border: 1px solid #FDE68A;
      color: #B45309;
      padding: 3px 7px;
      border-radius: 10px;
      font-size: 0.72rem;
      font-weight: 700;
      white-space: nowrap;
    }

    /* Sudoku Board Wrapper */
    .board-wrapper {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin: 2px 0;
    }

    .sudoku-board {
      width: 100%;
      aspect-ratio: 1 / 1;
      background: #2C3E50;
      border-radius: var(--radius-lg);
      padding: 6px;
      box-shadow: var(--shadow-lg);
      display: grid;
      gap: 2px;
      position: relative;
    }

    .sudoku-board[data-size="4"] {
      max-width: min(340px, 80vw, 38vh);
      grid-template-columns: repeat(4, 1fr);
      grid-template-rows: repeat(4, 1fr);
    }

    .sudoku-board[data-size="6"] {
      max-width: min(370px, 85vw, 40vh);
      grid-template-columns: repeat(6, 1fr);
      grid-template-rows: repeat(6, 1fr);
    }

    .sudoku-board[data-size="9"] {
      max-width: min(400px, 92vw, 43vh);
      grid-template-columns: repeat(9, 1fr);
      grid-template-rows: repeat(9, 1fr);
    }

    /* Cells */
    .cell {
      background: var(--cell-bg);
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
      font-weight: 800;
      cursor: pointer;
      position: relative;
      transition: background-color 0.15s ease, transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.05);
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      user-select: none;
    }

    .sudoku-board[data-size="6"] .cell {
      font-size: 1.45rem;
      border-radius: 6px;
    }

    .sudoku-board[data-size="9"] .cell {
      font-size: 1.15rem;
      border-radius: 4px;
    }

    /* Cell States */
    .cell.initial {
      background: #F1F5F9;
      color: #1E293B;
      font-weight: 900;
    }

    .cell.user-filled {
      color: #2563EB;
      background: #FFFFFF;
    }

    .cell.highlight-rowcol {
      background: #FEF9C3 !important; /* Soft yellow row/col guide */
    }

    .cell.highlight-box {
      background: #FEF08A !important; /* Richer yellow box guide */
    }

    .cell.match-number {
      background: #BAE6FD !important; /* Light blue same number match */
    }

    .cell.selected {
      background: #67E8F9 !important; /* Bright cyan selected cell */
      transform: scale(1.04);
      z-index: 5;
      box-shadow: 0 0 0 3px #0284C7, 0 4px 10px rgba(2, 132, 199, 0.3) !important;
    }

    .cell.hint-group {
      background: #FEF9C3 !important;
      border: 1px dashed #EAB308 !important;
    }

    .cell.hint-focus {
      background: #FDE047 !important;
      animation: hint-glow 1s infinite alternate ease-in-out;
      z-index: 6;
      box-shadow: 0 0 0 3px #EAB308, 0 0 16px #EAB308 !important;
    }

    @keyframes hint-glow {
      0% { transform: scale(1); filter: brightness(1); }
      100% { transform: scale(1.08); filter: brightness(1.15); }
    }

    .cell.conflict {
      background: #FECACA !important;
      color: #DC2626 !important;
      animation: wobble 0.4s ease;
      box-shadow: 0 0 0 2px #EF4444 !important;
    }

    @keyframes wobble {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-4px) rotate(-3deg); }
      40%, 80% { transform: translateX(4px) rotate(3deg); }
    }

    .cell.just-filled {
      animation: pop-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    @keyframes pop-in {
      0% { transform: scale(0.6); opacity: 0; }
      80% { transform: scale(1.15); }
      100% { transform: scale(1); opacity: 1; }
    }

    /* Visual Box Borders for 4x4, 6x6, 9x9 */
    /* 4x4: 2x2 boxes */
    .sudoku-board[data-size="4"] .cell:nth-child(2n) {
      margin-right: 4px;
    }
    .sudoku-board[data-size="4"] .cell:nth-child(4n) {
      margin-right: 0;
    }
    .sudoku-board[data-size="4"] .cell:nth-child(n+5):nth-child(-n+8) {
      margin-bottom: 4px;
    }

    /* 6x6: 2x3 boxes (2 rows, 3 cols) */
    .sudoku-board[data-size="6"] .cell:nth-child(3n) {
      margin-right: 4px;
    }
    .sudoku-board[data-size="6"] .cell:nth-child(6n) {
      margin-right: 0;
    }
    .sudoku-board[data-size="6"] .cell:nth-child(n+7):nth-child(-n+12),
    .sudoku-board[data-size="6"] .cell:nth-child(n+19):nth-child(-n+24) {
      margin-bottom: 4px;
    }

    /* 9x9: 3x3 boxes */
    .sudoku-board[data-size="9"] .cell:nth-child(3n) {
      margin-right: 3px;
    }
    .sudoku-board[data-size="9"] .cell:nth-child(9n) {
      margin-right: 0;
    }
    .sudoku-board[data-size="9"] .cell:nth-child(n+19):nth-child(-n+27),
    .sudoku-board[data-size="9"] .cell:nth-child(n+46):nth-child(-n+54) {
      margin-bottom: 3px;
    }

    /* Pencil Notes in cell */
    .notes-grid {
      position: absolute;
      inset: 2px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      pointer-events: none;
    }

    .note-item {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.65rem;
      font-weight: 700;
      color: #64748B;
    }

    /* Action Tools Bar (Hint, Notes, Erase, Undo) - 暂时隐藏 */
    .action-tools {
      display: none !important;
      width: 100%;
      justify-content: space-around;
      gap: 6px;
      margin: 2px 0;
    }

    .tool-btn {
      flex: 1;
      background: var(--card-bg);
      border: 2px solid #E2E8F0;
      border-radius: var(--radius-md);
      padding: 5px 3px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .tool-btn:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .tool-btn:active {
      transform: translateY(1px);
    }

    .tool-btn .btn-icon {
      font-size: 1.15rem;
      line-height: 1;
    }

    .tool-btn .btn-text {
      font-size: 0.72rem;
      font-weight: 700;
      color: #475569;
    }

    .tool-btn.highlight-hint {
      background: linear-gradient(135deg, #FEF08A, #FDE047);
      border-color: #EAB308;
      animation: pulse-hint-btn 2s infinite;
    }

    @keyframes pulse-hint-btn {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.04); box-shadow: 0 0 12px rgba(234, 179, 8, 0.4); }
    }

    .tool-btn.active-note {
      background: #E0E7FF;
      border-color: #6366F1;
    }
    .tool-btn.active-note .btn-text {
      color: #4338CA;
    }

    /* Keypad (Input Symbols/Numbers) */
    .keypad-container {
      width: 100%;
      background: var(--card-bg);
      border-radius: var(--radius-md);
      padding: 6px 8px;
      box-shadow: var(--shadow-md);
      border: 2px solid #F1F5F9;
    }

    .keypad {
      display: grid;
      gap: 6px;
      width: 100%;
    }

    .keypad[data-size="4"] {
      grid-template-columns: repeat(4, 1fr);
    }

    .keypad[data-size="6"] {
      grid-template-columns: repeat(6, 1fr);
    }

    .keypad[data-size="9"] {
      grid-template-columns: repeat(5, 1fr);
    }

    .key-btn {
      aspect-ratio: 1 / 1;
      max-height: 52px;
      background: #FFFFFF;
      border: 2px solid #CBD5E1;
      border-radius: var(--radius-md);
      font-size: 1.55rem;
      font-weight: 800;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      transition: all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 2px 0 #94A3B8;
    }

    .keypad[data-size="6"] .key-btn {
      max-height: 48px;
      font-size: 1.35rem;
    }

    .keypad[data-size="9"] .key-btn {
      font-size: 1.15rem;
      max-height: 42px;
    }

    .key-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 0 #94A3B8;
      border-color: #94A3B8;
    }

    .key-btn:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #94A3B8;
    }

    .key-btn.completed {
      opacity: 0.45;
      background: #F1F5F9;
      border-color: #E2E8F0;
      box-shadow: none;
      cursor: not-allowed;
    }

    .key-badge {
      position: absolute;
      top: 2px;
      right: 2px;
      font-size: 0.65rem;
      font-weight: 800;
      background: #3B82F6;
      color: #FFFFFF;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .key-btn.completed .key-badge {
      background: #10B981;
    }

    /* Erase button below keypad */
    .erase-btn {
      width: 100%;
      margin-top: 6px;
      padding: 8px 10px;
      background: #FFFFFF;
      border: 2px solid #CBD5E1;
      border-radius: var(--radius-md);
      font-size: 1rem;
      font-weight: 800;
      color: #475569;
      cursor: pointer;
      box-shadow: 0 2px 0 #94A3B8;
      transition: all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .erase-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 3px 0 #94A3B8;
    }

    .erase-btn:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #94A3B8;
    }

    /* Colorful Numbers Style */
    .num-color-1 { color: #EF4444; }
    .num-color-2 { color: #F97316; }
    .num-color-3 { color: #EAB308; }
    .num-color-4 { color: #10B981; }
    .num-color-5 { color: #06B6D4; }
    .num-color-6 { color: #3B82F6; }
    .num-color-7 { color: #8B5CF6; }
    .num-color-8 { color: #EC4899; }
    .num-color-9 { color: #14B8A6; }

    /* Modal / Popups */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      padding: 16px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .modal-overlay.active {
      opacity: 1;
      pointer-events: auto;
    }

    .modal-card {
      background: #FFFFFF;
      width: 100%;
      max-width: 420px;
      border-radius: 24px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      border: 4px solid #FEF08A;
      transform: scale(0.9);
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative;
    }

    .modal-overlay.active .modal-card {
      transform: scale(1);
    }

    .modal-close-btn {
      position: absolute;
      top: 14px;
      right: 14px;
      background: #F1F5F9;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748B;
    }

    .modal-icon-badge {
      font-size: 3.5rem;
      line-height: 1;
      margin-bottom: 12px;
      animation: pop-modal 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    @keyframes pop-modal {
      0% { transform: scale(0); }
      70% { transform: scale(1.2); }
      100% { transform: scale(1); }
    }

    .modal-title {
      font-size: 1.5rem;
      font-weight: 800;
      color: #1E293B;
      margin-bottom: 8px;
    }

    .modal-desc {
      font-size: 0.95rem;
      color: #475569;
      line-height: 1.5;
      margin-bottom: 18px;
    }

    .modal-actions {
      display: flex;
      gap: 12px;
      width: 100%;
    }

    .btn-primary {
      flex: 1;
      background: linear-gradient(135deg, #FF6B6B, #FF8E53);
      color: #FFFFFF;
      border: none;
      padding: 12px 18px;
      border-radius: var(--radius-md);
      font-size: 1rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(255, 107, 107, 0.35);
      transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(255, 107, 107, 0.45);
    }

    .btn-secondary {
      flex: 1;
      background: #F1F5F9;
      color: #475569;
      border: 2px solid #E2E8F0;
      padding: 12px 18px;
      border-radius: var(--radius-md);
      font-size: 1rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-secondary:hover {
      background: #E2E8F0;
    }

    /* Confetti Canvas */
    #confetti-canvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 99;
    }

    /* Toast Message */
    .toast-pill {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: #1E293B;
      color: #FFFFFF;
      padding: 10px 20px;
      border-radius: 30px;
      font-size: 0.9rem;
      font-weight: 700;
      box-shadow: var(--shadow-lg);
      z-index: 200;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .toast-pill.show {
      transform: translateX(-50%) translateY(0);
    }

    /* Responsive adjustments */
    @media (max-width: 400px) {
      .app-container {
        padding: 6px 10px 14px;
      }
      .brand-title {
        font-size: 1.15rem;
      }
      .seg-btn {
        padding: 5px 8px;
        font-size: 0.75rem;
      }
      .sudoku-board {
        padding: 4px;
      }
    }

    /* =========================================================
       PARENT DASHBOARD & GATE STYLES (WeChat Mini-Program Style)
       ========================================================= */
    .parent-modal-card {
      max-width: 480px;
      width: 100%;
      max-height: 88vh;
      padding: 16px 14px 12px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 4px solid #BFDBFE;
      text-align: left;
    }

    .parent-dash-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding-bottom: 8px;
      border-bottom: 1px solid #F1F5F9;
      margin-bottom: 6px;
    }

    .dash-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .dash-header-icon {
      font-size: 1.6rem;
      line-height: 1;
    }

    .dash-title {
      font-size: 1.1rem;
      font-weight: 800;
      color: #1E293B;
      margin: 0;
      line-height: 1.2;
    }

    .dash-subtitle {
      font-size: 0.72rem;
      color: #64748B;
      display: block;
      margin-top: 2px;
    }

    .time-range-bar {
      display: flex;
      background: #F1F5F9;
      border-radius: 10px;
      padding: 3px;
      gap: 4px;
      width: 100%;
      margin: 6px 0 10px;
    }

    .range-btn {
      flex: 1;
      border: none;
      background: transparent;
      padding: 5px 0;
      border-radius: 7px;
      font-weight: 700;
      font-size: 0.78rem;
      color: #64748B;
      cursor: pointer;
      transition: all 0.2s ease;
      text-align: center;
    }

    .range-btn.active {
      background: #FFFFFF;
      color: #1E293B;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
    }

    .parent-dash-body {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding-right: 2px;
      width: 100%;
      -webkit-overflow-scrolling: touch;
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 10px;
    }

    .kpi-card {
      border-radius: 12px;
      padding: 9px 10px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid transparent;
      text-align: left;
    }

    .kpi-blue   { background: #EFF6FF; border-color: #DBEAFE; }
    .kpi-green  { background: #ECFDF5; border-color: #A7F3D0; }
    .kpi-amber  { background: #FFFBEB; border-color: #FDE68A; }
    .kpi-purple { background: #F5F3FF; border-color: #DDD6FE; }

    .kpi-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2px;
    }

    .kpi-label {
      font-size: 0.72rem;
      font-weight: 700;
      color: #475569;
    }

    .kpi-badge {
      font-size: 0.62rem;
      font-weight: 700;
      padding: 1px 5px;
      border-radius: 5px;
      background: #DBEAFE;
      color: #1D4ED8;
    }

    .kpi-badge.green-badge  { background: #D1FAE5; color: #047857; }
    .kpi-badge.amber-badge  { background: #FEF3C7; color: #B45309; }
    .kpi-badge.purple-badge { background: #EDE9FE; color: #6D28D9; }

    .kpi-value-wrap {
      display: flex;
      align-items: baseline;
      gap: 2px;
      margin: 1px 0;
    }

    .kpi-num {
      font-size: 1.35rem;
      font-weight: 900;
      color: #0F172A;
      line-height: 1.1;
    }

    .kpi-unit {
      font-size: 0.72rem;
      font-weight: 700;
      color: #64748B;
    }

    .kpi-subtext {
      font-size: 0.68rem;
      color: #64748B;
      margin-top: 1px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .dash-section {
      background: #FFFFFF;
      border-radius: 12px;
      border: 1px solid #E2E8F0;
      padding: 9px 10px;
      margin-bottom: 8px;
    }

    .section-title-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }

    .section-title {
      font-size: 0.8rem;
      font-weight: 800;
      color: #1E293B;
    }

    .section-sub-tag {
      font-size: 0.7rem;
      color: #94A3B8;
    }

    .chart-metric-toggle {
      display: flex;
      background: #F1F5F9;
      border-radius: 6px;
      padding: 2px;
      gap: 2px;
    }

    .metric-btn {
      border: none;
      background: transparent;
      padding: 2px 7px;
      font-size: 0.68rem;
      font-weight: 700;
      border-radius: 4px;
      color: #64748B;
      cursor: pointer;
    }

    .metric-btn.active {
      background: #FFFFFF;
      color: #1E293B;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
    }

    .chart-box {
      width: 100%;
      min-height: 125px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .chart-interactive-tip {
      font-size: 0.7rem;
      color: #64748B;
      text-align: center;
      margin-top: 4px;
      min-height: 16px;
    }

    .recent-records-list {
      display: flex;
      flex-direction: column;
      gap: 5px;
      max-height: 140px;
      overflow-y: auto;
    }

    .record-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #F8FAFC;
      border: 1px solid #F1F5F9;
      border-radius: 8px;
      padding: 5px 8px;
      font-size: 0.75rem;
    }

    .record-left {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .record-size-tag {
      font-size: 0.68rem;
      font-weight: 800;
      padding: 2px 5px;
      border-radius: 5px;
    }

    .tag-size-4 { background: #FEF3C7; color: #B45309; }
    .tag-size-6 { background: #EFF6FF; color: #1D4ED8; }
    .tag-size-9 { background: #FDF2F8; color: #BE185D; }

    .record-details {
      display: flex;
      flex-direction: column;
    }

    .record-time-meta {
      font-weight: 700;
      color: #334155;
    }

    .record-stat-meta {
      font-size: 0.65rem;
      color: #64748B;
    }

    .record-right {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .record-status-tag {
      font-size: 0.68rem;
      font-weight: 700;
      padding: 1px 5px;
      border-radius: 5px;
    }

    .status-completed { background: #DCFCE7; color: #15803D; }
    .status-incomplete { background: #F1F5F9; color: #64748B; }

    .empty-records-box {
      text-align: center;
      padding: 14px 0;
      color: #94A3B8;
      font-size: 0.75rem;
    }

    .parent-dash-footer {
      display: flex;
      gap: 8px;
      width: 100%;
      padding-top: 8px;
      border-top: 1px solid #F1F5F9;
      margin-top: 4px;
    }

    .btn-dash-action {
      flex: 1;
      border: 1px solid #CBD5E1;
      background: #F8FAFC;
      color: #334155;
      font-size: 0.78rem;
      font-weight: 800;
      padding: 8px 10px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;
    }

    .btn-dash-action:hover {
      background: #F1F5F9;
    }

    .btn-dash-danger {
      color: #EF4444;
      border-color: #FECACA;
      background: #FEF2F2;
      flex: 0 0 auto;
      padding: 8px 10px;
    }

    .btn-dash-danger:hover {
      background: #FEE2E2;
    }

    .gate-opt-btn {
      background: #F8FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 12px;
      padding: 12px 6px;
      font-size: 1.25rem;
      font-weight: 800;
      color: #1E293B;
      cursor: pointer;
      transition: all 0.2s;
    }

    .gate-opt-btn:active {
      transform: scale(0.95);
      background: #E2E8F0;
    }
  </style>
</head>
<body>
  <canvas id="confetti-canvas"></canvas>

  <div class="app-container">
    <!-- Header -->
    <header>
      <div class="brand-title">
        <span class="logo-icon">🧩</span>
        <span>童趣数独乐园</span>
      </div>
      <div class="top-controls">
        <button id="btn-sound" class="icon-btn" title="开关音效">🔊</button>
        <button id="btn-voice" class="icon-btn" title="语音朗读">🗣️</button>
        <button id="btn-trophy" class="icon-btn" title="我的成就">🏆</button>
        <button id="btn-parent-stats" class="icon-btn" title="家长学情看板">📊</button>
        <button id="btn-rules" class="icon-btn" title="怎么玩？">❓</button>
      </div>
    </header>

    <!-- Selection Panel (Size) -->
    <div class="selection-panel">
      <!-- Grid Size Selector (From 4x4) -->
      <div class="selector-row" style="width: 100%;">
        <div class="selector-label">
          <span>📐 宫格选择:</span>
        </div>
        <div class="segmented-group" id="size-selector">
          <button class="seg-btn active" data-size="4">4 宫格 (启蒙)</button>
          <button class="seg-btn" data-size="6">6 宫格 (进阶)</button>
          <button class="seg-btn" data-size="9">9 宫格 (挑战)</button>
        </div>
      </div>
    </div>

    <!-- Stats Bar -->
    <div class="stats-bar">
      <div class="stat-pill">
        <span>⏱️ 时间:</span>
        <span id="timer-display">00:00</span>
      </div>
      <div class="stat-pill">
        <span class="star-count">⭐ 星星:</span>
        <span id="total-stars">0</span>
      </div>
      <div class="stat-pill">
        <button id="btn-restart" style="border:none;background:transparent;cursor:pointer;font-weight:700;color:#2563EB;display:flex;align-items:center;gap:3px;">
          <span>🔄 换一题</span>
        </button>
      </div>
    </div>

    <!-- Owl Guide Banner / Smart Hint Prompt (4宫格专属) -->
    <div class="guide-banner" id="guide-banner" title="点击获取猫头鹰博士的启发提示">
      <div class="guide-avatar">🦉</div>
      <div class="guide-text-wrap">
        <div class="guide-title" id="guide-title">猫头鹰博士小课堂</div>
        <div class="guide-desc" id="guide-desc">每一横排、竖排和彩色四方格里，每个数字只能出现一次哦！</div>
      </div>
      <button class="guide-btn-action" id="guide-action-btn">💡 提个醒</button>
    </div>

    <!-- Sudoku Board -->
    <div class="board-wrapper">
      <div class="sudoku-board" id="sudoku-board" data-size="4">
        <!-- Cells generated by JS -->
      </div>
    </div>

    <!-- Action Tools (暂时隐藏) -->
    <div class="action-tools" style="display: none;">
      <button class="tool-btn highlight-hint" id="btn-hint" title="猫头鹰博士启发提示">
        <span class="btn-icon">💡</span>
        <span class="btn-text">提个醒</span>
      </button>
      <button class="tool-btn" id="btn-note" title="候选小草稿">
        <span class="btn-icon">✏️</span>
        <span class="btn-text">草稿: 关</span>
      </button>
      <button class="tool-btn" id="btn-erase" title="擦除选中的格子">
        <span class="btn-icon">🧹</span>
        <span class="btn-text">擦除</span>
      </button>
      <button class="tool-btn" id="btn-undo" title="撤销上一步">
        <span class="btn-icon">↩️</span>
        <span class="btn-text">撤销</span>
      </button>
      <button class="tool-btn" id="btn-check" title="检查盘面">
        <span class="btn-icon">✨</span>
        <span class="btn-text">检查</span>
      </button>
    </div>

    <!-- Keypad Input Panel -->
    <div class="keypad-container">
      <div class="keypad" id="keypad" data-size="4">
        <!-- Keys generated by JS -->
      </div>
      <button class="erase-btn" id="btn-erase-main" title="擦除选中的格子">🧹 擦掉这个格子</button>
    </div>
  </div>

  <!-- Hint Dialog Modal -->
  <div class="modal-overlay" id="hint-modal">
    <div class="modal-card">
      <button class="modal-close-btn" id="close-hint-modal">×</button>
      <div class="modal-icon-badge">🦉</div>
      <div class="modal-title" id="hint-modal-title">发现一条小线索！</div>
      <div class="modal-desc" id="hint-modal-desc">
        仔细看横向的第 1 排，只剩最后 1 个空位啦！这一排唯独缺少【数字 3】，快把它填上吧！
      </div>
      <div class="modal-actions">
        <button class="btn-secondary" id="hint-modal-self">我自己填 🧠</button>
        <button class="btn-primary" id="hint-modal-fill">帮我填上 ✍️</button>
      </div>
    </div>
  </div>

  <!-- Victory Dialog Modal -->
  <div class="modal-overlay" id="victory-modal">
    <div class="modal-card">
      <div class="modal-icon-badge">🎉</div>
      <div class="modal-title">太棒啦！闯关成功！</div>
      <div class="modal-desc" id="victory-desc">
        你用敏锐的观察力完成了这道数独！真是一名出色的数独小天才！
      </div>
      <div style="font-size:2.2rem;margin-bottom:14px;">⭐⭐⭐</div>
      <div class="modal-actions">
        <button class="btn-secondary" id="victory-again">再来一题 🔄</button>
        <button class="btn-primary" id="victory-next">挑战更高难度 🚀</button>
      </div>
    </div>
  </div>

  <!-- Trophy & Achievements Modal -->
  <div class="modal-overlay" id="trophy-modal">
    <div class="modal-card">
      <button class="modal-close-btn" id="close-trophy-modal">×</button>
      <div class="modal-icon-badge">🏆</div>
      <div class="modal-title">我的荣誉勋章墙</div>
      <div class="modal-desc" style="text-align:left;width:100%;">
        <div style="background:#F8FAFC;padding:12px;border-radius:12px;margin-bottom:10px;">
          <div style="font-weight:800;color:#1E293B;margin-bottom:6px;">🌟 星星总数: <span id="trophy-stars">0</span> 颗</div>
          <div style="font-size:0.85rem;color:#64748B;">4宫格通关: <span id="trophy-4">0</span> 次 | 6宫格: <span id="trophy-6">0</span> 次 | 9宫格: <span id="trophy-9">0</span> 次</div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;">
          <div style="background:#FFFBEB;padding:10px 4px;border-radius:10px;border:1px solid #FEF3C7;">
            <div style="font-size:1.6rem;">🐣</div>
            <div style="font-size:0.75rem;font-weight:700;margin-top:4px;">启蒙萌新</div>
          </div>
          <div style="background:#EFF6FF;padding:10px 4px;border-radius:10px;border:1px solid #DBEAFE;">
            <div style="font-size:1.6rem;">🔢</div>
            <div style="font-size:0.75rem;font-weight:700;margin-top:4px;">数字达人</div>
          </div>
          <div style="background:#FDF2F8;padding:10px 4px;border-radius:10px;border:1px solid #FCE7F3;">
            <div style="font-size:1.6rem;">👑</div>
            <div style="font-size:0.75rem;font-weight:700;margin-top:4px;">数独小博士</div>
          </div>
        </div>
      </div>
      <div class="modal-actions" style="margin-top:14px;">
        <button class="btn-primary" id="close-trophy-btn">继续挑战 🚀</button>
      </div>
    </div>
  </div>

  <!-- Rules Modal -->
  <div class="modal-overlay" id="rules-modal">
    <div class="modal-card">
      <button class="modal-close-btn" id="close-rules-modal">×</button>
      <div class="modal-icon-badge">📖</div>
      <div class="modal-title">数独小秘密</div>
      <div class="modal-desc" style="text-align:left;font-size:0.9rem;line-height:1.6;">
        <p>👋 嗨！欢迎来到数独乐园，规则非常简单有趣：</p>
        <p style="margin-top:6px;">1️⃣ <b>横排排排坐</b>：每一横排里，每个数字只能出现一次！</p>
        <p style="margin-top:6px;">2️⃣ <b>竖排站成队</b>：每一竖排里，每个数字也只能出现一次！</p>
        <p style="margin-top:6px;">3️⃣ <b>四方小院子</b>：每一个粗线框住的彩色小院子里，所有数字都要到齐，不能重复哦！</p>
        <p style="margin-top:6px;">💡 <b>小技巧</b>：在4宫格想不出时，点击【提个醒】，猫头鹰博士会来帮你！</p>
        <p style="margin-top:6px;">🧹 <b>擦除小妙招</b>：先点一下要擦掉的格子，再点下面的【🧹 擦掉这个格子】就可以清空它哦！</p>
      </div>
      <div class="modal-actions">
        <button class="btn-primary" id="close-rules-btn">我懂啦，去玩！✨</button>
      </div>
    </div>
  </div>

  <!-- Parental Gate Modal (防幼儿误触验证) -->
  <div class="modal-overlay" id="parent-gate-modal">
    <div class="modal-card" style="max-width: 350px; border-color: #BFDBFE;">
      <button class="modal-close-btn" id="close-parent-gate-modal">×</button>
      <div class="modal-icon-badge">🔒</div>
      <div class="modal-title" style="font-size: 1.25rem;">家长身份验证</div>
      <div class="modal-desc" style="margin-bottom: 12px; font-size: 0.9rem;">
        为了防止小朋友误入，请点击正确答案：
        <div id="gate-question-text" style="font-size: 1.5rem; font-weight: 800; color: #1E293B; margin: 12px 0; background: #F8FAFC; padding: 10px; border-radius: 12px; border: 2px dashed #93C5FD; letter-spacing: 2px;">--</div>
      </div>
      <div class="gate-options-grid" id="gate-options-container" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 100%;">
        <!-- Dynamic options -->
      </div>
      <div id="gate-error-hint" style="font-size: 0.8rem; color: #EF4444; font-weight: 700; margin-top: 10px; min-height: 18px;"></div>
    </div>
  </div>

  <!-- Parent Dashboard Modal (家长学情统计看板) -->
  <div class="modal-overlay" id="parent-stats-modal">
    <div class="modal-card parent-modal-card">
      <button class="modal-close-btn" id="close-parent-stats-modal">×</button>
      <div class="parent-dash-header">
        <div class="dash-title-wrap">
          <span class="dash-header-icon">📊</span>
          <div class="dash-header-text">
            <h3 class="dash-title">宝贝学情统计看板</h3>
            <span class="dash-subtitle">多维数据追踪 · 见证专注与逻辑进阶</span>
          </div>
        </div>
      </div>

      <!-- Time Range Bar -->
      <div class="time-range-bar" id="stats-range-bar">
        <button class="range-btn active" data-range="today">今日</button>
        <button class="range-btn" data-range="7days">近 7 天</button>
        <button class="range-btn" data-range="30days">近 30 天</button>
        <button class="range-btn" data-range="all">全部</button>
      </div>

      <!-- Dashboard Scrollable Body -->
      <div class="parent-dash-body">
        <!-- 4 KPI Cards (2x2 Grid) -->
        <div class="kpi-grid">
          <!-- Card 1: Completed Puzzles -->
          <div class="kpi-card kpi-blue">
            <div class="kpi-top">
              <span class="kpi-label">🧩 完成题数</span>
              <span class="kpi-badge" id="kpi-completed-tag">通关</span>
            </div>
            <div class="kpi-value-wrap">
              <span class="kpi-num" id="kpi-completed-count">0</span>
              <span class="kpi-unit">道</span>
            </div>
            <div class="kpi-subtext" id="kpi-size-breakdown">4宫: 0 | 6宫: 0 | 9宫: 0</div>
          </div>

          <!-- Card 2: Accuracy Rate -->
          <div class="kpi-card kpi-green">
            <div class="kpi-top">
              <span class="kpi-label">🎯 填数正确率</span>
              <span class="kpi-badge green-badge">准确率</span>
            </div>
            <div class="kpi-value-wrap">
              <span class="kpi-num" id="kpi-accuracy-rate">100</span>
              <span class="kpi-unit">%</span>
            </div>
            <div class="kpi-subtext" id="kpi-accuracy-sub">有效落子 0 次 · 纠错 0 次</div>
          </div>

          <!-- Card 3: Study Duration -->
          <div class="kpi-card kpi-amber">
            <div class="kpi-top">
              <span class="kpi-label">⏱️ 专注练习</span>
              <span class="kpi-badge amber-badge">时长</span>
            </div>
            <div class="kpi-value-wrap">
              <span class="kpi-num" id="kpi-total-minutes">0</span>
              <span class="kpi-unit">分钟</span>
            </div>
            <div class="kpi-subtext" id="kpi-avg-duration">平均每题 0 秒</div>
          </div>

          <!-- Card 4: Independence Index -->
          <div class="kpi-card kpi-purple">
            <div class="kpi-top">
              <span class="kpi-label">🦉 独立思考指数</span>
              <span class="kpi-badge purple-badge">自主</span>
            </div>
            <div class="kpi-value-wrap">
              <span class="kpi-num" id="kpi-independence-rate">100</span>
              <span class="kpi-unit">%</span>
            </div>
            <div class="kpi-subtext" id="kpi-hints-sub">自主通关 0 局 · 提示 0 次</div>
          </div>
        </div>

        <!-- Trend Chart Section -->
        <div class="dash-section">
          <div class="section-title-bar">
            <span class="section-title">📈 练习趋势分析</span>
            <div class="chart-metric-toggle" id="chart-metric-toggle">
              <button class="metric-btn active" data-metric="count">题数 🧩</button>
              <button class="metric-btn" data-metric="time">时长 ⏱️</button>
            </div>
          </div>
          <div class="chart-box" id="chart-svg-container">
            <!-- Dynamic SVG injected here -->
          </div>
          <div class="chart-interactive-tip" id="chart-touch-tip">💡 触摸或点击柱子查看当天详细学情</div>
        </div>

        <!-- Recent Records Section -->
        <div class="dash-section">
          <div class="section-title-bar">
            <span class="section-title">📋 最近练习明细</span>
            <span class="section-sub-tag" id="recent-records-count">最近流水</span>
          </div>
          <div class="recent-records-list" id="recent-records-list">
            <!-- Dynamic records list -->
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="parent-dash-footer">
        <button class="btn-dash-action" id="btn-copy-report">📋 复制学情简报</button>
        <button class="btn-dash-action btn-dash-danger" id="btn-clear-history">🗑️ 清空历史</button>
      </div>
    </div>
  </div>

  <!-- Toast Message -->
  <div class="toast-pill" id="toast-pill">
    <span id="toast-icon">✨</span>
    <span id="toast-text">提示信息</span>
  </div>

  <script>
    /* =========================================================
       1. SOUND & VOICE SYSTEM (Web Audio API & SpeechSynthesis)
       ========================================================= */
    class SoundManager {
      constructor() {
        this.enabled = true;
        this.voiceEnabled = true;
        this.ctx = null;
      }

      initCtx() {
        if (!this.ctx) {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (AudioContext) {
            this.ctx = new AudioContext();
          }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }

      playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.2) {
        if (!this.enabled) return;
        this.initCtx();
        if (!this.ctx) return;

        try {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

          gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start();
          osc.stop(this.ctx.currentTime + duration);
        } catch (e) {
          console.warn('Audio play error:', e);
        }
      }

      // Pop sound on cell tap
      playPop() {
        this.playTone(480, 'triangle', 0.08, 0.25);
      }

      // Nice fill tone (ascending pitch)
      playFill(num = 1) {
        const baseFreq = 300 + num * 60;
        this.playTone(baseFreq, 'sine', 0.14, 0.2);
        setTimeout(() => {
          this.playTone(baseFreq * 1.25, 'sine', 0.16, 0.15);
        }, 60);
      }

      // Soft wobble tone on conflict
      playConflict() {
        this.playTone(220, 'sawtooth', 0.25, 0.18);
        setTimeout(() => this.playTone(196, 'sawtooth', 0.25, 0.18), 120);
      }

      // Erase sound
      playErase() {
        this.playTone(320, 'triangle', 0.1, 0.15);
      }

      // Magic chime for hint
      playHint() {
        const notes = [523, 659, 784, 1046];
        notes.forEach((freq, idx) => {
          setTimeout(() => this.playTone(freq, 'sine', 0.2, 0.18), idx * 80);
        });
      }

      // Grand fanfare on victory
      playVictory() {
        const fanfare = [
          { f: 523.25, d: 0.15, t: 0 },
          { f: 659.25, d: 0.15, t: 150 },
          { f: 783.99, d: 0.2, t: 300 },
          { f: 1046.50, d: 0.5, t: 500 }
        ];
        fanfare.forEach(item => {
          setTimeout(() => this.playTone(item.f, 'triangle', item.d, 0.28), item.t);
        });
      }

      // Voice read aloud
      speak(text) {
        if (!this.voiceEnabled || !window.speechSynthesis) return;
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'zh-CN';
          utterance.rate = 1.05;
          utterance.pitch = 1.2; // Slightly higher, friendly pitch for kids
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          console.warn('Speech error:', e);
        }
      }
    }

    const sound = new SoundManager();

    /* =========================================================
       2. SUDOKU GENERATION & SOLVER (4x4, 6x6, 9x9)
       ========================================================= */
    const CONFIGS = {
      4: { size: 4, boxRows: 2, boxCols: 2, blanks: { easy: 5, normal: 8 } },
      6: { size: 6, boxRows: 2, boxCols: 3, blanks: { easy: 12, normal: 16 } },
      9: { size: 9, boxRows: 3, boxCols: 3, blanks: { easy: 30, normal: 42 } }
    };

    class SudokuEngine {
      static isValid(board, size, row, col, num) {
        const { boxRows, boxCols } = CONFIGS[size];
        for (let c = 0; c < size; c++) {
          if (c !== col && board[row][c] === num) return false;
        }
        for (let r = 0; r < size; r++) {
          if (r !== row && board[r][col] === num) return false;
        }
        const startRow = Math.floor(row / boxRows) * boxRows;
        const startCol = Math.floor(col / boxCols) * boxCols;
        for (let r = 0; r < boxRows; r++) {
          for (let c = 0; c < boxCols; c++) {
            const curR = startRow + r;
            const curC = startCol + c;
            if ((curR !== row || curC !== col) && board[curR][curC] === num) return false;
          }
        }
        return true;
      }

      static shuffle(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      }

      static countSolutions(board, size, count = { val: 0 }, maxSolutions = 2) {
        let emptyRow = -1;
        let emptyCol = -1;
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (board[r][c] === 0) {
              emptyRow = r;
              emptyCol = c;
              break;
            }
          }
          if (emptyRow !== -1) break;
        }

        if (emptyRow === -1) {
          count.val++;
          return count.val;
        }

        for (let num = 1; num <= size; num++) {
          if (this.isValid(board, size, emptyRow, emptyCol, num)) {
            board[emptyRow][emptyCol] = num;
            this.countSolutions(board, size, count, maxSolutions);
            board[emptyRow][emptyCol] = 0;
            if (count.val >= maxSolutions) return count.val;
          }
        }
        return count.val;
      }

      static generateSolution(size) {
        const board = Array.from({ length: size }, () => Array(size).fill(0));
        const nums = Array.from({ length: size }, (_, i) => i + 1);

        const fill = (r = 0, c = 0) => {
          if (r === size) return true;
          const nextR = c === size - 1 ? r + 1 : r;
          const nextC = c === size - 1 ? 0 : c + 1;

          const shuffled = this.shuffle(nums);
          for (const num of shuffled) {
            if (this.isValid(board, size, r, c, num)) {
              board[r][c] = num;
              if (fill(nextR, nextC)) return true;
              board[r][c] = 0;
            }
          }
          return false;
        };

        fill();
        return board;
      }

      static generatePuzzle(size, targetBlanks) {
        const solution = this.generateSolution(size);
        const puzzle = solution.map(row => [...row]);
        const positions = [];
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            positions.push([r, c]);
          }
        }
        const shuffled = this.shuffle(positions);
        let removed = 0;

        for (const [r, c] of shuffled) {
          if (removed >= targetBlanks) break;
          const temp = puzzle[r][c];
          puzzle[r][c] = 0;

          const copy = puzzle.map(row => [...row]);
          const count = { val: 0 };
          this.countSolutions(copy, size, count, 2);

          if (count.val !== 1) {
            puzzle[r][c] = temp;
          } else {
            removed++;
          }
        }

        return { puzzle, solution };
      }
    }

    /* =========================================================
       3. NUMBERS DEFINITION (Pure Numbers Mode)
       ========================================================= */
    const NUMBERS = {
      1: '1', 2: '2', 3: '3', 4: '4',
      5: '5', 6: '6', 7: '7', 8: '8', 9: '9'
    };

    /* =========================================================
       4. SMART HINT FOR KIDS (4-Grid Exclusive)
       ========================================================= */
    class HintService {
      static findHint(board, solution, initial, size) {
        const { boxRows, boxCols } = CONFIGS[size];

        // 1. Check for player mistakes/conflicts
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            const val = board[r][c];
            if (val !== 0 && !initial[r][c]) {
              // check conflict with board or difference from solution
              let conflict = false;
              for (let cc = 0; cc < size; cc++) {
                if (cc !== c && board[r][cc] === val) conflict = true;
              }
              for (let rr = 0; rr < size; rr++) {
                if (rr !== r && board[rr][c] === val) conflict = true;
              }
              const startR = Math.floor(r / boxRows) * boxRows;
              const startC = Math.floor(c / boxCols) * boxCols;
              for (let br = 0; br < boxRows; br++) {
                for (let bc = 0; bc < boxCols; bc++) {
                  const curR = startR + br;
                  const curC = startC + bc;
                  if ((curR !== r || curC !== c) && board[curR][curC] === val) conflict = true;
                }
              }

              if (conflict || val !== solution[r][c]) {
                return {
                  row: r,
                  col: c,
                  value: solution[r][c],
                  highlightCells: [[r, c]],
                  type: 'conflict',
                  title: '发现一个小别扭！',
                  desc: '第 ' + (r + 1) + ' 行第 ' + (c + 1) + ' 列的【数字 ' + val + '】好像与其他位置冲突了，点一下这个格子，再按【🧹 擦掉】清掉它试试看~'
                };
              }
            }
          }
        }

        // 2. Row with only 1 blank
        for (let r = 0; r < size; r++) {
          const blanks = [];
          for (let c = 0; c < size; c++) {
            if (board[r][c] === 0) blanks.push(c);
          }
          if (blanks.length === 1) {
            const c = blanks[0];
            const val = solution[r][c];
            const rowCells = Array.from({ length: size }, (_, i) => [r, i]);
            return {
              row: r,
              col: c,
              value: val,
              highlightCells: rowCells,
              type: 'row_single',
              title: '横排还缺 1 个数字！',
              desc: '看第 ' + (r + 1) + ' 横排，只差最后 1 个空位啦！伙伴们都到了，唯独缺少【数字 ' + val + '】哦！'
            };
          }
        }

        // 3. Column with only 1 blank
        for (let c = 0; c < size; c++) {
          const blanks = [];
          for (let r = 0; r < size; r++) {
            if (board[r][c] === 0) blanks.push(r);
          }
          if (blanks.length === 1) {
            const r = blanks[0];
            const val = solution[r][c];
            const colCells = Array.from({ length: size }, (_, i) => [i, c]);
            return {
              row: r,
              col: c,
              value: val,
              highlightCells: colCells,
              type: 'col_single',
              title: '竖排还差 1 个空位！',
              desc: '看第 ' + (c + 1) + ' 竖排，大家都排好队了，只差【数字 ' + val + '】还没归位！'
            };
          }
        }

        // 4. Box with only 1 blank
        const totalBoxes = (size / boxRows) * (size / boxCols);
        const boxesX = size / boxCols;
        for (let b = 0; b < totalBoxes; b++) {
          const bR = Math.floor(b / boxesX);
          const bC = b % boxesX;
          const startR = bR * boxRows;
          const startC = bC * boxCols;
          const blanks = [];
          const boxCells = [];
          for (let r = 0; r < boxRows; r++) {
            for (let c = 0; c < boxCols; c++) {
              const curR = startR + r;
              const curC = startC + c;
              boxCells.push([curR, curC]);
              if (board[curR][curC] === 0) blanks.push([curR, curC]);
            }
          }
          if (blanks.length === 1) {
            const [r, c] = blanks[0];
            const val = solution[r][c];
            return {
              row: r,
              col: c,
              value: val,
              highlightCells: boxCells,
              type: 'box_single',
              title: '四方小院子差最后 1 位！',
              desc: '看这个彩色小院子里，只剩下一个空座位了，刚好能放下【数字 ' + val + '】！'
            };
          }
        }

        // 5. Naked single (only one candidate fits)
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (board[r][c] === 0) {
              const candidates = [];
              for (let num = 1; num <= size; num++) {
                if (SudokuEngine.isValid(board, size, r, c, num)) {
                  candidates.push(num);
                }
              }
              if (candidates.length === 1) {
                const val = candidates[0];
                return {
                  row: r,
                  col: c,
                  value: val,
                  highlightCells: [[r, c]],
                  type: 'naked_single',
                  title: '这个格子很特别！',
                  desc: '检查这一格的横排、竖排和小院子，其他数字都不能放，唯独只能放【数字 ' + val + '】！'
                };
              }
            }
          }
        }

        // 6. Fallback hint
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (board[r][c] === 0) {
              const val = solution[r][c];
              return {
                row: r,
                col: c,
                value: val,
                highlightCells: [[r, c]],
                type: 'fallback',
                title: '猫头鹰博士的灵感线索',
                desc: '试试第 ' + (r + 1) + ' 行第 ' + (c + 1) + ' 列，这里可以放一个【数字 ' + val + '】哦！'
              };
            }
          }
        }

        return null;
      }
    }

    /* =========================================================
       5. CONFETTI EFFECT (Canvas)
       ========================================================= */
    class Confetti {
      constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.animId = null;
        this.resize();
        window.addEventListener('resize', () => this.resize());
      }

      resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
      }

      start(count = 120) {
        this.particles = [];
        const colors = ['#FF6B6B', '#48DBFB', '#1DD1A1', '#FECA57', '#FF9FF3', '#54A0FF', '#9B59B6'];
        for (let i = 0; i < count; i++) {
          this.particles.push({
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height * 0.3 - 50,
            size: Math.random() * 9 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: (Math.random() - 0.5) * 6,
            speedY: Math.random() * 4 + 3,
            rot: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 8
          });
        }
        if (!this.animId) {
          this.loop();
        }
      }

      loop() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        let active = false;
        for (const p of this.particles) {
          p.x += p.speedX;
          p.y += p.speedY;
          p.rot += p.rotSpeed;
          if (p.y < this.canvas.height + 20) {
            active = true;
          }
          this.ctx.save();
          this.ctx.translate(p.x, p.y);
          this.ctx.rotate((p.rot * Math.PI) / 180);
          this.ctx.fillStyle = p.color;
          this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
          this.ctx.restore();
        }
        if (active) {
          this.animId = requestAnimationFrame(() => this.loop());
        } else {
          this.animId = null;
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
      }
    }

    /* =========================================================
       6. MAIN GAME STATE & CONTROLLER
       ========================================================= */
    class KidsSudokuGame {
      constructor() {
        this.size = 4;
        this.board = [];
        this.solution = [];
        this.initial = []; // boolean 2D array
        this.notes = {}; // key: "r,c" -> Set<number>
        this.history = []; // undo history
        this.selectedCell = null; // [r, c]
        this.activeHint = null;
        this.isNoteMode = false;

        // Timer
        this.timer = 0;
        this.timerInterval = null;

        // Achievements
        this.stats = this.loadStats();

        // History & Parent Analytics
        this.historyRecords = this.loadHistory();
        this.currentSession = null;
        this.isParentUnlocked = false;
        this.dashboardRange = 'today';
        this.chartMetric = 'count';
        this.gateAnswer = null;

        // Canvas confetti
        this.confetti = new Confetti(document.getElementById('confetti-canvas'));

        this.initUI();
        this.bindEvents();
        this.startNewGame();
      }

      loadStats() {
        try {
          const raw = localStorage.getItem('kids_sudoku_stats');
          if (raw) return JSON.parse(raw);
        } catch (e) {}
        return { stars: 0, wins4: 0, wins6: 0, wins9: 0 };
      }

      saveStats() {
        try {
          localStorage.setItem('kids_sudoku_stats', JSON.stringify(this.stats));
        } catch (e) {}
        document.getElementById('total-stars').textContent = this.stats.stars;
        document.getElementById('trophy-stars').textContent = this.stats.stars;
        document.getElementById('trophy-4').textContent = this.stats.wins4;
        document.getElementById('trophy-6').textContent = this.stats.wins6;
        document.getElementById('trophy-9').textContent = this.stats.wins9;
      }

      loadHistory() {
        try {
          const raw = localStorage.getItem('kids_sudoku_history');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
          }
        } catch (e) {
          console.warn('Failed to load history:', e);
        }
        return [];
      }

      saveHistory() {
        try {
          if (this.historyRecords.length > 300) {
            this.historyRecords = this.historyRecords.slice(0, 300);
          }
          localStorage.setItem('kids_sudoku_history', JSON.stringify(this.historyRecords));
        } catch (e) {
          console.warn('Failed to save history:', e);
        }
      }

      getLocalDateString(d) {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return y + '-' + m + '-' + day;
      }

      finalizeCurrentSession(completed = false) {
        if (!this.currentSession) return;
        const duration = Math.max(1, this.timer);
        // Only save session if played for at least 5s, completed, or made at least 1 fill attempt
        if (completed || duration >= 5 || this.currentSession.fillAttempts > 0) {
          this.currentSession.duration = duration;
          this.currentSession.completed = completed;
          if (completed) {
            this.currentSession.starsEarned = 3;
          }
          this.historyRecords.unshift(this.currentSession);
          this.saveHistory();
        }
        this.currentSession = null;
      }

      initUI() {
        this.saveStats();
      }

      bindEvents() {
        // Size selector
        document.getElementById('size-selector').addEventListener('click', (e) => {
          const btn = e.target.closest('.seg-btn');
          if (!btn) return;
          const newSize = parseInt(btn.dataset.size, 10);
          if (newSize === this.size) return;
          document.querySelectorAll('#size-selector .seg-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.size = newSize;
          sound.playPop();
          this.startNewGame();
        });

        // Top buttons
        const soundBtn = document.getElementById('btn-sound');
        soundBtn.addEventListener('click', () => {
          sound.enabled = !sound.enabled;
          soundBtn.classList.toggle('muted', !sound.enabled);
          soundBtn.textContent = sound.enabled ? '🔊' : '🔇';
          this.showToast(sound.enabled ? '音效已开启 🔊' : '音效已关闭 🔇');
        });

        const voiceBtn = document.getElementById('btn-voice');
        voiceBtn.addEventListener('click', () => {
          sound.voiceEnabled = !sound.voiceEnabled;
          voiceBtn.classList.toggle('muted', !sound.voiceEnabled);
          voiceBtn.textContent = sound.voiceEnabled ? '🗣️' : '🤐';
          this.showToast(sound.voiceEnabled ? '语音朗读已开启 🗣️' : '语音朗读已关闭 🤐');
          if (sound.voiceEnabled) sound.speak('语音朗读已开启');
        });

        document.getElementById('btn-trophy').addEventListener('click', () => {
          document.getElementById('trophy-modal').classList.add('active');
          sound.playPop();
        });

        document.getElementById('btn-parent-stats').addEventListener('click', () => {
          sound.playPop();
          if (this.isParentUnlocked) {
            this.openParentDashboard();
          } else {
            this.openParentGate();
          }
        });

        document.getElementById('btn-rules').addEventListener('click', () => {
          document.getElementById('rules-modal').classList.add('active');
          sound.playPop();
        });

        document.getElementById('btn-restart').addEventListener('click', () => {
          sound.playPop();
          this.startNewGame();
        });

        // Tools (兼容处理隐藏的功能区及4宫格提醒)
        document.getElementById('btn-hint')?.addEventListener('click', () => this.triggerHint());
        document.getElementById('guide-banner')?.addEventListener('click', () => this.triggerHint());

        document.getElementById('btn-note')?.addEventListener('click', () => {
          this.isNoteMode = !this.isNoteMode;
          const noteBtn = document.getElementById('btn-note');
          if (noteBtn) {
            noteBtn.classList.toggle('active-note', this.isNoteMode);
            noteBtn.querySelector('.btn-text').textContent = this.isNoteMode ? '草稿: 开' : '草稿: 关';
          }
          sound.playPop();
          this.showToast(this.isNoteMode ? '草稿模式已打开 ✏️' : '草稿模式已关闭');
        });

        document.getElementById('btn-erase')?.addEventListener('click', () => this.eraseSelected());
        document.getElementById('btn-erase-main')?.addEventListener('click', () => this.eraseSelected());
        document.getElementById('btn-undo')?.addEventListener('click', () => this.undo());
        document.getElementById('btn-check')?.addEventListener('click', () => this.checkBoardManual());

        // Modal closures
        document.getElementById('close-hint-modal').addEventListener('click', () => {
          document.getElementById('hint-modal').classList.remove('active');
        });
        document.getElementById('hint-modal-self').addEventListener('click', () => {
          document.getElementById('hint-modal').classList.remove('active');
          sound.speak('真棒！你自己试试看！');
        });
        document.getElementById('hint-modal-fill').addEventListener('click', () => {
          document.getElementById('hint-modal').classList.remove('active');
          if (this.activeHint) {
            this.fillNumber(this.activeHint.row, this.activeHint.col, this.activeHint.value);
            sound.playFill(this.activeHint.value);
            this.showToast('已帮小朋友填好啦 ⭐');
          }
        });

        document.getElementById('victory-again').addEventListener('click', () => {
          document.getElementById('victory-modal').classList.remove('active');
          this.startNewGame();
        });
        document.getElementById('victory-next').addEventListener('click', () => {
          document.getElementById('victory-modal').classList.remove('active');
          if (this.size === 4) {
            this.setSize(6);
          } else if (this.size === 6) {
            this.setSize(9);
          } else {
            this.startNewGame();
          }
        });

        document.getElementById('close-trophy-modal').addEventListener('click', () => {
          document.getElementById('trophy-modal').classList.remove('active');
        });
        document.getElementById('close-trophy-btn').addEventListener('click', () => {
          document.getElementById('trophy-modal').classList.remove('active');
        });

        document.getElementById('close-rules-modal').addEventListener('click', () => {
          document.getElementById('rules-modal').classList.remove('active');
        });
        document.getElementById('close-rules-btn').addEventListener('click', () => {
          document.getElementById('rules-modal').classList.remove('active');
        });

        // Parental gate & stats modal closures & actions
        document.getElementById('close-parent-gate-modal')?.addEventListener('click', () => {
          document.getElementById('parent-gate-modal').classList.remove('active');
        });

        document.getElementById('close-parent-stats-modal')?.addEventListener('click', () => {
          document.getElementById('parent-stats-modal').classList.remove('active');
        });

        document.getElementById('stats-range-bar')?.addEventListener('click', (e) => {
          const btn = e.target.closest('.range-btn');
          if (!btn) return;
          document.querySelectorAll('#stats-range-bar .range-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.dashboardRange = btn.dataset.range;
          sound.playPop();
          this.renderParentDashboard();
        });

        document.getElementById('chart-metric-toggle')?.addEventListener('click', (e) => {
          const btn = e.target.closest('.metric-btn');
          if (!btn) return;
          document.querySelectorAll('#chart-metric-toggle .metric-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.chartMetric = btn.dataset.metric;
          sound.playPop();
          this.renderParentDashboard();
        });

        document.getElementById('btn-copy-report')?.addEventListener('click', () => {
          sound.playPop();
          this.copyStudyReport();
        });

        document.getElementById('btn-clear-history')?.addEventListener('click', () => {
          sound.playPop();
          this.clearHistoryConfirm();
        });

        // Window exit listeners to save unfinished session duration
        window.addEventListener('beforeunload', () => {
          this.finalizeCurrentSession(false);
        });
        window.addEventListener('pagehide', () => {
          this.finalizeCurrentSession(false);
        });

        // Keyboard shortcuts for desktop
        window.addEventListener('keydown', (e) => {
          const key = e.key;
          if (key >= '1' && key <= String(this.size)) {
            const num = parseInt(key, 10);
            if (this.selectedCell) {
              const [r, c] = this.selectedCell;
              if (this.isNoteMode) {
                this.toggleNote(r, c, num);
              } else {
                this.fillNumber(r, c, num);
              }
            }
          } else if (key === 'Backspace' || key === 'Delete') {
            this.eraseSelected();
          } else if (key === 'h' || key === 'H') {
            if (this.size === 4) {
              this.triggerHint();
            }
          }
        });
      }

      setSize(newSize) {
        this.size = newSize;
        document.querySelectorAll('#size-selector .seg-btn').forEach(b => {
          b.classList.toggle('active', parseInt(b.dataset.size, 10) === newSize);
        });
        this.startNewGame();
      }

      updateGuideBanner() {
        const guideBanner = document.getElementById('guide-banner');
        if (guideBanner) {
          guideBanner.style.display = this.size === 4 ? 'flex' : 'none';
        }
      }

      startNewGame() {
        // Finalize previous ongoing session if any
        this.finalizeCurrentSession(false);

        // Start tracking new session
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const mins = String(now.getMinutes()).padStart(2, '0');
        this.currentSession = {
          id: 'rec_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          timestamp: Date.now(),
          date: this.getLocalDateString(now),
          timeStr: hours + ':' + mins,
          size: this.size,
          duration: 0,
          completed: false,
          fillAttempts: 0,
          fillErrors: 0,
          hintsUsed: 0,
          starsEarned: 0
        };

        clearInterval(this.timerInterval);
        this.timer = 0;
        this.updateTimerDisplay();
        this.timerInterval = setInterval(() => {
          this.timer++;
          this.updateTimerDisplay();
        }, 1000);

        this.updateGuideBanner();

        const blanks = CONFIGS[this.size].blanks.normal;
        const { puzzle, solution } = SudokuEngine.generatePuzzle(this.size, blanks);

        this.board = puzzle.map(r => [...r]);
        this.solution = solution;
        this.initial = puzzle.map(r => r.map(c => c !== 0));
        this.notes = {};
        this.history = [];
        this.selectedCell = null;
        this.activeHint = null;

        // Reset owl guide
        document.getElementById('guide-title').textContent = '猫头鹰博士小课堂';
        document.getElementById('guide-desc').textContent = '每一横排、竖排和彩色四方格里，每个数字只能出现一次哦！';

        // Pick the first empty cell to select by default
        for (let r = 0; r < this.size; r++) {
          for (let c = 0; c < this.size; c++) {
            if (this.board[r][c] === 0) {
              this.selectedCell = [r, c];
              break;
            }
          }
          if (this.selectedCell) break;
        }

        this.renderBoard();
        this.renderKeypad();
        sound.speak('新游戏开始啦，快来挑战吧！');
      }

      updateTimerDisplay() {
        const m = String(Math.floor(this.timer / 60)).padStart(2, '0');
        const s = String(this.timer % 60).padStart(2, '0');
        document.getElementById('timer-display').textContent = m + ':' + s;
      }

      renderBoard() {
        const boardEl = document.getElementById('sudoku-board');
        boardEl.dataset.size = this.size;
        boardEl.innerHTML = '';

        const { boxRows, boxCols } = CONFIGS[this.size];
        const selectedVal = this.selectedCell ? this.board[this.selectedCell[0]][this.selectedCell[1]] : 0;

        for (let r = 0; r < this.size; r++) {
          for (let c = 0; c < this.size; c++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = r;
            cell.dataset.col = c;

            const val = this.board[r][c];
            const isInit = this.initial[r][c];

            if (isInit) {
              cell.classList.add('initial');
            } else if (val !== 0) {
              cell.classList.add('user-filled');
            }

            // Highlights
            if (this.selectedCell) {
              const [selR, selC] = this.selectedCell;
              if (selR === r && selC === c) {
                cell.classList.add('selected');
              } else {
                // Check if in same row, col or box
                const sameRow = selR === r;
                const sameCol = selC === c;
                const sameBox = Math.floor(selR / boxRows) === Math.floor(r / boxRows) &&
                                Math.floor(selC / boxCols) === Math.floor(c / boxCols);
                if (sameBox) {
                  cell.classList.add('highlight-box');
                } else if (sameRow || sameCol) {
                  cell.classList.add('highlight-rowcol');
                }

                // Check if same number
                if (selectedVal !== 0 && val === selectedVal) {
                  cell.classList.add('match-number');
                }
              }
            }

            // Hint group & focus
            if (this.activeHint) {
              if (this.activeHint.row === r && this.activeHint.col === c) {
                cell.classList.add('hint-focus');
              } else if (this.activeHint.highlightCells && this.activeHint.highlightCells.some(([hr, hc]) => hr === r && hc === c)) {
                cell.classList.add('hint-group');
              }
            }

            // Render content
            if (val !== 0) {
              cell.innerHTML = '<span class="num-color-' + val + '">' + val + '</span>';
            } else {
              // Notes
              const noteKey = r + ',' + c;
              if (this.notes[noteKey] && this.notes[noteKey].size > 0) {
                const notesGrid = document.createElement('div');
                notesGrid.className = 'notes-grid';
                for (let n = 1; n <= this.size; n++) {
                  const item = document.createElement('div');
                  item.className = 'note-item';
                  if (this.notes[noteKey].has(n)) {
                    item.textContent = n;
                  }
                  notesGrid.appendChild(item);
                }
                cell.appendChild(notesGrid);
              }
            }

            // Click / tap cell to select
            cell.addEventListener('click', () => {
              this.selectCell(r, c);
            });

            boardEl.appendChild(cell);
          }
        }
      }

      selectCell(r, c) {
        if (this.activeHint && (this.activeHint.row !== r || this.activeHint.col !== c)) {
          this.activeHint = null;
        }
        this.selectedCell = [r, c];
        sound.playPop();
        const val = this.board[r][c];
        if (val !== 0) {
          sound.speak(String(val));
        }
        this.renderBoard();
        this.renderKeypad();
      }

      renderKeypad() {
        const keypadEl = document.getElementById('keypad');
        keypadEl.dataset.size = this.size;
        keypadEl.innerHTML = '';

        // Count remaining for each number
        const counts = {};
        for (let i = 1; i <= this.size; i++) counts[i] = 0;
        for (let r = 0; r < this.size; r++) {
          for (let c = 0; c < this.size; c++) {
            const v = this.board[r][c];
            if (v !== 0) counts[v] = (counts[v] || 0) + 1;
          }
        }

        for (let num = 1; num <= this.size; num++) {
          const keyBtn = document.createElement('button');
          keyBtn.className = 'key-btn';
          keyBtn.dataset.num = num;

          const remaining = this.size - (counts[num] || 0);
          const isDone = remaining <= 0;

          if (isDone) {
            keyBtn.classList.add('completed');
          }

          keyBtn.innerHTML = '<span class="num-color-' + num + '">' + num + '</span>';

          const badge = document.createElement('span');
          badge.className = 'key-badge';
          badge.textContent = isDone ? '✓' : remaining;
          keyBtn.appendChild(badge);

          keyBtn.addEventListener('click', () => {
            if (!this.selectedCell) {
              this.showToast('先点一下棋盘上的格子，再选数字哦~');
              return;
            }
            const [r, c] = this.selectedCell;
            if (this.initial[r][c]) {
              sound.playConflict();
              this.showToast('这是题目给出的格子，不能修改哦~');
              return;
            }

            if (this.isNoteMode) {
              this.toggleNote(r, c, num);
            } else {
              this.fillNumber(r, c, num);
            }
          });

          keypadEl.appendChild(keyBtn);
        }
      }

      fillNumber(r, c, num) {
        if (this.initial[r][c]) return;

        // Track stats for current session
        if (this.currentSession) {
          this.currentSession.fillAttempts++;
          const isConflict = !SudokuEngine.isValid(this.board, this.size, r, c, num);
          const isWrongSolution = (num !== this.solution[r][c]);
          if (isConflict || isWrongSolution) {
            this.currentSession.fillErrors++;
          }
        }

        // Save history for undo
        this.history.push({
          type: 'fill',
          row: r,
          col: c,
          prevVal: this.board[r][c],
          newVal: num,
          prevNotes: this.notes[r + ',' + c] ? new Set(this.notes[r + ',' + c]) : null
        });

        this.board[r][c] = num;
        delete this.notes[r + ',' + c];

        sound.playFill(num);
        sound.speak(String(num));

        // Check conflicts immediately for child gentle feedback
        const hasConflict = !SudokuEngine.isValid(this.board, this.size, r, c, num);
        if (hasConflict) {
          sound.playConflict();
          this.showToast('哎呀，横排、竖排或小院子里已有数字 ' + num + ' 啦~');
        }

        // Clear active hint focus if filled
        if (this.activeHint && this.activeHint.row === r && this.activeHint.col === c) {
          this.activeHint = null;
        }

        // Auto-advance to the next empty cell; stay put on conflict so it can
        // be overwritten immediately
        if (!hasConflict) {
          const next = this.findNextEmptyCell(r, c);
          if (next) this.selectedCell = next;
        }

        this.renderBoard();
        this.renderKeypad();

        // Check if finished
        this.checkVictory();
      }

      findNextEmptyCell(fromR, fromC) {
        const total = this.size * this.size;
        const start = fromR * this.size + fromC + 1;
        for (let i = 0; i < total; i++) {
          const idx = (start + i) % total;
          const r = Math.floor(idx / this.size);
          const c = idx % this.size;
          if (this.board[r][c] === 0) return [r, c];
        }
        return null;
      }

      toggleNote(r, c, num) {
        if (this.initial[r][c] || this.board[r][c] !== 0) return;
        const key = r + ',' + c;
        if (!this.notes[key]) {
          this.notes[key] = new Set();
        }
        if (this.notes[key].has(num)) {
          this.notes[key].delete(num);
        } else {
          this.notes[key].add(num);
        }
        sound.playPop();
        this.renderBoard();
      }

      eraseSelected() {
        if (!this.selectedCell) return;
        const [r, c] = this.selectedCell;
        this.eraseCell(r, c);
      }

      eraseCell(r, c) {
        if (this.initial[r][c]) {
          sound.playConflict();
          this.showToast('这是题目给出的格子，不能擦掉哦~');
          return false;
        }

        const noteKey = r + ',' + c;
        const hasVal = this.board[r][c] !== 0;
        const hasNotes = this.notes[noteKey] && this.notes[noteKey].size > 0;

        if (hasVal || hasNotes) {
          this.history.push({
            type: 'erase',
            row: r,
            col: c,
            prevVal: this.board[r][c],
            newVal: 0,
            prevNotes: this.notes[noteKey] ? new Set(this.notes[noteKey]) : null
          });

          this.board[r][c] = 0;
          delete this.notes[noteKey];
          sound.playErase();
          this.selectedCell = [r, c];
          this.renderBoard();
          this.renderKeypad();
          return true;
        }
        return false;
      }

      undo() {
        if (this.history.length === 0) {
          this.showToast('没有可以撤销的步骤啦');
          return;
        }
        const last = this.history.pop();
        this.board[last.row][last.col] = last.prevVal;
        if (last.prevNotes) {
          this.notes[last.row + ',' + last.col] = last.prevNotes;
        } else {
          delete this.notes[last.row + ',' + last.col];
        }
        this.selectedCell = [last.row, last.col];
        sound.playPop();
        this.renderBoard();
        this.renderKeypad();
        this.showToast('已撤销一步 ↩️');
      }

      checkBoardManual() {
        let errors = 0;
        let empty = 0;
        for (let r = 0; r < this.size; r++) {
          for (let c = 0; c < this.size; c++) {
            const v = this.board[r][c];
            if (v === 0) empty++;
            else if (v !== this.solution[r][c]) errors++;
          }
        }

        if (errors > 0) {
          sound.playConflict();
          if (this.size === 4) {
            this.showToast('发现有 ' + errors + ' 个地方可能需要调整哦，试试【提个醒】！');
          } else {
            this.showToast('发现有 ' + errors + ' 个地方可能需要调整哦，再仔细观察一下吧~');
          }
        } else if (empty > 0) {
          sound.playFill(1);
          this.showToast('目前填写的全部正确！继续加油！🌟');
        } else {
          this.checkVictory();
        }
      }

      triggerHint() {
        if (this.size !== 4) return;
        sound.playHint();
        if (this.currentSession) {
          this.currentSession.hintsUsed++;
        }
        const hint = HintService.findHint(
          this.board,
          this.solution,
          this.initial,
          this.size
        );

        if (!hint) {
          this.showToast('全部填完啦！检查一下胜利吧！🎉');
          return;
        }

        this.activeHint = hint;
        this.selectedCell = [hint.row, hint.col];
        this.renderBoard();

        // Update owl guide banner
        document.getElementById('guide-title').textContent = hint.title;
        document.getElementById('guide-desc').textContent = hint.desc;

        // Show modal popup for comprehensive explanation
        document.getElementById('hint-modal-title').textContent = hint.title;
        document.getElementById('hint-modal-desc').textContent = hint.desc;
        document.getElementById('hint-modal').classList.add('active');

        // Speak aloud friendly message
        sound.speak(hint.desc);
      }

      checkVictory() {
        // Verify board is fully filled and correct
        for (let r = 0; r < this.size; r++) {
          for (let c = 0; c < this.size; c++) {
            if (this.board[r][c] !== this.solution[r][c]) {
              return false;
            }
          }
        }

        // Victory!
        clearInterval(this.timerInterval);
        sound.playVictory();
        this.confetti.start(160);

        // Stats update
        this.stats.stars += 3;
        if (this.size === 4) this.stats.wins4++;
        else if (this.size === 6) this.stats.wins6++;
        else if (this.size === 9) this.stats.wins9++;
        this.saveStats();

        // Finalize current session as completed victory
        this.finalizeCurrentSession(true);

        const m = Math.floor(this.timer / 60);
        const s = this.timer % 60;
        const timeText = (m > 0 ? m + ' 分 ' : '') + s + ' 秒';

        document.getElementById('victory-desc').innerHTML =
          '太棒啦！你在 <b>' + timeText + '</b> 内成功通关了 ' + this.size + ' 宫格！<br>赢得了 <b>3 颗金色大星星</b> ⭐⭐⭐！';

        setTimeout(() => {
          document.getElementById('victory-modal').classList.add('active');
          sound.speak('太棒啦！闯关成功！你真是一名数独小天才！');
        }, 500);

        return true;
      }

      showToast(msg, icon = '✨') {
        const toast = document.getElementById('toast-pill');
        document.getElementById('toast-icon').textContent = icon;
        document.getElementById('toast-text').textContent = msg;
        toast.classList.add('show');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
          toast.classList.remove('show');
        }, 2200);
      }

      /* =========================================================
         PARENT DASHBOARD CONTROLLER & ANALYTICS
         ========================================================= */
      openParentGate() {
        this.initParentGateQuestion();
        const errEl = document.getElementById('gate-error-hint');
        if (errEl) errEl.textContent = '';
        document.getElementById('parent-gate-modal').classList.add('active');
      }

      initParentGateQuestion() {
        const ops = ['×', '+'];
        const op = ops[Math.floor(Math.random() * ops.length)];
        let num1, num2, correct;
        if (op === '×') {
          num1 = Math.floor(Math.random() * 6) + 4; // 4 to 9
          num2 = Math.floor(Math.random() * 6) + 4; // 4 to 9
          correct = num1 * num2;
        } else {
          num1 = Math.floor(Math.random() * 40) + 15;
          num2 = Math.floor(Math.random() * 40) + 15;
          correct = num1 + num2;
        }
        this.gateAnswer = correct;
        const qEl = document.getElementById('gate-question-text');
        if (qEl) qEl.textContent = num1 + ' ' + op + ' ' + num2 + ' = ?';

        const wrong1 = correct + (Math.random() < 0.5 ? -2 : 2) * (op === '×' ? 1 : 10);
        let wrong2 = correct + (Math.random() < 0.5 ? -4 : 4);
        if (wrong2 === correct || wrong2 === wrong1) wrong2 = correct + 6;

        const options = SudokuEngine.shuffle([correct, wrong1, wrong2]);
        const container = document.getElementById('gate-options-container');
        if (!container) return;
        container.innerHTML = '';
        options.forEach(val => {
          const btn = document.createElement('button');
          btn.className = 'gate-opt-btn';
          btn.textContent = String(val);
          btn.addEventListener('click', () => {
            if (val === this.gateAnswer) {
              this.isParentUnlocked = true;
              sound.playVictory();
              document.getElementById('parent-gate-modal').classList.remove('active');
              this.showToast('验证通过，欢迎进入学情看板 ✨');
              this.openParentDashboard();
            } else {
              sound.playConflict();
              const errEl = document.getElementById('gate-error-hint');
              if (errEl) errEl.textContent = '答案不太对哦，换一道再试一次吧~';
              setTimeout(() => this.initParentGateQuestion(), 600);
            }
          });
          container.appendChild(btn);
        });
      }

      openParentDashboard() {
        document.getElementById('parent-stats-modal').classList.add('active');
        this.renderParentDashboard();
      }

      calculateMetrics(range) {
        const now = new Date();
        const todayStr = this.getLocalDateString(now);

        let filtered = this.historyRecords || [];
        if (range === 'today') {
          filtered = filtered.filter(r => r.date === todayStr);
        } else if (range === '7days') {
          const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6, 0, 0, 0).getTime();
          filtered = filtered.filter(r => r.timestamp >= cutoff);
        } else if (range === '30days') {
          const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29, 0, 0, 0).getTime();
          filtered = filtered.filter(r => r.timestamp >= cutoff);
        }

        const completed = filtered.filter(r => r.completed);
        const completedCount = completed.length;
        const wins4 = completed.filter(r => r.size === 4).length;
        const wins6 = completed.filter(r => r.size === 6).length;
        const wins9 = completed.filter(r => r.size === 9).length;

        const totalAttempts = filtered.reduce((s, r) => s + (r.fillAttempts || 0), 0);
        const totalErrors = filtered.reduce((s, r) => s + (r.fillErrors || 0), 0);
        const accuracy = totalAttempts > 0
          ? Math.max(0, Math.round(((totalAttempts - totalErrors) / totalAttempts) * 100))
          : 100;

        const totalDuration = filtered.reduce((s, r) => s + (r.duration || 0), 0);
        const totalMinutes = Math.round(totalDuration / 60);
        const avgDuration = completedCount > 0 ? Math.round(totalDuration / completedCount) : 0;

        const noHintCount = completed.filter(r => (r.hintsUsed || 0) === 0).length;
        const totalHints = filtered.reduce((s, r) => s + (r.hintsUsed || 0), 0);
        const independenceRate = completedCount > 0
          ? Math.round((noHintCount / completedCount) * 100)
          : 100;

        return {
          range,
          filtered,
          completedCount,
          wins4,
          wins6,
          wins9,
          totalAttempts,
          totalErrors,
          accuracy,
          totalDuration,
          totalMinutes,
          avgDuration,
          noHintCount,
          totalHints,
          independenceRate
        };
      }

      renderParentDashboard() {
        const m = this.calculateMetrics(this.dashboardRange);

        // Update KPI card 1: Completed
        const completedCountEl = document.getElementById('kpi-completed-count');
        if (completedCountEl) completedCountEl.textContent = m.completedCount;
        const breakdownEl = document.getElementById('kpi-size-breakdown');
        if (breakdownEl) breakdownEl.textContent = '4宫: ' + m.wins4 + ' | 6宫: ' + m.wins6 + ' | 9宫: ' + m.wins9;

        // Update KPI card 2: Accuracy
        const accEl = document.getElementById('kpi-accuracy-rate');
        if (accEl) accEl.textContent = m.accuracy;
        const accSubEl = document.getElementById('kpi-accuracy-sub');
        if (accSubEl) accSubEl.textContent = '有效落子 ' + m.totalAttempts + ' 次 · 纠错 ' + m.totalErrors + ' 次';

        // Update KPI card 3: Time
        const totalMinsEl = document.getElementById('kpi-total-minutes');
        if (totalMinsEl) totalMinsEl.textContent = m.totalMinutes;
        const avgM = Math.floor(m.avgDuration / 60);
        const avgS = m.avgDuration % 60;
        const avgDurEl = document.getElementById('kpi-avg-duration');
        if (avgDurEl) {
          avgDurEl.textContent = m.completedCount > 0 ? ('平均每题 ' + (avgM > 0 ? avgM + '分' : '') + avgS + '秒') : '暂无通关数据';
        }

        // Update KPI card 4: Independence
        const indepEl = document.getElementById('kpi-independence-rate');
        if (indepEl) indepEl.textContent = m.independenceRate;
        const hintSubEl = document.getElementById('kpi-hints-sub');
        if (hintSubEl) hintSubEl.textContent = '自主通关 ' + m.noHintCount + ' 局 · 提示 ' + m.totalHints + ' 次';

        // Render Trend Chart
        this.renderSVGChart(m.filtered, this.chartMetric, this.dashboardRange);

        // Render Recent Records
        this.renderRecentList(m.filtered);
      }

      renderSVGChart(filteredRecords, metric = 'count', range = 'today') {
        const container = document.getElementById('chart-svg-container');
        const tipEl = document.getElementById('chart-touch-tip');
        if (!container || !tipEl) return;
        tipEl.textContent = '💡 触摸或点击柱子查看当天详细学情';

        const now = new Date();
        const days = [];
        const dayLabels = [];
        const isTime = metric === 'time';

        // 7 columns
        const numBuckets = 7;
        for (let i = numBuckets - 1; i >= 0; i--) {
          const spanDays = range === '30days' ? i * 4 : i;
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - spanDays);
          const dateStr = this.getLocalDateString(d);
          const label = (d.getMonth() + 1) + '/' + d.getDate();
          days.unshift(dateStr);
          dayLabels.unshift(label);
        }

        const bucketData = days.map((dateStr, idx) => {
          const recs = filteredRecords.filter(r => r.date === dateStr);
          const completedCount = recs.filter(r => r.completed).length;
          const totalSeconds = recs.reduce((s, r) => s + (r.duration || 0), 0);
          const minutes = Math.round(totalSeconds / 60);
          const val = isTime ? minutes : completedCount;
          return {
            dateStr: dateStr,
            label: dayLabels[idx],
            val: val,
            count: completedCount,
            minutes: minutes,
            recsCount: recs.length
          };
        });

        const maxVal = Math.max(...bucketData.map(b => b.val), isTime ? 10 : 3);
        const yMax = Math.ceil(maxVal * 1.25);

        const width = 360;
        const height = 135;
        const padLeft = 32;
        const padRight = 14;
        const padTop = 20;
        const padBottom = 24;
        const chartW = width - padLeft - padRight;
        const chartH = height - padTop - padBottom;
        const yBase = padTop + chartH;

        const colWidth = chartW / numBuckets;
        const barWidth = Math.min(20, Math.max(12, colWidth * 0.55));

        const barColor = isTime ? '#059669' : '#3B82F6';
        const barHighlight = isTime ? '#10B981' : '#2563EB';

        let gridLines = '';
        [0, 0.5, 1].forEach(pct => {
          const y = yBase - pct * chartH;
          const labelVal = Math.round(pct * yMax);
          gridLines += '<line x1="' + padLeft + '" y1="' + y + '" x2="' + (width - padRight) + '" y2="' + y + '" stroke="#E2E8F0" stroke-dasharray="3,3" stroke-width="1" />' +
            '<text x="' + (padLeft - 4) + '" y="' + (y + 3) + '" text-anchor="end" font-size="9" fill="#94A3B8" font-weight="600">' + labelVal + (isTime && pct === 1 ? 'm' : '') + '</text>';
        });

        let barsSvg = '';
        bucketData.forEach((b, idx) => {
          const cx = padLeft + idx * colWidth + colWidth / 2;
          const barH = (b.val / yMax) * chartH;
          const barY = yBase - barH;
          const barX = cx - barWidth / 2;
          const isToday = idx === numBuckets - 1;
          const fillColor = isToday ? barHighlight : barColor;

          if (b.val > 0) {
            barsSvg += '<rect x="' + barX + '" y="' + barY + '" width="' + barWidth + '" height="' + barH + '" rx="4" fill="' + fillColor + '" opacity="0.9">' +
              '<title>' + b.label + ': ' + b.count + '题 · ' + b.minutes + '分钟</title></rect>' +
              '<text x="' + cx + '" y="' + (barY - 3) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#1E293B">' + b.val + '</text>';
          } else {
            barsSvg += '<circle cx="' + cx + '" cy="' + (yBase - 2) + '" r="2" fill="#CBD5E1" />';
          }

          barsSvg += '<text x="' + cx + '" y="' + (yBase + 15) + '" text-anchor="middle" font-size="9" font-weight="' + (isToday ? '800' : '600') + '" fill="' + (isToday ? '#2563EB' : '#64748B') + '">' + (isToday ? '今天' : b.label) + '</text>';

          barsSvg += '<rect class="chart-hit-col" data-idx="' + idx + '" x="' + (padLeft + idx * colWidth) + '" y="' + padTop + '" width="' + colWidth + '" height="' + (chartH + padBottom) + '" fill="transparent" style="cursor: pointer;" />';
        });

        container.innerHTML = '<svg viewBox="0 0 ' + width + ' ' + height + '" style="width: 100%; height: auto; max-height: 140px; overflow: visible;">' +
          gridLines + barsSvg + '</svg>';

        container.querySelectorAll('.chart-hit-col').forEach(hit => {
          hit.addEventListener('click', () => {
            const idx = parseInt(hit.dataset.idx, 10);
            const b = bucketData[idx];
            tipEl.innerHTML = '📅 <b>' + b.dateStr + '</b>: 完成 <b>' + b.count + '</b> 题 · 专注 <b>' + b.minutes + '</b> 分钟 (共计 ' + b.recsCount + ' 局)';
            sound.playPop();
          });
        });
      }

      renderRecentList(filteredRecords) {
        const listEl = document.getElementById('recent-records-list');
        const countEl = document.getElementById('recent-records-count');
        if (!listEl) return;

        const recs = filteredRecords.slice(0, 10);
        if (countEl) countEl.textContent = '最新 ' + recs.length + ' 条';

        if (recs.length === 0) {
          listEl.innerHTML = '<div class="empty-records-box">✨ 该周期内暂无练习记录，去开启一盘数独吧！</div>';
          return;
        }

        let html = '';
        recs.forEach(r => {
          const m = Math.floor((r.duration || 0) / 60);
          const s = (r.duration || 0) % 60;
          const durStr = (m > 0 ? m + '分' : '') + s + '秒';
          const sizeClass = 'tag-size-' + r.size;
          const isDone = r.completed;

          html += '<div class="record-item">' +
            '<div class="record-left">' +
              '<span class="record-size-tag ' + sizeClass + '">' + r.size + '宫格</span>' +
              '<div class="record-details">' +
                '<span class="record-time-meta">' + r.date + ' ' + (r.timeStr || '') + '</span>' +
                '<span class="record-stat-meta">耗时 ' + durStr + ' · 错填 ' + (r.fillErrors || 0) + '次 · 提示 ' + (r.hintsUsed || 0) + '次</span>' +
              '</div>' +
            '</div>' +
            '<div class="record-right">' +
              '<span class="record-status-tag ' + (isDone ? 'status-completed' : 'status-incomplete') + '">' +
                (isDone ? '⭐ 通关' : '中途离开') +
              '</span>' +
            '</div>' +
          '</div>';
        });
        listEl.innerHTML = html;
      }

      copyStudyReport() {
        const m = this.calculateMetrics(this.dashboardRange);
        const rangeTextMap = { today: '今日', '7days': '近7天', '30days': '近30天', all: '全部历史' };
        const rangeText = rangeTextMap[this.dashboardRange] || '今日';
        const now = new Date();
        const dateStr = this.getLocalDateString(now);

        const avgM = Math.floor(m.avgDuration / 60);
        const avgS = m.avgDuration % 60;
        const avgText = m.completedCount > 0 ? (' (平均每题 ' + (avgM > 0 ? avgM + '分' : '') + avgS + '秒)') : '';

        const report = [
          '【🧩 童趣数独乐园 · 宝贝学情简报】',
          '📅 统计周期: ' + dateStr + ' (' + rangeText + ')',
          '----------------------------',
          '🏆 完成题目: ' + m.completedCount + ' 道 (4宫格: ' + m.wins4 + ' | 6宫格: ' + m.wins6 + ' | 9宫格: ' + m.wins9 + ')',
          '🎯 填数准确率: ' + m.accuracy + '% (有效落子 ' + m.totalAttempts + ' 次，纠错 ' + m.totalErrors + ' 次)',
          '⏱️ 专注练习: ' + m.totalMinutes + ' 分钟' + avgText,
          '🦉 独立思考指数: ' + m.independenceRate + '% (零提示自主通关 ' + m.noHintCount + ' 题)',
          '----------------------------',
          '🌟 宝贝在数独中专注探索，思维逻辑正在飞速进阶！'
        ].join(String.fromCharCode(10));

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(report).then(() => {
            this.showToast('学情简报已复制到剪贴板 📋');
          }).catch(() => {
            this.fallbackCopyText(report);
          });
        } else {
          this.fallbackCopyText(report);
        }
      }

      fallbackCopyText(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          this.showToast('学情简报已复制 📋');
        } catch (e) {
          this.showToast('复制失败，请截图分享');
        }
        document.body.removeChild(ta);
      }

      clearHistoryConfirm() {
        if (confirm('确定要清空所有练习明细记录吗？（星星勋章仍将保留）')) {
          this.historyRecords = [];
          this.saveHistory();
          this.renderParentDashboard();
          this.showToast('练习历史已清空 🗑️');
        }
      }
    }

    // Start on DOM ready
    window.addEventListener('DOMContentLoaded', () => {
      new KidsSudokuGame();
    });
  </script>
</body>
</html>
`;
