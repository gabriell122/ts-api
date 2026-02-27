import { Router, Request, Response } from "express";
import { CadastroUsuarios, DadosUsuarios } from "./controllers/usuariosControlles";
import { DadosUsuario, UltimosDadosUsuarios } from "./controllers/dadosControlles";
import { CadastroEsp } from "./controllers/espControlles";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  return res.json({ message: "API rodando com TypeScript 🚀" });
});
router.post("/usuarios", CadastroUsuarios);
router.get("/usuarios/:usu_id", DadosUsuarios);
router.get("/allDataUser/:use_id", DadosUsuario);
router.get("/lastDataUsers", UltimosDadosUsuarios);
router.post("/esp", CadastroEsp)

export default router;