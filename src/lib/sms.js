export const sendSMS = async (mobile, message) => {
    // In a real scenario, this would call an API gateway like Twilio, Nexmo, or local provider
    console.log(`[SMS MOCK] Sending to ${mobile}:`);
    console.log(`[SMS MOCK] Message: ${message}`);

    // Simulate network delay
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ success: true, messageId: Math.random().toString(36).substr(2, 9) });
        }, 1000);
    });
};
