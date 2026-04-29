Title: Reverse Five or More Letter Words
Objective: 
In this coding exercise, you will create a JavaScript function that takes a string of one or more words and returns the same string with all five or more letter words reversed. The input string will only consist of letters and spaces. Spaces will be included only when more than one word is present.

For example, after implementing the function, you should be able to produce the following output:

```js
Input: "Coding exercise in JavaScript"
Output: "gnidoC esicrexe in tpircSavaJ"
```

Helpful resources:
- The `.split()` method for strings on MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
- The `.join()` method for arrays on MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join
- The `.map()` method for arrays on MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map

<details>
<summary>Hints</summary>

1. Create a function `reverseFiveOrMoreLetterWords(str)` that accepts a string as an argument.
2. Use the `.split()` method to break the input string into an array of words.
3. Iterate through the words using a for loop or the `.map()` array method. For each word, check if its length is greater than or equal to 5. If it is, reverse the word.
4. Use the `.join()` method to combine the words back into a string.
5. Return the modified string.
6. Call the function with an appropriate input string and log the result using a template literal.
</details>