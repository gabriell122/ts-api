import { _db } from "../services/db";
import { Request, Response } from "express";

const selectAllDataUser: string = `SELECT dados_id, dados_tipo, dados_valor, DATE_FORMAT(dados_generate,'%d/%m/%Y %H:%i:%s') AS dados_generate FROM usuariosEsp esu INNER JOIN dados dad ON esu.use_id = dad.use_id WHERE esu.use_id = ( SELECT MAX(use_id) FROM usuariosEsp t WHERE t.usu_id = esu.usu_id ) AND usu_id = ? ORDER BY dados_generate; `

const selectUltimosDadosUsuarios =  `
SELECT esu.use_id, esu.usu_id, esu.esp_id, usu.usu_nome, DATE_FORMAT(usu.usu_nascimento,'%d/%m/%Y') AS usu_nascimento, esp.esp_mac, temp.dados_valor AS temp_valor, bpm.dados_valor AS bpm_valor, oxig.dados_valor AS oxig_valor FROM usuariosEsp esu INNER JOIN usuarios usu ON usu.usu_id = esu.usu_id INNER JOIN esp ON esp.esp_id = esu.esp_id LEFT JOIN ( SELECT d1.use_id, d1.dados_valor FROM dados d1 INNER JOIN ( SELECT use_id, MAX(dados_id) AS max_id FROM dados WHERE dados_tipo = 'temperatura' GROUP BY use_id) d2 ON d1.use_id = d2.use_id AND d1.dados_id = d2.max_id) AS temp ON temp.use_id = esu.use_id LEFT JOIN ( SELECT d1.use_id, d1.dados_valor FROM dados d1 INNER JOIN ( SELECT use_id, MAX(dados_id) AS max_id FROM dados WHERE dados_tipo = 'bpm' GROUP BY use_id ) d2 ON d1.use_id = d2.use_id AND d1.dados_id = d2.max_id ) AS bpm ON bpm.use_id = esu.use_id LEFT JOIN ( SELECT d1.use_id, d1.dados_valor FROM dados d1 INNER JOIN ( SELECT use_id, MAX(dados_id) AS max_id FROM dados WHERE dados_tipo = 'oxigenacao'GROUP BY use_id ) d2 ON d1.use_id = d2.use_id AND d1.dados_id = d2.max_id ) AS oxig ON oxig.use_id = esu.use_id WHERE esu.use_id = ( SELECT MAX(t.use_id) FROM usuariosEsp t WHERE t.usu_id = esu.usu_id ) GROUP BY usu.usu_id;`

export const DadosUsuario = async ( req: Request, res: Response) =>{
    try {
        if(!(req.params.use_id)){
            return res.status(400).json({
                message: "invalid data"
            })
        }

        const [rows] = await _db.query(selectAllDataUser, req.params.use_id)
        return res.status(200).json({
            message:"sucesso",
            data: rows
        })

    } catch (error) {
        return res.status(400).json({
            message: "error",
            error:error
        })
    }
}

export const UltimosDadosUsuarios = async (req: Request, res: Response) =>{
    try {
        const [rows] = await _db.query(selectUltimosDadosUsuarios)
        return res.status(200).json({
            message:"sucesso",
            data: rows
        })
    } catch (error) {
        return res.status(400).json({
            message: "error",
            error:error
        })
    }
}