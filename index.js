require('dotenv').config();

const {
Client,
GatewayIntentBits,
REST,
Routes,
SlashCommandBuilder,
EmbedBuilder
} = require('discord.js');

const client = new Client({
intents: [GatewayIntentBits.Guilds]
});

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;

if (!token || !clientId) {
console.error('Missing Discord bot configuration!');
process.exit(1);
}

const commands = [
new SlashCommandBuilder()
.setName('ping')
.setDescription('Check Lost Hours bot status')
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(token);

async function startBot() {
console.log('Registering Lost Hours commands...');

await rest.put(
Routes.applicationCommands(clientId),
{ body: commands }
);

console.log('Commands registered successfully!');

await client.login(token);
}

client.once('ready', () => {
console.log("Logged in as ${client.user.tag}");

client.user.setActivity('The Lost Hours', {
type: 3
});
});

client.on('interactionCreate', async interaction => {
if (!interaction.isChatInputCommand()) return;

if (interaction.commandName === 'ping') {
const embed = new EmbedBuilder()
.setColor('#5865F2')
.setTitle('🌙 Lost Hours')
.setDescription('The clock is ticking. I am online!')
.addFields({
name: 'Latency',
value: "${client.ws.ping}ms"
})
.setFooter({
text: 'Lost Hours • Official Bot'
})
.setTimestamp();

await interaction.reply({ embeds: [embed] });

}
});

startBot().catch(console.error);
