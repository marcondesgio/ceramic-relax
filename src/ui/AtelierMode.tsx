import { useTranslation } from 'react-i18next'
import { useGameStore } from '../store/useGameStore'
import { setAtelierOpen } from '../village/village'
import { playEffect } from '../audio/sounds'
import { SignIcon } from './Icons'

/**
 * Modo de jogo: ateliê aberto (modo vila, com os bichinhos) ou fechado (modo livre, só a argila).
 * Na tela inicial fica logo abaixo do "Começar"; nas opções dá para trocar no meio do jogo.
 * A frase embaixo explica o que muda em cada um. A plaquinha da porta acompanha a escolha.
 */
export function AtelierMode({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const open = useGameStore((s) => s.settings.atelierOpen)
  const choose = (v: boolean) => {
    if (v === open) return
    setAtelierOpen(v)
    playEffect('pop', { rate: v ? 1.3 : 1, volume: 0.5 })
    // no meio do jogo, um aviso curto confirma a troca
    const s = useGameStore.getState()
    if (s.phase !== 'home') s.showToast(v ? 'atelier.toastOpen' : 'atelier.toastClosed')
  }
  return (
    <div className={`atelier-mode${compact ? ' atelier-mode--compact' : ''}`}>
      <div className="segmented atelier-mode__seg" role="group" aria-label={t('atelier.label')}>
        <button type="button" aria-pressed={open} onClick={() => choose(true)}>
          <SignIcon size={18} />
          {t('atelier.open')}
        </button>
        <button type="button" aria-pressed={!open} onClick={() => choose(false)}>
          <SignIcon size={18} />
          {t('atelier.closed')}
        </button>
      </div>
      <p className="atelier-mode__desc" role="status">
        {t(open ? 'atelier.openDesc' : 'atelier.closedDesc')}
      </p>
    </div>
  )
}
