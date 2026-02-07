import mysql from 'mysql2/promise';

export class Connection {
    private static instance: Connection;
    private pool: mysql.Pool;
    private constructor() {
        this.pool = mysql.createPool({
            host: 'localhost',
            user: 'root',
            password: '123456',
            database: 'transcripts',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }
    public static getInstance(): Connection {
        if (!Connection.instance) {
            Connection.instance = new Connection();
        }
        return Connection.instance;
    }
    public async query(sql: string, params?: any[]): Promise<any> {
        const [rows] = await this.pool.execute(sql, params);
        return rows;
    }
    public async close(): Promise<void> {
        await this.pool.end();
    }
}
export default Connection
