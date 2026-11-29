import {pool} from '../config/conexao.js'

export async function repositoryBuscarBanners() {
    const [banners] = await pool.query("SELECT * FROM banners");
    return banners;
};

export async function repositoryCadastrarBanner(dados) {
    const { img, titulo, alt } = dados;
    const query = "INSERT INTO banners (titulo, url_image, alt) VALUES (?, ?, ?)";
    const values = [titulo, img, alt];
    const [result] = await pool.execute(query, values);
    return result.affectedRows;
}