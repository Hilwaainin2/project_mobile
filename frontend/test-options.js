const API_URL = 'http://localhost:3000';

async function testOptions() {
  const res = await fetch(`${API_URL}/peserta`, {
    method: 'OPTIONS',
    headers: {
      'Origin': 'http://localhost:3001',
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'Content-Type'
    }
  });

  console.log("Status:", res.status);
  console.log("Headers:");
  res.headers.forEach((v, k) => console.log(k, v));
}

testOptions().catch(console.error);
