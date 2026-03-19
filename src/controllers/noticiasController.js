const Noticia = require('../models/Noticias'); // singular, corresponde ao seu model
const { Op } = require('sequelize'); 
const path = require('path');
const fs = require('fs');

// Exibir formulário de criação
exports.form = (req, res) => {
  res.render('form', {
    noticia: {} // sem csrfToken
  });
};

// Listar noticias internas
exports.listarTodas = async (req, res) => {
    try {
        const pagina = parseInt(req.query.pagina) || 1;
        const limite = 9;
        const offset = (pagina - 1) * limite;

        const q = req.query.q || "";
        const publicado = req.query.publicado;
        const ordem = req.query.ordem || "recente";

        const where = {};

        // filtro de pesquisa
        if (q.trim() !== "") {
            where[Op.or] = [
                { titulo: { [Op.like]: `%${q}%` } },
                { resumo: { [Op.like]: `%${q}%` } }
            ];
        }

        // filtro publicado / não publicado
        if (publicado === "true") where.publicado = true;
        if (publicado === "false") where.publicado = false;

        // ordenação
        let order = [['criado_em', 'DESC']];
        if (ordem === "antigo") order = [['criado_em', 'ASC']];

        const { count, rows } = await Noticia.findAndCountAll({
            where,
            limit: limite,
            offset,
            order
        });

        res.render('pages/noticias', {
            title: 'Noticias | Portal VYNEX',
            noticias: rows,
            pagina,
            totalPaginas: Math.ceil(count / limite),
            q,
            publicado,
            ordem
        });

    } catch (error) {
        console.error('Erro ao listar notícias:', error);
        res.status(500).send('Erro ao carregar notícias');
    }
};


// Salvar nova notícia
exports.salvar = async (req, res) => {
  try {
    const imagem = req.file ? req.file.filename : null;

    await Noticia.create({
      titulo: req.body.titulo,
      resumo: req.body.resumo,
      conteudo: req.body.conteudo,
      imagem,
      publicado: req.body.publicado === 'on',
      banner_principal: req.body.banner_principal === 'on',
      criado_por: req.session?.userId || null
    });

    res.redirect('/noticia');
  } catch (err) {
    console.error(err);
    res.send('Erro ao salvar notícia');
  }
};


// Listar notícias com pesquisa avançada + paginação
exports.listar = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const offset = (page - 1) * limit;

    // Filtros recebidos do formulário
    const {
      search,          // texto no título ou resumo
      publicado,       // sim / nao
      banner,          // sim / nao
      dataInicio,      // yyyy-mm-dd
      dataFim          // yyyy-mm-dd
    } = req.query;

    // Construindo objeto de filtros dinamicamente
    const filtros = {};

    // Filtro por texto (título + resumo)
    if (search && search.trim() !== "") {
      filtros[Op.or] = [
        { titulo: { [Op.like]: `%${search}%` } },
        { resumo: { [Op.like]: `%${search}%` } }
      ];
    }

    // Filtro publicado
    if (publicado === "sim") filtros.publicado = true;
    if (publicado === "nao") filtros.publicado = false;

    // Filtro banner
    if (banner === "sim") filtros.banner_principal = true;
    if (banner === "nao") filtros.banner_principal = false;

    // Filtro por data
    if (dataInicio || dataFim) {
      filtros.criado_em = {};
      if (dataInicio) filtros.criado_em[Op.gte] = new Date(dataInicio);
      if (dataFim) filtros.criado_em[Op.lte] = new Date(dataFim + " 23:59:59");
    }

    // Contar total filtrado
    const total = await Noticia.count({ where: filtros });

    // Buscar notícias filtradas + paginadas
    const noticias = await Noticia.findAll({
      where: filtros,
      order: [['id', 'DESC']],
      limit,
      offset
    });

    const totalPages = Math.ceil(total / limit);

    // Manter filtros na paginação
    const queryString = new URLSearchParams(req.query).toString();

    res.render('ger-noticias', {
      title: 'Gestão de Notícias | Poral VYNEX',
      noticias,
      currentPage: page,
      totalPages,
      query: req.query,
      queryString
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Erro ao listar notícias.");
  }
};


// Ver noticias ID
exports.ver = async (req, res) => {
    try {
        const noticia = await Noticia.findByPk(req.params.id);

        if (!noticia) {
            return res.status(404).render('404');
        }

        // Puxa outras notícias para mostrar na sidebar
        const relacionados = await Noticia.findAll({
            where: {
                id: { [Op.ne]: noticia.id }
            },
            limit: 4,
            order: [['criado_em', 'DESC']]
        });

        res.render('pages/noticias-ver', { noticia, relacionados, title: 'Noticia | Portal VYNEX', });

    } catch (error) {
        console.error(error);
        res.status(500).send("Erro ao carregar notícia");
    }
};


// Exibir formulário de edição
exports.editarForm = async (req, res) => {
  try {
    const noticia = await Noticia.findByPk(req.params.id);
    if (!noticia) return res.send('Notícia não encontrada');

    res.render('form', { noticia }); // sem csrfToken
  } catch (err) {
    console.error(err);
    res.send('Erro ao carregar notícia');
  }
};

// Atualizar notícia
exports.atualizar = async (req, res) => {
  try {
    const noticia = await Noticia.findByPk(req.params.id);
    if (!noticia) return res.send('Notícia não encontrada');

    let imagem = noticia.imagem;
    if (req.file) {
      if (imagem && fs.existsSync(path.join(__dirname, '../public/uploads', imagem))) {
        fs.unlinkSync(path.join(__dirname, '../public/uploads', imagem));
      }
      imagem = req.file.filename;
    }

    await noticia.update({
      titulo: req.body.titulo,
      resumo: req.body.resumo,
      conteudo: req.body.conteudo,
      imagem,
      publicado: req.body.publicado === 'on',
      banner_principal: req.body.banner_principal === 'on',
      atualizado_em: new Date()
    });

    res.redirect('/noticia');
  } catch (err) {
    console.error(err);
    res.send('Erro ao atualizar notícia');
  }
};

// Excluir notícia
exports.excluir = async (req, res) => {
  try {
    const noticia = await Noticia.findByPk(req.params.id);
    if (!noticia) return res.send('Notícia não encontrada');

    if (noticia.imagem) {
      const caminho = path.join(__dirname, '../public/uploads', noticia.imagem);
      if (fs.existsSync(caminho)) fs.unlinkSync(caminho);
    }

    await noticia.destroy();
    res.redirect('/noticia');
  } catch (err) {
    console.error(err);
    res.send('Erro ao excluir notícia');
  }
};
