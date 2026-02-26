import { _db } from "../services/db";
import { Request, Response } from "express";
import { CadastroUsuariosDto, ListarUsuarios } from "../dtos/usuario";




export const CadastroUsuarios = async ( req: Request, res: Response) => {

    try {

        if(!(req.body.usu_nascimento && req.body.usu_nome)){
            return res.status(400).json({
                message: "invalid data"
            })
        }
        const usuario : CadastroUsuariosDto = {
            usu_nascimento: req.body.usu_nascimento,
            usu_nome: req.body.usu_nome
        }

        

        const values = [
            usuario.usu_nome,
            usuario.usu_nascimento
        ]

        const resp = await _db.query(
            "INSERT INTO usuarios (usu_nome, usu_nascimento) VALUES (?, ?)",
            values
        );

        return res.status(201).json({
            message: "suscesso"
        })
    } catch (error) {
        return res.status(400).json({
            message: "error",
            error:error
        })
    }
}

export const DadosUsuarios = async (req: Request, res: Response) => {
    try {
        if(!(req.params.usu_id)){
            return res.status(400).json({
                message: "invalid data"
            })
        }
        
        const [rows] = await _db.query<ListarUsuarios[]>("SELECT usu_nome,usu_nascimento FROM usuarios WHERE usu_id = ?;", req.params.usu_id)

        if (rows.length === 0) {
            return res.status(404).json({ erro: "Usuário não encontrado" });
        }
        // const dadosUsuarios: Array<ListarUsuarios> = rows
        const dadosUsuarios: ListarUsuarios = rows[0]

        return res.status(200).json({
            message:"suscesso",
            data: [dadosUsuarios]
        })

    } catch (error) {
        return res.status(400).json({
            message: "error",
            error:error
        })
    }
}
