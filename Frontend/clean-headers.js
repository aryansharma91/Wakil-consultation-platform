import fs from 'fs';
import path from 'path';

const pagesDir = path.join(process.cwd(), 'src/pages');

// Simple regex to match <header> ... </header> including nested content. 
// Note: This relies on the convention that there are no nested <header> tags inside the header itself.
const headerRegex = /<header[\s\S]*?<\/header>/g;

function cleanHeaders() {
  const files = fs.readdirSync(pagesDir);
  let cleanedCount = 0;

  files.forEach(file => {
    if (file.endsWith('.jsx')) {
      const filePath = path.join(pagesDir, file);
      let content = fs.readFileSync(filePath, 'utf-8');
      
      const newContent = content.replace(headerRegex, '');
      
      if (newContent !== content) {
        fs.writeFileSync(filePath, newContent, 'utf-8');
        console.log(`Cleaned header from ${file}`);
        cleanedCount++;
      }
    }
  });

  console.log(`Total files cleaned: ${cleanedCount}`);
}

cleanHeaders();
