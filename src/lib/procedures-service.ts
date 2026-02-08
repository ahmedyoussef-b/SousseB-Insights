
import startupProcedures from '@/master-data/procedures/startup.json';
import shutdownProcedures from '@/master-data/procedures/shutdown.json';
import emergencyProcedures from '@/master-data/procedures/emergency.json';
import allOtherProcedures from '@/master-data/procedures/procedures.json';
import type { Procedure } from '@/types/db';

const procedureMap = new Map<string, Procedure>();

// Load all procedures, giving precedence to the more specific files if IDs overlap.
(allOtherProcedures as unknown as Procedure[]).forEach(proc => procedureMap.set(proc.id, proc));
(startupProcedures as unknown as Procedure[]).forEach(proc => procedureMap.set(proc.id, proc));
(shutdownProcedures as unknown as Procedure[]).forEach(proc => procedureMap.set(proc.id, proc));
(emergencyProcedures as unknown as Procedure[]).forEach(proc => procedureMap.set(proc.id, proc));

const allProcedures = Array.from(procedureMap.values());

/**
 * Returns all available procedures, combined and deduplicated from all data sources.
 */
export function getProcedures(): Procedure[] {
  return allProcedures;
}

/**
 * Finds and returns a single procedure by its unique ID.
 * @param id The ID of the procedure to find.
 */
export function getProcedureById(id: string): Procedure | undefined {
  return procedureMap.get(id);
}
