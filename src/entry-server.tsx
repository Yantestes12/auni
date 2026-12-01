import { renderToString } from 'react-dom/server';
import { App } from './App';
export { titles, description } from './content';
export function render(path: string) {
  return renderToString(<App path={path} />);
}
