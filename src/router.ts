import { Router, Request, Response } from "express";
import { CadastroUsuarios, DadosUsuarios } from "./controllers/usuariosControlles";
import { DadosUsuario, UltimosDadosUsuarios } from "./controllers/dadosControlles";
import { CadastroEsp } from "./controllers/espControlles";
import { CadastroUsuarioEsp, ListarUsuariosEsps } from "./controllers/usuariosEspControlles";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  return res.json({ message: "API rodando com TypeScript 🚀" });
});
router.post("/usuarios", CadastroUsuarios);
router.get("/usuarios/:usu_id", DadosUsuarios);
router.get("/allDataUser/:use_id", DadosUsuario);
router.get("/lastDataUsers", UltimosDadosUsuarios);
router.post("/esp", CadastroEsp)
router.post("/usuariosEsp", CadastroUsuarioEsp);
router.get("/usuariosEsp", ListarUsuariosEsps);

export default router;