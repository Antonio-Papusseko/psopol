const Noticia = require('../models/Noticias');

exports.index = async (req, res) => {
    try {
        // Carousel: banner principal, não publicado
        const noticiasCarousel = await Noticia.findAll({
            where: { banner_principal: true, publicado: false },
            order: [['criado_em', 'DESC']]
        });

        // Seção notícias: publicadas, não banner principal
        const noticiasPublicadas = await Noticia.findAll({
            where: { publicado: true, banner_principal: false },
            order: [['criado_em', 'DESC']]
        });

        res.render('pages/home', { 
            noticiasCarousel,
            noticiasPublicadas,
            title: 'Home | Portal VYNEX'
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao carregar a página inicial');
    }
};
