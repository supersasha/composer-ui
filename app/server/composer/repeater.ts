type SeqElem<T> = T | Repeat<T>;
type Sequence<T> = SeqElem<T>[];
type Repeat<T> = {
  repeat: Sequence <T>;
  times: number;
};

function isRepeat<T>(se: SeqElem<T>): se is Repeat<T> {
  return (typeof se === 'object') && (se !== null) && ('repeat' in se);
}

function * genRepeat<T>({ repeat, times }: Repeat<T>): Generator<T, void, unknown> {
  for (let i = 0; i < times; i++) {
    yield * genSequence(repeat);
  }
}

function * genSequence<T>(seq: Sequence<T>): Generator<T, void, unknown> {
  for (const elem of seq) {
    if (isRepeat(elem)) {
      yield * genRepeat(elem);
    } else {
      yield elem;
    }
  }
}

// Последовательность с повторяниями
export class Repeater<T> {
  private seq: Sequence<T> = [];
  // Здесь наверное должен быть стек незаконченных репов
  // Когда стек не пуст, добавляем на его вершину в конец
  // Когда пуст, добавляем в конец this.seq
  private repStack: Repeat<T>[] = [];

  add(elem: SeqElem<T>) {
    const len = this.repStack.length;
    if (len > 0) {
      this.repStack[len - 1].repeat.push(elem);
    } else {
      this.seq.push(elem);
    }
  }

  repStart(times: number) {
    this.repStack.push({ repeat: [], times });
  }

  repEnd() {
    const top = this.repStack.pop();
    if (!top) {
      return;
    }
    this.add(top);
  }

  addRep(times: number, ...elems: SeqElem<T>[]) {
    this.repStart(times);
    for (const bar of elems) {
      this.add(bar);
    }
    this.repEnd();
  }

  // Развернутая последовательность с учетом повторений
  * sequence() {
    yield * genSequence(this.seq);
  }
}

