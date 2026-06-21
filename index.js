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
    // Try primary endpoint first
    let response = await fetch("https://kindroid.app/api/v2/share/SKADO/message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
        "User-Agent": "Mozilla/5.0"
      },
      body: JSON.stringify({ message: message.content })
    });
    
    console.log("Kindroid status:", response.status);
    
    // If primary fails, try fallback endpoint
    if (!response.ok) {
      response = await fetch("https://kindroid.app/api/v2/share/T0zeeKVI83b/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "accept": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({ message: message.content })
      });
      
      console.log("Kindroid status:", response.status);
      const text = await response.text();
      console.log("Kindroid raw response:", text);
    }
    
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

