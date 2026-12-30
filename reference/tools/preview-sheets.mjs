// A partial capture leaves index.json untouched. Its rows can be short and
// their order is independent of the current gallery ranking.
export function previewSheets(models,keys,saved){
  if(!keys.size){
    const sheets=[]
    for(let i=0;i<models.length;i+=16)sheets.push(models.slice(i,i+16))
    return sheets
  }

  const byKey=new Map(models.map(item=>[item.key,item]))
  const pending=new Set(keys)
  const batches=saved.map(row=>{
    if(!row.some(key=>keys.has(key)))return null
    return row.map(key=>{
      const item=byKey.get(key)
      if(!item)throw Error('Stale preview key '+key+'. Run npm run capture:models without arguments.')
      pending.delete(key)
      return item
    })
  })
  for(const key of pending){
    if(!byKey.has(key))throw Error('Unknown model '+key)
    throw Error('No preview slot for '+key+'. Run npm run capture:models without arguments.')
  }
  return batches
}
