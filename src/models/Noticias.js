const { DataTypes } = require('sequelize');
const sequelize = require('../../db');

const Noticia = sequelize.define('Noticia', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  titulo: { type: DataTypes.STRING(255), allowNull: false },
  resumo: { type: DataTypes.STRING(500) },
  conteudo: { type: DataTypes.TEXT },
  imagem: { type: DataTypes.STRING(255) },

  publicado: { type: DataTypes.BOOLEAN, defaultValue: false },
  banner_principal: { type: DataTypes.BOOLEAN, defaultValue: false },

  criado_por: { type: DataTypes.INTEGER, allowNull: true },

  criado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  atualizado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'noticias',
  timestamps: false
});

module.exports = Noticia;
