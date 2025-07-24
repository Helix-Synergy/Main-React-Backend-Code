const jwt = require('jsonwebtoken');

const payload = {
  subdomain: 'biocon', // you can change this to your subdomain
  user: 'helix-user'
};

const secret = '43eac7f1b9b54a3f9c3bcdcc9cfdcdaa12269d3b9a383bc614ff1bb45ce7279e'; // match your JWT_SECRET

const token = jwt.sign(payload, secret, { expiresIn: '1h' });

console.log('✅ Your JWT Token:\n', token);
