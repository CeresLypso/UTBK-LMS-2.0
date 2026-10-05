import fs from 'fs';

let content = fs.readFileSync('src/data/universities.ts', 'utf8');

const mapping = {
  'ui': '/images/universities/ui.jpg',
  'itb': '/images/universities/itb.jpg',
  'ugm': '/images/universities/ugm.jpg',
  'unair': '/images/universities/unair.jpg',
  'its': '/images/universities/its.jpg',
  'ipb': '/images/universities/ipb.jpg',
  'undip': '/images/universities/undip.jpg',
  'unpad': '/images/universities/unpad.jpg',
  'ub': '/images/universities/ub.jpg',
  'uns': '/images/universities/ugm.jpg'
};

for (const [id, imgPath] of Object.entries(mapping)) {
  const pattern = new RegExp(`(id:\\s*'${id}'[\\s\\S]*?campusImageUrl:\\s*)'[^']+'`, 'm');
  content = content.replace(pattern, `$1'${imgPath}'`);
  const bannerPattern = new RegExp(`(id:\\s*'${id}'[\\s\\S]*?bannerImageUrl:\\s*)'[^']+'`, 'm');
  content = content.replace(bannerPattern, `$1'${imgPath}'`);
}

fs.writeFileSync('src/data/universities.ts', content, 'utf8');
console.log('Successfully updated universities.ts with local images!');
