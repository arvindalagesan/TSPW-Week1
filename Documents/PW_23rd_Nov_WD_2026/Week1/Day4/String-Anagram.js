//exercise 1
let s = "Hello World"
let words = s.split(" ");
let lastWord = words[words.length-1]
console.log(lastWord.length)



//exercise 2
let s1 = " fly me to the moon "
let word = s1.trim()
let words1 = word.split(" ")
let lastWord1 = words1[words1.length-1]
console.log(lastWord1.length)


//exercise 3
function Anagram(str1,str2){

let first = str1.toLowerCase().replace(/\s/g, "");
let second = str2.toLowerCase().replace(/\s/g, "");

let splitFirst = first.split("")
let splitSecond = second.split("")

let sortedFirst = splitFirst.sort().join("")
let sortedSecond = splitSecond.sort().join("")

console.log(sortedFirst === sortedSecond)

}

Anagram("silent", "listen")
Anagram("Hello","World")


