const users = [];

// find
const findUserByEmail = (email) => {
    return users.find(user => user.email === email);
};

// create
const createUser = (user) => {
    users.push(user);
    return user;
};

module.exports = {
    users,
    findUserByEmail,
    createUser
};
