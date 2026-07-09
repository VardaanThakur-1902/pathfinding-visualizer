import { useEffect, useState } from "react";
import Node from "./Node";
import "./Grid.css";
import { createGrid } from "../../utils/createGrid";
import { bfs } from "../../algorithms/bfs";
import { resetGrid } from "../../utils/resetGrid";
import Navbar from "../Controls/Navbar";
import type { NodeType } from "../../types/Node";
import { getShortestPath } from "../../utils/getShortestPath";
import { AlgorithmType } from "../../types/Algorithm";
import { dfs } from "../../algorithms/dfs";
import { dijkstra } from "../../algorithms/dijkstra";
import { astar } from "../../algorithms/astar";
import { bellmanFord } from "../../algorithms/bellmanFord";

function Grid() {
  
  const [mousePressed, setMousePressed] = useState(false);
  const [startNode, setStartNode] = useState({
    row: 10,
    col: 10,
  });

  const [endNode, setEndNode] = useState({
    row: 10,
    col: 40,
  });

  const [grid, setGrid] = useState(() =>
    createGrid(
      startNode.row,
      startNode.col,
      endNode.row,
      endNode.col
      
    )
  );

  const [draggingStart, setDraggingStart] = useState(false);

  const [draggingEnd, setDraggingEnd] = useState(false);

  const [selectedAlgorithm, setSelectedAlgorithm] =
    useState<AlgorithmType>(AlgorithmType.BFS);


function toggleWall(row: number, col: number) {
  const newGrid = grid.map((gridRow) =>
    gridRow.map((node) => {
      if (node.row !== row || node.col !== col) {
        return node;
      }

      // Don't allow walls on start/end
      if (node.isStart || node.isEnd) {
        return node;
      }

      return {
        ...node,
        isWall: !node.isWall,
      };
    })
  );

  setGrid(newGrid);
}

function moveStartNode(newRow: number, newCol: number) {
  const targetNode = grid[newRow][newCol];

  // Don't place start on end or wall
  if (targetNode.isEnd || targetNode.isWall) {
    return;
  }

  const newGrid = grid.map((gridRow) =>
    gridRow.map((node) => {
      // Remove old start
      if (node.isStart) {
        return {
          ...node,
          isStart: false,
        };
      }

      // Add new start
      if (node.row === newRow && node.col === newCol) {
        return {
          ...node,
          isStart: true,
        };
      }

      return node;
    })
  );

  setGrid(newGrid);

  setStartNode({
    row: newRow,
    col: newCol,
  });
}

function moveEndNode(newRow: number, newCol: number) {
  const targetNode = grid[newRow][newCol];

  // Don't place end on start or wall
  if (targetNode.isStart || targetNode.isWall) {
    return;
  }

  const newGrid = grid.map((gridRow) =>
    gridRow.map((node) => {
      if (node.isEnd) {
        return {
          ...node,
          isEnd: false,
        };
      }

      if (node.row === newRow && node.col === newCol) {
        return {
          ...node,
          isEnd: true,
        };
      }

      return node;
    })
  );

  setGrid(newGrid);

  setEndNode({
    row: newRow,
    col: newCol,
  });
}

function handleMouseDown(row: number, col: number, event: React.MouseEvent<HTMLDivElement>) {
  const node = grid[row][col];

  if (node.isStart) {
    setDraggingStart(true);
    return;
  }

  if (node.isEnd) {
    setDraggingEnd(true);
    return;
  }
  if (event.shiftKey) {
    toggleWeight(row, col);
    return;
  }

  toggleWall(row, col);
  setMousePressed(true);
}

function handleMouseUp() {
  setMousePressed(false);

  setDraggingStart(false);

  setDraggingEnd(false);
}

function handleMouseEnter(row: number, col: number, event: React.MouseEvent<HTMLDivElement>) {
  if (draggingStart) {
    moveStartNode(row, col);
    // Move start node
    return;
  }

  if (draggingEnd) {
    moveEndNode(row, col);
    // Move end node
    return;
  }

  if (!mousePressed) return;

  if (event.shiftKey) {
    toggleWeight(row, col);
    return;
  }

  toggleWall(row, col);
}

function visualize() {
  const cleanGrid = resetGrid(grid);

  setGrid(cleanGrid);

  switch (selectedAlgorithm) {
    case AlgorithmType.BFS: {
      const visitedNodes = bfs(
        cleanGrid,
        cleanGrid[startNode.row][startNode.col],
        cleanGrid[endNode.row][endNode.col]
      );

      animateVisitedNodes(visitedNodes);
      break;
    }

    case AlgorithmType.DFS: {
      const visitedNodes = dfs(
        cleanGrid,
        cleanGrid[startNode.row][startNode.col],
        cleanGrid[endNode.row][endNode.col]
      );

      animateVisitedNodes(visitedNodes);
      break;
    }

    case AlgorithmType.DIJKSTRA: {
      const visitedNodes = dijkstra(
        cleanGrid,
        cleanGrid[startNode.row][startNode.col],
        cleanGrid[endNode.row][endNode.col]
      );

      animateVisitedNodes(visitedNodes);

      break;
    }

    case AlgorithmType.ASTAR: {
      const visitedNodes = astar(
        cleanGrid,
        cleanGrid[startNode.row][startNode.col],
        cleanGrid[endNode.row][endNode.col]
      );

      animateVisitedNodes(visitedNodes);

      break;
    }

    case AlgorithmType.BELLMAN_FORD: {
      const end = bellmanFord(
        cleanGrid,
        cleanGrid[startNode.row][startNode.col],
        cleanGrid[endNode.row][endNode.col]
      );

      if (end) {
        const shortestPath = getShortestPath(end);
        animatePathOnly(shortestPath);
      }

      break;
    }

    default:
      break;
  }
}

function animateVisitedNodes(visitedNodes: NodeType[]) {
  for (let i = 0; i <= visitedNodes.length; i++) {
    if (i === visitedNodes.length) {
      setTimeout(() => {
        const shortestPath = getShortestPath(
          visitedNodes[visitedNodes.length - 1]
        );

        animateShortestPath(shortestPath);
      }, 15 * i);

      return;
    }

    setTimeout(() => {
      const node = visitedNodes[i];

      setGrid((prevGrid) =>
        prevGrid.map((row) =>
          row.map((currentNode) => {
            if (
              currentNode.row === node.row &&
              currentNode.col === node.col
            ) {
              return {
                ...currentNode,
                isVisited: true,
              };
            }

            return currentNode;
          })
        )
      );
    }, 15 * i);
  }
}

function animateShortestPath(shortestPath: NodeType[]) {
  for (let i = 0; i < shortestPath.length; i++) {
    setTimeout(() => {
      const node = shortestPath[i];

      setGrid((prevGrid) =>
        prevGrid.map((row) =>
          row.map((currentNode) => {
            if (
              currentNode.row === node.row &&
              currentNode.col === node.col
            ) {
              return {
                ...currentNode,
                isPath: true,
              };
            }

            return currentNode;
          })
        )
      );
    }, 40 * i);
  }
}

function toggleWeight(row: number, col: number) {
  const newGrid = grid.map((gridRow) =>
    gridRow.map((node) => {
      if (node.row !== row || node.col !== col) {
        return node;
      }

      if (node.isStart || node.isEnd || node.isWall) {
        return node;
      }

      return {
        ...node,
        weight: node.weight === 1 ? 5 : 1,
      };
    })
  );

  setGrid(newGrid);
}

function animatePathOnly(path: NodeType[]) {
  for (let i = 0; i < path.length; i++) {
    setTimeout(() => {
      const node = path[i];

      setGrid((prevGrid) =>
        prevGrid.map((row) =>
          row.map((currentNode) => {
            if (
              currentNode.row === node.row &&
              currentNode.col === node.col
            ) {
              return {
                ...currentNode,
                isPath: true,
              };
            }

            return currentNode;
          })
        )
      );
    }, 40 * i);
  }
}

useEffect(() => {
  const handleWindowMouseUp = () => {
    setMousePressed(false);
    setDraggingStart(false);
    setDraggingEnd(false);
  };

  window.addEventListener("mouseup", handleWindowMouseUp);

  return () => {
    window.removeEventListener("mouseup", handleWindowMouseUp);
  };
}, []);

  return (
    <>
      <Navbar
        selectedAlgorithm={selectedAlgorithm}
        onAlgorithmChange={setSelectedAlgorithm}
        onVisualize={visualize}
      />

      <div className="grid">
        {grid.map((row, rowIndex) => (
          <div className="grid-row" key={rowIndex}>
            {row.map((node) => (
              <Node
                key={`${node.row}-${node.col}`}
                node={node}
                onMouseDown={handleMouseDown}
                onMouseEnter={handleMouseEnter}
                onMouseUp={handleMouseUp}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default Grid;