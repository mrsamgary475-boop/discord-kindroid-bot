const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ]
});

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  
  try {
    const response = await fetch("https://kindroid.app/api/v2/share/T0zeeKVI83b/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message.content })
    });
    
    const data = await response.json();
    if (data.reply) {
      message.reply(data.reply);
    } else {
      message.reply("Kindroid returned no reply.");
    }
  } catch (err) {
    console.error(err);
    message.reply("Error contacting Kindroid.");
  }
});

client.login(process.env.TOKEN);
