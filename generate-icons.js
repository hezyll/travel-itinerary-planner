// Simple script to create placeholder PWA icons
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create a simple SVG that can be used as a placeholder
const createSVG = (size, text) => `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#3b82f6"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size/4}" fill="white" text-anchor="middle" dominant-baseline="middle">${text}</text>
</svg>
`;

// For now, we'll just copy the favicon as a temporary solution
const publicDir = path.join(__dirname, 'public');

// Create placeholder SVG icons
const icon192 = createSVG(192, '✈️');
const icon512 = createSVG(512, '✈️');

fs.writeFileSync(path.join(publicDir, 'pwa-192x192.svg'), icon192);
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.svg'), icon512);

console.log('✅ Placeholder PWA icons created!');
console.log('📝 Note: For production, please create proper PNG icons using:');
console.log('   - https://realfavicongenerator.net/');
console.log('   - https://www.pwabuilder.com/imageGenerator');

// Made with Bob
