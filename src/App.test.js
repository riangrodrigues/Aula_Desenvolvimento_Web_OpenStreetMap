import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-leaflet', () => {
  const LayersControl = ({ children }) => <div>{children}</div>;
  LayersControl.BaseLayer = ({ children }) => <div>{children}</div>;
  LayersControl.Overlay = ({ children }) => <div>{children}</div>;

  return {
    __esModule: true,
    MapContainer: ({ children, style, 'data-testid': dataTestId }) => (
      <div style={style} data-testid={dataTestId}>
        {children}
      </div>
    ),
    TileLayer: () => null,
    Marker: () => null,
    ZoomControl: () => null,
    ScaleControl: () => null,
    LayersControl,
  };
});

test('renderiza o contêiner do mapa com o test id esperado', () => {
  render(<App />);
  expect(screen.getByTestId('unirv-map')).toBeInTheDocument();
});
