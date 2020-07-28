const AuditLog = require('../models/AuditLog');
const writeAudit = (req, action, entity, entityId, before, after) =>
  AuditLog.create({ actor: req.user?._id, action, entity, entityId, before, after, ip: req.ip });
module.exports = { writeAudit };
