import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { findPatientById, getPrescriptionsByPatient, savePrescription } from '../lib/storage';
import { sendSMS } from '../lib/sms';
import { FileText, Printer, ArrowLeft, Send } from 'lucide-react';
import { format } from 'date-fns';
import { useReactToPrint } from 'react-to-print';
import Receipt from '../components/Receipt';

export default function PatientProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(null);
    const [prescriptions, setPrescriptions] = useState([]);

    // Active Prescription state
    const [note, setNote] = useState('');
    const [amount, setAmount] = useState('');
    const [nextVisit, setNextVisit] = useState('');
    const [attachment, setAttachment] = useState(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [printData, setPrintData] = useState(null);
    const receiptRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => receiptRef.current,
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const p = await findPatientById(id);
                if (!p) { navigate('/search'); return; }
                setPatient(p);
                const prescs = await getPrescriptionsByPatient(id);
                setPrescriptions(prescs || []);
            } catch (err) { console.error(err); }
        };
        fetchData();
    }, [id, navigate]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // In a real app we'd upload this to s3/cloud. Mock with filename
            setAttachment(file.name);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const prescription = {
            patientId: id,
            note,
            paymentAmount: parseFloat(amount),
            nextVisitDate: nextVisit,
            attachmentUrl: attachment,
        };

        try {
            const saved = await savePrescription(prescription);

            // SMS Trigger
            const smsMsg = `Dear ${patient.name}, your Patient ID is ${patient.id}, Prescription ID is ${saved.id}. Next visit: ${format(new Date(nextVisit), 'MMM dd, yyyy')}. — Dr. Aminul Islam`;

            await sendSMS(patient.mobile, smsMsg);

            setPrescriptions([saved, ...prescriptions]);
            setNote('');
            setAmount('');
            setNextVisit('');
            setAttachment(null);
            setPrintData({ patient, prescription: saved });
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const printExisting = (prescription) => {
        setPrintData({ patient, prescription });
    };

    // Run print whenever print data changes
    useEffect(() => {
        if (printData && receiptRef.current) {
            setTimeout(handlePrint, 300);
        }
    }, [printData]);

    if (!patient) return null;

    return (
        <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <button className="btn btn-secondary" style={{ marginBottom: '1.5rem' }} onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

                {/* Patient Sidebar Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card" style={{ padding: '2rem' }}>
                        <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{patient.name.charAt(0)}</span>
                        </div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{patient.name}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}><span className="badge badge-primary">{patient.id}</span></p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' }}>
                            <div>
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Mobile Number</span>
                                <p style={{ fontWeight: 500 }}>{patient.mobile}</p>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Age</span>
                                <p style={{ fontWeight: 500 }}>{patient.age} years</p>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Address</span>
                                <p style={{ fontWeight: 500 }}>{patient.address}</p>
                            </div>
                        </div>
                    </div>

                    <div className="card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FileText size={18} /> Previous Visits
                        </h3>
                        {prescriptions.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No history found.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {prescriptions.map(p => (
                                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--background)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                                        <div>
                                            <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{p.id}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{format(new Date(p.createdAt), 'dd MMM yyyy')}</p>
                                        </div>
                                        <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => printExisting(p)}>
                                            <Printer size={14} /> Print
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Main Content Area: Prescription Form */}
                <div className="card" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>New Prescription</h2>
                    <form onSubmit={handleSubmit}>

                        <div className="input-container" style={{ marginBottom: '1.5rem' }}>
                            <label className="input-label">Prescription Note</label>
                            <textarea
                                className="input-field"
                                rows="6"
                                required
                                value={note}
                                onChange={e => setNote(e.target.value)}
                                placeholder="Type examination details and medicines here..."
                                style={{ resize: 'vertical' }}
                            ></textarea>
                        </div>

                        <div className="input-container" style={{ marginBottom: '1.5rem' }}>
                            <label className="input-label">Attachment (Image/PDF file)</label>
                            <input
                                type="file"
                                className="input-field"
                                onChange={handleFileChange}
                                accept="image/*, application/pdf"
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div className="input-container">
                                <label className="input-label">Payment Amount</label>
                                <input type="number" step="0.01" className="input-field" required value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" />
                            </div>
                            <div className="input-container">
                                <label className="input-label">Next Visit Date</label>
                                <input type="date" className="input-field" required value={nextVisit} onChange={e => setNextVisit(e.target.value)} />
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }} disabled={isSubmitting}>
                                {isSubmitting ? 'Saving & Sending SMS...' : (
                                    <>
                                        <Send size={18} /> Submit Prescription
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Hidden layout for Print */}
            <div style={{ display: 'none' }}>
                {printData && (
                    <div ref={receiptRef}>
                        <Receipt patient={printData.patient} prescription={printData.prescription} />
                    </div>
                )}
            </div>
        </div>
    );
}
