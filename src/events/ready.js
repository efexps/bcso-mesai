const config = require("../config");
const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = async (client) => {
  console.log(`${client.user.tag} aktif.`);
  const guild = await client.guilds.fetch(process.env.GUILD_ID);
  const channel = guild.channels.cache.find(c => c.name === config.panelChannelName);
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setTitle("🚔 BCSO Mesai Kontrol Paneli")
    .setDescription("Mesai ve mola işlemlerinizi aşağıdaki butonlardan yönetin.")
    .setColor(config.embedColor)
    .setTimestamp();

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("start").setLabel("Mesai Giriş").setStyle(ButtonStyle.Success),
    new ButtonBuilder().setCustomId("end").setLabel("Mesai Çıkış").setStyle(ButtonStyle.Danger),
    new ButtonBuilder().setCustomId("break_start").setLabel("Mola Başlangıcı").setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId("break_end").setLabel("Mola Bitişi").setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId("total").setLabel("Toplam Mesai").setStyle(ButtonStyle.Secondary)
  );

  await channel.bulkDelete(10).catch(() => {});
  await channel.send({ embeds: [embed], components: [row] });
};