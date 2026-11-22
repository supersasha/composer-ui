import { Instance } from './instance';
import { Repeater } from './repeater';
import { FoldedParam, unfold } from './unfold';

export type Bar = Record<string, FoldedParam>;

function unfoldBar(bar: Bar): Record<string, number>[] {
  const keys = Object.keys(bar);
  const values = Object.values(bar);
  const unfolded = unfold(values);
  const res: Record<string, number>[] = [];
  for (const row of unfolded) {
    const params = Object.fromEntries(keys.map((key, index) => [key, row[index]]));
    res.push(params);
  }
  return res;
}

export function recordRep(inst: Instance, rep: Repeater<Bar>, n0 = 0): number {
  return record(inst, rep.sequence(), n0);
}

export function record(inst: Instance, iter: Iterable<Bar>, n0 = 0): number {
  // Берем такты,
  // разворачиваем их,
  // пересчитываем $start,
  // скармливаем их inst.play()
  // inst.play() просто записывает параметры,
  // чтобы потом сгенерировать ноты для score
  let n = n0;
  for (const bar of iter) {
    const unfoldedBar = unfoldBar(bar);
    for (const note of unfoldedBar) {
      if (note['$start'] !== undefined) {
        note['$start'] += n;
        inst.record(note);
      }
    }
    n += inst.beatsPerBar();
  }
  return n;
}
