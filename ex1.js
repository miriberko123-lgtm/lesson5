import leftPad from 'left-pad';
import {titleCase }from 'title-case';
import fs from 'fs/promises';
console.log(leftPad('hello', 10));
let str = 'hello world';
for (let i = 1; i <= 15; i++) {
    if (i % 2 === 1) 
      console.log(titleCase(leftPad(str, str.length + i)));
    
    else   console.log(leftPad(str, str.length + i));


}
let fileContent=''  
for (let i = 1; i <= 15; i++) {
    if (i % 2 === 1) 
      fileContent+=titleCase(leftPad(str, str.length + i))+'\n';
    else   fileContent+=leftPad(str, str.length + i)+'\n';
}
fs.writeFile('temp.txt', fileContent)
  .then(() => console.log('File written successfully'))
  .catch((err) => console.error('Error writing file:', err));