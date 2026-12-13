import {defineConfig} from '@playwright/test';
const port=Number(process.env.PRODUCT_TEST_PORT||14323);
export default defineConfig({
  testDir:'./e2e', workers:2, timeout:30000, reporter:[['list'],['html',{open:'never'}]],
  use:{baseURL:'http://127.0.0.1:'+port,trace:'retain-on-failure'},
  projects: [
    { name: 'chromium-desktop', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 } },
  ],
  webServer:{env:{ASTRO_PREVIEW_BACKGROUND:'0'},command:'npm run preview -- --host 127.0.0.1 --port '+port,url:'http://127.0.0.1:'+port,reuseExistingServer:false}
});
