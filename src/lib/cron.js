import { useEffect } from 'react';
import { getPrescriptions } from './storage';
import { sendSMS } from './sms';

// Mock cron job running on the client side for demonstration purposes
// In production, this should be a Node.js script or a serverless cron task
export function useDailyCron() {
    useEffect(() => {
        const checkScheduledSMS = () => {
            const lastRun = localStorage.getItem('last_cron_run');
            const today = new Date().toDateString();

            // Run once per day
            if (lastRun === today) return;

            const prescriptions = getPrescriptions();
            const now = new Date();
            now.setHours(0, 0, 0, 0);

            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);

            prescriptions.forEach(p => {
                if (!p.nextVisitDate) return;

                const visitDate = new Date(p.nextVisitDate);
                visitDate.setHours(0, 0, 0, 0);

                // If visit is exactly tomorrow
                if (visitDate.getTime() === tomorrow.getTime()) {
                    const patientId = p.patientId;
                    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
                    const patient = patients.find(pat => pat.id === patientId);

                    if (patient) {
                        console.log('[CRON] Preparing 24h SMS reminder for', patient.name);
                        const smsMsg = `Reminder: Dear ${patient.name}, you have an appointment with Dr. Aminul Islam on ${p.nextVisitDate}.`;
                        sendSMS(patient.mobile, smsMsg);
                    }
                }
            });

            localStorage.setItem('last_cron_run', today);
        };

        // Run check immediately on mount
        checkScheduledSMS();

        // Set interval to check every hour while app is open
        const interval = setInterval(checkScheduledSMS, 1000 * 60 * 60);
        return () => clearInterval(interval);
    }, []);
}
