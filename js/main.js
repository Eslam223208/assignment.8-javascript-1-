// 1- Write a program that allow to user enter number then printit



// var x = +window.prompt('Enter a numper');
// console.log(x);



// 2- Write a program that take number from user then print yes if that number can divide by 3
// and 4 otherwise print no



// var x = +window.prompt('Enter a numper');
// if( x%3==0 && x%4==0 ){
//     console.log('Yes');
// }
// else{
//     console.log('No');
// }

// 3- Write a program that allows the user to insert 2 integers then print the max


// var X = +window.prompt('Enter first numper');
// var y = +window.prompt('Enter second numper');
// if(x > y){
//     console.log(x);
// }
// else if( y > x){
//     console.log(y);
// }
// else{
//     console.log('equal');
// }


// 4- Write a program that allows the user to insert an integer then print negative if it is
// negative number otherwise print positive.

// var x = +window.prompt('Enter a numper ');
// if(x<0){
//     console.log('negative');
// }
// else if(x>0){
//     console.log('positive');
// }
// else{
//     console.log('zero');
// }

// 5- Write a program that take 3 integers from user then print the max element
// and the min element.


// var x = +window.prompt('Enter first numper');
// var y = +window.prompt('Enter second numper');
// var z = +window.prompt('Enter third numper');
// if(x>y && x>z && y>z){
//     console.log('max element = '+x);
//     console.log('min element = '+z);
// }
// if(x>y && x>z && y<z){
//     console.log('max element = '+ x);
//     console.log('min element = '+ y);
// }
// else if(y>x && y>z && x>z){
//     console.log('max element = '+ y);
//     console.log('min element = '+ z);
// }
// else if(y>x && y>z && x>z){
//     console.log('max element = '+ y);
//     console.log('min element = '+ x);
// }
// else if(z>x && z>y && x>y){
//     console.log('max element = '+ z);
//     console.log('min element = '+ y);
// }
// else if(z>x && z>y && x<y){
//     console.log('max element = '+ z);
//     console.log('min element = '+ x);
// }
// else if(x==y && x>z){
//     console.log('max element = '+ x);
//     console.log('min element = '+ z);
// }
// else if(x==y && x<z){
//     console.log('max element = '+ z);
//     console.log('min element = '+ x);
// }
// else if(y==z && y<x){
//     console.log('max element = '+ y);
//     console.log('min element = '+ x);
// }
// else if(y==z && y<x){
//     console.log('max element = '+ x);
//     console.log('min element = '+ y);
// }
// else if(x==z && x>y){
//     console.log('max element = '+ x);
//     console.log('min element = '+ y);
// }
// else if(x==z && x<y){
//     console.log('max element = '+ y);
//     console.log('min element = '+ x);
// }
// else{
//     console.log('equal');
// }

// 6- Write a program that allows the user to insert integer number then
// check If a number is oven or odd


// var x = window.prompt('Enter a numper');
// if(x%2==0){
//     console.log('even');
// }
// if(x%2==1){
//     console.log('odd');
// }


// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant


// var input = prompt("Enter a character");
// input = input.toUpperCase();
// if(input.length == 1){
//     if(input == "A" || input == "E" || input == "I" || input == "O" || input == "U" ){
//         console.log('vowel');
//     }
//     else if(input == "B" ||input == "C" ||input == "D" ||input == "F" ||input == "G" ||input == "H" ||input == "J" ||input == "K" ||input == "L" ||input == "M" ||input == "N" ||input == "P" ||input == "Q" ||input == "R" ||input == "S" ||input == "T" ||input == "V" ||input == "W" ||input == "X" ||input == "Y" ||input == "Z"){
//         console.log('consonent');
//     }
//     else{
//         console.log('Not A Charecter');
//     }
// }
// else if(input.length != 1){
//     console.log('Not A Charecter');
// }


// 9- Write a program that allows user to insert integer then print all numbers between 1 to
// that’s number


// var x = +window.prompt('Enter a numper');
// for( i=1 ; i <= x ; i++ ){
//     console.log(i);
// }


// 10- Write a program that allows userto insert integerthen print a multiplication table up to 12.

// var x = +window.prompt('Enter a numper');
// for(i=1 ; i<=12 ;i++){
//     console.log(x*i);
// }


// 11- Write a program that allows to user to insert number then print all even numbers
// between 1 to this number


// var x = +window.prompt('Enter a numper');
// for( i=1 ; i <= x ; i++ ){
//     if(i%2==0){
//         console.log(i);
//     }
// }



// 12- Write a program that take two integers then print the power

// function power(){
//     var n = +window.prompt('Enter numper');
//     var p = +window.prompt('Enter power');
//     var result=1
//     for(i=1 ; i<=p ;i++){
//         result =result*n ;
//     }
//     return result;
// }
// console.log(power());



// 12- Write a program to enter marks of five subjects and calculate total, average and
// percentage

