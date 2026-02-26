export interface CadastroUsuariosDto{
    usu_nome: string;
    usu_nascimento: Date;
}

import { RowDataPacket } from "mysql2";

export interface ListarUsuarios extends RowDataPacket {
    usu_nome: string;
    usu_nascimento: Date;
}