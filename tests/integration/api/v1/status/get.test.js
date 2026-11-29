test("GET /api/v1/status deveria retornar 200 e status ok", async () => {
  const response = await fetch("http://localhost:3000/api/v1/status");
  expect(response.status).toBe(200);

  const responseBody = await response.json();

  //testa se o hor
  expect(responseBody.updated_at).toBeDefined();
  console.log(responseBody);
  const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
  expect(responseBody.updated_at).toEqual(parsedUpdatedAt);

  expect(responseBody.pg_version).toBe("16.0");
  expect(responseBody.max_connections).toBe("100");
  expect(responseBody.current_connections).toBe("1");
});
