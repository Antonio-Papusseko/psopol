const { DataTypes } = require('sequelize');
const sequelize = require('../../db');

const Menu = sequelize.define('Menu', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titulo: { type: DataTypes.STRING(100), allowNull: false },
  url: { type: DataTypes.STRING(255) },
  icone: { type: DataTypes.STRING(50) },
  ordem: { type: DataTypes.INTEGER, defaultValue: 0 },
  pai_id: { type: DataTypes.INTEGER },
  publicado: { type: DataTypes.BOOLEAN, defaultValue: true },
  criado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  atualizado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'menus',
  timestamps: false
});

module.exports = Menu;
