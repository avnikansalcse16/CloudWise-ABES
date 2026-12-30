module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const w = req.body || {};
  const n = v => Number(v);
  if (![w.users,w.storage,w.data,w.rps,w.peak].every(v => Number.isFinite(n(v)) && n(v) >= 0) || n(w.users)<1 || n(w.rps)<1 || n(w.peak)<1) return res.status(400).json({error:'Invalid workload values'});
  const avg = Math.max(1, Math.ceil(n(w.rps)/(400*.7)));
  const storage = n(w.storage)*2, transfer=n(w.data)*5;
  const compute={on_demand_iaas:avg*16*720,reserved_iaas:avg*16*720*.6,paas:Math.ceil(n(w.rps)/(150*.7))*6*720,saas:n(w.users)*150,on_premise:240000/36+3000};
  const breakdown=Object.fromEntries(Object.entries(compute).map(([k,v])=>[k,{compute_or_server_cost:Math.round(v),storage_cost:storage,transfer_cost:transfer,total:Math.round(v+storage+transfer)}]));
  res.status(200).json({service_model:w.os==='yes'?'IaaS':n(w.users)>=500?'PaaS':'SaaS',deployment_model:w.campus==='yes'?(n(w.peak)>300?'Hybrid':'Private'):'Public',parameters:{target_utilisation:0.7,minimum_instances:1,scale_up_delay_hours:1},cost_breakdown:breakdown});
};
