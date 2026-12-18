const discord = require("discord.js-selfbot-v13");

function reloadPresence(client) {
  const activity = new discord.RichPresence(client)
    .setApplicationId("1503556249922830398")
    .setType("PLAYING")
    .setName("Aimlabs")
    .setStartTimestamp(global.startTime);

  client.user.setActivity(activity.toJSON());
  client.user.setStatus("dnd");
}

module.exports = reloadPresence;
