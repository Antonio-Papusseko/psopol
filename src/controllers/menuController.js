const Menu = require('../models/Menu');

exports.index = async (req, res) => {
  try {
    const menus = await Menu.findAll({
      order: [['pai_id', 'ASC'], ['ordem', 'ASC']]
    });

    res.render('menus/ger-menus', {
      menus,
      title: 'Gestão de menus',
      csrfToken: req.csrfToken?.()
    });
  } catch (err) {
    console.error('Erro ao listar menus:', err);
    res.status(500).send('Erro ao listar menus');
  }
};

// Formulário de criação
exports.create = async (req, res) => {
  try {
    const menus = await Menu.findAll({
      where: { pai_id: null },
      order: [['ordem', 'ASC']]
    });
    res.render('menu-form', { menu: {}, menus });
  } catch (err) {
    console.error('Erro ao carregar formulário:', err);
    res.status(500).send('Erro ao carregar formulário');
  }
};

// Criar menu
exports.store = async (req, res) => {
  try {
    const { titulo, url, icone, ordem, pai_id, publicado } = req.body;

    await Menu.create({
      titulo,
      url: url || '',
      icone: icone || '',
      ordem: ordem || 0,
       pai_id: pai_id ? pai_id : null, // evita string vazia
      publicado: publicado ? true : false
    });

    console.log('Menu criado com sucesso!');
    res.redirect('/menus');
  } catch (err) {
    console.error('Erro ao criar menu:', err);
    res.status(500).send('Erro ao criar menu');
  }
};

// Formulário de edição
exports.edit = async (req, res) => {
  try {
    const id = req.params.id;
    const menu = await Menu.findByPk(id);

    if (!menu) return res.status(404).send('Menu não encontrado');

    const menus = await Menu.findAll({
      where: { pai_id: null },
      order: [['ordem', 'ASC']]
    });

    res.render('menu-edit', { menu, menus, csrfToken: req.csrfToken(), title: 'Editar Menu' });
  } catch (err) {
    console.error('Erro ao carregar formulário de edição:', err);
    res.status(500).send('Erro ao carregar formulário de edição');
  }
};

// Atualizar menu
exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const { titulo, url, icone, ordem, pai_id, publicado } = req.body;

    await Menu.update(
      {
        titulo,
        url: url || '',
        icone: icone || '',
        ordem: ordem || 0,
        pai_id: pai_id || null,
        publicado: publicado ? true : false
      },
      { where: { id } }
    );

    console.log('Menu atualizado com sucesso!');
    res.redirect('/menus');
  } catch (err) {
    console.error('Erro ao atualizar menu:', err);
    res.status(500).send('Erro ao atualizar menu');
  }
};

// Deletar menu
exports.destroy = async (req, res) => {
  try {
    const id = req.params.id;
    await Menu.destroy({ where: { id } });
    console.log('Menu deletado com sucesso!');
    res.redirect('/menus');
  } catch (err) {
    console.error('Erro ao deletar menu:', err);
    res.status(500).send('Erro ao deletar menu');
  }
};
