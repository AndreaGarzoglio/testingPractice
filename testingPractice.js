function sum(a, b) {
    return a + b;
}

function capitalize(str) {
    return String(str).charAt(0).toUpperCase() + String(str).slice(1);
}

function reverseString(str) {
    return String(str).split('').reverse().join('');
}

const calculator = {
    add: (a, b) => { return a + b },
    subtract: (a, b) => { return a - b },
    multiply: (a, b) => { return a * b },
    divide: (a, b) => { return a / b },
}
function caesarCipher(str, num) {
    return String(str)
        .split('')
        .map(char => {
            if (/[a-z]/.test(char)) return String.fromCharCode((char.charCodeAt(0) - 97 + num) % 26 + 97);
            if (/[A-Z]/.test(char)) return String.fromCharCode((char.charCodeAt(0) - 65 + num) % 26 + 65);
            return char;
        })
        .join('');
}

function analyzeArray(arr) {
    return {
        average: arr.reduce((sum, n) => sum + n, 0) / arr.length,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length
    };
}

module.exports = { sum, capitalize, reverseString, calculator, caesarCipher, analyzeArray };