function splitWord(sentence){
    word=[]
    currentWord=""
    for(let i=0; i<sentence.length; i++){
        if(sentence[i] === " "){
            word.push(currentWord)
            currentWord=""
        }else{
            currentWord+=sentence[i]
        }
    }  
    word.push(currentWord)
    return word
}

console.log(splitWord("Hii Yash How are you today"))