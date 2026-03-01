export async function onRequestGet({ request, env }) {
    const url = new URL(request.url);
    const patientId = url.searchParams.get('patientId');
    if (patientId) {
        const { results } = await env.DB.prepare("SELECT * FROM prescriptions WHERE patientId = ? ORDER BY id DESC").bind(patientId).all();
        return Response.json(results || []);
    }
    const { results } = await env.DB.prepare("SELECT * FROM prescriptions ORDER BY id DESC").all();
    return Response.json(results || []);
}

export async function onRequestPost({ request, env }) {
    const body = await request.json();
    const { patientId, note, paymentAmount, nextVisitDate, attachmentUrl } = body;

    const lastPresc = await env.DB.prepare("SELECT id FROM prescriptions WHERE patientId = ? ORDER BY id DESC LIMIT 1").bind(patientId).first();
    let newId = `${patientId}/001`;
    if (lastPresc && lastPresc.id) {
        const num = parseInt(lastPresc.id.split('/')[1]) + 1;
        newId = `${patientId}/${num.toString().padStart(3, '0')}`;
    }

    const createdAt = new Date().toISOString();

    await env.DB.prepare(`
        INSERT INTO prescriptions (id, patientId, notes, paymentAmount, attachments, createdAt)
        VALUES (?, ?, ?, ?, ?, ?)
    `).bind(newId, patientId, note || '', paymentAmount || 0, attachmentUrl || '', createdAt).run();

    return Response.json({ ...body, id: newId, createdAt });
}
