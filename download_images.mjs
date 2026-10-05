import fs from 'fs';
import path from 'path';

const universities = [
  { id: 'ui', title: 'File:No 18 Rektorat Universitas Indonesia.jpg' },
  { id: 'itb', title: 'File:ITB library building.JPG' },
  { id: 'ugm', title: 'File:Gedung Pusat (Rektorat) UGM.jpg' },
  { id: 'unair', title: 'File:Universitas Airlangga.jpg' },
  { id: 'its', title: 'File:Institut Teknologi Sepuluh Nopember library.jpg' },
  { id: 'ipb', title: 'File:IPB coin in IPB campus park.jpg' },
  { id: 'undip', title: 'File:Gedung Rektorat Universitas Diponegoro.jpg' },
  { id: 'unpad', title: 'File:Rectorate of University of Padjadjaran.jpg' },
  { id: 'ub', title: 'File:MonumenTuguUB.jpg' },
];

const outputDir = path.resolve('public/images/universities');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function run() {
  for (const item of universities) {
    try {
      console.log(`Fetching info for ${item.id}: ${item.title}...`);
      const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(item.title)}&prop=imageinfo&iiprop=url&format=json`;
      const res = await fetch(apiUrl, {
        headers: { 'User-Agent': 'SNBTLearningApp/1.0 (contact: admin@snbt.ac.id)' }
      });
      const data = await res.json();
      const pages = data?.query?.pages;
      if (!pages) continue;
      const page = Object.values(pages)[0];
      const imgUrl = page?.imageinfo?.[0]?.url;
      if (!imgUrl) {
        console.log(`No URL found for ${item.id}`);
        continue;
      }
      console.log(`Downloading ${item.id} from ${imgUrl}...`);
      const imgRes = await fetch(imgUrl, {
        headers: { 'User-Agent': 'SNBTLearningApp/1.0 (contact: admin@snbt.ac.id)' }
      });
      const arrayBuffer = await imgRes.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const filePath = path.join(outputDir, `${item.id}.jpg`);
      fs.writeFileSync(filePath, buffer);
      console.log(`Saved ${item.id}.jpg (${buffer.length} bytes)`);
    } catch (err) {
      console.error(`Error downloading ${item.id}:`, err.message);
    }
  }
  console.log('Finished downloading campus images!');
}

run();
