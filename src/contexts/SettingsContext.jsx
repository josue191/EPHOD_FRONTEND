import React, { createContext, useContext, useState, useEffect } from 'react';
import { settingsApi } from '../services/api';

const SettingsContext = createContext({});

export const useSettings = () => useContext(SettingsContext);

/**
 * Transforme le tableau [{key,value}] en objet {key: value}
 */
const normalize = (arr = []) => {
  if (!Array.isArray(arr)) return {};
  return arr.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({});
  const [loadingSettings, setLoadingSettings] = useState(true);

  useEffect(() => {
    settingsApi()
      .then((res) => {
        console.log('--- SETTINGS FROM API ---', res.data);
        const normalized = normalize(res.data);
        console.log('--- NORMALIZED SETTINGS ---', normalized);
        setSettings(normalized);
      })
      .catch((err) => {
        console.error('--- SETTINGS FETCH ERROR ---', err);
      })
      .finally(() => setLoadingSettings(false));
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loadingSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
