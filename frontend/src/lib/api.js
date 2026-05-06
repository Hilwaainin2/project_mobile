// Base URL: diambil dari env, fallback localhost:3000
const getBaseURL = () => {
  if (typeof window !== 'undefined') {
    // Client side: gunakan hostname halaman saat ini dengan port 3000
    return `${window.location.protocol}//${window.location.hostname}:3000`;
  }
  // Server side (SSR): gunakan env
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
};

// ===================== PESERTA =====================

export async function getPeserta() {
  const res = await fetch(`${getBaseURL()}/peserta`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data peserta');
  return res.json();
}

export async function getPesertaById(id) {
  const res = await fetch(`${getBaseURL()}/peserta/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil detail peserta');
  return res.json();
}

export async function createPeserta(data) {
  const res = await fetch(`${getBaseURL()}/peserta`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal menambah peserta');
  }
  return res.json();
}

export async function updatePeserta(id, data) {
  const res = await fetch(`${getBaseURL()}/peserta/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal mengubah peserta');
  }
  return res.json();
}

export async function deletePeserta(id) {
  const res = await fetch(`${getBaseURL()}/peserta/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal menghapus peserta');
  }
  return res.json();
}

// ===================== PROVINSI =====================

export async function getProvinsi() {
  const res = await fetch(`${getBaseURL()}/provinsi`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data provinsi');
  return res.json();
}

export async function getProvinsiById(id) {
  const res = await fetch(`${getBaseURL()}/provinsi/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil detail provinsi');
  return res.json();
}

export async function createProvinsi(data) {
  const res = await fetch(`${getBaseURL()}/provinsi`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal menambah provinsi');
  }
  return res.json();
}

export async function updateProvinsi(id, data) {
  const res = await fetch(`${getBaseURL()}/provinsi/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal mengubah provinsi');
  }
  return res.json();
}

export async function deleteProvinsi(id) {
  const res = await fetch(`${getBaseURL()}/provinsi/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal menghapus provinsi');
  }
  return res.json();
}

// ===================== KABKO =====================

export async function getKabko() {
  const res = await fetch(`${getBaseURL()}/kabko`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data kabko');
  return res.json();
}

export async function getKabkoById(id) {
  const res = await fetch(`${getBaseURL()}/kabko/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil detail kabko');
  return res.json();
}

export async function getKabkoByProvinsi(idProvinsi) {
  const res = await fetch(`${getBaseURL()}/kabko/provinsi/${idProvinsi}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Gagal mengambil kabko berdasarkan provinsi');
  return res.json();
}

export async function createKabko(data) {
  const res = await fetch(`${getBaseURL()}/kabko`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal menambah kabko');
  }
  return res.json();
}

export async function updateKabko(id, data) {
  const res = await fetch(`${getBaseURL()}/kabko/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal mengubah kabko');
  }
  return res.json();
}

export async function deleteKabko(id) {
  const res = await fetch(`${getBaseURL()}/kabko/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Gagal menghapus kabko');
  }
  return res.json();
}
