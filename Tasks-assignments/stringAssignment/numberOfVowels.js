function countVowels(str){
    count = 0
    len = str.length
    vowels = "aeiouAEIOU"
    for(let i=0; i<len; i++){
        if(vowels.includes(str[i])){
            count++
        }
    }
    return count;
}

console.log(countVowels("Hello, Yash"))