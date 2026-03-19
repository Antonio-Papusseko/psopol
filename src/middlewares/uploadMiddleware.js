const multer = require('multer');
const path = require('path');

// Configuração do Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/uploads/noticias'); // pasta de destino
    },
    filename: function (req, file, cb) {
        // Nome do arquivo = timestamp + extensão original
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// Exporta o upload
const upload = multer({ storage });

module.exports = upload;
