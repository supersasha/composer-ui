export type FoldedParams = FoldedParam[];
export type FoldedParam = Scalar | FoldedParam[];
export type Scalar = number;// | string;

function isScalar(p: FoldedParam): p is Scalar {
  return (typeof p === 'number'); // || (typeof p === 'string');
}

function cyclicFill(arr: FoldedParam[], len: number): FoldedParam[] {
  const res: FoldedParam[] = [];
  for (let i = 0; i < len; i++) {
    res.push(arr[i % arr.length]);
  }
  return res;
}

export function unfold(params: FoldedParams): Scalar[][] {
  if (params.every(isScalar)) {
    return [params];
  }
  const wrapped = params.map(p => isScalar(p) ? [p] : p);
  const maxLen = Math.max(...wrapped.map(w => w.length));
  const filled = wrapped.map(w => cyclicFill(w, maxLen));
  const res: Scalar[][] = [];
  for (let i = 0; i < maxLen; i++) {
    const r = unfold(filled.map(f => f[i]));
    res.push(...r);
  }
  return res;
}

function test() {
  const dur = 0.8;
  const amp = 0.6;
  const res = unfold(
    [
      [0.5, 2.5],
      dur,
      amp,
      [
        [ 36, 58, 66, 70, 74 ],
        [ 32, 60, 67, 80, 87 ]
      ]
    ]);
  //const res = unfold([[1, 2, 3], [4, 5]]);
  console.log(res);
}

