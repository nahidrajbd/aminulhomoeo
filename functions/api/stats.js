export async function onRequestGet({ env }) {
    const { count: totalPatients } = await env.DB.prepare("SELECT count(*) as count FROM patients").first();
    const { count: totalPrescriptions } = await env.DB.prepare("SELECT count(*) as count FROM prescriptions").first();

    const { results: recentPatients } = await env.DB.prepare("SELECT * FROM patients ORDER BY rowid DESC LIMIT 5").all();
    const { results: recentPrescriptions } = await env.DB.prepare("SELECT * FROM prescriptions ORDER BY rowid DESC LIMIT 5").all();

    return Response.json({
        totalPatients,
        totalPrescriptions,
        recentPatients: recentPatients || [],
        recentPrescriptions: recentPrescriptions || []
    });
}
