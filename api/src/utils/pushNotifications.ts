import * as admin from 'firebase-admin';

export function sendNotification(
  pushNotificationToken: string,
  title: string,
  body: string,
) {
  const notification_options = {
    priority: 'high',
    timeToLive: 60 * 60 * 24,
  };
  const message_notification = {
    notification: {
      title: title,
      body: body,
    },
  };
  admin
    .messaging()
    .sendToDevice(
      pushNotificationToken,
      message_notification,
      notification_options,
    )
    .then((res) =>
      console.log(`Notificação ${res.results[0].messageId} gerada`),
    )
    .catch(console.log);
}
