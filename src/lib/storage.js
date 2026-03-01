export const getPatients = () => {
    return JSON.parse(localStorage.getItem('patients') || '[]');
  };
  
  export const savePatient = (patient) => {
    const patients = getPatients();
    // determine ID P001, P002
    if (!patient.id) {
        const lastId = patients.length > 0 ? patients[patients.length - 1].id : 'P000';
        const num = parseInt(lastId.substring(1)) + 1;
        patient.id = `P${num.toString().padStart(3, '0')}`;
        patient.createdAt = new Date().toISOString();
        patients.push(patient);
        localStorage.setItem('patients', JSON.stringify(patients));
    } else {
        const index = patients.findIndex(p => p.id === patient.id);
        if(index !== -1){
            patients[index] = { ...patients[index], ...patient };
            localStorage.setItem('patients', JSON.stringify(patients));
        }
    }
    return patient;
  };
  
  export const findPatient = (query) => {
    const patients = getPatients();
    return patients.find(p => p.mobile === query || p.name.toLowerCase().includes(query.toLowerCase()));
  };
  
  export const findPatientById = (id) => {
    return getPatients().find(p => p.id === id);
  };
  
  export const getPrescriptions = () => {
    return JSON.parse(localStorage.getItem('prescriptions') || '[]');
  };
  
  export const getPrescriptionsByPatient = (patientId) => {
    return getPrescriptions().filter(p => p.patientId === patientId);
  };
  
  export const getPrescriptionById = (pId) => {
    return getPrescriptions().find(p => p.id === pId);
  };
  
  export const savePrescription = (prescription) => {
    const prescriptions = getPrescriptions();
    if (!prescription.id) {
        const pPrescriptions = getPrescriptionsByPatient(prescription.patientId);
        const lastId = pPrescriptions.length > 0 ? pPrescriptions[pPrescriptions.length - 1].id : `${prescription.patientId}/000`;
        const num = parseInt(lastId.split('/')[1]) + 1;
        prescription.id = `${prescription.patientId}/${num.toString().padStart(3, '0')}`;
        prescription.createdAt = new Date().toISOString();
        prescriptions.push(prescription);
        localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
    }
    return prescription;
  };

  export const getStats = () => {
    const patients = getPatients();
    const prescriptions = getPrescriptions();
    return {
        totalPatients: patients.length,
        totalPrescriptions: prescriptions.length,
        recentPatients: patients.slice(-5).reverse(),
        recentPrescriptions: prescriptions.slice(-5).reverse()
    }
  }
