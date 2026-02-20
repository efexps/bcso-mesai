require("dotenv").config();
const fs = require("fs");
const mongoose = require("mongoose");
const { Client, GatewayIntentBits, Collection } = require("discord.js");
const weeklyReset = require("./src/utils/weeklyReset");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();

const commandFolders = fs.readdirSync("./src/commands");
for (const folder of commandFolders) {
  const commandFiles = fs.readdirSync(`./src/commands/${folder}`);
  for (const file of commandFiles) {
    const command = require(`./src/commands/${folder}/${file}`);
    client.commands.set(command.data.name, command);
  }
}

client.once("ready", () => require("./src/events/ready")(client));
client.on("interactionCreate", require("./src/events/interactionCreate"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB bağlı"))
  .catch(err => console.error(err));

weeklyReset();
client.login(process.env.TOKEN);