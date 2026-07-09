import type { NodeType } from "../../types/Node";
import "./Node.css";

type NodeProps = {
  node: NodeType;
  onMouseDown: (
    row: number,
    col: number,
    event: React.MouseEvent<HTMLDivElement>
  ) => void;
  onMouseEnter: (
    row: number,
    col: number,
    event: React.MouseEvent<HTMLDivElement>
  ) => void;
  onMouseUp: () => void;
};

function Node({
  node,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}: NodeProps) {
  let className = "node";

  if (node.isStart) {
    className += " start";
  }
  else if (node.isEnd) {
    className += " end";
  }
  else if (node.isPath) {
    className += " path";
  }
  else if (node.isWall) {
    className += " wall";
  }
  else if (node.weight > 1 && node.isVisited) {
    className += " visited-weight";
  }
  else if (node.weight > 1) {
    className += " weight";
  }
  else if (node.isVisited) {
    className += " visited";
  }

  return (
    <div
      className={className}
      onMouseDown={(event) =>
        onMouseDown(node.row, node.col, event)
      }

      onMouseEnter={(event) =>
        onMouseEnter(node.row, node.col, event)
      }
      onMouseUp={onMouseUp}
    />
  );
}

export default Node;