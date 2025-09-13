
var ch=prompt("Enter character: ");
var sen="";
var charCount = 0;
var wordCount = 0;
var vowelCount = 0;
const vowels = "aeiouAEIOU";
do{
    sen=sen+ch
    ch=prompt("Enter character: ")
}while(ch!==".")
charCount=sen.length
for(i=0;i<sen.length;i++){
    if (vowels.includes(sen[i])) {
        vowelCount++;
    }
    else if (sen[i] === ' ') {
        wordCount++;
    }
    else if (sen[i] === '.') {
        wordCount++;
        break;
    }
    else {
        continue;
}}
console.log("Length of sentence:", charCount);
console.log("Number of words:", wordCount);
console.log("Number of vowels:", vowelCount);