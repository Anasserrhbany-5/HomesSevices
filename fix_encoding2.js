const fs = require('fs');
const path = require('path');
const extensions = new Set(['.jsx','.js','.json','.css','.ts','.tsx','.php','.sql']);
let changed=0;
function walkDir(dir){
  for(const item of fs.readdirSync(dir,{withFileTypes:true})){
    const full=path.join(dir,item.name);
    if(item.isDirectory()){
      walkDir(full);
    } else if(item.isFile() && extensions.has(path.extname(item.name).toLowerCase())){
      let text = fs.readFileSync(full,'utf8');
      if(text.includes('Ã') || text.includes('Â')){
        let decoded = Buffer.from(text, 'binary').toString('utf8');
        // if decoding made the file readable and removed gibberish
        if(decoded !== text){
          fs.writeFileSync(full, decoded, 'utf8');
          changed++;
        }
      }
    }
  }
}
walkDir(path.resolve('.'));
console.log('Updated', changed, 'files');
