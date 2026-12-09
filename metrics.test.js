const test=require('node:test');const assert=require('node:assert/strict');const {summariseBudget,categoryTotals}=require('./metrics.js');
test('aggregates budget and actual with overspend',()=>{assert.deepEqual(summariseBudget([{planned:100,actual:130},{planned:50,actual:40}],200),{planned:150,actual:170,variance:-20,unallocated:50,remaining:30,utilisation:85});});
test('zero budget has undefined utilisation',()=>assert.equal(summariseBudget([],0).utilisation,null));
test('groups labels including blank',()=>assert.deepEqual(categoryTotals([{category:'Media',planned:10},{category:' Media ',planned:20},{category:'',planned:5}]),[['Media',30],['Uncategorised',5]]));
