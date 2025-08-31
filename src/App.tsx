import { Provider } from 'react-redux';
import { store } from './presentation/store';
import { AppRouter } from './presentation/routes/index.tsx';

function App() {
  return (
    <Provider store={store}>
      <AppRouter />
    </Provider>
  );
}

export default App;