// var d1 = +prompt('Enter the degree of subject 1 :');
// var d2 = +prompt('Enter the degree of subject 2 :');
// var d3 = +prompt('Enter the degree of subject 3 :');
// var d4 = +prompt('Enter the degree of subject 4 :');
// var d5 = +prompt('Enter the degree of subject 5 :');
// function marks(x,y,z,a,b){
//     var total = x+y+z+a+b ;
//     console.log('Total marks = '+ total);
//     var avg = (x+y+z+a+b)/5 ;
//     console.log('Average marks = '+ avg );
//     var per = (d1+d2+d3+d4+d5)/500*100 ;
//     console.log('Percentage = '+ per);
// }

// marks(d1,d2,d3,d4,d5);


// 13-Write a program to input month number and print number of days in that
// month.

// var m = +prompt('Enter the month numper :');
// if(m<1 || m>12){
//     console.log(" this isn't a month " );
// }
// else if( m==1 || m ==3 || m==5 || m==7 || m==8 || m==10 ||m==12 ){
//     console.log('days in month : 31' );
// }
// else if(m==2){
//     console.log('days in month : 28' );
// }
// else if(m==4 || m==6 || m==9 || m==11){
//     console.log('days in month : 30' );
// }


// 14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
// , Find percentage and grade


// var d1 = +prompt('Enter the degree of Physics :');
// var d2 = +prompt('Enter the degree of Chemistry :');
// var d3 = +prompt('Enter the degree of Biology :');
// var d4 = +prompt('Enter the degree of Mathematics :');
// var d5 = +prompt('Enter the degree of Computer :');
// var per = (d1+d2+d3+d4+d5)/500*100 ;
// if(per<0 || per>100){
//     console.log("there is a mistake in your degrees !!");
// }
// else if(per>=90){
//     console.log("Grad A");
// }
// else if(per>=80){
//     console.log("Grad B");
// }
// else if(per>=70){
//     console.log("Grad C");
// }
// else if(per>=60){
//     console.log("Grad D");
// }
// else if(per>=40){
//     console.log("Grad E");
// }
// else if(per<40){
//     console.log("Grad F");
// }


// 15- Write a program to print total number of days in month


// var m = +prompt('Enter the month numper :');
// switch(m){
//     case 1:
//     case 3: 
//     case 5: 
//     case 7: 
//     case 8: 
//     case 10:  
//     case 12:console.log(" days in month : 31 " );break;
//     case 2:console.log('days in month : 28' );break;
//     case 4:
//     case 6:
//     case 9:
//     case 11:console.log(" days in month : 30 " );break;
//     default:console.log(" Not a mounth ");
// }



// 16- Write a program to check whether an alphabet is vowel or consonant


// var input = prompt("Enter a character");
// input = input.toLowerCase();
// switch(input){
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':console.log('vowel');break;
//     case 'b':
//     case 'c':
//     case 'd':
//     case 'f':
//     case 'g':
//     case 'h':
//     case 'j':
//     case 'k':
//     case 'l':
//     case 'm':
//     case 'n':
//     case 'p':
//     case 'q':
//     case 'r':
//     case 's':
//     case 't':
//     case 'v':
//     case 'w':
//     case 'x':
//     case 'y':
//     case 'z':console.log('constant');break;
//     default:console.log('Not A Charecter');
// }



// 17- Write a program to find maximum between two numbers 



// var x = +prompt('enter first numper');
// var y = +prompt('enter second numper');
// function findMaximum(num1, num2) {
//   switch (true) {
//     case (num1 > num2):
//       console.log(`${num1} is the maximum.`);
//       break;
//     case (num2 > num1):
//       console.log(`${num2} is the maximum.`);
//       break;
//     case (num1 === num2):
//       console.log(`Both numbers are equal: ${num1}`);
//       break;
//     default:
//       console.log("An unexpected error occurred.");
//   }
// }
// findMaximum(x, y)

// 18- Write a program to check whether a number is even or odd

// var n = +prompt('enter the numper');
// var x = n%2;
// switch(x){
//     case 0: console.log('even');break;
//     case 1: console.log('odd');break;
//     default:console.log('not a numper');
// }

// 19- Write a program to check whether a number is positive or negative or zero 

// var n = +prompt('enter the numper');
// switch(true){
//     case (n == 0) :console.log('zero');break;
//     case (n < 0):console.log('negative');break;
//     case (n > 0):console.log('positive');break;
//     default:console.log('Not a numper');
// }


// 20- Write a program to create Simple Calculator 



// var x = +prompt('enter first numper :');
// var p = prompt('enter the process :');
// var y = +prompt('enter second numper :');
// switch(p){
//     case '+': console.log(` ${x} + ${y} = ${x+y}`);break;
//     case '-': console.log(` ${x} - ${y} = ${x-y}`);break;
//     case '/': console.log(` ${x} / ${y} = ${x/y}`);break;
//     case '*': console.log(` ${x} * ${y} = ${x*y}`);break;
//     case '%': console.log(` ${x} % ${y} = ${x%y}`);break;
//     default : console.log("Invalid operator!");
// }




