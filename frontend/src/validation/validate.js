// Responsibility: validates User form input

export function validate(schema, data) {
  const result = schema.safeParse(data);

  return result;
}
