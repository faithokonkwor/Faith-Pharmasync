const Notification = require('../models/Notification');
const { emitToAdmins } = require('../sockets/socket');

const createNotification = async (data) => {
  const notification = await Notification.create(data);
  emitToAdmins('notification:new', notification);
  return notification;
};
module.exports = { createNotification };
