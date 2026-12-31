type Fn = (...params: number[]) => number;

function memoize(fn: Fn): Fn {
  const cache: Record<string, number> = {};

  return function (this: unknown, ...args: number[]): number {
    const key = JSON.stringify(args);

    if (Object.hasOwn(cache, key)) {
      return cache[key]!;
    }

    const res = fn.apply(this, args);
    cache[key] = res;

    return res;
  };
}

let callCount = 0;
const memoizedFn = memoize(function (a, b) {
  callCount += 1;
  return a + b;
});
memoizedFn(2, 3); // 5
memoizedFn(2, 3); // 5
memoizedFn(4, 5); // 9
memoizedFn(4, 5); // 9
memoizedFn(4, 5); // 9
console.log(callCount); // 2
