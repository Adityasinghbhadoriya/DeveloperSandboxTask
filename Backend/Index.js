require('dotenv').config(); 
const { WebClient } = require('@slack/web-api');
const token = process.env.SLACK_BOT_TOKEN;
const channelId = process.env.CHANNEL_ID;
const client = new WebClient(token);
const command = process.argv[2];

(async () => {
  try {
    await client.auth.test();
    console.log('Authenticated as mysandbox');

    if (command === 'send') {
      const res = await client.chat.postMessage({
        channel: channelId,
        text: 'Hello, this is a test message!'
      });
      console.log('Message sent with ts:', res.ts);
    }

    else if (command === 'schedule') {
      const postAt = Math.floor(Date.now() / 1000) + 60;
      await client.chat.scheduleMessage({
        channel: channelId,
        text: 'This is a scheduled message',
        post_at: postAt
      });
      console.log('Message scheduled!');
    }

    else if (command === 'retrieve') {
      const history = await client.conversations.history({
        channel: channelId,
        limit: 1
      });
      console.log('Latest message:', history.messages[0].text);
    }

    else if (command === 'edit') {
      const history = await client.conversations.history({
        channel: channelId,
        limit: 1
      });
      const tsToUpdate = history.messages[0].ts;
      await client.chat.update({
        channel: channelId,
        ts: tsToUpdate,
        text: 'Updated message content'
      });
      console.log('Message updated!');
    }

    else if (command === 'delete') {
      const history = await client.conversations.history({
        channel: channelId,
        limit: 1
      });
      const tsToDelete = history.messages[0].ts;
      await client.chat.delete({
        channel: channelId,
        ts: tsToDelete
      });
      console.log('Message deleted!');
    }

    else {
      console.log('Please provide a valid command: send, schedule, retrieve, edit, delete');
    }

  } catch (error) {
    console.error(error);
  }
})();
