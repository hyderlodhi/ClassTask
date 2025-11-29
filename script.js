// TASK = 1

var even = [1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10];

var evenCount = []

for (var i = 0; i < even.length; i++) {
    if (even[i] % 2 == 0) {
        evenCount.push(even[i])
    }
}
document.writeln(even + "<br>")
document.writeln(`Total count of even numbers are : ${evenCount.length}` + "<br>")
document.writeln("*****************" + "<br>")



// TASK = 2

var arr = ['apple', 'apple', 'mango', 'banana', 'apple'];

for (var i = 0; i < arr.length; i++) {
    for (var j = i + 1; j < arr.length; j++) {
        if (arr[i] == arr[j]) {
            arr.splice(j, 1)
            j--
        }
    }
}

document.writeln(arr + "<br>")
document.writeln("*****************" + "<br>")




// TASK = 3

var ratings = [5, 5, 4, 5, 3, 5, 4, 2];
var fiveStar = [];

for (var i = 0; i < ratings.length; i++) {
    if (ratings[i] == 5) {
        fiveStar.push(ratings[i])
    }
}

document.writeln("Total ratings: " + ratings + "<br>")
document.writeln("Total five star ratings: " + fiveStar.length)