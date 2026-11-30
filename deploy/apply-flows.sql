-- Replace all Directus flows/operations with the contents of flows.json.
-- Usage: psql -v ON_ERROR_STOP=1 -v flows="$(cat flows.json)" -f apply-flows.sql
-- flows.json is the source of truth: flows created only in the prod admin are removed.
begin;

create temp table f on commit drop as
  select * from json_populate_recordset(null::directus_flows, (:'flows')::json -> 'flows');
create temp table o on commit drop as
  select * from json_populate_recordset(null::directus_operations, (:'flows')::json -> 'operations');

-- Operations are removed through ON DELETE CASCADE.
delete from directus_flows;

insert into directus_flows (id,name,icon,color,description,status,trigger,accountability,options,operation)
  select id,name,icon,color,description,status,trigger,accountability,options,operation from f;

-- resolve/reject point at other operations, so link them after all rows exist.
insert into directus_operations (id,name,key,type,position_x,position_y,options,flow)
  select id,name,key,type,position_x,position_y,options,flow from o;
update directus_operations d set resolve = o.resolve, reject = o.reject from o where d.id = o.id;

select (select count(*) from directus_flows) as flows, (select count(*) from directus_operations) as operations;
commit;
