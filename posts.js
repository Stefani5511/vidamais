const express = require('express');

const postsController = require("../controllers/posts");
const validate = require("../middlewares/auth");

const { validaCardiologia } = require("../middlewares/validaCargo");
const { validaClinicoGeral } = require("../middlewares/validaCargo");
const { validaOrtopedia } = require("../middlewares/validaCargo");

const postsRoutes = express.Router();

postsRoutes.get('/posts', validate, postsController.listarposts);
postsRoutes.get('posts', validate, postsController.buscasposts);
postsRoutes.post('/cadastrar/post', validate, postsController.cadastrarpost);
postsRoutes.put('/atualizar/post', validate, postsController.cadastrarpost);
postsRoutes.delete('excluir/post', validate, postsController.excluirpost);

module.exports = postsRoutes;