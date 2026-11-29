import { serviceSelecionarBanners, serviceInserirBanner, serviceDeletarBannerPorId } from "../service/banners.js";

export async function controllerSelecionarBanners(req, res, next){

    try {
        const banners = await serviceSelecionarBanners();
        res.status(200).json(banners);
      } catch (error) {
        next(error);
      }

}

export async function controllerInserirBanner(req, res, next) {
  try {
    if (!req.file || req.file === undefined || req.file === null) {
      return res.status(400).json({
        erro: "É obrigatório enviar uma imagem do banner.",
      });
    }

    const dados = {
      titulo: req.body.titulo,
      alt: req.body.alt,
      img: req.file

    };

    const tituloBanner = await serviceInserirBanner(dados);

    return res.status(201).json({ tituloBanner });
  } catch (error) {
    next(error);
  }
}

export async function controllerDeletarBannerPorId(req, res, next) {
  try {
    const { id } = req.params;
    const banner = await serviceDeletarBannerPorId(id);
    res.status(200).json(banner);
  } catch (error) {
    next(error);
  }
}
