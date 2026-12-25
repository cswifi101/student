
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('ระบบเยี่ยมบ้านนักศึกษา สกร.')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

