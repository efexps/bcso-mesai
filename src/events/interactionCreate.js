const User = require("../models/User");
const { format } = require("../utils/time");
const isAuthorized = require("../utils/isAuthorized");

module.exports = async (interaction) => {

  if (interaction.isButton()) {
    let user = await User.findOne({ userId: interaction.user.id });
    if (!user) user = await User.create({ userId: interaction.user.id });

    const now = Date.now();

    switch (interaction.customId) {

      case "start":
        if (user.sessionStart)
          return interaction.reply({ content: "Zaten mesaidesin.", ephemeral: true });
        user.sessionStart = now;
        await user.save();
        return interaction.reply({ content: "Mesai başladı.", ephemeral: true });

      case "end":
        if (!user.sessionStart)
          return interaction.reply({ content: "Aktif mesai yok.", ephemeral: true });
        const worked = Math.floor((now - user.sessionStart) / 1000);
        const net = worked - user.accumulatedBreak;
        user.totalWork += net;
        user.weeklyWork += net;
        user.sessionStart = null;
        user.accumulatedBreak = 0;
        await user.save();
        return interaction.reply({ content: `Bu oturum: ${format(net)}`, ephemeral: true });

      case "break_start":
        if (!user.sessionStart || user.breakStart)
          return interaction.reply({ content: "Mola başlatılamadı.", ephemeral: true });
        user.breakStart = now;
        await user.save();
        return interaction.reply({ content: "Mola başladı.", ephemeral: true });

      case "break_end":
        if (!user.breakStart)
          return interaction.reply({ content: "Aktif mola yok.", ephemeral: true });
        const breakTime = Math.floor((now - user.breakStart) / 1000);
        user.accumulatedBreak += breakTime;
        user.breakStart = null;
        await user.save();
        return interaction.reply({ content: "Mola bitti.", ephemeral: true });

      case "total":
        return interaction.reply({
          content: `Toplam: ${format(user.totalWork)}\nHaftalık: ${format(user.weeklyWork)}`,
          ephemeral: true
        });
    }
  }

  if (interaction.isChatInputCommand()) {
    if (!(await isAuthorized(interaction.user.id)))
      return interaction.reply({ content: "Yetkin yok.", ephemeral: true });

    const command = interaction.client.commands.get(interaction.commandName);
    if (command) command.execute(interaction);
  }
};