const DataStore = (() => {
  let db = null;
  let recs = null;

  async function load() {
    const [dbRes, recsRes] = await Promise.all([
      fetch('public/data/db.json').then(r => r.json()),
      fetch('public/data/recommendations.json').then(r => r.json()),
    ]);
    db = dbRes;
    recs = recsRes;
  }

  // Returns the first data center's record
  function getDC(name) {
    const dcName = name || db.dataCenters[0].name;
    return db.dataCenters.find(d => d.name === dcName) || db.dataCenters[0];
  }

  function getRecommendations(dcName) {
    const key = dcName || db.dataCenters[0].name;
    return (recs[key] && recs[key].recommendations) || [];
  }

  function getPeriodStats(dcName, period) {
    const dc = getDC(dcName);
    return dc.performanceMetrics[period] || null;
  }

  return { load, getDC, getRecommendations, getPeriodStats };
})();
