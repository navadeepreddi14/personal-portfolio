const {test,expect}=require('@playwright/test');
for(const width of [320,390,768,1440]){
 test(`Portfolio functions at ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.goto('http://127.0.0.1:8000/');
  await expect(page.locator('h1')).toContainText('NAVADEEP');
  await expect(page.locator('h1')).toContainText('REDDI.');
  await expect(page.locator('.portrait img')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await page.locator('#themeToggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  if(width<=650){
   await page.locator('#menuToggle').click();
   await expect(page.locator('#navLinks')).toBeVisible();
   await page.locator('#navLinks a[href="#projects"]').click();
   await expect(page.locator('#navLinks')).not.toBeVisible();
  }
  await page.locator('[data-signal="2"]').click();
  await expect(page.locator('#signalStatus')).toContainText('SQL');
  await page.locator('[data-rescue="1"]').click();
  await expect(page.locator('#rescueStageTitle')).toHaveText('Assign');
  await page.locator('[data-step="4"]').click();
  await expect(page.locator('#archTitle')).toHaveText('Repository');
  await page.locator('#runRequest').click();
  await expect(page.locator('#archTitle')).toHaveText('Response',{timeout:12000});
  await page.locator('.technical summary').first().click();
  await expect(page.locator('.technical').first()).toHaveAttribute('open','');
  for(const path of ['assets/resume/Resume.pdf','assets/images/profile.jpeg','assets/securevault-preview.jpg','assets/mark.svg']){
   expect((await page.request.get('http://127.0.0.1:8000/'+path)).ok()).toBeTruthy();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  expect(errors).toEqual([]);
 });
}
