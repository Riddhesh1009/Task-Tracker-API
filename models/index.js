const User = require('./User');
const Team = require('./Team');
const Task = require('./Task');
const Comment = require('./Comment');
const Attachment = require('./Attachment');

// Team Membership (Many-to-Many via Join Table)
User.belongsToMany(Team, { through: 'TeamMembers', as: 'Teams' });
Team.belongsToMany(User, { through: 'TeamMembers', as: 'Members' });

// Team & Tasks (One-to-Many)
Team.hasMany(Task, { onDelete: 'CASCADE' });
Task.belongsTo(Team);

// Task Assignments (One-to-Many User to Tasks)
User.hasMany(Task, { foreignKey: 'assignedToId', as: 'AssignedTasks' });
Task.belongsTo(User, { as: 'Assignee', foreignKey: 'assignedToId' });

// Task & Comments (One-to-Many)
Task.hasMany(Comment, { onDelete: 'CASCADE' });
Comment.belongsTo(Task);
User.hasMany(Comment);
Comment.belongsTo(User); // Track who wrote the comment

// Task & Attachments (One-to-Many)
Task.hasMany(Attachment, { onDelete: 'CASCADE' });
Attachment.belongsTo(Task);

module.exports = { User, Team, Task, Comment, Attachment };