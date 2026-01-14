"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AnalysisMode = 'default' | 'solar' | 'wind';

export interface Settings {
    showGrid: boolean;
    animationSpeed: number; // multiplier, 1 = normal
}

export interface UploadedFile {
    name: string;
    size: number;
    type: string;
    url: string; // object URL for preview
}

interface AppContextProps {
    mode: AnalysisMode;
    setMode: (mode: AnalysisMode) => void;
    settings: Settings;
    setSettings: (settings: Settings) => void;
    uploadedFiles: UploadedFile[];
    addFile: (file: File) => void;
}

const defaultSettings: Settings = {
    showGrid: true,
    animationSpeed: 1,
};

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [mode, setMode] = useState<AnalysisMode>('default');
    const [settings, setSettings] = useState<Settings>(defaultSettings);
    const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

    const addFile = (file: File) => {
        const url = URL.createObjectURL(file);
        setUploadedFiles(prev => [...prev, { name: file.name, size: file.size, type: file.type, url }]);
    };

    return (
        <AppContext.Provider value={{ mode, setMode, settings, setSettings, uploadedFiles, addFile }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useAppContext must be used within AppProvider');
    return ctx;
};
