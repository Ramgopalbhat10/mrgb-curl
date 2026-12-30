import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsState {
    autoSave: boolean
    followRedirects: boolean
    validateSSL: boolean
    proxyMode: boolean

    // Actions
    setAutoSave: (autoSave: boolean) => void
    setFollowRedirects: (followRedirects: boolean) => void
    setValidateSSL: (validateSSL: boolean) => void
    setProxyMode: (proxyMode: boolean) => void
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            autoSave: true,
            followRedirects: true,
            validateSSL: true,
            proxyMode: true,

            setAutoSave: (autoSave: boolean) => set({ autoSave }),
            setFollowRedirects: (followRedirects: boolean) => set({ followRedirects }),
            setValidateSSL: (validateSSL: boolean) => set({ validateSSL }),
            setProxyMode: (proxyMode: boolean) => set({ proxyMode }),
        }),
        {
            name: 'mrgb-curl-settings',
        }
    )
)
