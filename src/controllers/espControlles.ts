import { RowDataPacket } from "mysql2";
import { _db } from "../services/db";
import { Request, Response } from "express";

const SqlEspJaCadastrado: string = `
    SELECT 
        * 
    FROM 
        esp 
    WHERE 
        esp_mac = ?
    LIMIT 
        1    
    ;
`
;

const SqlCadastroEsp: string = `
    INSERT INTO 
        esp( 
            esp_mac
        )   
    VALUE 
        (
            ?
        )
    ;
`

export const CadastroEsp = async ( req: Request, res: Response) =>{
    try {
        if(!(req.body.esp_mac)){
            return res.status(400).json({
                message: "invalid data"
            })
        }
        const esp: Esp = {esp_mac: req.body.esp_mac}
        const [row] = await _db.query<RowDataPacket[]>(SqlEspJaCadastrado, esp.esp_mac);
        if (row.length > 0) {
            //retorna sucesso
            return res.status(200).json({
                message:"suscesso",
                log:"esp já cadastrado" ,
                data: row[0]
            })

        }

         const resp = await _db.query( SqlCadastroEsp, esp.esp_mac)
        
        //retorna sucesso
        return res.status(200).json({
            message:"suscesso",
            data: resp[0]
        })

    } catch (error) {
        return res.status(400).json({
            message: "error",
            error:error
        })
    }
}