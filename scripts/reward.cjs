// Run from the project root. Only the Actions runner needs --restore.
const {mkdirSync, readFileSync, writeFileSync} = require('node:fs');
const {createHash} = require('node:crypto');

const dir = 'assets/reward';
const file = dir + '/reward-qr.jpg';
const checksum = bytes => createHash('sha256').update(bytes).digest('hex');

if (process.argv[2] === '--restore') {
  const first = process.env.REWARD_QR_1?.trim();
  const second = process.env.REWARD_QR_2?.trim();
  if (!first || !second) throw new Error('Set both REWARD_QR_1 and REWARD_QR_2 in GitHub Actions secrets.');
  const [digest, data] = (first + second).split(':');
  const bytes = Buffer.from(data || '', 'base64');
  if (checksum(bytes) !== digest || bytes.readUInt16BE(0) !== 0xffd8) {
    throw new Error('Invalid reward image. Copy both secrets again from the same image.');
  }
  mkdirSync(dir, {recursive:true});
  writeFileSync(file, bytes, {flag:'wx'});
} else {
  const bytes = readFileSync(file);
  if (bytes.readUInt16BE(0) !== 0xffd8) throw new Error('Expected a JPEG file.');
  const value = checksum(bytes) + ':' + bytes.toString('base64');
  const mid = Math.ceil(value.length / 2);
  if (mid > 48 * 1024) throw new Error('JPEG too large for two GitHub secrets. Use a smaller image.');
  writeFileSync(dir + '/REWARD_QR_1.txt', value.slice(0, mid));
  writeFileSync(dir + '/REWARD_QR_2.txt', value.slice(mid));
  console.log('Prepared REWARD_QR_1.txt and REWARD_QR_2.txt in ' + dir);
}
