import { repositoryBuscarBanners, repositoryCadastrarBanner, repositoryBuscarBannerPorCampo,repositoryDeletarBannerPorId } from "../repository/banners.js";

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

export async function serviceDeletarBannerPorId(id) {

  const banner = await repositoryBuscarBannerPorCampo("id", id);
  if(banner.length !== 1) {
    const erro = new Error("Banner não encontrado.");
    erro.status = 404
    throw erro;
  }

  const affectedRows = await repositoryDeletarBannerPorId(id);
  
  if (affectedRows !== 1) {
    throw new Error(
      "Não foi possível excluir o banner. Tente novamente ou entre em contato com o suporte.",
    );
  }
  return {
    mensagem: "Banner " + banner[0].titulo + " excluído com sucesso."
  };
}