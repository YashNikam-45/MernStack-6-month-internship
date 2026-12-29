fname = "Yash"
lname = "Nikam"

fullname = fname + lname
console.log(fullname)

naaa = fname.concat(lname)
console.log(naaa)

phone = "             9309235319        "
console.log(phone.length)
phone = phone.trim()
console.log(phone.length)

string = "I read a Javascript, and build project in Javascript"
console.log(string.replace("javascript", "Reactjs"))
console.log(string.replaceAll(/javascript/gi, "Reactjs"))