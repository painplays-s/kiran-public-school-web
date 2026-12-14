/**
 * Server-side resource definitions used by the generic admin CRUD engine.
 * Each entry maps an API resource to a database table plus validation and
 * listing metadata. `columns` are the writable columns.
 */

const ordered = (extra = {}) => ({
  orderable: true,
  defaultOrder: 'display_order ASC, id ASC',
  ...extra,
});

export const resources = {
  seo_pages: {
    table: 'seo_pages',
    columns: ['route', 'title', 'description', 'keywords', 'og_type', 'robots'],
    required: ['route', 'title'],
    searchColumns: ['route', 'title', 'description'],
    sortable: ['route', 'title', 'updated_at'],
    defaultOrder: 'route ASC',
  },

  campus_pillars: ordered({
    table: 'campus_pillars',
    columns: ['icon', 'title', 'description', 'display_order', 'is_active'],
    required: ['title'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['title', 'description'],
    sortable: ['title', 'display_order', 'is_active', 'updated_at'],
    filters: { is_active: { type: 'boolean' } },
  }),

  home_stats: ordered({
    table: 'home_stats',
    columns: ['value', 'label', 'display_order', 'is_active'],
    required: ['value', 'label'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['value', 'label'],
    sortable: ['value', 'label', 'display_order', 'is_active'],
    filters: { is_active: { type: 'boolean' } },
  }),

  notice_categories: ordered({
    table: 'notice_categories',
    columns: ['name', 'slug', 'display_order', 'is_active'],
    required: ['name', 'slug'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['name', 'slug'],
    sortable: ['name', 'slug', 'display_order', 'is_active'],
    filters: { is_active: { type: 'boolean' } },
  }),

  notices: {
    table: 'notices',
    columns: [
      'notice_code', 'title', 'category', 'notice_date', 'is_new', 'is_pinned',
      'summary', 'body', 'attachment_url', 'display_order', 'is_active',
    ],
    required: ['notice_code', 'title'],
    booleans: ['is_new', 'is_pinned', 'is_active'],
    numbers: ['display_order'],
    searchColumns: ['notice_code', 'title', 'category', 'summary'],
    sortable: ['notice_code', 'title', 'category', 'notice_date', 'is_new', 'is_pinned', 'is_active', 'updated_at'],
    defaultOrder: 'is_pinned DESC, notice_date DESC, id DESC',
    filters: {
      category: { type: 'text' },
      is_new: { type: 'boolean' },
      is_pinned: { type: 'boolean' },
      is_active: { type: 'boolean' },
    },
  },

  gallery_categories: ordered({
    table: 'gallery_categories',
    columns: ['name', 'slug', 'display_order', 'is_active'],
    required: ['name', 'slug'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['name', 'slug'],
    sortable: ['name', 'slug', 'display_order', 'is_active'],
    filters: { is_active: { type: 'boolean' } },
  }),

  gallery_items: ordered({
    table: 'gallery_items',
    columns: ['title', 'category', 'caption', 'image_url', 'tag', 'display_order', 'is_active'],
    required: ['title'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['title', 'category', 'caption', 'tag'],
    sortable: ['title', 'category', 'tag', 'display_order', 'is_active'],
    filters: { category: { type: 'text' }, is_active: { type: 'boolean' } },
  }),

  faculty_members: ordered({
    table: 'faculty_members',
    columns: ['name', 'designation', 'department', 'image_url', 'note', 'display_order', 'is_active'],
    required: ['name'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['name', 'designation', 'department', 'note'],
    sortable: ['name', 'designation', 'department', 'display_order', 'is_active'],
    filters: { department: { type: 'text' }, is_active: { type: 'boolean' } },
  }),

  hslc_toppers: ordered({
    table: 'hslc_toppers',
    columns: ['rank_no', 'name', 'class_name', 'percentage', 'year', 'image_url', 'display_order', 'is_active'],
    required: ['name'],
    booleans: ['is_active'],
    numbers: ['rank_no', 'display_order'],
    searchColumns: ['name', 'class_name', 'year'],
    sortable: ['name', 'class_name', 'percentage', 'year', 'rank_no', 'display_order', 'is_active'],
    filters: { year: { type: 'text' }, is_active: { type: 'boolean' } },
  }),

  admission_steps: ordered({
    table: 'admission_steps',
    columns: ['step_no', 'title', 'description', 'display_order', 'is_active'],
    required: ['title'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['step_no', 'title', 'description'],
    sortable: ['step_no', 'title', 'display_order', 'is_active'],
    filters: { is_active: { type: 'boolean' } },
  }),

  fee_structure: ordered({
    table: 'fee_structure',
    columns: ['grade', 'registration', 'admission_fee', 'quarterly_tuition', 'annual_charges', 'display_order', 'is_active'],
    required: ['grade'],
    booleans: ['is_active'],
    numbers: ['display_order'],
    searchColumns: ['grade'],
    sortable: ['grade', 'display_order', 'is_active'],
    filters: { is_active: { type: 'boolean' } },
  }),

  admission_enquiries: {
    table: 'admission_enquiries',
    columns: ['status'],
    required: [],
    searchColumns: ['student_name', 'father_name', 'mother_name', 'email', 'contact_no', 'admission_class'],
    sortable: ['student_name', 'admission_class', 'status', 'created_at'],
    defaultOrder: 'created_at DESC',
    filters: {
      status: { type: 'text' },
      admission_class: { type: 'text' },
    },
    allowCreate: false,
  },
};

export default resources;
