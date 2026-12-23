import "dotenv/config";
import app from "./server";

const PORT = Number(process.env.PORT) || 3030

const server = app.listen(PORT, () => {
  console.log("Servidor rodando na porta ", PORT);
});
