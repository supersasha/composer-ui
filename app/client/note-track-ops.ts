// Координаты в частях по 1/64 beat'а
// Beat тогда (обычно 1/4 целой) - 64
// 1/8 - 32
// 1/16 - 16
// 1/32 - 8
// 1/64 - 4
// 1/128 - 2
// 1/256 - 1
// Вроде норм, меньше вряд ли понадобится
export const BEAT_VAL = 64;

export type Note = {
  start: number;
  len: number;
};

export class NoteTrackOps {
  static add(arr: Note[], note: Note): Note[] {
    const idx = NoteTrackOps.indexToInsert(arr, note);
    return arr.toSpliced(idx, 0, note);
  }

  static remove(arr: Note[], point: number): Note[] {
    const idx = indexToInsert(arr, start, point);
    if (idx > 0 && arr[idx-1].start + arr[idx-1].len > point) {
      return arr.toSpliced(idx - 1, 1);
    }
    return arr;
  }

  static hasCollisions(arr: Note[], note: Note): boolean {
    try {
      NoteTrackOps.indexToInsert(arr, note);
    } catch (err) {
      return true;
    }
    return false;
  }

  static limitLen(arr: Note[], note: Note): Note | null {
    const idx = indexToInsert(arr, start, note.start);
    if (idx > 0 && arr[idx-1].start + arr[idx-1].len - 1 > note.start) {
      return null;
    }
    if (idx < arr.length) {
      return {
        start: note.start,
        len: Math.min(note.len, arr[idx].start - note.start)
      };
    }
    return note;
  }

  static indexToInsert(arr: Note[], note: Note): number {
    const idx = indexToInsert(arr, start, note.start);
    if (idx < arr.length && (note.start + note.len - 1 > arr[idx].start)) {
      throw new Error(`Note ${note} collides with next note ${arr[idx]}`);
    }
    if (idx > 0 && (arr[idx-1].start + arr[idx-1].len - 1 > note.start)) {
      throw new Error(`Note ${note} collides with prev note ${arr[idx-1]}`);
    }
    return idx;
  }

  static toPx(v: number, pixelsPerBeat: number): number {
    return v / BEAT_VAL * pixelsPerBeat;
  }

  static fromPx(px: number, pixelsPerBeat: number): number {
    return px / pixelsPerBeat * BEAT_VAL;
  }

  static fromPxSnap(px: number, pixelsPerBeat: number, snapSubdivision = 1): number {
    return Math.round(
      px * snapSubdivision / pixelsPerBeat
    ) * BEAT_VAL / snapSubdivision;
  }
}


function start(n: Note) {
  return n.start;
}

function indexToInsert<T>(arr: readonly T[], toNumber: (el: T) => number, target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);

    if (toNumber(arr[mid]) < target) {
      low = mid + 1;
    } else {
      // Даже если arr[mid] === target, продолжаем искать левее,
      // чтобы найти самое первое место для вставки
      high = mid - 1;
    }
  }

  return low;
}

