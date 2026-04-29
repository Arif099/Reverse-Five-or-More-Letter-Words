// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function reverseFiveOrMoreLetterWords(str) {
  const words = str.split(' ');

  for (let i = 0; i < words.length; i++) {
    if (words[i].length >= 5) {
      words[i] = words[i].split('').reverse().join('');
    }
  }

  return words.join(' ');
}

// Using .map() method↓ //

// function reverseFiveOrMoreLetterWords(str) {
//   return str
//     .split(' ')
//     .map((word) => {
//       if (word.length >= 5) {
//         return word.split('').reverse().join('');
//       }

//       return word;
//     })
//     .join(' ');
// }

const input = 'Coding exercise in JavaScript';
console.log(`Input: "${input}"`);
console.log(`Output: "${reverseFiveOrMoreLetterWords(input)}"`);
