const { Team, User, Comment, Attachment, Task } = require('../models/index');

exports.createTeam = async (req, res) => {
  try {
    const { name } = req.body;
    const team = await Team.create({ name });
    
    // Automatically add creator to the team
    const user = await User.findByPk(req.user.id);
    await team.addMember(user);
    
    return res.status(201).json(team);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.inviteToTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { email } = req.body;

    const team = await Team.findByPk(teamId);
    const user = await User.findOne({ where: { email } });

    if (!team || !user) return res.status(404).json({ message: 'Team or User not found' });

    await team.addMember(user);
    return res.status(200).json({ message: `Successfully added ${user.name} to team.` });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { text } = req.body;

    const comment = await Comment.create({
      text,
      TaskId: taskId,
      UserId: req.user.id
    });
    return res.status(201).json(comment);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.addAttachment = async (req, res) => {
  try {
    const { taskId } = req.params;
    // Assuming file details come through metadata or a standard multipart processor
    const { fileUrl, fileName } = req.body; 

    const attachment = await Attachment.create({
      fileUrl,
      fileName,
      TaskId: taskId
    });
    return res.status(201).json(attachment);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};