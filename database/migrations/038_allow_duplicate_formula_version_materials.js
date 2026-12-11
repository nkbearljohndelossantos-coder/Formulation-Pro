/**
 * Migration 038: Safely drop uq_version_mat_phase on both MySQL and SQLite
 * so split/duplicate material additions in the same phase are persisted properly.
 * On MySQL, a non-unique index on (version_id) is created first so FK constraints
 * referencing version_id do not block DROP INDEX uq_version_mat_phase.
 */
export async function up(knex) {
  try {
    const clientName = (knex.client && knex.client.config && knex.client.config.client)
      ? String(knex.client.config.client).toLowerCase()
      : '';

    if (clientName.includes('mysql')) {
      const [indexes] = await knex.raw('SHOW INDEX FROM formula_version_materials');
      const indexNames = new Set((indexes || []).map((row) => row.Key_name));

      if (indexNames.has('uq_version_mat_phase')) {
        if (!indexNames.has('idx_fvm_version_id')) {
          await knex.raw('CREATE INDEX idx_fvm_version_id ON formula_version_materials (version_id)').catch(() => {});
        }
        await knex.raw('ALTER TABLE formula_version_materials DROP INDEX uq_version_mat_phase');
      }
    } else if (clientName.includes('sqlite')) {
      await knex.raw('DROP INDEX IF EXISTS uq_version_mat_phase');
    }
  } catch (err) {
    console.log('Migration 038 non-blocking note:', err.message);
  }
}

export async function down() {
  // No-op: intentionally allow split/duplicate material rows within a phase
}
