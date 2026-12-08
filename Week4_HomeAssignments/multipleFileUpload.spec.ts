///<reference types="node"/>
import {test, expect} from '@playwright/test';
import path from 'path';

test('Multiple file upload', async ({page}) => {
  await page.goto('https://www.leafground.com/file.xhtml');
  
  // Listen for the file chooser event
  let fileupload= page.waitForEvent('filechooser')

  //Click on Advanced Upload button
  await page.getByRole('button', { name: 'Choose' }).click()

  let upload=await fileupload

  await upload.setFiles([path.join(__dirname, '../../../Data/Image1.jpg'), path.join(__dirname, '../../../Data/Image2.jpg')])
  await expect(page.locator('//*[@class=\'ui-messages-error ui-corner-all\']//ul')).toContainText('Invalid file sizeImage1.jpg 636.9 KBInvalid file sizeImage2.jpg 1.2 MB')



})