export const getPatients = async () => {
  const res = await fetch('/api/patients');
  return res.json();
};

export const savePatient = async (patient) => {
  const res = await fetch('/api/patients', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient)
  });
  return res.json();
};

export const findPatient = async (query) => {
  const res = await fetch(`/api/patients?q=${encodeURIComponent(query)}`);
  return res.json();
};

export const findPatientById = async (id) => {
  const res = await fetch(`/api/patients?id=${encodeURIComponent(id)}`);
  if (!res.ok) return null;
  return res.json();
};

export const getPrescriptions = async () => {
  const res = await fetch('/api/prescriptions');
  return res.json();
};

export const getPrescriptionsByPatient = async (patientId) => {
  const res = await fetch(`/api/prescriptions?patientId=${encodeURIComponent(patientId)}`);
  return res.json();
};

export const getPrescriptionById = async (pId) => {
  // For simplicity, fetch all and find if we don't have an ID endpoint
  const res = await fetch('/api/prescriptions');
  const all = await res.json();
  return all.find(p => p.id === pId) || null;
};

export const savePrescription = async (prescription) => {
  const res = await fetch('/api/prescriptions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(prescription)
  });
  return res.json();
};

export const getStats = async () => {
  const res = await fetch('/api/stats');
  return res.json();
};
