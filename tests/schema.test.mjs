import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

// Minimal stand-ins for what Supabase provides.
const stubs = `
create role anon; create role authenticated; create role service_role bypassrls;
create schema auth; create schema storage;
create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}');
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true),'')::uuid $$;
grant usage on schema auth, public to anon, authenticated, service_role;
create table storage.buckets (id text primary key, name text, public boolean);
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;`;
const A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b";

test("schema applies and row-level security isolates organisations", async () => {
  const db = new PGlite();
  await db.exec(stubs);
  await db.exec(readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8"));
  await db.exec(readFileSync(new URL("../supabase/002_plans.sql", import.meta.url), "utf8"));
  await db.exec(`insert into auth.users values ('${A}','a@x.test','{"company":"A Co"}'), ('${B}','b@x.test','{}')`);
  const orgA = (await db.query(`select org_id from public.profiles where id='${A}'`)).rows[0].org_id;
  await db.exec(`insert into public.deals(org_id, owner_id, name) values ('${orgA}','${A}','secret')`);
  await db.exec(`insert into public.leads(kind,name,email) values ('demo','n','e@x.test')`);

  const as = async (uid) => db.exec(`reset role; set test.uid='${uid}'; set role authenticated`);
  const count = async (t) => (await db.query(`select id from public.${t}`)).rows.length;

  await as(A);
  assert.equal(await count("deals"), 1);
  assert.equal(await count("profiles"), 1);
  assert.equal(await count("leads"), 0);
  await as(B);
  assert.equal(await count("deals"), 0);
  assert.equal(await count("profiles"), 1);
  await assert.rejects(db.query("select join_code from public.organizations"), /permission denied/);
  await assert.rejects(db.query(`insert into public.deals(org_id, owner_id, name) values ('${orgA}','${B}','x')`), /row-level security/);
  assert.equal((await db.query(`update public.organizations set plan='perform' returning id`).catch(() => ({ rows: [] }))).rows.length, 0);
  assert.equal((await db.query(`update public.profiles set role='owner', org_id='${orgA}' returning id`)).rows.length, 0);
  await assert.rejects(db.query(`select public.consume('${orgA}','scout',5)`), /permission denied/);

  await db.exec("reset role");
  const use = async () => (await db.query(`select public.consume('${orgA}','roleplays',2) ok`)).rows[0].ok;
  assert.deepEqual([await use(), await use(), await use()], [true, true, false]);
});
