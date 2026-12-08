import Logo from '../../components/ui/Logo'
import CategoryRail from '../../features/menu/CategoryRail'
import MenuGrid from '../../features/menu/MenuGrid'
import MenuToolbar from '../../features/menu/MenuToolbar'
import ItemDetailModal from '../../features/menu/ItemDetailModal'
import CartPanel from '../../features/cart/CartPanel'
import CancelOrderButton from '../../features/cart/CancelOrderButton'
import s from './MenuScreen.module.css'

export default function MenuScreen() {
  return (
    <div className={s.screen}>
      <header className={s.header}>
        <Logo height={48} />
        <CancelOrderButton />
      </header>

      <CategoryRail />
      <MenuGrid />
      <CartPanel />
      <MenuToolbar />

      <ItemDetailModal />
    </div>
  )
}
