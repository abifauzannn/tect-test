function highestPalindrome(s, k) {
  let arr = s.split("");
  let n = arr.length;

  let changed = new Array(n).fill(false);

  function makeMinPalindrome(left, right, k) {
    if (left >= right) return k;

    if (arr[left] === arr[right]) {
      return makeMinPalindrome(left + 1, right - 1, k);
    }

    let bigger = arr[left] > arr[right] ? arr[left] : arr[right];
    arr[left] = arr[right] = bigger;
    changed[left] = changed[right] = true;

    return makeMinPalindrome(left + 1, right - 1, k - 1);
  }

  function maximize(left, right, k) {
    if (left > right) return k;
    if (left === right) {
      if (k > 0) arr[left] = "9";
      return k;
    }

    let canGo9 = () => {
      if (arr[left] === "9") return false;
      if (changed[left] || changed[right]) return k >= 1;
      return k >= 2;
    };

    if (canGo9()) {
      if (changed[left] || changed[right]) {
        arr[left] = arr[right] = "9";
        return maximize(left + 1, right - 1, k - 1);
      } else {
        arr[left] = arr[right] = "9";
        return maximize(left + 1, right - 1, k - 2);
      }
    }

    return maximize(left + 1, right - 1, k);
  }

  let remaining = makeMinPalindrome(0, n - 1, k);
  if (remaining < 0) return "-1";

  maximize(0, n - 1, remaining);

  return arr.join("");
}

console.log("Example 1:");
console.log(highestPalindrome("3943", 1));

console.log("Example 2:");
console.log(highestPalindrome("932239", 2));
