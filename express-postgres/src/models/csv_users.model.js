import pool from "../config/db.js";

export async function createCSVUser({ name, email, age }) {
    const query = `
        INSERT INTO csv_users(name, email, age)
        VALUES($1, $2, $3);
    `

    const values = [name, email, age];

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function getAllCSVUsers() {
    const query = `
        SELECT * FROM csv_users;
    `

    const result = await pool.query(query);

    return result.rows;
}

export async function bulkInsertCSVUsers(rows) {
    const client = await pool.connect();
    const values = [];
    const placeholders = [];

    rows.forEach((row, index) => {
        const position = index * 3;

        placeholders.push(`($${position + 1}, $${position + 2}, $${position + 3})`);

        values.push(row.name, row.email, row.age)
    });


    const query = `
        INSERT INTO csv_users(name, email, age)
        VALUES ${placeholders.join(", ")}
        ON CONFLICT DO NOTHING;
    `;

    // transaction example
    try {
        await client.query("BEGIN");
        await client.query(query, values);
        await client.query("COMMIT");
    } catch (error) {
        await client.query("ROLLBACK");
        console.log(error)
    } finally {
        client.release();
    }
}