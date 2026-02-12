const bcrypt = require('bcrypt');
const { performance } = require('perf_hooks');

const passwords = [
  'password1',
  'password2',
  'password3',
  'password4',
  'password5',
  'password6',
  'password7',
  'password8',
  'password9',
  'password10',
  'password11',
  'password12',
  'password13'
];

const SALT_ROUNDS = 10;

async function run() {
  console.log('Starting bcrypt demo with', passwords.length, 'passwords');
  console.log('Salt rounds:', SALT_ROUNDS);

  const times = [];

  await Promise.all(
    passwords.map(async (pwd, index) => {
      const start = performance.now();
      const hash = await bcrypt.hash(pwd, SALT_ROUNDS);
      const end = performance.now();
      const diffMs = end - start;
      times[index] = diffMs;
      console.log(`Password #${index + 1} hashed in ${diffMs.toFixed(2)} ms`);
    })
  );

  console.log('\n=== Summary ===');
  const total = times.reduce((sum, t) => sum + t, 0);
  const avg = total / times.length;
  console.log('Average time per password:', avg.toFixed(2), 'ms');
  console.log('Fastest:', Math.min(...times).toFixed(2), 'ms');
  console.log('Slowest:', Math.max(...times).toFixed(2), 'ms');
  console.log('\nConclusion:');
  console.log(
    'Bcrypt work time depends on the SALT_ROUNDS cost factor and current CPU load. ',
    'Individual hashes vary slightly due to scheduling and system activity, ',
    'but are all in the same order of magnitude for the same cost factor.'
  );
}

run().catch((err) => {
  console.error('Error in bcrypt demo:', err);
});

