import * as t3 from '@terminal3/bbs_vc';
console.log('Available exports:');
for (const [key, value] of Object.entries(t3)) {
  console.log(`${key}: ${typeof value}`);
}
// Also try to get more info on createBbsCredential
if (t3.createBbsCredential) {
  console.log('\ncreateBbsCredential parameters:');
  console.log(t3.createBbsCredential.toString());
}
if (t3.BbsDID) {
  console.log('\nBbsDID:');
  console.log(t3.BbsDID.toString());
}
