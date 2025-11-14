function generateA000124(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error("n harus integer positif (>0)");
  }
  const res = [];
  for (let i = 0; i < n; i++) {
    const term = 1 + (i * (i + 1)) / 2;
    res.push(term);
  }
  return res;
}

function formatWithHyphen(arr) {
  return arr.join("-");
}

const arg = process.argv[2];
if (arg !== undefined) {
  const n = parseInt(arg, 10);
  try {
    const seq = generateA000124(n);
    console.log(formatWithHyphen(seq));
  } catch (e) {
    console.error("Error:", e.message);
    process.exit(1);
  }
} else {
  const examples = [7, 5, 10];
  examples.forEach((n) => {
    const seq = generateA000124(n);
    console.log(`Input: ${n}\nOutput: ${formatWithHyphen(seq)}\n`);
  });
}
