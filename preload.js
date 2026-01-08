const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    getUserData: () => ipcRenderer.invoke('get-user-data'),
    saveUserData: (data) => ipcRenderer.invoke('save-user-data', data),
    clearUserData: () => ipcRenderer.invoke('clear-user-data'),
    getSavingsData: () => ipcRenderer.invoke('get-savings-data'),
    addSaving: (item) => ipcRenderer.invoke('add-saving', item),
    analyzeFinances: (data) => ipcRenderer.invoke('analyze-finances', data)
});
