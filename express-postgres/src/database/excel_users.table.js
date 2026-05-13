export const createExcelUsersTable = `
    CREATE TABLE IF NOT EXISTS excel_users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        age INT NOT NULL
    );
`;