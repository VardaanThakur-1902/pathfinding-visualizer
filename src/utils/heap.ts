import type { NodeType } from "../types/Node";

export class MinHeap {
  private heap: NodeType[] = [];
  private compare: (a: NodeType, b: NodeType) => number;

  constructor(compare: (a: NodeType, b: NodeType) => number) {
    this.compare = compare;
  }

  isEmpty(): boolean {
    return this.heap.length === 0;
  }

  peek(): NodeType | undefined {
    return this.heap[0];
  }

  insert(node: NodeType): void {
    this.heap.push(node);
    this.heapifyUp();
  }

  extractMin(): NodeType | undefined {
    if (this.isEmpty()) {
      return undefined;
    }

    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    const min = this.heap[0];

    this.heap[0] = this.heap.pop()!;

    this.heapifyDown();

    return min;
  }

  private getParentIndex(index: number): number {
    return Math.floor((index - 1) / 2);
  }

  private getLeftChildIndex(index: number): number {
    return 2 * index + 1;
  }

  private getRightChildIndex(index: number): number {
    return 2 * index + 2;
  }

  private hasParent(index: number): boolean {
    return this.getParentIndex(index) >= 0;
  }

  private hasLeftChild(index: number): boolean {
    return this.getLeftChildIndex(index) < this.heap.length;
  }

  private hasRightChild(index: number): boolean {
    return this.getRightChildIndex(index) < this.heap.length;
  }

  private parent(index: number): NodeType {
    return this.heap[this.getParentIndex(index)];
  }

  private leftChild(index: number): NodeType {
    return this.heap[this.getLeftChildIndex(index)];
  }

  private rightChild(index: number): NodeType {
    return this.heap[this.getRightChildIndex(index)];
  }

  private swap(i: number, j: number): void {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  private heapifyUp(): void {
    let index = this.heap.length - 1;

    while (
      this.hasParent(index) &&
      this.compare(this.parent(index), this.heap[index]) > 0
    ) {
      this.swap(index, this.getParentIndex(index));
      index = this.getParentIndex(index);
    }
  }

  private heapifyDown(): void {
    let index = 0;

    while (this.hasLeftChild(index)) {
      let smallerChildIndex = this.getLeftChildIndex(index);

      if (
        this.hasRightChild(index) &&
        this.compare(
          this.rightChild(index),
          this.leftChild(index)
        ) < 0
      ) {
        smallerChildIndex = this.getRightChildIndex(index);
      }

      if (
        this.compare(
          this.heap[index],
          this.heap[smallerChildIndex]
        ) <= 0
      ) {
        break;
      }

      this.swap(index, smallerChildIndex);

      index = smallerChildIndex;
    }
  }
}