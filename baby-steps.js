let sum = 0;
// Loop through the command line arguments starting from index 2 (the first two are 'node' and the script name).
for (let i = 2; i < process.argv.length; i++) {
  // Convert the current argument to a number and add it to the sum.
  const num = Number(process.argv[i]);
  sum += num;
}

console.log(sum);
