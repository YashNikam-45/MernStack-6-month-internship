function wordExtraction(sentence){
    first_word = ""
    for(let i=0; i<=sentence.length; i++){
        if(sentence[i] === " "){
            break;
        }else{
            first_word += sentence[i]
        }
    }
    return first_word
}

console.log(wordExtraction("Hello Yash how are you"));