import { GridSize, CONFIGS, SudokuEngine } from "./sudoku";

export interface HintResult {
  row: number;
  col: number;
  value: number;
  type: "conflict" | "row_single" | "col_single" | "box_single" | "naked_single" | "general";
  highlightCells: [number, number][]; // cells to highlight (e.g. the whole row/col/box)
  message: string;
  detail: string;
}

export class HintEngine {
  static getHint(
    currentBoard: number[][],
    solution: number[][],
    initialBoard: boolean[][], // true if given by puzzle initially
    size: GridSize,
    themeNames: Record<number, string> // e.g. 1 -> "苹果"
  ): HintResult | null {
    const { boxRows, boxCols } = CONFIGS[size];

    // 1. Check if there is an error in user input
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const val = currentBoard[r][c];
        if (val !== 0 && !initialBoard[r][c]) {
          // Check conflict
          let hasConflict = false;
          // Row conflict
          for (let cc = 0; cc < size; cc++) {
            if (cc !== c && currentBoard[r][cc] === val) hasConflict = true;
          }
          // Col conflict
          for (let rr = 0; rr < size; rr++) {
            if (rr !== r && currentBoard[rr][c] === val) hasConflict = true;
          }
          // Box conflict
          const startR = Math.floor(r / boxRows) * boxRows;
          const startC = Math.floor(c / boxCols) * boxCols;
          for (let br = 0; br < boxRows; br++) {
            for (let bc = 0; bc < boxCols; bc++) {
              const curR = startR + br;
              const curC = startC + bc;
              if ((curR !== r || curC !== c) && currentBoard[curR][curC] === val) {
                hasConflict = true;
              }
            }
          }

          if (hasConflict || val !== solution[r][c]) {
            const name = themeNames[val] || `${val}`;
            return {
              row: r,
              col: c,
              value: solution[r][c],
              type: "conflict",
              highlightCells: [[r, c]],
              message: `小提示：第 ${r + 1} 行第 ${c + 1} 列的【${name}】好像放错位置了哦！`,
              detail: `可以点击橡皮擦擦掉它，换个位置再试试看~`,
            };
          }
        }
      }
    }

    // 2. Check for Single Empty in any Row
    for (let r = 0; r < size; r++) {
      const blanks: number[] = [];
      for (let c = 0; c < size; c++) {
        if (currentBoard[r][c] === 0) blanks.push(c);
      }
      if (blanks.length === 1) {
        const c = blanks[0];
        const val = solution[r][c];
        const name = themeNames[val] || `${val}`;
        const rowCells: [number, number][] = Array.from({ length: size }, (_, colIdx) => [r, colIdx]);
        return {
          row: r,
          col: c,
          value: val,
          type: "row_single",
          highlightCells: rowCells,
          message: `仔细看横向的第 ${r + 1} 排，只剩最后 1 个空位啦！`,
          detail: `这一排已经有了其他所有伙伴，唯独缺少【${name}】哦！快把它填上吧！`,
        };
      }
    }

    // 3. Check for Single Empty in any Column
    for (let c = 0; c < size; c++) {
      const blanks: number[] = [];
      for (let r = 0; r < size; r++) {
        if (currentBoard[r][c] === 0) blanks.push(r);
      }
      if (blanks.length === 1) {
        const r = blanks[0];
        const val = solution[r][c];
        const name = themeNames[val] || `${val}`;
        const colCells: [number, number][] = Array.from({ length: size }, (_, rowIdx) => [rowIdx, c]);
        return {
          row: r,
          col: c,
          value: val,
          type: "col_single",
          highlightCells: colCells,
          message: `看纵向的第 ${c + 1} 竖排，只差最后 1 个位置咯！`,
          detail: `其他小伙伴都到齐啦，就差【${name}】没来报到，快帮它找到座位！`,
        };
      }
    }

    // 4. Check for Single Empty in any Box (宫格)
    const totalBoxes = (size / boxRows) * (size / boxCols);
    const numBoxesX = size / boxCols;
    for (let b = 0; b < totalBoxes; b++) {
      const bRow = Math.floor(b / numBoxesX);
      const bCol = b % numBoxesX;
      const startR = bRow * boxRows;
      const startC = bCol * boxCols;
      const blanks: [number, number][] = [];
      const boxCells: [number, number][] = [];

      for (let r = 0; r < boxRows; r++) {
        for (let c = 0; c < boxCols; c++) {
          const curR = startR + r;
          const curC = startC + c;
          boxCells.push([curR, curC]);
          if (currentBoard[curR][curC] === 0) {
            blanks.push([curR, curC]);
          }
        }
      }

      if (blanks.length === 1) {
        const [r, c] = blanks[0];
        const val = solution[r][c];
        const name = themeNames[val] || `${val}`;
        return {
          row: r,
          col: c,
          value: val,
          type: "box_single",
          highlightCells: boxCells,
          message: `观察这个彩色小宫格，里面只剩 1 个空格子了！`,
          detail: `看一看这个小分区里还缺谁？没错，正是【${name}】！`,
        };
      }
    }

    // 5. Check for Naked Single (cell with only 1 valid candidate based on current board)
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (currentBoard[r][c] === 0) {
          const candidates: number[] = [];
          for (let num = 1; num <= size; num++) {
            if (SudokuEngine.isValid(currentBoard, size, r, c, num)) {
              candidates.push(num);
            }
          }
          if (candidates.length === 1) {
            const val = candidates[0];
            const name = themeNames[val] || `${val}`;
            return {
              row: r,
              col: c,
              value: val,
              type: "naked_single",
              highlightCells: [[r, c]],
              message: `这个闪烁的格子非常特别！`,
              detail: `检查它的横排、竖排和小宫格，其他数字都被占满了，这里只能放【${name}】！`,
            };
          }
        }
      }
    }

    // 6. Fallback: Find any blank cell and give guidance
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (currentBoard[r][c] === 0) {
          const val = solution[r][c];
          const name = themeNames[val] || `${val}`;
          return {
            row: r,
            col: c,
            value: val,
            type: "general",
            highlightCells: [[r, c]],
            message: `来试试看这个格子（第 ${r + 1} 行第 ${c + 1} 列）！`,
            detail: `猫头鹰博士发现这里应该填入【${name}】，试试填入它吧！`,
          };
        }
      }
    }

    return null;
  }
}
