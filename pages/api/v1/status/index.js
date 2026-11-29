import database from "infra/database";

async function status(req, res) {
  const updatedAt = new Date().toISOString();
  const query = await database.query("SHOW server_version;");
  const pgVersion = query.rows[0].server_version;

  const maxConnectionsQuery = await database.query("SHOW max_connections;");
  const maxConnections = maxConnectionsQuery.rows[0].max_connections;

  const currentConnectionsQuery = await database.query(
    "SELECT count(*) FROM pg_stat_activity where datname = current_database();"
  );
  console.log(currentConnectionsQuery);
  const currentConnections = currentConnectionsQuery.rows[0].count;

  res.status(200).json({
    updated_at: updatedAt,
    pg_version: pgVersion,
    max_connections: maxConnections,
    current_connections: currentConnections,
  });
}

export default status;
