import Fastify from "fastify";
import { validateCPF, validateCNPJ } from "./services/validator.js";

const server = Fastify({ logger: true });
const PORT = Number(3000);

// POST /validate/cpf
server.post("/validate/cpf", async (req, reply) => {
  const { cpf } = req.body ?? {};
  if (!cpf) return reply.status(400).send({ error: "cpf required" });

  const result = validateCPF(cpf);

  // Não persiste - só retorna resultado
  if (!result.valid) {
    return reply.status(422).send({
      valid: false,
      normalized: result.normalized,
      issues: result.issues,
    });
  }

  return reply.send({ valid: true, normalized: result.normalized, issues: [] });
});

// POST /validate/cnpj
server.post("/validate/cnpj", async (req, reply) => {
  const { cnpj } = req.body ?? {};

  if (!cnpj) return reply.send(400).send({ error: "cnpj required" });

  const result = validateCNPJ(cnpj);

  if (!result.valid) {
    return reply.status(422).send({
      valid: false,
      normalized: result.normalized,
      issues: result.issues,
    });
  }

  return reply.send({ valid: true, normalized: result.normalized, issues: [] });
});

server
  .listen({ port: PORT, host: "0.0.0.0" })
  .then(() => console.log(`Listening on ${PORT}`))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
