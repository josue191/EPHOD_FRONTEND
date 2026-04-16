import React, { createContext, useContext, useState, useEffect } from 'react';
import { settingsApi } from '../services/api';

const SettingsContext = createContext({});

export const useSettings = () => useContext(SettingsContext);

/**
 * Transforme le tableau [{key,value}] en objet {key: value}
 */
const normalize = (arr = []) =>
  arr.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({});
  const [loadingSettings, setLoadingSettings] = useState(true);

  useEffect(() => {
    settingsApi()
      .then((res) => setSettings(normalize(res.data)))
      .catch(() => {})
      .finally(() => setLoadingSettings(false));
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loadingSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
