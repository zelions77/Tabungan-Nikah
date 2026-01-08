console.log('Node version:', process.version);
console.log('Electron version:', process.versions.electron);
const electron = require('electron');
console.log('Electron keys:', Object.keys(electron));
const { app, BrowserWindow, ipcMain } = electron;
const path = require('path');
const Store = require('electron-store');
const store = new Store();
require('dotenv').config();

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    autoHideMenuBar: true,
  });

  mainWindow.loadFile(path.join(__dirname, 'src/index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC Handlers

// Auth & User Data
ipcMain.handle('get-user-data', () => {
  return store.get('userData', null);
});

ipcMain.handle('save-user-data', (event, data) => {
  store.set('userData', data);
  return { success: true };
});

ipcMain.handle('clear-user-data', () => {
  store.delete('userData');
  return { success: true };
});

// Savings Data
ipcMain.handle('get-savings-data', () => {
  return store.get('savingsData', []);
});

ipcMain.handle('add-saving', (event, savingItem) => {
  const current = store.get('savingsData', []);
  current.push(savingItem);
  store.set('savingsData', current);
  return { success: true, data: current };
});

// AI Analysis (OpenRouter)
ipcMain.handle('analyze-finances', async (event, { income, expense, target, date, apiKey }) => {
  const finalApiKey = apiKey || process.env.OPENROUTER_API_KEY;
  if (!finalApiKey) return { error: "API Key is missing. Check Settings or .env file." };

  const prompt = `
    Bertindaklah sebagai Konsultan Keuangan Pribadi yang cerdas.
    Analisis data berikut untuk rencana pernikahan:
    - Pendapatan Bulanan: Rp ${income}
    - Pengeluaran Rutin: Rp ${expense}
    - Target Biaya Nikah: Rp ${target}
    - Rencana Menikah: ${date}

    Berikan output JSON dengan format:
    {
        "analysis": "Ringkasan analisis kondisi keuangan (max 2 kalimat).",
        "monthly_recommendation": "Angka rekomendasi menabung per bulan (tanpa Rp, hanya angka).",
        "feasibility": "Status kelayakan (Sangat Mungkin/Cukup Sulit/Perlu Penyesuaian).",
        "tips": ["Tip 1", "Tip 2", "Tip 3"]
    }
    Pastikan respons HANYA JSON.
    `;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${finalApiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://tabungan-nikah.app", // Required by OpenRouter
      },
      body: JSON.stringify({
        "model": "nvidia/nemotron-3-nano-30b-a3b:free", // Updated to requested model
        "messages": [
          { "role": "system", "content": "You are a helpful financial assistant. Output strict JSON." },
          { "role": "user", "content": prompt }
        ]
      })
    });

    const data = await response.json();

    if (data.choices && data.choices[0]) {
      let content = data.choices[0].message.content;
      // Basic cleanup to ensure we get JSON if model chats a bit
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return { success: true, result: JSON.parse(jsonMatch[0]) };
      } else {
        return { success: false, error: "Failed to parse AI response." };
      }
    } else {
      return { success: false, error: "No response from AI provider." };
    }

  } catch (error) {
    return { success: false, error: error.message };
  }
});
