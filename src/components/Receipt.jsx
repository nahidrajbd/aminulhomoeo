import React from 'react';
import { format } from 'date-fns';
import Barcode from 'react-barcode';

export default function Receipt({ patient, prescription }) {
    if (!patient || !prescription) return null;

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ textAlign: 'center', borderBottom: '2px solid #000', paddingBottom: '20px', marginBottom: '30px' }}>
                <h1 style={{ fontSize: '28px', margin: '0 0 10px 0', color: '#0369a1' }}>Homoeo Care Solutions</h1>
                <h2 style={{ fontSize: '20px', margin: '0 0 5px 0' }}>Dr. Aminul Islam</h2>
                <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>B.H.M.S, Expert in Homeopathy</p>
                <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>Dhaka, Bangladesh | Phone: 017XXXXXXXX</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <div style={{ flex: 1 }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '4px 0', fontWeight: 'bold', width: '120px' }}>Patient Name:</td>
                                <td style={{ padding: '4px 0' }}>{patient.name}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '4px 0', fontWeight: 'bold' }}>Patient ID:</td>
                                <td style={{ padding: '4px 0' }}>{patient.id}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '4px 0', fontWeight: 'bold' }}>Age:</td>
                                <td style={{ padding: '4px 0' }}>{patient.age} Yrs</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div style={{ flex: 1, textAlign: 'right' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '4px 0', fontWeight: 'bold', textAlign: 'right', width: '70%' }}>Prescription ID:</td>
                                <td style={{ padding: '4px 0', textAlign: 'right' }}>{prescription.id}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '4px 0', fontWeight: 'bold', textAlign: 'right' }}>Date:</td>
                                <td style={{ padding: '4px 0', textAlign: 'right' }}>{format(new Date(prescription.createdAt), 'dd MMM yyyy')}</td>
                            </tr>
                        </tbody>
                    </table>
                    <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                        <Barcode value={prescription.id} format="CODE128" height={40} width={1.5} displayValue={false} />
                    </div>
                </div>
            </div>

            <div style={{ minHeight: '300px', border: '1px solid #ccc', borderRadius: '8px', padding: '20px', marginBottom: '30px', position: 'relative' }}>
                <h3 style={{ marginTop: 0, marginBottom: '20px', fontSize: '18px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Rx</h3>
                <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{prescription.note}</p>

                {/* Watermark Logo Placeholder */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.05, fontSize: '120px', zIndex: -1 }}>
                    ⚕️
                </div>
            </div>

            <div style={{ borderTop: '2px dashed #000', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h4 style={{ margin: '0 0 5px 0' }}>Next Visit Date:</h4>
                    <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#c2410c' }}>
                        {format(new Date(prescription.nextVisitDate), 'dd MMM yyyy')}
                    </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <h4 style={{ margin: '0 0 5px 0' }}>Total Payment:</h4>
                    <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
                        ৳ {parseFloat(prescription.paymentAmount).toFixed(2)}
                    </p>
                </div>
            </div>

            <div style={{ marginTop: '50px', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ fontSize: '12px', color: '#666' }}>
                    * Printed automatically by Homoeo System
                </div>
                <div style={{ textAlign: 'center', borderTop: '1px solid #000', paddingTop: '5px', width: '200px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 'bold' }}>Dr. Aminul Islam</span>
                </div>
            </div>
        </div>
    );
}
