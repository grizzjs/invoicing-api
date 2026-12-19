import { Font } from '@react-pdf/renderer';
import * as path from 'path';

let registered = false;

export function registerPdfFonts() {
  if (registered) return;
  registered = true;

  const fontsDir = path.resolve(__dirname, 'assets/fonts');

  Font.register({
    family: 'NotoSans',
    fonts: [
      { src: path.join(fontsDir, 'NotoSans-Regular.ttf'), fontWeight: 400 },
      { src: path.join(fontsDir, 'NotoSans-Medium.ttf'), fontWeight: 500 },
      { src: path.join(fontsDir, 'NotoSans-Bold.ttf'), fontWeight: 700 },
      { src: path.join(fontsDir, 'NotoSans-Italic.ttf'), fontStyle: 'italic' },
    ],
  });

  Font.register({
    family: 'NotoSansMono',
    fonts: [
      { src: path.join(fontsDir, 'NotoSansMono-Regular.ttf'), fontWeight: 400 },
      { src: path.join(fontsDir, 'NotoSansMono-Bold.ttf'), fontWeight: 700 },
    ],
  });

  Font.registerHyphenationCallback((word) => [word]);
}
