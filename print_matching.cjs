const icons = require('react-icons/si');
const keys = Object.keys(icons);

console.log("=== Total keys ===");
console.log(keys.length);

console.log("=== Matching 'link' ===");
console.log(keys.filter(k => k.toLowerCase().includes('link')));

console.log("=== Matching 'twi' ===");
console.log(keys.filter(k => k.toLowerCase().includes('twi')));

console.log("=== Matching 'x' ===");
console.log(keys.filter(k => k.toLowerCase() === 'six' || k.toLowerCase() === 'sitwitter'));
