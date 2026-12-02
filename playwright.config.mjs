import {defineConfig} from '@playwright/test';
const port=Number(process.env.PRODUCT_TEST_PORT||14323);
export default defineConfig({
  testDir:'./e2e', workers:2, timeout:30000, reporter:[['list'],['html',{open:'never'}]],
  use:{baseURL:'http://127.0.0.1:'+port,trace:'retain-on-failure'},
  projects: [
    {name:'chromium-desktop',use:{browserName:'chromium',channel:process.env.CI?undefined:'chrome',viewport:{width:1440,height:900}}},
    {name:'webkit-tablet',use:{browserName:'webkit',viewport:{width:1376,height:1032},deviceScaleFactor:2,isMobile:true,hasTouch:true}},
    {name:'webkit-mobile',use:{browserName:'webkit',viewport:{width:440,height:956},deviceScaleFactor:3,isMobile:true,hasTouch:true}},
  ],
  webServer:{command:'npm run preview -- --host 127.0.0.1 --port '+port,url:'http://127.0.0.1:'+port,reuseExistingServer:false}
});
