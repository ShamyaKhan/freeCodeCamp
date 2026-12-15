function isPalindrome(word) {
  const normalized = word.toLowerCase();
  return normalized === normalized.split("").reverse().join("");
}

function findPalindromeBreaks(words) {
  return words.reduce((indices, word, index) => {
    if (!isPalindrome(word)) {
      indices.push(index);
    }
    return indices;
  }, []);
}

function findRepeatedPhrases(words, phraseLength) {
  if (phraseLength <= 0 || phraseLength >= words.length) {
    return [];
  }

  const phraseMap = new Map();
  const repeatedIndices = [];

  for (let i = 0; i <= words.length - phraseLength; i++) {
    const phrase = words.slice(i, i + phraseLength).join(" ");

    if (!phraseMap.has(phrase)) {
      phraseMap.set(phrase, [i]);
    } else {
      phraseMap.get(phrase).push(i);
    }
  }

  for (const indices of phraseMap.values()) {
    if (indices.length > 1) {
      repeatedIndices.push(...indices);
    }
  }

  return repeatedIndices.sort((a, b) => a - b);
}

function analyzeTexts(texts, phraseLength) {
  return texts.map((words) => ({
    repeatedPhrases: findRepeatedPhrases(words, phraseLength),
    palindromeBreaks: findPalindromeBreaks(words),
  }));
}
