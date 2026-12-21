import { useContext } from 'react';
import CurrentTemperatureUnitContext from '../../contexts/CurrentTemperatureUnitContext.js';
import './ToggleSwitch.css';

export default function ToggleSwitch() {
  const { currentTemperatureUnit, handleToggleSwitchChange } = useContext(
    CurrentTemperatureUnitContext,
  );
  const isCelsius = currentTemperatureUnit === 'C';

  return (
    <label className="toggle-switch">
      <input
        className="toggle-switch__checkbox"
        type="checkbox"
        checked={isCelsius}
        onChange={handleToggleSwitchChange}
        aria-label="Show temperature in Celsius"
      />
      <span className="toggle-switch__slider" aria-hidden="true" />
      <span
        className={`toggle-switch__unit toggle-switch__unit_f ${!isCelsius ? 'toggle-switch__unit_active' : ''}`}
        aria-hidden="true"
      >
        F
      </span>
      <span
        className={`toggle-switch__unit toggle-switch__unit_c ${isCelsius ? 'toggle-switch__unit_active' : ''}`}
        aria-hidden="true"
      >
        C
      </span>
    </label>
  );
}
