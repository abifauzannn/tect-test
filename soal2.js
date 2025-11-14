function denseRanking(scores, gitsScores) {
  const uniqueScores = [...new Set(scores)].sort((a, b) => b - a);
  const results = [];
  for (let score of gitsScores) {
    let rank = uniqueScores.length + 1;
    for (let i = 0; i < uniqueScores.length; i++) {
      if (score >= uniqueScores[i]) {
        rank = i + 1;
        break;
      }
    }
    results.push(rank);
  }

  return results;
}

function main() {
  const numbersOfPlayer = 7;
  const scores = [100, 100, 50, 40, 40, 20, 10];
  const numbersOfGame = 4;
  const gitsScores = [5, 25, 50, 120];

  const output = denseRanking(scores, gitsScores);
  console.log("Input:");
  console.log(numbersOfPlayer);
  console.log(scores.join(" "));
  console.log(numbersOfGame);
  console.log(gitsScores.join(" "));
  console.log("\nOutput:");
  console.log(output.join(" "));
}

main();
