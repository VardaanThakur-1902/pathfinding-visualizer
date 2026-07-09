export interface NodeType {
  row: number;
  col: number;

  isStart: boolean;
  isEnd: boolean;

  isWall: boolean;
  isVisited: boolean;

  isPath: boolean;

  weight: number;

  distance: number;

  fScore: number;

  previousNode: NodeType | null;
}