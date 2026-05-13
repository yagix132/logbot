const { Client, GatewayIntentBits } = require('discord.js');
const { token, guildId } = require('./config');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildBans,
  ],
});

client.once('ready', async () => {
  console.log(`Giriş yapıldı: ${client.user.tag}`);

  try {
    const guild = await client.guilds.fetch(guildId);
    const channels = await guild.channels.fetch();

    channels.forEach(channel => {
      console.log(`Kanal alındı: ${channel.name}`);
    });

  } catch (error) {
    console.error('Sunucu veya kanallar alınırken hata oluştu:', error);
  }
});

// Load events
const eventsPath = path.join(__dirname, 'src', 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);

  try {
    const event = require(filePath);
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }
    console.log(`Event yüklendi: ${file}`);
  } catch (error) {
    console.error(`${file} eventi yüklenirken hata oluştu:`, error);
  }
}

const dashboardProcess = spawn('node', ['dashboard.js'], {
  stdio: 'inherit',
});

dashboardProcess.on('close', (code) => {
  console.log(`Dashboard işlemi ${code} koduyla kapandı`);
});

client.login(token);
