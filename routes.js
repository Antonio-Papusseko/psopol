const express = require('express');
const router = express.Router();

// Controller do menu
const menuController = require('./src/controllers/menuController');
const homeController = require('./src/controllers/homeController');
const noticiaController = require('./src/controllers/noticiasController');

const multer = require('multer');
const upload = multer({ dest: 'public/uploads/noticias' });

// Rotas do menu
router.get('/menus', menuController.index);
router.get('/menus/create', menuController.create);
router.post('/menus/store', menuController.store);
router.get('/menus/edit/:id', menuController.edit);
router.post('/menus/update/:id', menuController.update);
router.post('/menus/delete/:id', menuController.destroy);
router.get('/menus/back', (req, res) => res.redirect('/menus'));

// Rota home
router.get('/', homeController.index);

// Rotas de noticias
router.get('/noticia', noticiaController.listar);
router.get('/noticia/create', noticiaController.form);
router.get('/noticia/edit/:id', noticiaController.editarForm);
router.post('/noticia/salvar', upload.single('imagem'), noticiaController.salvar);
router.post('/noticia/atualizar/:id', upload.single('imagem'), noticiaController.atualizar);
router.post('/noticia/excluir/:id', noticiaController.excluir);

// Rota noticias ver
router.get('/noticia/:id', noticiaController.ver);

// Rota todas as notícias
router.get('/noticias', noticiaController.listarTodas);


module.exports = router;
