const { sum, capitalize, reverseString, calculator, caesarCipher, analyzeArray } = require('./testingPractice');

test('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
});

test('Capitalize first letter', () => {
    expect(capitalize("fuffolo")).toBe("Fuffolo");
});

test('Reverse string', () => {
    expect(reverseString("fuffolo")).toBe("oloffuf");
})

test('Calculator', () => {
    expect(calculator.add(1, 2)).toBe(3);
    expect(calculator.subtract(1, 2)).toBe(-1);
    expect(calculator.multiply(1, 2)).toBe(2);
    expect(calculator.divide(1, 2)).toBe(0.5);
})

test('Caesar Cipher', () => {
    expect(caesarCipher("fuffolo", 3)).toBe("ixiiror");
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("FuFFolO", 3)).toBe("IxIIroR");
    expect(caesarCipher("Fuffolo, oh Fuffolo!", 3)).toBe("Ixiiror, rk Ixiiror!");
})

test('Analize Array', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).average).toBe(4);
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).min).toBe(1);
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).max).toBe(8);
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).length).toBe(6);
})

