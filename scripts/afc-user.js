db.getSiblingDB('afc-evaluation').createUser({
  user: 'afc',
  pwd: process.env.OVH_AFC_MONGO_PASSWORD,
  roles: [{role: 'readWrite', db: 'afc-evaluation'}]
});
