import bcrypt from 'bcryptjs';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = createInterface({ input, output });
const password = await rl.question('Podaj hasło administratora: ');
rl.close();
if (password.length < 12) {
  console.error('Hasło musi mieć co najmniej 12 znaków.');
  process.exit(1);
}
console.log('\nADMIN_PASSWORD_HASH=' + await bcrypt.hash(password, 12));
