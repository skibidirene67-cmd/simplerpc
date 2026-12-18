const discord = require("discord.js-selfbot-v13");

function reloadPresence(client) {
  const activity = new discord.RichPresence(client)
    .setApplicationId("1503556249922830398")
    .setType("PLAYING")
    .setName("Aimlabs")
    .setStartTimestamp(Date.now());

  client.user.setPresence({
    activities: [activity],
    status: "dnd",
  });
}

module.exports = reloadPresence;
