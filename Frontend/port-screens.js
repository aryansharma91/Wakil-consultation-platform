import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const screens = [
  { name: 'WakilSignup', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2YwNDNmNTIwMWNhZjRlZDU5Nzk0ZDg4MzJkNjNhY2Q1EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'ClientProfile', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzcwNTk2NDU5ZWNjNzQ5OGE5ZWYyOTBmNDU0ZmJiOGVkEgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'WakilLogin', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzJjNmJjMWJkOTdlYjQ1Y2RhMDVlMTRhYjJiNWY2NTQ3EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'OurLawyers', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzBhMWJkZGViMDUwNzRlNGNiMmEzODhhNTAzN2ZiMmE2EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'BlogList', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzIzNzBhOGFlMDAyZjQyNDM5NjU2N2UxZTYzMzQ4N2Q5EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'CaseDetails', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzExZDE4YjY1ZjJhMTQyNzE4ZTJjNzIzNzcxZTc0Zjk1EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'SelectLawyer', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2E3NWYwNGUzMjU1ZjQyNjU4NGY4YmFiMzdjYzFlMTA5EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'SelectDateTime', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzFhNzRmNjY2YzRlMjRjMGFhNTQ4Y2M1NDZjNjNlMjQ1EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'BookingConfirmed', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2FjZjgzMDFhMTlmOTQ2ZDRhNzA3ZjBhOGYxN2VjOTExEgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'LawyerManagement', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2E1YWQwZjdiZGMwNjQ4ZmI4MTJkMDU4YjA4MWI1OTNmEgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'BlogDetail', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzZiYzZmZmFlMjU0YzQ3OWQ5YWU2MDNjYmNkNDQ2Y2UwEgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'AdminDashboard', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzVkN2Q4M2NlY2Q4YTQ2Njk4OWQwMTE4ODIzNmRkNmE1EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'ContactUs', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzVkNDM3NWQzNGNiYzQ1Nzg4ZjYxMzE1MzRhMzc5ZDg2EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'ContactUsWithMap', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzVjYmE1MDcwZThlYjRlNzNiZWNmMjA3ZGNjM2ZjNzBhEgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' },
  { name: 'AboutWakil', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzYwMDAwZjRmNjA0NTQwMzg5ZmE0OWQwNDBjZGM3MTQ5EgsSBxCdrMPQ-BoYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcyMDc4MTMwNDk1OTQ4MjU4&filename=&opi=89354086' }
];

async function run() {
  const pagesDir = path.join(__dirname, 'src', 'pages');
  if (!fs.existsSync(pagesDir)) {
    fs.mkdirSync(pagesDir, { recursive: true });
  }

  for (const screen of screens) {
    console.log(`Downloading ${screen.name}...`);
    try {
      const res = await fetch(screen.url);
      const text = await res.text();
      
      // Extract everything inside <body...> and </body>
      const bodyMatch = text.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
      if (!bodyMatch) {
         console.log(`Failed to extract body for ${screen.name}`);
         continue;
      }
      
      let bodyContent = bodyMatch[1];
      
      // 1. Convert class -> className
      bodyContent = bodyContent.replace(/class=/g, 'className=');
      
      // 2. Convert for -> htmlFor
      bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
      
      // 3. Convert comments <!-- ... --> -> {/* ... */}
      bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');
      
      // 4. Specific inline style replacements for this Stitch project
      bodyContent = bodyContent.replace(/style="font-variation-settings:\s*'FILL'\s*1;?"/g, 'style={{ fontVariationSettings: "\\\'FILL\\\' 1" }}');
      bodyContent = bodyContent.replace(/style="([^"]+)"/g, (match, p1) => {
          // just generic catch all if any simple inline style left, we just replace it with empty to avoid crashing or do simple parse.
          // Wait, 'background-image: url(...)' might exist.
          if (p1.includes('background-image')) {
              let urlMatch = p1.match(/url\(['"]?(.*?)['"]?\)/);
              if (urlMatch) {
                  return `style={{ backgroundImage: "url('${urlMatch[1]}')" }}`;
              }
          }
          if (p1.includes('width:')) {
              let wMatch = p1.match(/width:\s*([^;]+);?/);
              if (wMatch) return `style={{ width: '${wMatch[1]}' }}`;
          }
          return `style={{}}`; // Fallback to avoid breaking JSX
      });

      // 5. Self-close unclosed tags (img, input, br, hr) not already self-closed
      // A quick hack using regex:
      bodyContent = bodyContent.replace(/<(img|input|br|hr)(?!\s*\/>)[^>]*?>/g, (match) => {
         if (match.endsWith('/>')) return match; 
         return match.replace(/>$/, ' />');
      });

      // Ensure some specific attributes: tabindex -> tabIndex
      bodyContent = bodyContent.replace(/tabindex=/g, 'tabIndex=');
      bodyContent = bodyContent.replace(/onclick=/g, 'onClick=');
      bodyContent = bodyContent.replace(/onsubmit=/g, 'onSubmit=');
      
      // Remove any trailing extra tags or malformed scripts inside body just in case
      bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

      const jsxContent = `import React from 'react';\n\nconst ${screen.name} = () => {\n  return (\n    <>\n${bodyContent}\n    </>\n  );\n};\n\nexport default ${screen.name};\n`;
      
      fs.writeFileSync(path.join(pagesDir, `${screen.name}.jsx`), jsxContent);
      console.log(`Saved ${screen.name}.jsx!`);
    } catch (e) {
      console.error(`Error processing ${screen.name}:`, e);
    }
  }
}

run();
