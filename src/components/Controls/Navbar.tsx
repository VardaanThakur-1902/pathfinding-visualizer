import { AlgorithmType } from "../../types/Algorithm";
import "./Navbar.css";

type NavbarProps = {
  selectedAlgorithm: AlgorithmType;
  onAlgorithmChange: (algorithm: AlgorithmType) => void;
  onVisualize: () => void;
};

function Navbar({
  selectedAlgorithm,
  onAlgorithmChange,
  onVisualize,
}: NavbarProps) {
  return (
    <nav className="navbar">
      <select
        value={selectedAlgorithm}
        onChange={(e) =>
          onAlgorithmChange(e.target.value as AlgorithmType)
        }
      >
        <option value={AlgorithmType.BFS}>BFS</option>
        <option value={AlgorithmType.DFS}>DFS</option>
        <option value={AlgorithmType.DIJKSTRA}>Dijkstra</option>
        <option value={AlgorithmType.ASTAR}>A*</option>
        <option value={AlgorithmType.BELLMAN_FORD}>
          Bellman-Ford
        </option>
      </select>

      <button onClick={onVisualize}>
        Visualize
      </button>
    </nav>
  );
}

export default Navbar;