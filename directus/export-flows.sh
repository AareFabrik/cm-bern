#!/usr/bin/env bash
# Export all Directus flows + operations from the LOCAL database into directus/flows.json.
# Run after changing flows in the local admin, then commit flows.json.
# Each deploy applies the file to prod (see deploy/apply-flows.sql).
set -euo pipefail
cd "$(dirname "$0")"
DB_CONTAINER=${DB_CONTAINER:-cm-DB}
U=$(docker exec "$DB_CONTAINER" printenv POSTGRES_USER)
D=$(docker exec "$DB_CONTAINER" printenv POSTGRES_DB)
docker exec "$DB_CONTAINER" psql -U "$U" -d "$D" -At -c "
  select json_build_object(
    'flows',      coalesce((select json_agg(f order by f.name) from (select id,name,icon,color,description,status,trigger,accountability,options,operation from directus_flows) f), '[]'),
    'operations', coalesce((select json_agg(o order by o.flow, o.key) from (select id,name,key,type,position_x,position_y,options,resolve,reject,flow from directus_operations) o), '[]')
  )" | python3 -c 'import json,sys; print(json.dumps(json.load(sys.stdin), indent=2, ensure_ascii=False))' > flows.json
echo "Wrote $(pwd)/flows.json"
