import React, { useState } from 'react';
import { useAppContext } from '@/lib/AppContext';
import styles from './SettingsDrawer.module.css';
import { X } from 'lucide-react';

interface SettingsDrawerProps {
    onClose: () => void;
}

export default function SettingsDrawer({ onClose }: SettingsDrawerProps) {
    const { settings, setSettings } = useAppContext();
    const [showGrid, setShowGrid] = useState(settings.showGrid);
    const [animationSpeed, setAnimationSpeed] = useState(settings.animationSpeed);

    const applyChanges = () => {
        setSettings({ showGrid, animationSpeed });
        onClose();
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.drawer} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose} aria-label="Close Settings">
                    <X size={20} />
                </button>
                <h2 className={styles.title}>Settings</h2>
                <div className={styles.field}>
                    <label className={styles.label}>Show Grid</label>
                    <input
                        type="checkbox"
                        checked={showGrid}
                        onChange={e => setShowGrid(e.target.checked)}
                    />
                </div>
                <div className={styles.field}>
                    <label className={styles.label}>Animation Speed</label>
                    <input
                        type="range"
                        min="0.5"
                        max="2"
                        step="0.1"
                        value={animationSpeed}
                        onChange={e => setAnimationSpeed(parseFloat(e.target.value))}
                    />
                    <span className={styles.rangeValue}>{animationSpeed.toFixed(1)}×</span>
                </div>
                <button className={styles.applyBtn} onClick={applyChanges}>
                    Apply
                </button>
            </div>
        </div>
    );
}
