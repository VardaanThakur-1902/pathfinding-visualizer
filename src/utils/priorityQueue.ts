import type { NodeType } from "../types/Node";
import { MinHeap } from "./heap";

export class PriorityQueue {
  private heap: MinHeap;

  constructor(compare: (a: NodeType, b: NodeType) => number) {
    this.heap = new MinHeap(compare);
  }

  enqueue(node: NodeType): void {
    this.heap.insert(node);
  }

  dequeue(): NodeType | undefined {
    return this.heap.extractMin();
  }

  peek(): NodeType | undefined {
    return this.heap.peek();
  }

  isEmpty(): boolean {
    return this.heap.isEmpty();
  }
}