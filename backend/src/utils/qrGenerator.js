const { v4: uuidv4 } = require('uuid');

let currentUuid = uuidv4();
setInterval(() => {
    currentUuid = uuidv4();
  // optional: console.log('New UUID:', currentUuid);
}, 60_000);

module.exports = { getCurrentUuid: () => currentUuid };
