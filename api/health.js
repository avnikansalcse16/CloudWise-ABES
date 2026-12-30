module.exports = (req, res) => {
  res.status(200).json({ status: 'ok', app: 'CloudWise', roll_no: '2500320100358', problem: 2, commit: process.env.VERCEL_GIT_COMMIT_SHA || 'set-after-deployment' });
};
