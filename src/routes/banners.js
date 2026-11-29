import express from 'express'

import { validarAccessMiddlware } from '../middlwares/validacoes/dadosUsuario.js';
import { autenticar } from '../middlwares/autenticacao/autenticar.js';
import { confirmarPermissoesAdmin } from '../middlwares/permissoes/permissaoAdmin.js';



import {controllerSelecionarBanners, controllerInserirBanner } from '../controller/banners.js'



import { uploadImagem } from '../middlwares/validacoes/dados/global/img.js';
import { verificarImagem } from '../middlwares/validacoes/verificadorImagem.js';

import { dadosBanner } from "../middlwares/validacoes/dadosBanners.js";



export const route_banners = express.Router();

route_banners.get('/banners', controllerSelecionarBanners);

route_banners.post(
  "/rotasprivadas/inserirBanner",
  validarAccessMiddlware,
  autenticar,
  confirmarPermissoesAdmin,
  uploadImagem,
  verificarImagem,
  dadosBanner,
  controllerInserirBanner
);