import { UsuarioEspDTO } from "../dtos/usuarioEsp";
import { _db } from "../services/db";
import { Request, Response } from "express";


const SqlStatusUpdateUsuariosEsp: string = ` UPDATE usuariosEsp SET use_status = 1 WHERE esp_id = ?; `;
const SqlCadastroUsuarioEsp: string = ` INSERT INTO usuariosEsp ( usu_id, esp_id ) VALUE( ?, ? );`;
const SqlTodosUsuarios: string = ` SELECT usu_id, usu_nome FROM usuarios; `;
const SqlTodosEsps = `SELECT esp_id, esp_mac FROM esp; `;
export const CadastroUsuarioEsp = async ( req: Request, res: Response) => {
    try {

       if(!(req.body.esp_id && req.body.usu_id)){
            return res.status(400).json({
                message: "invalid data"
            })
        } 
        const usuarioEsp: UsuarioEspDTO = {
            esp_id: req.body.esp_id,
            usu_id: req.body.usu_id
        }
        const resp = await _db.query(SqlStatusUpdateUsuariosEsp, usuarioEsp.esp_id)
        const respos = await _db.query(SqlCadastroUsuarioEsp, [ usuarioEsp.usu_id, usuarioEsp.esp_id ]);
        return res.status(200).json({
            message: "suscesso",
            data: respos[0]
        })
    } catch (error) {
        return res.status(400).json({
            message: "error",
            error:error
        })
    }
}

export const ListarUsuariosEsps = async (req: Request, res: Response)=>{
    try {
        const resUser = await _db.query(SqlTodosUsuarios);
        const resEsp = await _db.query(SqlTodosEsps);
        return res.status(200).json({
            message: "suscesso",
            data: {
                usuarios: resUser[0],
                esps: resEsp[0]
            }
        })
    } catch (error) {
        return res.status(400).json({
            message: "error",
            error:error
        })
    }
}