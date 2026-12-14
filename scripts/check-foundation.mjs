import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
const root = fileURLToPath(new URL('..', import.meta.url));
const read = p => readFileSync(resolve(root,p),'utf8').replace(/\r\n/g,'\n');
const has = p => existsSync(resolve(root,p));
const assert = (v,m) => { if(!v) throw new Error(m); };
const required = ['README.md','AGENTS.md','CLAUDE.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','SECURITY.md','LICENSE.proposed','Cargo.toml','rust-toolchain.toml','pnpm-workspace.yaml','docs/constitution.md','docs/architecture.md','docs/product-scope.md','docs/api-contract.md','docs/conformance.md','docs/performance.md','docs/brand.md','docs/governance.md','docs/adr/README.md','docs/release-matrix.json','docs/platform-support.md','docs/documentation.md','docs/release-policy.md','docs/agent-workflow.md','docs/cli.md','docs/engineering/setup.md','docs/engineering/quality.md','docs/engineering/agent-catalog.md','docs/engineering/first-session.md','specs/001-foundation/spec.md','specs/001-foundation/plan.md','specs/001-foundation/tasks.md','specs/001-foundation/checklists/approval.md','crates/core/src/lib.rs','crates/wasm/src/lib.rs','packages/web/src/index.ts','brand/logos/approved-dark.svg','brand/logos/lockup-dark.svg','brand/logos/lockup-light.svg','brand/tokens/brand.tokens.json','site/astro.config.mjs','site/src/content.config.ts','.claude/settings.json'];
for(const p of required) assert(has(p),`Missing ${p}`);
for(const p of ['package.json','packages/web/package.json']){
 const m=JSON.parse(read(p)); assert(m.private===true,`Private required: ${p}`); assert(!Object.keys(m.dependencies??{}).length,`Unexpected runtime dependencies: ${p}`);
}
const m=JSON.parse(read('docs/release-matrix.json'));
assert(m.release==='1.0.0'&&m.status==='proposed-not-tested','Unexpected release status');
const featureIds=Array.from({length:13},(_,i)=>`F${String(i+1).padStart(2,'0')}`);
const targetIds=['rust','c-abi','web','react','vue','svelte','angular','react-native','flutter','kotlin','swift'];
assert(m.features.length===13 && featureIds.every(id=>m.features.some(x=>x.id===id&&x.status==='pending'&&x.test_family&&x.evidence_required)), 'Feature matrix incomplete');
assert(m.platforms.length===11 && targetIds.every(id=>m.platforms.some(x=>x.id===id)), 'Target matrix incomplete');
for(const t of m.platforms){ assert(t.status==='pending',`Unexpected evidence status: ${t.id}`); assert(has(`docs/manual/adapters/${t.id}.md`),`Missing guide: ${t.id}`); assert(has(`examples/${t.id}/README.md`),`Missing example scaffold: ${t.id}`); }
const skills=readdirSync(resolve(root,'.claude/skills'),{withFileTypes:true}).filter(x=>x.isDirectory()&&!x.name.startsWith('speckit-')).map(x=>x.name);
assert(skills.length>=21,'Missing project skills');
for(const s of skills){const raw=read(`.claude/skills/${s}/SKILL.md`); assert(raw.startsWith(`---\nname: ${s}\n`)&&/^description: .+/m.test(raw),`Invalid skill: ${s}`);}
const agents=readdirSync(resolve(root,'.claude/agents')).filter(x=>x.endsWith('.md'));
assert(agents.length>=18,'Missing agents');
for(const a of agents){const raw=read(`.claude/agents/${a}`); assert(raw.startsWith(`---\nname: ${a.slice(0,-3)}\n`)&&/^description: .+/m.test(raw),`Invalid agent: ${a}`); for(const match of raw.split('---')[1].matchAll(/^  - ([a-z-]+)$/gm)) assert(skills.includes(match[1]),`Unknown skill ${match[1]} in ${a}`);}
const expectedModels=JSON.parse(read('docs/engineering/agent-models.json'));
assert(Object.keys(expectedModels).length===20,'Model routing matrix incomplete');
for(const [name,model] of Object.entries(expectedModels)){
 assert(['opus','sonnet','haiku'].includes(model),`Invalid model: ${name}`);
 const raw=read(`.claude/agents/${name}.md`).split('---')[1];
 assert(raw.split('\n').filter(line=>line.startsWith('model: ')).length===1&&raw.split('\n').includes(`model: ${model}`),`Agent model mismatch: ${name}`);
 if(model==='haiku') assert(raw.split('\n').includes('tools: Read, Grep, Glob'),`Haiku scout tools must be read-only: ${name}`);
}
console.log('Model routing verified: 4 Opus, 14 Sonnet, 2 Haiku definitions (runtime selection not tested).');
const settings=JSON.parse(read('.claude/settings.json')); assert(!settings.permissions?.allow?.length,'Unexpected pre-approved permissions');
assert(!has('.github/workflows'),'GitHub Actions not approved for initial foundation');
const sync=spawnSync(process.execPath,['scripts/sync-docs.mjs','--check'],{cwd:root,stdio:'inherit'}); assert(sync.status===0,'Documentation parity failed');
if(process.argv.includes('--with-speckit')){
 assert(has('.specify/memory/constitution.md'),'Official Spec Kit constitution missing');
 assert(read('.specify/memory/constitution.md')===read('docs/constitution.md'),'Constitution mirror differs');
 for(const name of ['constitution','specify','clarify','plan','checklist','tasks','analyze','implement','converge']) assert(has(`.claude/skills/speckit-${name}/SKILL.md`),`Missing upstream skill: speckit-${name}`);
 console.log('Spec Kit file presence and constitution parity verified; CLI execution and discovery not tested by this gate.');
} else console.log('Spec Kit integration check not requested; run --with-speckit after official init.');
console.log(`Foundation verified: ${required.length} required paths, ${m.features.length} proposed features, ${m.platforms.length} proposed targets, ${skills.length} project skills, ${agents.length} agents. No engine behavior tested.`);
