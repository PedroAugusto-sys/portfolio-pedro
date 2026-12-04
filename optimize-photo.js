#!/usr/bin/env node
/**
 * Photo Optimization Script
 * 
 * Usage: node optimize-photo.js <input-image> [output-name]
 * Example: node optimize-photo.js linkedin-photo.png face
 * 
 * This will create both PNG and WebP versions optimized for the portfolio.
 */

import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function optimizePhoto(inputPath, outputName = 'face') {
  try {
    console.log(`📸 Processing image: ${inputPath}`);
    
    if (!existsSync(inputPath)) {
      console.error(`❌ Error: Input file not found: ${inputPath}`);
      process.exit(1);
    }

    const outputDir = join(__dirname, 'public', 'images');
    
    // Get image metadata
    const metadata = await sharp(inputPath).metadata();
    console.log(`📏 Original size: ${metadata.width}x${metadata.height}`);
    
    // Target size for profile photo
    const targetSize = 500; // Higher resolution for quality, CSS will scale down
    
    // Process and save as WebP (optimized)
    const webpPath = join(outputDir, `${outputName}.webp`);
    await sharp(inputPath)
      .resize(targetSize, targetSize, {
        fit: 'cover',
        position: 'center'
      })
      .webp({ quality: 85, effort: 6 })
      .toFile(webpPath);
    
    const webpStats = await sharp(webpPath).metadata();
    console.log(`✅ Created WebP: ${webpPath}`);
    console.log(`   Size: ${webpStats.width}x${webpStats.height}, Format: ${webpStats.format}`);
    
    // Also save as PNG (fallback)
    const pngPath = join(outputDir, `${outputName}.png`);
    await sharp(inputPath)
      .resize(targetSize, targetSize, {
        fit: 'cover',
        position: 'center'
      })
      .png({ quality: 90, compressionLevel: 9 })
      .toFile(pngPath);
    
    const pngStats = await sharp(pngPath).metadata();
    console.log(`✅ Created PNG: ${pngPath}`);
    console.log(`   Size: ${pngStats.width}x${pngStats.height}, Format: ${pngStats.format}`);
    
    console.log('\n🎉 Photo optimization complete!');
    console.log('\n📝 Next steps:');
    console.log('   1. The photo is now in /public/images/');
    console.log('   2. Update About.tsx to use WebP (recommended):');
    console.log('      <img src="/images/face.webp" ... />');
    console.log('   3. Build will automatically use the new image');
    
  } catch (error) {
    console.error('❌ Error processing image:', error.message);
    process.exit(1);
  }
}

// CLI usage
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Usage: node optimize-photo.js <input-image> [output-name]');
  console.log('Example: node optimize-photo.js linkedin-photo.png face');
  process.exit(1);
}

const [inputPath, outputName] = args;
optimizePhoto(inputPath, outputName);
