export const AlgorithmType = {
  BFS: "BFS",
  DFS: "DFS",
  DIJKSTRA: "Dijkstra",
  ASTAR: "A*",
  BELLMAN_FORD: "Bellman-Ford",
} as const;

export type AlgorithmType =
  (typeof AlgorithmType)[keyof typeof AlgorithmType];