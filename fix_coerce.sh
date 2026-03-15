#!/bin/bash

find src/components -type f -name "*.tsx" | while read -r file; do
  sed -i "s/z.coerce.number()/z.number()/g" "$file"
  sed -i "s/{...register('sort_order')}/{...register('sort_order', { valueAsNumber: true })}/g" "$file"
  sed -i "s/{...register('porcentaje')}/{...register('porcentaje', { valueAsNumber: true })}/g" "$file"
done
echo "done"
