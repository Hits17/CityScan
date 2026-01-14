'use client';

import { useState, useRef } from 'react';
import { Layers, Activity, Download, Globe, Shield, Zap, Sun, Wind as WindIcon, MousePointer2, Settings as SettingsIcon, Download as ExportIcon } from 'lucide-react';
import CityCanvas, { CityCanvasHandle, AnalysisMode } from './CityCanvas';
import styles from './MapViewport.module.css';
import SettingsDrawer from './SettingsDrawer';
import { useAppContext } from '@/lib/AppContext';

export default function MapViewport() {
    const [activeMode, setActiveMode] = useState<AnalysisMode>('default');
    const [showSettings, setShowSettings] = useState(false);
    const { settings } = useAppContext();
    const canvasRef = useRef<CityCanvasHandle>(null);

    const handleModeChange = (mode: AnalysisMode) => {
        setActiveMode(mode);
        if (canvasRef.current) {
            canvasRef.current.setMode(mode);
        }
    };

    return (
        <div className={styles.viewport}>
            <div className={styles.controls}>
                <div className={styles.controlGroup}>
                    <button
                        className={`${styles.controlBtn} ${activeMode === 'default' ? styles.active : ''}`}
                        onClick={() => handleModeChange('default')}
                        title="Standard View"
                    >
                        <Layers size={18} />
                    </button>
                    <button
                        className={`${styles.controlBtn} ${activeMode === 'solar' ? styles.active : ''}`}
                        onClick={() => handleModeChange('solar')}
                        title="Solar Exposure"
                    >
                        <Sun size={18} />
                    </button>
                    <button
                        className={`${styles.controlBtn} ${activeMode === 'wind' ? styles.active : ''}`}
                        onClick={() => handleModeChange('wind')}
                        title="Wind Flow Analysis"
                    >
                        <WindIcon size={18} />
                    </button>
                    {/* Export PNG */}
                    <button
                        className={styles.controlBtn}
                        onClick={() => {
                            if (canvasRef.current) {
                                canvasRef.current.exportPNG();
                            }
                        }}
                        title="Export Canvas as PNG"
                    >
                        <ExportIcon size={18} />
                    </button>
                    {/* Settings Drawer Toggle */}
                    <button
                        className={styles.controlBtn}
                        onClick={() => setShowSettings(true)}
                        title="Settings"
                    >
                        <SettingsIcon size={18} />
                    </button>
                </div>

                <div className={styles.controlGroup} style={{ marginTop: '0.75rem' }}>
                    <button className={styles.controlBtn} title="Download Report">
                        <Download size={18} />
                    </button>
                </div>
            </div>

            <div className={styles.mapLayer}>
                <CityCanvas ref={canvasRef} />
                {/* Settings Drawer */}
                {showSettings && <SettingsDrawer onClose={() => setShowSettings(false)} />}

                {/* Overlay Elements */}
                <div className={styles.overlayLabel}>
                    <div className={styles.labelDot}></div>
                    <div className={styles.labelText}>
                        <strong>Proposed Site</strong>
                        <span>
                            {activeMode === 'solar' ? 'Solar Yield: 4.2kWh/m²' :
                                activeMode === 'wind' ? 'Avg Wind: 14km/h' :
                                    'Mixed Use • 12 Stories'}
                        </span>
                    </div>
                </div>

                {/* Floating ToolTip for Cursor */}
                <div className={styles.cursorTip}>
                    <MousePointer2 size={12} />
                    <span>Select Plot</span>
                </div>
            </div>

            <div className={styles.statusBar}>
                <div className={styles.statusItem}>
                    <Globe size={14} />
                    <span>LAT/LONG</span>
                    <span className={styles.statusValue}>40.7128° N, 74.0060° W</span>
                </div>
                <div className={styles.statusItem}>
                    <Shield size={14} style={{ color: '#4ade80' }} />
                    <span>COMPLIANCE</span>
                    <span className={styles.statusValue} style={{ color: '#4ade80' }}>PASSING</span>
                </div>
                <div className={styles.statusItem}>
                    <Zap size={14} style={{ color: '#fbbf24' }} />
                    <span>SIMULATION</span>
                    <span className={styles.statusValue}>{activeMode.toUpperCase()}</span>
                </div>
            </div>
        </div>
    );
}
