const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const path=require('node:path');
const run=f=>execFileSync(process.execPath,[path.join(__dirname,'..',f)],{encoding:'utf8'}).trim();
test('sum 1 through 12',()=>assert.equal(run('simple-adding.js'),'78'));
test('even numbers',()=>assert.deepEqual(run('evenOnlymodulo.js').split(/\s+/).map(Number),[2,4,6,8,10,12,14,16,18,20]));
test('swap',()=>assert.equal(run('swap-variables.js'),'20\n10'));
