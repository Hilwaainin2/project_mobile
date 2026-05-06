const API_URL = 'http://localhost:3000';

async function testAdd() {
  const form = {
    nama: 'Node Test',
    tempatlahir: 'Node Test',
    tanggallahir: '2000-01-01',
    agama: 'Islam',
    alamat: 'Test',
    telepon: '123',
    jk: '1',
    hobi: 'Test',
    foto: '',
    idkabko: '1'
  };

  const integerFields = ['idkabko', 'jk'];
  const sanitized = Object.fromEntries(
    Object.entries(form).map(([key, value]) => [
      key,
      value === '' && integerFields.includes(key) ? null : value,
    ])
  );

  console.log("Sanitized:", sanitized);

  const res = await fetch(`${API_URL}/peserta`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sanitized),
  });

  const text = await res.text();
  console.log("Status:", res.status);
  console.log("Response:", text);
}

testAdd().catch(console.error);
