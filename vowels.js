function countVowelsAndConsonants(str) {
    let vowels = 0;
    let consonants = 0;

    const vowelSet = "aeiouAEIOU";

    for (let char of str) {
        if (/[a-zA-Z]/.test(char)) {
            if (vowelSet.includes(char)) {
                vowels++;
            } else {
                consonants++;
            }
        }
    }

    return { vowels, consonants };
}

console.log(countVowelsAndConsonants("hello world"));
