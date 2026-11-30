/** Autoriza apenas a consulta atual e invalida respostas de uma consulta
 * descartada/revogada. Não contém dados de cliente e não persiste nada.
 */
export function createServiceOrderLookupGuard() {
  let consent = false;
  let epoch = 0;
  let manualPending = false;

  function invalidate() {
    epoch++;
    manualPending = false;
  }

  function setConsent(granted: boolean) {
    consent = granted;
    if (!granted) invalidate();
  }

  function canBegin(silent: boolean) {
    return consent && !(silent && manualPending);
  }

  function begin(silent: boolean) {
    if (!canBegin(silent)) return null;
    if (!silent) manualPending = true;
    return ++epoch;
  }

  function isCurrent(ticket: number) {
    return consent && ticket === epoch;
  }

  function finish(ticket: number) {
    if (!isCurrent(ticket)) return false;
    manualPending = false;
    return true;
  }

  return { setConsent, invalidate, canBegin, begin, isCurrent, finish };
}
