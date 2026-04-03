let mongooe = require('mongoose');

let userSchema = new mongooe.Schema({
    username: String,
    password: String
});
let user = mongooe.model('user', userSchema);

module.exports = user;
