import { repositoryBuscarBanners, repositoryCadastrarBanner } from "../repository/banners.js";

import { uploadImg } from '../utils/salvarImgBanner.js';

export async function serviceSelecionarBanners() {
    const allBanners = await repositoryBuscarBanners();
    if (!allBanners || allBanners.length === 0) {
        const erro = new Error("Nenhum banner encontrado.");
        erro.status = 404;
        throw erro;
    }

    return allBanners;
};

export async function serviceInserirBanner(dados) {
  

  const upload_url = await uploadImg(dados.img);

  dados.img = upload_url;
  
  const affectedRows = await repositoryCadastrarBanner(dados);
  // VALIDAR SE AS TABELAS SOFRERAM ALTERAÇÕES
  if (affectedRows != 1) {
    const erro = new Error(
      "Não foi possivel cadastrar o Banner. Entre em contato com o suporte.",
    );
    throw erro;
  }

  return dados.titulo;
};