import { setPreference, usePreferences, type Preferences } from './preferences'
import { play, stop, useAmbient } from '../environment/ambient'

const toggles: [keyof Omit<Preferences, 'theme'>, string, string][] = [
  ['wallpaper', 'Dynamic wallpaper', 'Gentle movement in the desktop background.'],
  ['sound', 'Ambient sound', 'A quiet background track. Off until you turn it on.'],
  ['reducedMotion', 'Reduced motion', 'Keeps animation to a minimum. Starts from your system setting.'],
]

// Figma Settings: an Appearance switch, then three on/off rows. Every change is saved on this device.
export function Settings() {
  const prefs = usePreferences()
  const playing = useAmbient()
  return <div className="settings">
    <div className="setting-row">
      <h3 id="appearance">Appearance</h3>
      <div className="appearance" role="group" aria-labelledby="appearance">
        {(['dark', 'light'] as const).map(theme => <button key={theme} aria-pressed={prefs.theme === theme}
          onClick={() => setPreference('theme', theme)}>{theme === 'dark' ? 'Dark' : 'Light'}</button>)}
      </div>
    </div>
    {toggles.map(([name, label, hint]) => <label key={name} className="setting-row">
      <span><strong>{label}</strong><small>{name === 'sound' && prefs.sound && !playing
        ? 'Saved as on. Sound waits for a click: use the speaker in the menu bar to start it.' : hint}</small></span>
      <input type="checkbox" role="switch" checked={prefs[name]} onChange={event => {
        setPreference(name, event.target.checked)
        // The switch itself is the deliberate gesture that may start audio.
        if (name === 'sound') { if (event.target.checked) play(); else stop() }
      }} />
    </label>)}
  </div>
}
