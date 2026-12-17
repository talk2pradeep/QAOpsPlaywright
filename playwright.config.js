// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  setTimeout: 30*1000,


reporter: 'html',
  
  use: {
    browserName:'chromium',
    headless: false,

    // Screenshot configuration
    screenshot: 'on',

    // Video recording
    video: 'on',

    // Trace recording
    trace: 'on'
  
  },

  
});
module.exports=config

