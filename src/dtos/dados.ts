interface LastDataUser {
    use_id: number;
    esp_id: number;
    usu_id: number;
    usu_nascimento: Date;
    esp_mac: string;
    temp_valor: string;
    bpm_valor: string;
    oxig_valor: string;
}

interface DataUser {
    dados_id: number;
    dados_valor: string;
    dados_generate: Date;
}