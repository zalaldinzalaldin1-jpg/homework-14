const magic = {
  replace(str, oldVal, newVal) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
      if (str.slice(i, i + oldVal.length) === oldVal) {
        result += newVal;
        i += oldVal.length - 1;
      } else {
        result += str[i];
      }
    }
    return result;
  },
  length(data) {
    if (typeof data === "string" || Array.isArray(data)) {
      return data.length;
    } else if (typeof data === "object" && data !== null) {
      return Object.keys(data).length;
    } else {
      return String(data).length;
    }
  },
  toUpperCase(str) {
    const map = {
      "a": "A", "b": "B", "c": "C", "d": "D", "e": "E",
      "f": "F", "g": "G", "h": "H", "i": "I", "j": "J",
      "k": "K", "l": "L", "m": "M", "n": "N", "o": "O",
      "p": "P", "q": "Q", "r": "R", "s": "S", "t": "T",
      "u": "U", "v": "V", "w": "W", "x": "X", "y": "Y",
      "z": "Z"
    };
    let result = "";
    for (let char of str) {
      result += map[char] || char; 
    }
    return result;
  },
  repeat(data, n) {
    let result = "";
    for (let i = 0; i < n; i++) {
      result += data + (i < n - 1 ? " " : "");
    }
    return result;
  },
  count(str) {
    const result = {};
    for (let char of str) {
      if (char !== " ") {
        result[char] = (result[char] || 0) + 1;
      }
    }
    return result;
  }
};
console.log(magic.replace("salom dunyo", "dunyo", "world")); 
console.log(magic.length("hello")); 
console.log(magic.length([1, 2, 3, 4])); 
console.log(magic.length({a: 1, b: 2})); 
console.log(magic.toUpperCase("salom")); 
console.log(magic.repeat("salom", 3)); 
console.log(magic.count("hello world")); 
