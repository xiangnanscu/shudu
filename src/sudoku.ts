// Sudoku engine for 4x4, 6x6, 9x9

export type GridSize = 4 | 6 | 9;

export interface SudokuConfig {
  size: GridSize;
  boxRows: number; // e.g. 4x4 -> 2, 6x6 -> 2, 9x9 -> 3
  boxCols: number; // e.g. 4x4 -> 2, 6x6 -> 3, 9x9 -> 3
}

export const CONFIGS: Record<GridSize, SudokuConfig> = {
  4: { size: 4, boxRows: 2, boxCols: 2 },
  6: { size: 6, boxRows: 2, boxCols: 3 },
  9: { size: 9, boxRows: 3, boxCols: 3 },
};

export class SudokuEngine {
  // Returns true if num is valid at (row, col)
  static isValid(board: number[][], size: GridSize, row: number, col: number, num: number): boolean {
    const { boxRows, boxCols } = CONFIGS[size];

    // Check row
    for (let c = 0; c < size; c++) {
      if (c !== col && board[row][c] === num) return false;
    }

    // Check col
    for (let r = 0; r < size; r++) {
      if (r !== row && board[r][col] === num) return false;
    }

    // Check box
    const startRow = Math.floor(row / boxRows) * boxRows;
    const startCol = Math.floor(col / boxCols) * boxCols;
    for (let r = 0; r < boxRows; r++) {
      for (let c = 0; c < boxCols; c++) {
        const currR = startRow + r;
        const currC = startCol + c;
        if ((currR !== row || currC !== col) && board[currR][currC] === num) {
          return false;
        }
      }
    }

    return true;
  }

  // Shuffle array helper
  private static shuffle<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Solve board, optionally counting solutions up to maxSolutions
  static countSolutions(board: number[][], size: GridSize, count = { val: 0 }, maxSolutions = 2): number {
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

  // Generate a complete solved board
  static generateSolution(size: GridSize): number[][] {
    const board: number[][] = Array.from({ length: size }, () => Array(size).fill(0));
    const nums = Array.from({ length: size }, (_, i) => i + 1);

    const fill = (r = 0, c = 0): boolean => {
      if (r === size) return true;
      const nextR = c === size - 1 ? r + 1 : r;
      const nextC = c === size - 1 ? 0 : c + 1;

      const shuffledNums = this.shuffle(nums);
      for (const num of shuffledNums) {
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

  // Generate a puzzle with guaranteed unique solution and requested clue count
  static generatePuzzle(size: GridSize, cluesCount?: number): { puzzle: number[][]; solution: number[][] } {
    const solution = this.generateSolution(size);
    const puzzle = solution.map(row => [...row]);

    const totalCells = size * size;
    let defaultClues = 8; // for 4x4: 8-10 clues is nice for kids (6-8 blanks)
    if (size === 4) defaultClues = cluesCount ?? 8;
    else if (size === 6) defaultClues = cluesCount ?? 20; // 36 - 16 blanks
    else if (size === 9) defaultClues = cluesCount ?? 40; // 81 - 41 blanks

    // Positions to remove
    const positions: [number, number][] = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        positions.push([r, c]);
      }
    }
    const shuffledPositions = this.shuffle(positions);

    let currentClues = totalCells;
    for (const [r, c] of shuffledPositions) {
      if (currentClues <= defaultClues) break;

      const temp = puzzle[r][c];
      puzzle[r][c] = 0;

      // Check if board still has unique solution
      const boardCopy = puzzle.map(row => [...row]);
      const count = { val: 0 };
      this.countSolutions(boardCopy, size, count, 2);

      if (count.val !== 1) {
        // Can't remove, restore
        puzzle[r][c] = temp;
      } else {
        currentClues--;
      }
    }

    return { puzzle, solution };
  }
}
