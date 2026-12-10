import pg from 'pg'

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URI,
  ssl: { rejectUnauthorized: false },
})

const client = await pool.connect()

try {
  await client.query('BEGIN')
  const junior = await client.query("UPDATE trainers SET price = 80000 WHERE level = 'junior'")
  const senior = await client.query("UPDATE trainers SET price = 125000 WHERE level = 'senior'")
  const professional = await client.query("UPDATE trainers SET price = 187500 WHERE level = 'professional'")
  await client.query('COMMIT')

  console.log(JSON.stringify({
    junior: junior.rowCount,
    senior: senior.rowCount,
    professional: professional.rowCount,
  }))
} catch (error) {
  await client.query('ROLLBACK')
  throw error
} finally {
  client.release()
  await pool.end()
}
