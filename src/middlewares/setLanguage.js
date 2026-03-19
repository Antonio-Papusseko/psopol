// src/middlewares/setLanguage.js
const translations = require('../i18n/translations');

module.exports = (req, res, next) => {
  // Detecta idioma via query ou cookie
  if (req.query.lang) {
    res.cookie('lang', req.query.lang, { maxAge: 30*24*60*60*1000 }); // 30 dias
    req.lang = req.query.lang;
  } else if (req.cookies.lang) {
    req.lang = req.cookies.lang;
  } else {
    req.lang = 'pt';
  }

  res.locals.lang = req.lang;
  res.locals.t = translations[req.lang]; // aqui passamos traduções para todos os templates
  next();
};
