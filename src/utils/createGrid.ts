import type { NodeType } from "../types/Node";

const ROWS = 20;
const COLS = 50;

export function createGrid(
  startRow: number,
  startCol: number,
  endRow: number,
  endCol: number
  
): NodeType[][] {
  const grid: NodeType[][] = [];

  for (let row = 0; row < ROWS; row++) {
    const currentRow: NodeType[] = [];

    for (let col = 0; col < COLS; col++) {
      currentRow.push({
        row,
        col,

        isStart: row === startRow && col === startCol,

        isEnd: row === endRow && col === endCol,

        isWall: false,
        isVisited: false,

        isPath: false,

        weight: 1,

        distance: Infinity,

        fScore: Infinity,

        previousNode: null,
      });
    }

    grid.push(currentRow);
  }

  return grid;
}