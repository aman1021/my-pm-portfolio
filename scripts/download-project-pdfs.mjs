import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const destination = path.join(publicDir, 'assets', 'projects');
const configPath = path.join(root, 'src', 'data', 'project-pdfs.json');
const files = [
  ['graduation', 'NLClaudeCompass-da691b19-a3a0-4b55-b74e-e023a98394b9.pdf', 'https://assets.nextleap.app/submissions/NLClaudeCompass-da691b19-a3a0-4b55-b74e-e023a98394b9.pdf'],
  ['blinkit', 'blinkit.pdf-b9738ea5-5fb7-419f-9683-4be035176458.pdf', 'https://assets.nextleap.app/submissions/blinkit.pdf-b9738ea5-5fb7-419f-9683-4be035176458.pdf'],
  ['voiceLandscape', 'AmanChandelMileStone1-c5264769-0be2-454b-b821-1a297a006568.pdf', 'https://assets.nextleap.app/submissions/AmanChandelMileStone1-c5264769-0be2-454b-b821-1a297a006568.pdf'],
  ['fampay', 'FamPay_Product_Teardown-8dd02f4f-abf9-491d-bf6e-15c9cd0b8ebe.pdf', 'https://assets.nextleap.app/submissions/FamPay_Product_Teardown-8dd02f4f-abf9-491d-bf6e-15c9cd0b8ebe.pdf'],
  ['chatgptVoice', 'AmanChandelMilestone2-a02ad24e-542a-47e1-baaf-85742d104a89.pdf', 'https://assets.nextleap.app/submissions/AmanChandelMilestone2-a02ad24e-542a-47e1-baaf-85742d104a89.pdf'],
  ['swish', 'Swish_Product_Teardown-36e2c56f-8296-4c88-ab0d-ea943d40e6a6.pdf', 'https://assets.nextleap.app/submissions/Swish_Product_Teardown-36e2c56f-8296-4c88-ab0d-ea943d40e6a6.pdf'],
  ['sql', 'AnalysingadatasetwithSQL-3ffb1143-591f-4eb2-8074-a1005b41f9d4.pdf', 'https://assets.nextleap.app/submissions/AnalysingadatasetwithSQL-3ffb1143-591f-4eb2-8074-a1005b41f9d4.pdf'],
];

await mkdir(destination, { recursive: true });
const links = JSON.parse(await readFile(configPath, 'utf8'));
let downloaded = 0;
let local = 0;
for (const [key, filename, url] of files) {
  const target = path.join(destination, filename);
  try {
    const info = await stat(target);
    if (info.size > 5) {
      const bytes = await readFile(target);
      if (bytes.subarray(0, 5).toString() === '%PDF-') {
        links[key] = `assets/projects/${filename}`;
        local++;
        console.log(`Using bundled PDF: ${filename}`);
        continue;
      }
    }
  } catch {}

  try {
    console.log(`Downloading ${filename}...`);
    const response = await fetch(url, { redirect: 'follow' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length < 5 || bytes.subarray(0, 5).toString() !== '%PDF-') throw new Error('Response was not a PDF');
    await writeFile(target, bytes);
    links[key] = `assets/projects/${filename}`;
    downloaded++;
    console.log(`Saved ${filename}`);
  } catch (error) {
    console.warn(`Could not download ${filename}: ${error.message}`);
  }
}

// Milestone 3 is provided as a local PDF in the portfolio package; leave its mapping untouched.
await writeFile(configPath, `${JSON.stringify(links, null, 2)}\n`);
console.log(`Ready: ${local} bundled PDF(s) reused; ${downloaded} additional PDF(s) downloaded.`);
