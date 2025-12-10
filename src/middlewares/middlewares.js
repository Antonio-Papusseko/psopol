const db = require('../../db');

// Middleware para carregar menus publicados
const loadMenus = async (req, res, next) => {
  try {
    const [menus] = await db.query('SELECT * FROM menus WHERE publicado = 1 ORDER BY pai_id, ordem');
    res.locals.menus = menus;
    next();
  } catch (err) {
    console.error('Erro ao carregar menus:', err);
    res.locals.menus = [];
    next();
  }
};

// Middleware para passar rota atual para todas as views
const setCurrentPath = (req, res, next) => {
  res.locals.currentPath = req.path;
  res.locals.query = req.query;
  next();
};

module.exports = {
  loadMenus,
  setCurrentPath
};
