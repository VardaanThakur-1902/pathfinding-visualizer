# 🚀 Pathfinding Visualizer

An interactive **Pathfinding Visualizer** built with **React**, **TypeScript**, and **CSS** that demonstrates how popular graph traversal and shortest path algorithms work through real-time animations.

Users can build custom grids, draw walls, add weighted nodes, move the start/end points, and visualize how different algorithms search for the shortest path.

---

# ✨ Features

- 🎯 Interactive grid visualization
- 🟢 Draggable Start Node
- 🔴 Draggable End Node
- ⬛ Draw and erase walls
- 🟧 Weighted nodes
- 🎬 Animated algorithm execution
- 🛣️ Shortest path visualization
- 🔄 Multiple pathfinding algorithms
- ⚡ Responsive user interactions

---

# 🧠 Algorithms Implemented

| Algorithm | Type | Guarantees Shortest Path | Weighted Graph |
|------------|------|--------------------------|----------------|
| Breadth First Search (BFS) | Graph Traversal | ✅ Yes | ❌ No |
| Depth First Search (DFS) | Graph Traversal | ❌ No | ❌ No |
| Dijkstra's Algorithm | Shortest Path | ✅ Yes | ✅ Yes |
| A* Search | Heuristic Search | ✅ Yes | ✅ Yes |
| Bellman-Ford | Shortest Path | ✅ Yes | ✅ Yes (Supports Negative Weights) |

---

# 🏗️ Data Structures Used

- Graph
- Queue
- Stack
- Binary Min Heap
- Priority Queue

---

# 📚 DSA Concepts Covered

- Graph Traversal
- Shortest Path Algorithms
- Binary Heap
- Priority Queue
- Breadth First Search
- Depth First Search
- Greedy Algorithms
- Heuristic Search
- Edge Relaxation

---

# 🛠️ Tech Stack

- React
- TypeScript
- CSS3
- Vite

---

# 📂 Project Structure

```text
src
│
├── algorithms
│   ├── bfs.ts
│   ├── dfs.ts
│   ├── dijkstra.ts
│   ├── astar.ts
│   └── bellmanFord.ts
│
├── components
│   ├── Controls
│   └── Grid
│
├── types
│
├── utils
│   ├── heap.ts
│   ├── priorityQueue.ts
│   ├── createGrid.ts
│   ├── getNeighbors.ts
│   ├── getShortestPath.ts
│   └── resetGrid.ts
│
├── App.tsx
└── main.tsx
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/VardaanThakur-1902/pathfinding-visualizer.git
```

Move into the project

```bash
cd pathfinding-visualizer
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

---

# 🎮 How to Use

### Draw Walls

- Left Click + Drag

### Add Weighted Nodes

- Shift + Left Click

### Move Start Node

- Drag the Green Node

### Move End Node

- Drag the Red Node

### Visualize

1. Select an algorithm.
2. Click **Visualize**.
3. Watch the algorithm explore the grid.
4. The shortest path is highlighted after completion.

---

# 📈 Time Complexities

| Algorithm | Time Complexity | Space Complexity |
|------------|-----------------|------------------|
| BFS | O(V + E) | O(V) |
| DFS | O(V + E) | O(V) |
| Dijkstra | O((V + E) log V) | O(V) |
| A* | O((V + E) log V) | O(V) |
| Bellman-Ford | O(V × E) | O(V) |

---

# 🚧 Future Improvements

- ✅ Maze Generation
- ✅ Speed Control
- ✅ Clear Walls
- ✅ Clear Path
- ✅ Reset Grid
- ✅ Responsive Design
- ✅ Dark Theme
- ✅ Better Animations
- ⏳ Bidirectional Search
- ⏳ Greedy Best First Search

---

# 💡 What I Learned

While building this project, I gained hands-on experience with:

- Graph algorithms
- Pathfinding techniques
- Binary Heap implementation
- Priority Queue implementation
- React state management
- TypeScript
- Algorithm visualization
- Performance optimization
- Interactive UI design

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# ⭐ Show Your Support

If you found this project useful, consider giving it a ⭐ on GitHub!

It helps others discover the project and motivates further improvements.