// @ts-check
import { chromium, defineConfig, devices, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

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
const config = ({
  testDir: './tests',
  timeout: 30 * 1000, // solo si queres cambiar el to, 30s default.
  expect: {

    TIMEOUT: 5000
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false
  },

});

module.exports = config 

