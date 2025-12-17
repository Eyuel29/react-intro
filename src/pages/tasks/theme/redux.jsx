import clsx from 'clsx'
// 1. Import useSelector and useDispatch hooks from react-redux

export default function ReduxThemeTask() {
  // 2. Select 'mode' from state.theme.mode
  const mode = 'light' // Replace with selector

  // 3. Get dispatch function

  const toggle = () => {
    // 4. Dispatch action { type: 'TOGGLE_THEME' }
  }

  return (
    <div className={clsx(
      "min-h-[50vh] flex flex-col items-center justify-center transition-colors duration-500",
      mode === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
    )}>
      <h1 className="text-3xl font-bold mb-8">Redux Theme (Task)</h1>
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
      
      <div className="mt-8 p-4 bg-yellow-50 text-yellow-800 rounded-md max-w-md text-sm border border-yellow-200">
        <p><strong>Challenge:</strong> Open <code>src/main.jsx</code> to see how the Redux store is configured, then connect this component to it.</p>
      </div>
    </div>
  )
}
