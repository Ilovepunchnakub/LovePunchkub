export const badgeChecker = ({ failures, completeAll, fastPass, perfectRun, streak }) => ({
  bugHunter: failures >= 10,
  cMaster: completeAll,
  speedCoder: fastPass,
  perfectRun,
  onFire: streak >= 7,
});
