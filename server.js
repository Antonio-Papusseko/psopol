const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

dotenv.config();

const routes = require('./routes');
const setLanguage = require('./src/middlewares/setLanguage');
const { loadMenus, setCurrentPath } = require('./src/middlewares/middlewares');

const app = express();

// Configuração do EJS 
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

// Parsing de body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cookie-parser
app.use(cookieParser());
app.use(setLanguage);

// Arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'frontend')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
app.use('/jquery', express.static(path.join(__dirname, 'node_modules/jquery/dist')));
app.use('/bootstrap-icons', express.static(path.join(__dirname, 'node_modules/bootstrap-icons')));
app.use('/assets', express.static(path.join(__dirname, 'frontend/assets')));

// Middlewares personalizados
app.use(loadMenus);      // carrega menus para todas as views
app.use(setCurrentPath); // define currentPath e query para todas as views

// Rotas
app.use(routes);

// Start server
const PORT = process.env.PORT || 3060;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
