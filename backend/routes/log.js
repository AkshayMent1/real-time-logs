const express = require('express');
const router = express.Router();
const Log = require('../models/log');

router.get('/', async (req,res)=>{
  try{
    const { level, service, q, start, end, limit=50, skip=0 } = req.query;
    const filter = {};
    if(level) filter.level = level;
    if(service) filter.service = service;
    if(q) filter.message = { $regex: q, $options: 'i' };
    if(start || end){
      filter.timestamp = {};
      if(start) filter.timestamp.$gte = new Date(start);
      if(end) filter.timestamp.$lte = new Date(end);
    }
    const logs = await Log.find(filter).sort({ timestamp: -1 }).skip(parseInt(skip)).limit(parseInt(limit));
    res.json({ data: logs });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

router.get('/stats', async (req,res)=>{
  try{
    const windowSec = parseInt(req.query.window) || parseInt(process.env.STATS_WINDOW_SECONDS) || 60;
    const since = new Date(Date.now() - windowSec*1000);

    const agg = await Log.aggregate([
      { $match: { timestamp: { $gte: since } } },
      { $group: { _id: '$level', count: { $sum: 1 } } }
    ]);
    const counts = { INFO:0, WARN:0, ERROR:0 };
    let total = 0;
    agg.forEach(r=>{
      counts[r._id] = r.count;
      total += r.count;
    });
    // overall totals
    const totalAll = await Log.countDocuments();
    const errorRate = totalAll === 0 ? 0 : ( (counts.ERROR / totalAll) * 100 );

    res.json({ windowSec, counts, recentTotal: total, totalAll, errorRate: Number(errorRate.toFixed(2)) });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

module.exports = router;
