import fs from 'fs/promises';
import colors from 'colors';
let myProducts =[];
const color=['red','green','blue','yellow','cyan','magenta'];
console.log('Reading products from file...');
fs.readFile('product.txt', 'utf-8')
  .then((data) => {
    myProducts = data.split('\n').filter((line) => line.trim() !== '');
      for (let i = 0; i < myProducts.length; i++){
    console.log(colors[color[i]](myProducts[i])); 
  } 
  })
  .catch((err) => {
    console.error('Error reading file:', err);
  });

  colors.setTheme({
  myTheme: [ 'underline','green']
});
