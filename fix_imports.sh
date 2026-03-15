#!/bin/bash

# Find all TS/TSX files
find src -type f -name "*.ts" -o -name "*.tsx" | while read -r file; do
  # Fix layouts
  sed -i 's|@/components/layout/|@/components/components - globales/components/|g' "$file"
  
  # Fix global UI libs
  sed -i 's|@/components/ui/DataTable|@/components/components - globales/lib - UI personalizada/DataTable|g' "$file"
  sed -i 's|@/components/ui/EmptyState|@/components/components - globales/lib - UI personalizada/EmptyState|g' "$file"
  sed -i 's|@/components/ui/FormModal|@/components/components - globales/lib - UI personalizada/FormModal|g' "$file"
  sed -i 's|@/components/ui/ImagePreview|@/components/components - globales/lib - UI personalizada/ImagePreview|g' "$file"
  sed -i 's|@/components/ui/LogoutConfirmDialog|@/components/components - globales/lib - UI personalizada/LogoutConfirmDialog|g' "$file"
  sed -i 's|@/components/ui/Pagination|@/components/components - globales/lib - UI personalizada/Pagination|g' "$file"
  sed -i 's|@/components/ui/ProfileDrawer|@/components/components - globales/lib - UI personalizada/ProfileDrawer|g' "$file"
  sed -i 's|@/components/ui/SearchBar|@/components/components - globales/lib - UI personalizada/SearchBar|g' "$file"
  sed -i 's|@/components/ui/SortableList|@/components/components - globales/lib - UI personalizada/SortableList|g' "$file"
  sed -i 's|@/components/ui/StatCard|@/components/components - globales/lib - UI personalizada/StatCard|g' "$file"
  sed -i 's|@/components/ui/TagInput|@/components/components - globales/lib - UI personalizada/TagInput|g' "$file"
  
  # Fix hooks
  sed -i 's|@/hooks/useAdminAuth|@/components/components - globales/hooks/useAdminAuth|g' "$file"
  sed -i 's|@/hooks/useAdminCRUD|@/components/components - globales/hooks/useAdminCRUD|g' "$file"
  sed -i 's|@/hooks/useSortable|@/components/components - globales/hooks/useSortable|g' "$file"
  
  # Fix forms
  sed -i 's|@/components/forms/FormBlog|@/components/components - admin/cps - blog/cps/FormBlog|g' "$file"
  sed -i 's|@/components/forms/FormPregunta|@/components/components - admin/cps - faq/cps/FormPregunta|g' "$file"
  sed -i 's|@/components/forms/FormServicio|@/components/components - admin/cps - servicios/cps/FormServicio|g' "$file"
  sed -i 's|@/components/forms/FormSeccionServicio|@/components/components - admin/cps - servicios/cps/FormSeccionServicio|g' "$file"
  sed -i 's|@/components/forms/FormTecnologia|@/components/components - admin/cps - tecnologias/cps/FormTecnologia|g' "$file"
  sed -i 's|@/components/forms/FormFormacion|@/components/components - admin/cps - formacion/cps/FormFormacion|g' "$file"
  sed -i 's|@/components/forms/FormCertificado|@/components/components - admin/cps - formacion/cps/FormCertificado|g' "$file"
  sed -i 's|@/components/forms/FormExperiencia|@/components/components - admin/cps - experiencia/cps/FormExperiencia|g' "$file"
  sed -i 's|@/components/forms/FormIdioma|@/components/components - admin/cps - idiomas/cps/FormIdioma|g' "$file"
  sed -i 's|@/components/forms/FormStat|@/components/components - admin/cps - estadisticas/cps/FormStat|g' "$file"
  sed -i 's|@/components/forms/FormProyecto|@/components/components - admin/cps - proyectos-web/cps/FormProyecto|g' "$file"
  sed -i 's|@/components/forms/FormField|@/components/components - globales/lib - UI personalizada/FormField|g' "$file"

done
echo "done"
