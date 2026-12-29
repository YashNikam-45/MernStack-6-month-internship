function pallindrome(str){
    str = str.toLowerCase();
    let reversedStr = ""
    let len = str.length
    for(let i=len-1; i>=0; i--){
        reversedStr += str[i]
    }
    return str === reversedStr
}

if(pallindrome("Abhhba") === true){
    console.log("string is pallindrome")
}
else{
    console.log("string is not pallindrome")
}