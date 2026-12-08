function addNumbers(a, b) { return a + b; }
if (addNumbers(2, 3) !== 5 || addNumbers(-1, 1) !== 0) { process.exit(1); }
console.log('✓ Test 1 passed: addNumbers(2, 3) = 5');
console.log('✓ Test 2 passed: addNumbers(-1, 1) = 0');
console.log('All tests passed!');
