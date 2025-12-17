import { useSelector, useDispatch } from 'react-redux'
import clsx from 'clsx'

export default function ReduxTheme() {
  const mode = useSelector((state) => state.theme.mode)
  const dispatch = useDispatch()

  const toggle = () => {
    dispatch({ type: 'TOGGLE_THEME' })
  }

  return (
    <div className={clsx(
      "min-h-[50vh] flex flex-col items-center justify-center transition-colors duration-500",
      mode === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
    )}>
      <h1 className="text-3xl font-bold mb-8">Redux Theme Manager</h1>
      <p className="mb-8 text-lg">Current Mode: <span className="font-mono font-bold uppercase">{mode}</span></p>
      
      <button
        onClick={toggle}
        className={clsx(
          "px-6 py-3 rounded-md font-medium transition-transform transform active:scale-95",
          mode === 'dark' ? 'bg-white text-gray-900 hover:bg-gray-200' : 'bg-gray-900 text-white hover:bg-gray-800'
        )}
      >
        Toggle Theme
      </button>
    </div>
  )
}
