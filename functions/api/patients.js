export async function onRequestGet({ request, env }) {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const q = url.searchParams.get('q');

    if (id) {
        const result = await env.DB.prepare("SELECT * FROM patients WHERE id = ?").bind(id).first();
        if (!result) return new Response("Not found", { status: 404 });
        return Response.json(result);
    }

    if (q) {
        const { results } = await env.DB.prepare(`
            SELECT * FROM patients WHERE mobile LIKE ? OR LOWER(name) LIKE ? LIMIT 1
        `).bind(`%${q}%`, `%${q.toLowerCase()}%`).all();
        return Response.json(results[0] || null);
    }

    const { results } = await env.DB.prepare("SELECT * FROM patients ORDER BY rowid DESC").all();
    return Response.json(results || []);
}

export async function onRequestPost({ request, env }) {
    const body = await request.json();
    const { id, name, age, sex, mobile, address } = body;

    if (id) {
        await env.DB.prepare(`
            UPDATE patients SET name = ?, age = ?, sex = ?, mobile = ?, address = ? WHERE id = ?
        `).bind(name, age, sex || null, mobile, address || null, id).run();
        return Response.json({ ...body, id });
    } else {
        const lastPatient = await env.DB.prepare("SELECT id FROM patients ORDER BY id DESC LIMIT 1").first();
        let newId = 'P001';
        if (lastPatient && lastPatient.id) {
            const num = parseInt(lastPatient.id.substring(1)) + 1;
            newId = `P${num.toString().padStart(3, '0')}`;
        }
        const createdAt = new Date().toISOString();
        await env.DB.prepare(`
            INSERT INTO patients (id, name, age, sex, mobile, address, createdAt)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `).bind(newId, name, age, sex || null, mobile, address || null, createdAt).run();

        return Response.json({ ...body, id: newId, createdAt });
    }
}
