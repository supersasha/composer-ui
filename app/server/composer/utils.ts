/**
 * Вычисляет Наибольший Общий Делитель (НОД) двух чисел
 * Использует эффективный алгоритм Евклида (итеративный подход)
 */
export function getGCD(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);

  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }

  return a;
}

/**
 * Вычисляет Наименьшее Общее Кратное (НОК) двух чисел
 * Формула: (|a * b|) / НОД(a, b)
 */
export function getLCM(a: number, b: number): number {
  if (a === 0 || b === 0) {
    return 0;
  }

  // Деление выполняем до умножения, чтобы избежать переполнения чисел (overflow)
  return Math.abs(a) * (Math.abs(b) / getGCD(a, b));
}

/**
 * Вычисляет НОД для массива чисел
 */
export function getGCDForArray(numbers: number[]): number {
  if (numbers.length === 0) {
    return 0;
  }
  return numbers.reduce((acc, curr) => getGCD(acc, curr));
}

/**
 * Вычисляет НОК для массива чисел
 */
export function getLCMForArray(numbers: number[]): number {
  if (numbers.length === 0) {
    return 0;
  }
  return numbers.reduce((acc, curr) => getLCM(acc, curr));
}

// Векторная арифметика

export function adds(vec: number[], scalar: number): number[] {
  return vec.map(x => x + scalar);
}

export function muls(vec: number[], scalar: number): number[] {
  return vec.map(x => x * scalar);
}

export function addv(vec1: number[], vec2: number[]): number[] {
  if (vec1.length !== vec1.length) {
    throw new Error(`Vector sizes don't match: ${vec1.length} != ${vec2.length}`);
  }
  const res: number[] = [];
  for (let i = 0; i < vec1.length; i++) {
    res.push(vec1[i] + vec2[i]);
  }
  return res;
}

/**
 * Выбирает одно значение из массива пар [значение, вес] с вероятностью,
 * пропорциональной весу.
 *
 * @param weightedValues Массив таплов [значение, вес]. Веса должны быть
 *                       неотрицательными числами. Значения с нулевым весом
 *                       никогда не выбираются.
 * @returns Случайно выбранное значение.
 * @throws Error если массив пуст или сумма весов <= 0.
 */
export function weightedChoice<T>(weightedValues: [T, number][]): T {
  if (weightedValues.length === 0) {
    throw new Error("weightedValues must not be empty");
  }

  // Считаем суммарный вес
  let total = 0;
  for (const [, w] of weightedValues) {
    if (w < 0 || !Number.isFinite(w)) {
      throw new Error(`Invalid weight: ${w}`);
    }
    total += w;
  }

  if (total <= 0) {
    throw new Error("Total weight must be greater than 0");
  }

  // Бросаем точку в [0, total)
  let r = Math.random() * total;

  // Ищем соответствующий интервал
  for (const [value, w] of weightedValues) {
    r -= w;
    if (r < 0) return value;
  }

  // Сюда попадаем только из-за погрешностей floating point
  return weightedValues[weightedValues.length - 1][0];
}

/**
 * Возвращает случайный элемент массива с равномерным распределением.
 *
 * @param values Массив значений. Должен быть непустым.
 * @returns Случайно выбранный элемент.
 * @throws Error если массив пуст.
 */
export function choice<T>(values: T[]): T {
  if (values.length === 0) {
    throw new Error("values must not be empty");
  }
  return values[Math.floor(Math.random() * values.length)];
}
