#!/bin/bash

# Find all TS/TSX files
find src -type f -name "*.ts" -o -name "*.tsx" | while read -r file; do
  # Fix FormField
  sed -i "s|import { FormField } from './FormField'|import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'|g" "$file"
  
  # Fix relative ui components from forms
  sed -i "s|from '../ui/|from '@/components/ui/|g" "$file"
  sed -i "s|from '../../ui/|from '@/components/ui/|g" "$file"
  
  # Fix relative hooks
  sed -i "s|from '../../hooks/|from '@/components/components - globales/hooks/|g" "$file"
  sed -i "s|from '../../../hooks/|from '@/components/components - globales/hooks/|g" "$file"

  # Fix types
  sed -i "s|from '../../types'|from '@/types'|g" "$file"
  sed -i "s|from '../../../types'|from '@/types'|g" "$file"

done
echo "done"
