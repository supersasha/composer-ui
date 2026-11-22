interface VertexInfo {
  in: Set<string>;
  out: Set<string>;
}

type TopoColor = 'black' | 'gray';

export class Graph {
  private vertices: Record<string, VertexInfo> = {};

  vertex(name: string) {
    if (!this.vertices[name]) {
      this.vertices[name] = {
        in: new Set(),
        out: new Set(),
      };
    }
  }

  edge(v1: string, v2: string) {
    this.vertex(v1);
    this.vertex(v2);
    this.vertices[v1].out.add(v2);
    this.vertices[v2].in.add(v1);
  }

  topological(): string[] {
    const colors: Record<string, TopoColor> = {};
    const sequence: string[] = [];

    for (const v of Object.keys(this.vertices)) {
      this.topoStep(v, colors, sequence);
    }

    return sequence.reverse();
  }

  private topoStep(v: string, colors: Record<string, TopoColor>, sequence: string[]) {
    if (colors[v] === 'black') {
      return;
    }
    if (colors[v] === 'gray') {
      throw new Error(`Cycle found: ${v}, ${sequence}`);
    }
    colors[v] = 'gray';
    for (const w of this.vertices[v].out) {
      this.topoStep(w, colors, sequence);
    }
    colors[v] = 'black';
    sequence.push(v);
  }
}

