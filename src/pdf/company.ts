import * as path from 'path';

// Company branding for the PDF templates, read from COMPANY_* env variables.
// Getters read lazily so values from .env (loaded by ConfigModule) are picked up.
export const company = {
  get name() {
    return process.env.COMPANY_NAME ?? '';
  },
  get tagline() {
    return process.env.COMPANY_TAGLINE ?? '';
  },
  get address() {
    return process.env.COMPANY_ADDRESS ?? '';
  },
  get contact() {
    return process.env.COMPANY_CONTACT ?? '';
  },
  // URL (http/https/data:), absolute path, or path relative to the working
  // directory. Defaults to the bundled logo.
  get logo() {
    const logo = process.env.COMPANY_LOGO;
    if (!logo) return path.resolve(__dirname, 'assets/company-logo.png');
    return /^(https?|data):/.test(logo) ? logo : path.resolve(logo);
  },
};
