async function Jn(t, e, clientReqRev = "") {
  let i = await de(t, e),
    n = (e.role === 'supervisor'
      ? await t.DB.prepare("SELECT tbl, data FROM records WHERE tbl NOT GLOB '__imp:*'").all()
      : await t.DB.prepare("SELECT tbl, data FROM records WHERE (tbl!='feeBills' OR ?='advisor' OR (?='student' AND json_extract(data,'$.status') NOT IN ('draft','cancelled'))) AND (student_id IN (SELECT value FROM json_each(?))" + (ve(e) ? " OR tbl='templates'" : '') + (['advisor','supervisor'].includes(e.role) ? " OR tbl='boardTasks'" : '') + ") AND tbl NOT GLOB '__imp:*' ORDER BY rowid").bind(e.role,e.role,JSON.stringify([...i.visible])).all()).results,
    o = Object.fromEntries(we.map(a => [a, []])),
    r = {},
    lr = new Set();
  for (let a of n) {
    if (a.tbl === "documents") {
      let d = JSON.parse(a.data);
      r[d.id] = d;
    } else if (a.tbl === "refRequests" && !ve(e)) {
      let d = JSON.parse(a.data);
      if (d.recommenderId) lr.add(d.recommenderId);
    }
  }
  for (let a of n) {
    if (!o[a.tbl]) continue;
    let d = Be(i, a.tbl, JSON.parse(a.data), {
      docs: r,
      lockedRecs: lr
    });
    d && o[a.tbl].push(d);
  }
  const headRow = await t.DB.prepare("SELECT value FROM meta WHERE key = 'reqdb:head'").first(),
    rawHead = headRow?.value || "";
  let scopeRev = "";
  if (rawHead) {
    if (ve(e)) {
      scopeRev = "staff:" + fqFastRev(rawHead);
    } else {
      const appIds = [...new Set(o.applications.map(d => d.schoolId).filter(Boolean))].sort().join(",");
      scopeRev = "stu:" + e.id + ":" + fqFastRev(rawHead + "|" + appIds);
    }
  }
  if (scopeRev && clientReqRev === scopeRev) {
    return D({
      me: e,
      users: Nt(i, await Zt(t)),
      data: o,
      reqdb: null,
      reqdbUnchanged: !0,
      reqRev: scopeRev,
      features: {boardV12: fqBoardV12(t)},
      serverTime: j()
    });
  }
  let s = rawHead ? JSON.parse(rawHead) : null;
  if(s&&(s.format==='fantasme-reqdb'||s.taxonomy?.platforms))s=fqReqdbPublicHead({...s,taxonomy:{...s.taxonomy,platforms:fqValidatePlatforms(s.taxonomy?.platforms ?? undefined)}});
  else if(s)s=fqReqdbPublicHead(s);
  if (s && !ve(e)) {
    let a = new Set(o.applications.map(d => d.schoolId));
    s = {
      taxonomy: s.taxonomy,
      schools: s.schools.filter(d => a.has(d.id)).map(fqReqdbStudentSchool)
    };
  }
  return D({
    me: e,
    users: Nt(i, await Zt(t)),
    data: o,
    reqdb: s,
    reqRev: scopeRev,
    features: {boardV12: fqBoardV12(t)},
    serverTime: j()
  });
}
