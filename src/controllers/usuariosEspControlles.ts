import { UsuarioEspDTO } from "../dtos/usuarioEsp";
import { _db } from "../services/db";
import { Request, Response } from "express";


const SqlStatusUpdateUsuariosEsp: string = ` UPDATE usuariosEsp SET use_status = 1 WHERE esp_id = ?; `;
const SqlCadastroUsuarioEsp: string = ` INSERT INTO usuariosEsp ( usu_id, esp_id ) VALUE( ?, ? );`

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
                // Retorna sucesso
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