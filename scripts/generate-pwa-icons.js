import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

const inputImage = join(rootDir, 'img', 'logoprincipal.png');
const outputDir = join(rootDir, 'public');

// Criar diretório public se não existir
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

const sizes = [
  { size: 64, name: 'pwa-64x64.png' },
  { size: 192, name: 'pwa-192x192.png' },
  { size: 512, name: 'pwa-512x512.png' },
];

async function generateIcons() {
  console.log('Gerando ícones PWA...\n');

  try {
    // Gerar ícones normais
    for (const { size, name } of sizes) {
      await sharp(inputImage)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 1 }
        })
        .png()
        .toFile(join(outputDir, name));
      
      console.log(`✓ ${name} gerado com sucesso`);
    }

    // Gerar maskable icon (com padding para safe area)
    const maskableSize = 512;
    const padding = Math.floor(maskableSize * 0.1); // 10% padding
    const iconSize = maskableSize - (padding * 2);

    await sharp({
      create: {
        width: maskableSize,
        height: maskableSize,
        channels: 4,
        background: { r: 30, g: 64, b: 175, alpha: 1 } // #1e40af (theme color)
      }
    })
      .composite([{
        input: await sharp(inputImage)
          .resize(iconSize, iconSize, {
            fit: 'contain',
            background: { r: 30, g: 64, b: 175, alpha: 0 }
          })
          .png()
          .toBuffer(),
        gravity: 'center'
      }])
      .png()
      .toFile(join(outputDir, 'maskable-icon-512x512.png'));

    console.log('✓ maskable-icon-512x512.png gerado com sucesso');
    console.log('\n✅ Todos os ícones PWA foram gerados com sucesso!');
    console.log(`📁 Ícones salvos em: ${outputDir}\n`);

  } catch (error) {
    console.error('❌ Erro ao gerar ícones:', error);
    process.exit(1);
  }
}

generateIcons();


