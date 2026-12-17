const base=require('@playwright/test');

exports.customtest1=base.test.extend({

testDataFor:{

    username:"kumar.pradeep@gmail.com",
  password : "Kumar1234*",
  productName:  "ZARA COAT 3"

}

});