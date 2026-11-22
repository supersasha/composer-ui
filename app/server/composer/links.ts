import { Graph } from './graph';
import { Rate } from '../json-types/instruments';

export interface Port {
  instr: string;
  inst: string;
  name: string;
  rate: Rate;
}

export interface Link {
  from: Port;
  to: Port;
}

export class Links {
  private links: Link[] = [];

  link(from: Port, to: Port) {
    if (from.rate !== to.rate) {
      throw new Error('Port rates don\'t match');
    }
    this.links.push({ from, to });
  }

  sortedInstrs(): string[] {
    const g = new Graph();
    for (const link of this.links) {
      g.edge(link.from.instr, link.to.instr);
    }
    return g.topological();
  }

  generateConnectInstr(instrName: string): string {
    const links = this.linksOfInstr(instrName);
    if (links.length === 0) {
      return '';
    }
    let res = `instr Connect_${instrName}\n`;

    // Не терзаем один выходной канал больше одного раза.
    const usedVars = new Set<string>();

    for (const link of links) {
      const r = link.from.rate;

      const varName = `${r}${link.from.inst}_${link.from.name}`;
      const fromChnName = `${link.from.inst}_o_${link.from.name}`;
      const toChnName = `${link.to.inst}_i_${link.to.name}`;

      res += `  printf_i "from: %s to: %s\\n", 1, "${fromChnName}", "${toChnName}"\n`;

      // Берем из выхода
      if (!usedVars.has(varName)) {
        res += `  ${varName} chnget "${fromChnName}"\n`;
      }
      usedVars.add(varName);

      // Кладем на вход
      if (r === 'a') {
        res += `  chnmix ${varName}, "${toChnName}"\n`;
        res += `  chnclear "${fromChnName}"\n`
      } else {
        res += `  chnset ${varName}, "${toChnName}"\n`;
      }
    }
    res += 'endin\n\n';
    return res;
  }

  generateConnectors(): string {
    const instrs = this.sortedInstrs();
    let res = '';
    for (const instr of instrs) {
      if (this.linksOfInstr(instr).length !== 0) {
        res += `i "Connect_${instr}" 0 -1\n`;
      }
    }
    return res;
  }

  private linksOfInstr(instrName: string): Link[] {
    const res: Link[] = [];
    for (const link of this.links) {
      if (link.from.instr === instrName) {
        res.push(link);
      }
    }
    return res;
  }
}

